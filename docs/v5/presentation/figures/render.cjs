/* Run "node render.cjs" with Playwright installed to rebuild the PNGs.
   "node render.cjs 06" rebuilds only the file whose name begins with 06.
   CHROME_PATH can select a local Chrome or Edge executable. */
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
let playwright;
try {
  playwright = require("playwright");
} catch {
  const codexRuntime = path.join(process.env.USERPROFILE || "", ".cache", "codex-runtimes", "codex-primary-runtime", "dependencies", "node", "node_modules", "playwright");
  playwright = require(codexRuntime);
}

async function render() {
  const candidates = [
    process.env.CHROME_PATH,
    path.join(process.env.ProgramFiles || "", "Google", "Chrome", "Application", "chrome.exe"),
    path.join(process.env["ProgramFiles(x86)"] || "", "Microsoft", "Edge", "Application", "msedge.exe")
  ];
  const binary = candidates.find(candidate => candidate && fs.existsSync(candidate));
  const browser = await playwright.chromium.launch({ executablePath: binary, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1360, height: 800 }, deviceScaleFactor: 2 });
    const names = fs.readdirSync(__dirname).filter(name => /^[0-9]{2}-.+\.html$/.test(name));
    const selected = process.argv[2] ? names.filter(name => name.startsWith(process.argv[2])) : names;
    if (!selected.length) throw new Error("No matching figure HTML was found.");
    for (const name of selected) {
      await page.goto(pathToFileURL(path.join(__dirname, name)).href);
      await page.evaluate(() => document.fonts.ready);
      const figure = page.locator("main.figure");
      const bounds = await figure.boundingBox();
      const outliers = await figure.evaluate(element => {
        const frame = element.getBoundingClientRect();
        const children = [...element.querySelectorAll("article, header, p, h1, h2, h3, dl, .node, .foot, .caption, .note, .history")];
        return children.filter(child => {
          const bbox = child.getBoundingClientRect();
          return bbox.right > frame.right + 1 || bbox.bottom > frame.bottom + 1;
        }).map(child => child.innerText.slice(0, 65));
      });
      if (outliers.length) throw new Error(name + " overflow: " + outliers.join(" | "));
      await figure.screenshot({ path: path.join(__dirname, name.replace(/\.html$/, ".png")), animations: "disabled" });
      process.stdout.write(name + " " + bounds.width + " x " + bounds.height + "\n");
    }
  } finally {
    await browser.close();
  }
}
render().catch(error => { console.error(error); process.exitCode = 1; });
