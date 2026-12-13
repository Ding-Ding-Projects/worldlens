package org.worldlens.admission;

import com.google.gson.*;
import org.bukkit.*;
import org.bukkit.command.*;
import org.bukkit.entity.Player;
import org.bukkit.event.*;
import org.bukkit.event.player.PlayerLoginEvent;
import org.bukkit.plugin.java.JavaPlugin;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.security.*;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.util.*;

public final class Admission extends JavaPlugin implements Listener {
    private record Ticket(UUID ref, UUID id, String name, InetAddress address, long expiry, String digest) {}
    private final Map<UUID, Ticket> pending = new LinkedHashMap<>();
    private final Map<String, Long> cooldown = new HashMap<>();
    private final SecureRandom random = new SecureRandom();
    private final Gson gson = new Gson();
    private final ZoneId zone = ZoneId.of("America/Toronto");
    private final DateTimeFormatter time = DateTimeFormatter.ofPattern("uuuu-MM-dd HH:mm:ss z", Locale.ENGLISH).withZone(zone);
    private String binding, url;
    private Visitor visitor;
    private boolean enabled;
    private final LogProtection protection = new LogProtection();

    @Override public void onEnable() {
        saveDefaultConfig();
        binding = getConfig().getString("binding", "");
        url = getConfig().getString("visitor-url", "");
        if (!binding.matches("[a-f0-9]{64}")) {
            getLogger().warning("Configure this server's WorldLens binding and restart.");
            return;
        }
        Bukkit.getPluginManager().registerEvents(this, this);
        try {
            if (!url.matches("https://[a-z0-9.-]+(:[0-9]{1,5})?/") || URI.create(url).getHost() == null) return;
            protection.install();
            visitor = new Visitor(this, getConfig().getInt("loopback-port"), url);
            enabled = getConfig().getBoolean("visitors") && ready();
        } catch (Exception ex) {
            getLogger().warning("Visitor service unavailable. Check the listener and logging configuration.");
        }
    }
    @Override public void onDisable() {
        enabled = false;
        pending.clear();
        if (visitor != null) visitor.close();
        protection.remove();
    }

