const { app, BrowserWindow, dialog, net, shell } = require("electron");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { Readable, pipeline } = require("node:stream");
const { pathToFileURL } = require("node:url");

// Saved data belongs to this port's origin, derived from productName: never change productName.
const PORT = 20000 + ([...app.getName()].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 0) % 12000);
const HOST = `127.0.0.1:${PORT}`;
const DIST = path.join(__dirname, "dist");
const SERVER = ["index.mjs", "index.js"].map((f) => path.join(DIST, "server", f)).find((f) => fs.existsSync(f));
const CLIENT = SERVER ? path.join(DIST, "client") : DIST;

async function fileResponse(file, range) {
  const { size } = fs.statSync(file);
  const [, from, to] = /^bytes=(\d*)-(\d*)$/.exec(range ?? "") ?? [];
  const start = from ? Number(from) : Math.max(size - Number(to || size), 0);
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  const partial = Boolean(from || to) && start <= end;
  const response = await net.fetch(pathToFileURL(file).href, partial ? { headers: { range: `bytes=${start}-${end}` } } : undefined);
  const type = response.headers.get("content-type") ?? "application/octet-stream";
  const headers = { "content-type": type, "accept-ranges": "bytes", "content-length": String(partial ? end - start + 1 : size) };
  if (partial) headers["content-range"] = `bytes ${start}-${end}/${size}`;
  return new Response(response.body, { status: partial ? 206 : 200, headers });
}

// Data lives in a file on disk, so it is not limited by the browser storage quota.
let storeData;
const storeFile = () => path.join(app.getPath("userData"), "daftaryar-data.json");

function loadStore() {
  const file = storeFile();
  if (!fs.existsSync(file)) return null;
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const folder = path.join(app.getPath("userData"), "backups");
  fs.mkdirSync(folder, { recursive: true });
  const today = path.join(folder, `daftaryar-${new Date().toISOString().slice(0, 10)}.json`);
  if (!fs.existsSync(today)) fs.copyFileSync(file, today);
  for (const old of fs.readdirSync(folder).sort().slice(0, -30)) fs.rmSync(path.join(folder, old));
  return data;
}

function saveStore(data) {
  const file = storeFile();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const handle = fs.openSync(`${file}.tmp`, "w");
  try {
    fs.writeFileSync(handle, JSON.stringify(data));
    fs.fsyncSync(handle);
  } finally {
    fs.closeSync(handle);
  }
  fs.renameSync(`${file}.tmp`, file);
  storeData = data;
}

// Runs in the page before the app: serves the app's "daftaryar" keys from the file.
function storeClient(initial) {
  const real = window.localStorage;
  const own = (key) => String(key).startsWith("daftaryar");
  let data = initial;
  const send = (message) => {
    const request = new XMLHttpRequest();
    request.open("POST", "/__store", false);
    request.send(JSON.stringify(message));
    if (request.status !== 204) {
      alert("ذخیره انجام نشد. فضای دیسک و دسترسی برنامه را بررسی کنید.");
      throw new Error("save failed");
    }
  };
  if (data === null) {
    // First run: move the data saved by the previous version; the old copy stays untouched.
    data = {};
    for (let i = 0; i < real.length; i++) {
      const key = real.key(i);
      if (own(key)) data[key] = real.getItem(key);
    }
    send({ op: "init", data });
  }
  const keys = () => [...Object.keys(data), ...Object.keys(real).filter((key) => !own(key))];
  const api = {
    getItem: (key) => (own(key) ? (Object.hasOwn(data, key) ? data[key] : null) : real.getItem(key)),
    setItem: (key, value) => {
      if (!own(key)) return real.setItem(key, value);
      send({ op: "set", key, value: String(value) });
      data[key] = String(value);
    },
    removeItem: (key) => {
      if (!own(key)) return real.removeItem(key);
      send({ op: "remove", key });
      delete data[key];
    },
    clear: () => {
      send({ op: "clear" });
      data = {};
      real.clear();
    },
    key: (index) => keys()[index] ?? null,
    get length() {
      return keys().length;
    },
  };
  const proxy = new Proxy(api, {
    get: (target, key) => (typeof key === "string" && own(key) ? data[key] : Reflect.get(target, key)),
    ownKeys: () => keys(),
    getOwnPropertyDescriptor: (_target, key) =>
      keys().includes(key) ? { enumerable: true, configurable: true, value: proxy.getItem(key) } : undefined,
  });
  Object.defineProperty(window, "localStorage", { configurable: true, get: () => proxy });
}

