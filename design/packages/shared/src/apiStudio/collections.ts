import { blank, headers, InputError, validateTemplate, type Collection, type RequestDraft } from "./model.js";

type Fields = Record<string, unknown>;
function fields(value: unknown): Fields {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new InputError("Expected a JSON object.");
    return value as Fields;
}
function string(value: unknown): string {
    if (typeof value !== "string") throw new InputError("Expected a text field.");
    return value;
}
function supported(obj: Fields, keys: string[]): void {
    for (const key of Object.keys(obj)) {
        if (!keys.includes(key)) throw new InputError("Unsupported collection field: " + (/^[a-zA-Z]{1,24}$/.test(key) ? key : "custom field"));
    }
}

// Only import reviewed request templates. Refuse scripts, authentication and unknown fields.
export function importCollection(source: string): Collection {
    if (source.length > 512000) throw new InputError("Collection limit is 500 KB.");
    const root = fields(JSON.parse(source));
    supported(root, ["info","item"]);
    const info = fields(root.info);
    supported(info, ["name","schema","_postman_id","version","description"]);
    const requests: RequestDraft[] = [];
    function walk(items: unknown, path: string[], depth: number): void {
        if (!Array.isArray(items) || depth > 10 || items.length > 100) throw new InputError("Use up to ten folder levels and 100 requests.");
        for (const raw of items) {
            const item = fields(raw);
            const name = string(item.name);
            if (item.item) {
                supported(item, ["name","item"]);
                walk(item.item,[...path,name],depth+1);
                continue;
            }
            supported(item, ["name","request","x-worldlens"]);
            const request = fields(item.request);
            supported(request, ["method","url","header","body"]);
            const list = request.header ?? [];
            if (!Array.isArray(list) || requests.length >= 100) throw new InputError("Check headers and the 100 request limit.");
            const lines = list.map(rawHeader => {
                const h = fields(rawHeader);
                supported(h, ["key","value","type"]);
                const line = string(h.key) + ": " + string(h.value);
                if (/[\r\n]/.test(line)) throw new InputError("Header lines cannot contain newlines.");
                return line;
            });
            const body = fields(request.body ?? {mode:"raw",raw:""});
            supported(body, ["mode","raw"]);
            if (body.mode !== "raw") throw new InputError("Only raw bodies are supported.");
            const extra = fields(item["x-worldlens"] ?? {});
            supported(extra, ["expected","assertion"]);
            const draft = { ...blank(), name, folder:path.join("/"), url:string(request.url), method:string(request.method),
                headers:lines.join("\n"), body:string(body.raw), expected:Number(extra.expected ?? 200), assertion:string(extra.assertion ?? "") };
            validateTemplate(draft);
            requests.push(draft);
        }
    }
    walk(root.item,[],0);
    if (!requests.length) throw new InputError("No requests found.");
    return { name:string(info.name), requests };
}

interface Folder { name:string; item: (Folder | Fields)[] }
export function exportCollection(collection: Collection): string {
    const root: Folder = { name:"", item:[] };
    for (const draft of collection.requests) {
        validateTemplate(draft);
        let parent = root;
        const path = draft.folder.split("/").filter(Boolean);
        if (path.length > 10) throw new InputError("Folder depth exceeds ten.");
        for (const name of path) {
            const last: Folder | Fields | undefined = parent.item.at(-1);
            if (!last || !("item" in last) || last.name !== name) {
                const folder: Folder = {name,item:[]};
                parent.item.push(folder);
                parent = folder;
            } else parent = last as Folder;
        }
        parent.item.push({name:draft.name,request:{
            method:draft.method,url:draft.url,header:headers(draft.headers).map(([key,value]) => ({key,value})),
            ...(draft.body ? {body:{mode:"raw",raw:draft.body}} : {}),
        }, "x-worldlens":{expected:draft.expected, assertion:draft.assertion}});
    }
    const text = JSON.stringify({info:{name:collection.name,schema:"https://schema.getpostman.com/json/collection/v2.1.0/collection.json"},item:root.item},null,2);
    if (text.length > 512000) throw new InputError("Collection exceeds the storage limit.");
    return text;
}
