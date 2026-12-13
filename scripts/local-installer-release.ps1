param(
    [Parameter(Mandatory)][ValidateSet('Preflight', 'Publish')] [string] $Phase,
    [Parameter(Mandatory)] [string] $Root
)

$ErrorActionPreference = 'Stop'
$env:GH_PROMPT_DISABLED = '1'
$env:GIT_TERMINAL_PROMPT = '0'
$env:GCM_INTERACTIVE = 'Never'

function Invoke-Checked {
    param([string] $Command, [string[]] $Arguments)
    $output = & $Command @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Command $($Arguments[0]) returned exit $LASTEXITCODE." }
    return $output
}

function New-ReadbackDirectory {
    if (-not $script:scratch) {
        $script:scratch = Join-Path ([IO.Path]::GetTempPath()) ('worldlens-release-' + [guid]::NewGuid())
        New-Item -ItemType Directory -Path $script:scratch | Out-Null
    }
    return $script:scratch
}

function Get-PublishedRelease([string] $ReleaseTag) {
    $refs = @(Invoke-Checked git @('-C', $Root, 'ls-remote', 'origin', "refs/tags/$ReleaseTag", "refs/tags/$ReleaseTag^{}"))
    $peeled = @($refs | Where-Object { $_.EndsWith('^{}') })
    $tagRef = if ($peeled.Count) { $peeled[0] } else { $refs[0] }
    if (($tagRef -split '\s+')[0] -cne $commit) {
        throw "The published tag $ReleaseTag points at a different commit."
    }

    $temporary = New-ReadbackDirectory
    $metadata = Join-Path $temporary 'release.json'
    $readback = Join-Path $temporary 'downloads'
    New-Item -ItemType Directory -Path $readback | Out-Null
    $data = Invoke-Checked gh @('release', 'view', $ReleaseTag, '--repo', $repo,
        '--json', 'isDraft,isPrerelease,tagName,targetCommitish,body,assets,url')
    [IO.File]::WriteAllText($metadata, ($data -join "`n"))
    $release = ($data -join "`n") | ConvertFrom-Json
    if ($release.isDraft -ne $false -or $release.isPrerelease -ne $false -or
        $release.tagName -cne $ReleaseTag -or $release.targetCommitish -cne $commit) {
        throw "Release $ReleaseTag is not a normal release targeting $commit."
    }
    Assert-InstallerAssets @($release.assets | ForEach-Object { $_.name }) $ReleaseTag.Substring(1)
    $null = Invoke-Checked gh @('release', 'download', $ReleaseTag, '--repo', $repo, '--dir', $readback)
    Push-Location -LiteralPath $temporary
    try {
        $null = Invoke-Checked node @($manifestScript, 'verify-nomination', '--metadata', $metadata,
            '--commit', $commit, '--tag', $ReleaseTag, '--directory', $readback)
    } finally {
        Pop-Location
    }
    return $release.url
}

function Assert-InstallerAssets([string[]] $Names, [string] $Version) {
    if (@($Names | Where-Object { $_ -cmatch ('-' + [regex]::Escape($Version) + '-Setup\.exe$') }).Count -ne 1 -or
        @($Names | Where-Object { $_ -cmatch ('-' + [regex]::Escape($Version) + '-full\.nupkg$') }).Count -ne 1 -or
        @($Names | Where-Object { $_ -ceq 'RELEASES' }).Count -ne 1) {
        throw "Expected one version-matched Setup.exe, full nupkg and RELEASES for $Version."
    }
}

function Assert-Source {
    $status = @(Invoke-Checked git @('-C', $Root, 'status', '--porcelain=v1',
        '--untracked-files=all', '--ignore-submodules=none'))
    if ($status.Count -ne 0) { throw 'The checkout has changes. Publish from a clean checkout.' }
    $head = Invoke-Checked git @('-C', $Root, 'rev-parse', '--verify', 'HEAD')
    $refs = @(Invoke-Checked git @('-C', $Root, 'ls-remote', '--symref', 'origin', 'HEAD', 'refs/heads/main'))
    if ($refs -cnotcontains "ref: refs/heads/main`tHEAD" -or
        $refs -cnotcontains "$head`trefs/heads/main") {
        throw 'HEAD must be the current published origin/main, and main must be the default branch.'
    }
    return $head
}