async function storeResponse(req, url) {
  if (url.pathname === "/__store/boot.js" && req.method === "GET") {
    const script = `(${storeClient})(${JSON.stringify(storeData)});`;
    return new Response(script, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" } });
  }
  if (url.pathname !== "/__store" || req.method !== "POST" || req.headers["sec-fetch-site"] !== "same-origin") {
    return new Response(null, { status: 403 });
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const { op, key, value, data } = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const next = { ...storeData };
  if (op === "set") next[key] = value;
  else if (op === "remove") delete next[key];
  else if (op === "init" && storeData === null) Object.assign(next, data);
  else if (op !== "clear") return new Response(null, { status: 400 });
  saveStore(op === "clear" ? {} : next);
  return new Response(null, { status: 204 });
}

let appServer;
async function respond(req) {
  const url = new URL(req.url, `http://${HOST}`);
  if (url.pathname.startsWith("/__store")) return storeResponse(req, url);
  const file = path.join(CLIENT, decodeURIComponent(url.pathname));
  if (file.startsWith(CLIENT + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    return fileResponse(file, req.headers.range);
  }
  if (!SERVER) return fileResponse(path.join(CLIENT, "index.html"));
  appServer ??= (await import(pathToFileURL(SERVER).href)).default;
  const headers = new Headers();
  for (const [name, value] of Object.entries(req.headers)) headers.set(name, String(value));
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const request = new Request(url, { method: req.method, headers, body });
  const response = await appServer.fetch(request, {}, { waitUntil() {}, passThroughOnException() {} });
  const responseHeaders = new Headers(response.headers);
  for (const name of ["content-encoding", "content-length", "transfer-encoding"]) responseHeaders.delete(name);
  if (responseHeaders.get("content-type")?.includes("text/html")) {
    const html = (await response.text()).replace("<head>", '<head><script src="/__store/boot.js"></script>');
    return new Response(html, { status: response.status, headers: responseHeaders });
  }
  return new Response(response.body, { status: response.status, headers: responseHeaders });
}

const server = http.createServer(async (req, res) => {
  const site = req.headers["sec-fetch-site"];
  const navigation = req.method === "GET" && req.headers["sec-fetch-mode"] === "navigate" && req.headers["sec-fetch-dest"] === "document";
  if (req.headers.host !== HOST || (site && site !== "same-origin" && site !== "none" && !navigation)) return res.writeHead(403).end();
  try {
    const response = await respond(req);
    const headers = Object.fromEntries(response.headers);
    const cookies = response.headers.getSetCookie();
    if (cookies.length) headers["set-cookie"] = cookies;
    res.writeHead(response.status, headers);
    if (response.body) pipeline(Readable.fromWeb(response.body), res, () => {});
    else res.end();
  } catch (error) {
    console.error(error);
    res.writeHead(500).end(String(error));
  }
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 650,
    autoHideMenuBar: true,
    backgroundColor: "#f8f6f1",
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });
  win.maximize();
  let closing = false;
  let asking = false;
  win.on("close", async (event) => {
    if (closing) return;
    event.preventDefault();
    if (asking) return;
    asking = true;
    try {
      const { response } = await dialog.showMessageBox(win, {
        type: "question",
        title: "دفتریار املاک",
        message: "نیاز به پشتیبان‌گیری دارید؟",
        buttons: ["بله", "خیر", "انصراف"],
        defaultId: 0,
        cancelId: 2,
        noLink: true,
      });
      if (response === 2) return;
      if (response === 0) {
        const { canceled, filePath } = await dialog.showSaveDialog(win, {
          title: "محل ذخیره نسخه پشتیبان",
          defaultPath: path.join(app.getPath("documents"), `daftaryar-backup-${new Date().toISOString().slice(0, 10)}.json`),
          filters: [{ name: "Backup", extensions: ["json"] }],
        });
        if (canceled || !filePath) return;
        const data = await win.webContents.executeJavaScript(
          "JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('daftaryar')).map(k => [k, localStorage.getItem(k)])))",
        );
        fs.writeFileSync(filePath, data);
      }
      closing = true;
      win.close();
    } catch (error) {
      dialog.showErrorBox("پشتیبان‌گیری انجام نشد", String(error));
    } finally {
      asking = false;
    }
  });
  win.loadURL(`http://${HOST}/`);
}

app.on("web-contents-created", (_event, contents) => {
  contents.setWindowOpenHandler(({ url }) => {
    const own = `${URL.parse(contents.getURL())?.origin}/`;
    if (url === "about:blank" || url.startsWith(own) || url.startsWith(`blob:${own}`)) return { action: "allow" };
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
});

if (!app.requestSingleInstanceLock()) app.exit(0);
app.on("second-instance", () => {
  const [win] = BrowserWindow.getAllWindows();
  if (win?.isMinimized()) win.restore();
  win?.focus();
});
app.on("window-all-closed", () => app.quit());
app.whenReady().then(() => {
  server.once("error", (error) => {
    dialog.showErrorBox(app.getName(), `Could not start: port ${PORT} is in use (${error.code}).`);
    app.quit();
  });
  try {
    storeData = loadStore();
  } catch (error) {
    // Never start over a damaged data file, because saving would replace it.
    dialog.showErrorBox(app.getName(), `Data file could not be read: ${storeFile()}\n${error.message}`);
    return app.quit();
  }
  server.listen(PORT, "127.0.0.1", createWindow);
});
