import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      hasTouch: width < 500,
      reducedMotion: width < 500 ? "reduce" : "no-preference",
      deviceScaleFactor: width > 500 ? 0.7 : 1,
    });
    page.on("pageerror", console.error);
    page.setDefaultTimeout(5500);
    await page.route("**/*", (route) => {
      const path = new URL(route.request().url()).pathname;
      if (path.startsWith("/decks/")) return route.fulfill({ status: 404 });

      return route.fulfill({
        path: "dist" + (path === "/" ? "/index.html" : path),
      });
    });
    await page.goto("http://127.0.0.1:5173");
    await page.waitForSelector(".real .subject img");
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2600);
    await page.screenshot({ path: "test-results/" + width + ".png" });
    console.log(
      width,
      await page.evaluate(() => document.documentElement.scrollWidth),
    );
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    const click = (s) => page.locator(s).first().click();
    if (width < 500) await click(".menu");
    await click('nav a[href="#work"]');
    await page.waitForTimeout(900);

    const rows = page.locator("#work article");
    assert.equal(await rows.count(), 4);
    for (const row of await rows.all()) {
      await row.scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      const screen = row.locator(".productScreen img");
      await screen.evaluate((img) => img.decode());
      const src = await screen.getAttribute("src");
      if (src.endsWith("/creovate.jpg"))
        await row.screenshot({ path: "test-results/work" + width + ".png" });
      assert.equal(
        await row.locator(".productLinks .btn").getAttribute("href"),
        await row.locator(".productBar").getAttribute("href"),
      );
      const decks = {
        Creovate: "https://canva.link/z0xui7u6gys2df3",
        CreatorLink: "https://canva.link/82lwpq87m4v85tk",
        CareDetect: "https://canva.link/728w28t6qirnpzf",
        CityConnect: "https://canva.link/crxeb178v3fgfp8",
      };
      const deck = row.getByRole("link", { name: "View Project Deck" });
      assert.ok(await deck.isVisible());
      assert.equal(
        await deck.getAttribute("href"),
        decks[await row.locator("h3").textContent()],
      );
      assert.equal(await deck.getAttribute("target"), "_blank");
      await row.getByLabel("Play preview").click();
      await row.locator("video.playing").waitFor();
      await row.getByLabel("Pause preview").click();
      await row.getByLabel("Next screenshot").click();
      await screen.evaluate((img) => img.decode());
      assert.notEqual(await screen.getAttribute("src"), src);
      await row.getByLabel("Previous screenshot").click();
      assert.equal(await screen.getAttribute("src"), src);
    }
    await click(".folders button:nth-child(2)");
    assert.match(await page.locator(".tools").innerText(), /React/);
    assert.equal(await page.locator(".toolbox + #achievements").count(), 1);
    assert.equal(
      await page.locator("#playground, .curves, a[href='#playground']").count(),
      0,
    );
    assert.equal(await page.locator("form").count(), 0);
    const contact = page.locator("#contact");
    for (const url of [
      "mailto:archiaggarwal26@gmail.com",
      "https://www.linkedin.com/in/archi-aggarwal-a65b8b327",
      "https://github.com/archiagg26",
    ])
      assert.equal(await contact.locator('a[href="' + url + '"]').count(), 1);
    await contact.scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    await contact.screenshot({ path: "test-results/contact" + width + ".png" });
    const download = page.waitForEvent("download");
    await contact.locator("a[download]").click();
    assert.equal(
      (await download).suggestedFilename(),
      "Archi-Aggarwal-Resume.pdf",
    );
    console.log("Passed", width);
  }
} finally {
  await browser.close();
}