    private boolean saved() {
        try (var input = Files.newInputStream(Path.of("server.properties"))) {
            Properties properties = new Properties();
            properties.load(input);
            return Boolean.toString(Bukkit.hasWhitelist()).equals(properties.getProperty("white-list"));
        } catch (Exception ex) { return false; }
    }
    private boolean ready() {
        return visitor != null && Bukkit.getOnlineMode() && Bukkit.hasWhitelist() && saved()
            && Bukkit.getMinecraftVersion().equals("1.21.4") && Bukkit.getName().equalsIgnoreCase("Paper")
            && getConfig().getBoolean("direct-authentication-confirmed")
            && getConfig().getBoolean("reserved-identities-reviewed");
    }
    private boolean eligible(Ticket t) {
        if (!ready() || t.expiry <= System.currentTimeMillis() || t.id.version() != 4
                || Bukkit.getPlayer(t.id) != null || Bukkit.getPlayerExact(t.name) != null
                || Bukkit.getIPBans().contains(t.address.getHostAddress())) return false;
        OfflinePlayer profile = Bukkit.getOfflinePlayer(t.id);
        if (profile.isBanned() || profile.isOp() || profile.isWhitelisted()
                || !t.name.equals(profile.getName())) return false;
        for (String key : getConfig().getStringList("reserved"))
            if (key.equalsIgnoreCase(t.name) || key.equalsIgnoreCase(t.id.toString())) return false;
        for (var group : List.of(Bukkit.getOperators(), Bukkit.getBannedPlayers(), Bukkit.getWhitelistedPlayers()))
            for (OfflinePlayer other : group)
                if (t.id.equals(other.getUniqueId()) || t.name.equalsIgnoreCase(other.getName())) return false;
        return true;
    }
    private String hash(String code) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256")
                .digest((binding + ":" + code).getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException impossible) { throw new IllegalStateException(impossible); }
    }
    private void expire() {
        long now = System.currentTimeMillis();
        pending.values().removeIf(t -> t.expiry <= now);
        cooldown.values().removeIf(expiry -> expiry <= now);
        if (!ready()) pending.clear();
    }
    @EventHandler(priority = EventPriority.HIGHEST)
    public void rejected(PlayerLoginEvent event) {
        if (event.getResult() != PlayerLoginEvent.Result.KICK_WHITELIST || !enabled || !ready()) return;
        expire();
        Player player = event.getPlayer();
        String ip = event.getAddress().getHostAddress();
        UUID id = player.getUniqueId();
        if (pending.size() >= 128 || cooldown.containsKey(ip) || cooldown.containsKey(id.toString())
                || !player.getName().matches("[A-Za-z0-9_]{1,16}")) return;
        byte[] bytes = new byte[12];
        random.nextBytes(bytes);
        String code = HexFormat.of().withUpperCase().formatHex(bytes);
        long now = System.currentTimeMillis();
        Ticket ticket = new Ticket(UUID.randomUUID(), id, player.getName(), event.getAddress(), now + 120000, hash(code));
        if (!eligible(ticket)) return;
        pending.values().removeIf(t -> t.id.equals(id) || t.name.equalsIgnoreCase(ticket.name));
        pending.put(ticket.ref, ticket);
        cooldown.put(ip, now + 20000);
        cooldown.put(id.toString(), now + 20000);
        event.setKickMessage("Whitelist approval code: " + code + "\nExpires " + time.format(Instant.ofEpochMilli(ticket.expiry)));
    }
    // All ticket and native state changes run on the server thread.
    boolean redeem(String code) {
        expire();
        if (!enabled || !ready()) return false;
        String digest = hash(code);
        Ticket ticket = pending.values().stream().filter(t -> t.digest.equals(digest)).findFirst().orElse(null);
        return ticket != null && approve(ticket.ref);
    }
    private boolean approve(UUID ref) {
        Ticket ticket = pending.remove(ref);
        if (ticket == null || !eligible(ticket)) return false;
        return change(Bukkit.getOfflinePlayer(ticket.id), true);
    }
    private Map<UUID,String> stored() throws IOException {
        Map<UUID,String> records = new HashMap<>();
        try (var input = Files.newBufferedReader(Path.of("whitelist.json"))) {
            for (var element : JsonParser.parseReader(input).getAsJsonArray()) {
                var entry = element.getAsJsonObject();
                UUID id = UUID.fromString(entry.get("uuid").getAsString());
                if (records.put(id, entry.get("name").getAsString()) != null) throw new IOException();
            }
        }
        return records;
    }
    private Set<UUID> effective() {
        Set<UUID> ids = new HashSet<>();
        for (var player : Bukkit.getWhitelistedPlayers()) ids.add(player.getUniqueId());
        return ids;
    }
    private boolean change(OfflinePlayer profile, boolean add) {
        UUID id = profile.getUniqueId();
        boolean attempted = false;
        try {
            Map<UUID,String> expected = stored();
            if (!expected.keySet().equals(effective()) || expected.containsKey(id) == add) return false;
            if (add) expected.put(id, Objects.requireNonNull(profile.getName()));
            else expected.remove(id);
            attempted = true;
            profile.setWhitelisted(add);
            if (!expected.equals(stored())) throw new IOException();
            Bukkit.reloadWhitelist();
            if (!effective().equals(expected.keySet()) || profile.isWhitelisted() != add || !expected.equals(stored()))
                throw new IOException();
            if (!add && profile.getPlayer() != null && Bukkit.hasWhitelist() && !profile.isOp())
                profile.getPlayer().kickPlayer("Whitelist access revoked");
            return true;
        } catch (Exception ex) {
            if (attempted && add) profile.setWhitelisted(false);
            enabled = false;
            pending.clear();
            getLogger().warning("Check native whitelist.json and reload before reopening approval.");
            return false;
        }
    }
    private void configure(boolean on) throws IOException {
        enabled = false;
        pending.clear();
        getConfig().set("visitors", on);
        getConfig().save(new File(getDataFolder(), "config.yml"));
        reloadConfig();
        if (getConfig().getBoolean("visitors") != on) throw new IOException();
        enabled = on;
    }
    @Override public boolean onCommand(CommandSender sender, Command command, String label, String[] args) {
        if (!(sender instanceof RemoteConsoleCommandSender || sender instanceof ConsoleCommandSender)
            || args.length < 2 || binding == null || !binding.equals(args[0]) || !binding.matches("[a-f0-9]{64}")) return true;
        expire();
        String result = "Status";
        try {
            switch (args[1]) {
                case "status" -> {}
                case "open" -> { if (!ready()) throw new IOException(); configure(true); }
                case "close" -> configure(false);
                case "invalidate" -> pending.clear();
                case "enable", "disable" -> {
                    configure(false);
                    boolean active = args[1].equals("enable");
                    Bukkit.setWhitelist(active);
                    if (Bukkit.hasWhitelist() != active || !saved()) throw new IOException();
                }
                case "approve" -> { if (!approve(UUID.fromString(args[2]))) throw new IOException(); }
                case "revoke" -> {
                    UUID id = UUID.fromString(args[2]);
                    pending.values().removeIf(ticket -> ticket.id.equals(id));
                    if (!change(Bukkit.getOfflinePlayer(id), false)) throw new IOException();
                }
                default -> { return true; }
            }
            if (!args[1].equals("status")) result = "Applied";
        } catch (Exception ex) { result = "Unconfirmed. Check the profile, server files and plugin settings before retrying."; }
        var history = getConfig().getStringList("history");
        if (!args[1].equals("status")) {
            history.addFirst(time.format(Instant.now()) + " " + String.join(" ", Arrays.copyOfRange(args, 1, args.length)) + " " + result);
            while (history.size() > 4) history.removeLast();
            getConfig().set("history", history);
            saveConfig();
        }
        var state = new LinkedHashMap<String,Object>();
        state.put("binding", binding);
        state.put("active", Bukkit.hasWhitelist());
        state.put("saved", saved());
        state.put("online", Bukkit.getOnlineMode());
        state.put("ready", ready());
        state.put("visitors", enabled && ready());
        state.put("url", enabled && ready() ? url : "");
        state.put("version", Bukkit.getMinecraftVersion());
        state.put("flavour", Bukkit.getName());
        state.put("result", result);
        state.put("pending", pending.values().stream().limit(8).map(t -> Map.of("reference",t.ref,"name",t.name,"id",t.id,"expiry",t.expiry)).toList());
        state.put("entries", Bukkit.getWhitelistedPlayers().stream().limit(12).map(p -> Map.of("reference",p.getUniqueId(),"name",Objects.toString(p.getName(), "Unknown"))).toList());
        state.put("history", history);
        state.put("total", Bukkit.getWhitelistedPlayers().size());
        sender.sendMessage("WL1:" + gson.toJson(state));
        return true;
    }
}
