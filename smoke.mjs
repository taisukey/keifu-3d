/* Smoke check for proto3d2.html: serves this folder, opens the page in
   headless Chromium (software WebGL), and fails unless the 3D scene
   mounts, a canvas appears, and the lineage view switches without a
   page error. Needs playwright (CI installs it with --no-save). */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".md": "text/plain" };
const server = createServer(async (req, res) => {
  try {
    const path = normalize(join(root, decodeURIComponent(req.url.split("?")[0])));
    if (!path.startsWith(root)) { res.writeHead(403); return res.end(); }
    const body = await readFile(path);
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end("not found"); }
});
await new Promise((r) => server.listen(0, r));
const port = server.address().port;

const { chromium } = await import("playwright");
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(`http://127.0.0.1:${port}/proto3d2.html`);
await page.waitForSelector("#scene canvas", { timeout: 20000 });
await page.waitForTimeout(1500);
await page.click("#btnLin");
await page.waitForTimeout(1200);
const pressed = await page.getAttribute("#btnLin", "aria-pressed");
await browser.close();
server.close();

if (errors.length) { console.error("page errors:", errors); process.exit(1); }
if (pressed !== "true") { console.error("lineage view did not engage"); process.exit(1); }
console.log("smoke: proto3d2.html loads, renders, and switches views");
