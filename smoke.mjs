/* Smoke check for proto3d2.html: serves this folder, opens the page in
   headless Chromium (software WebGL), and fails unless the 3D scene
   mounts, a canvas appears, and the lineage view switches without a
   page error; it also steps the keyboard selection once and checks the
   bloodline lens engaged. Needs playwright (CI installs it --no-save). */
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
await page.goto(`http://127.0.0.1:${port}/proto3d2.html?debug`);
await page.waitForSelector("#scene canvas", { timeout: 20000 });
await page.waitForTimeout(1500);
await page.click("#btnLin");
await page.waitForTimeout(1200);
const pressed = await page.getAttribute("#btnLin", "aria-pressed");
await page.evaluate(() => document.querySelector("#scene canvas").focus());
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(400);
const lens = await page.evaluate(() => window.__lens);
const infoText = await page.textContent("#info");
await page.click('#nodeList button[data-nid="repo"]');
await page.waitForTimeout(300);
const lens2 = await page.evaluate(() => window.__lens);
const current = await page.getAttribute('#nodeList button[data-nid="repo"]', "aria-current");
await browser.close();
server.close();

if (errors.length) { console.error("page errors:", errors); process.exit(1); }
if (pressed !== "true") { console.error("lineage view did not engage"); process.exit(1); }
if (!lens || !infoText.includes("系譜レンズ")) { console.error("keyboard node selection did not engage the lens"); process.exit(1); }
if (lens2 !== "repo" || current !== "true") { console.error("2D list selection did not sync"); process.exit(1); }
console.log("smoke: proto3d2.html loads, renders, switches views, keyboard and 2D-list selection work");