function Wait-ForPublisher {
    # Use an already-running push build when possible. Otherwise nominate a
    # dispatch whose first job rejects a branch that moved before dispatch.
    $runFields = 'databaseId,displayTitle,event,status,conclusion,url'
    $active = (Invoke-Checked gh @('run', 'list', '--repo', $repo, '--workflow', 'ci.yml',
        '--commit', $commit, '--limit', '100', '--json', $runFields) | Out-String) | ConvertFrom-Json
    $run = $active | Where-Object { $_.event -eq 'push' -and $_.status -ne 'completed' } | Select-Object -First 1
    $timeout = [Diagnostics.Stopwatch]::StartNew()
    if (-not $run) {
        $request = [guid]::NewGuid().ToString('N')
        $title = "Local installer release $request"
        $null = Invoke-Checked gh @('workflow', 'run', 'ci.yml', '--repo', $repo, '--ref', 'main',
            '-f', 'publish_release=true', '-f', "expected_commit=$commit", '-f', "release_request_id=$request")
        do {
            Start-Sleep -Seconds 5
            $runs = (Invoke-Checked gh @('run', 'list', '--repo', $repo, '--workflow', 'ci.yml',
                '--event', 'workflow_dispatch', '--limit', '50', '--json', $runFields) | Out-String) | ConvertFrom-Json
            $run = $runs | Where-Object { $_.displayTitle -ceq $title } | Select-Object -First 1
        } until ($run -or $timeout.Elapsed.TotalMinutes -ge 2)
        if (-not $run) { throw "Could not locate the dispatched workflow run for request $request." }
    }

    Write-Host "Waiting for the complete release in $($run.url)"
    while ($timeout.Elapsed.TotalHours -lt 1) {
        $state = (Invoke-Checked gh @('run', 'view', [string]$run.databaseId, '--repo', $repo,
            '--json', 'headSha,status,conclusion') | Out-String) | ConvertFrom-Json
        if ($state.headSha -cne $commit) { throw "The workflow run checked out a different commit: $($run.url)" }
        if ($state.status -eq 'completed') {
            if ($state.conclusion -ne 'success') { throw "The workflow finished with $($state.conclusion): $($run.url)" }
            return
        }
        Start-Sleep -Seconds 30
    }
    throw "Release verification timed out. Check the continuing workflow at $($run.url)."
}
function Get-Nomination {
    $rows = @(Invoke-Checked gh @('api', '--paginate', "repos/$repo/releases?per_page=100",
        '--jq', '.[] | [.tag_name, .target_commitish, (.draft | tostring)] | @tsv'))
    foreach ($row in $rows) {
        $cells = $row -split "`t"
        if ($cells[0] -cmatch '^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$' -and $cells[1] -ceq $commit) {
            if ($cells[2] -ceq 'true') { throw "A release draft for $commit already exists. Resolve it before retrying." }
            $cells[0]
        }
    }
}

$scratch = $null
$result = 0
try {
    $Root = (Resolve-Path -LiteralPath $Root).Path
    $manifestScript = Join-Path $Root 'scripts/release-asset-manifest.mjs'
    $origin = Invoke-Checked git @('-C', $Root, 'remote', 'get-url', 'origin')
    if ($origin -cnotmatch '^(?:https://github\.com/|git@github\.com:|ssh://git@github\.com/)([A-Za-z0-9-]+/[A-Za-z0-9_.-]+?)(?:\.git)?/?$') {
        throw 'Use the verified github.com origin for this checkout.'
    }
    $repo = $Matches[1]
    $null = Invoke-Checked gh @('auth', 'status', '--hostname', 'github.com')
    $permissions = (Invoke-Checked gh @('repo', 'view', $repo,
        '--json', 'viewerPermission', '--jq', '.viewerPermission'))
    if ($permissions -notin @('WRITE', 'MAINTAIN', 'ADMIN')) { throw "Write access to $repo is required." }
    $commit = Assert-Source
    if ($Phase -eq 'Publish' -and $commit -cne $env:COMMIT) {
        throw 'The current commit differs from the installer build source.'
    }

    $existing = @(Get-Nomination)
    if ($existing.Count -gt 1) { throw "More than one normal release claims $commit." }
    if ($existing.Count -eq 1) {
        $url = Get-PublishedRelease $existing[0]
        Write-Host "Existing release for $commit verified: $url"
        if ($Phase -eq 'Preflight') { $result = 10 }
    } elseif ($Phase -eq 'Publish') {
        Assert-InstallerAssets @(Get-ChildItem -LiteralPath (Join-Path $Root 'installer') -File |
            ForEach-Object { $_.Name }) $env:WORLDLENS_PACKAGE_VERSION
        if ((Assert-Source) -cne $commit) { throw 'The source changed before publication.' }
        $tagRefs = @(Invoke-Checked git @('-C', $Root, 'ls-remote', '--tags', 'origin',
            "refs/tags/$($env:WORLDLENS_RELEASE_TAG)"))
        if ($tagRefs.Count) { throw 'The local installer candidate tag already exists. Choose a newer candidate.' }
        Wait-ForPublisher
        $existing = @(Get-Nomination)
        if ($existing.Count -ne 1) { throw "Expected exactly one normal release for $commit after the workflow." }
        $url = Get-PublishedRelease $existing[0]
        Write-Host "Published and verified: $url"
    }
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    $result = 1
} finally {
    if ($scratch) { Remove-Item -LiteralPath $scratch -Recurse -Force }
}
exit $result

