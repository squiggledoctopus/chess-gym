import { test, expect } from "@playwright/test";
import bank from "./puzzles.js";
import { squares } from "./trainer.js";
for (const width of [320, 390, 1280]) {
  test.describe(String(width), () => {
    test.use({ viewport: { width, height: 800 }, hasTouch: width < 500 });
    test("play every mode", async ({ page }) => {
      await page.addInitScript(() => {
        let seed = 123;
        Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      });
      await page.goto("./");
      const cell = (s) => page.locator('[data-square="' + s + '"]');
      const click = async (s) =>
        width < 500 ? cell(s).tap() : cell(s).click();
      const status = page.getByRole("status");
      for (const mode of ["capture", "danger", "mate", "mixed"]) {
        await page.selectOption("#mode", mode);
        const seen = new Set();
        for (let n = 0; n < 20; n++) {
          const side = (await page.locator("#side").innerText()).includes(
            "White",
          )
            ? "w"
            : "b";
          const cells = page.locator("#board button");
          await expect(cells).toHaveCount(64);
          await expect(cells.first()).toHaveAttribute(
            "data-square",
            side === "w" ? "a8" : "h1",
          );
          const pieces = await cells.evaluateAll((nodes) =>
            Object.fromEntries(
              nodes.map((el) => [
                el.dataset.square,
                el.getAttribute("aria-label"),
              ]),
            ),
          );
          const p = bank.find(
            (p) =>
              p.side === side &&
              Object.entries(squares(p.fen)).every(
                ([sq, v]) => (v === ".") === pieces[sq].includes("empty"),
              ),
          );
          expect(p).toBeTruthy();
          if (mode !== "mixed") expect(p.mode).toBe(mode);
          const danger = p.mode === "danger";
          await expect(page.locator("#turn")).toHaveText(
            ((side === "w") !== danger ? "White" : "Black") + " to move",
          );
          const [move, explanation] = Object.entries(p.answers).at(-1);
          const from = move.slice(0, 2),
            to = move.slice(2);
          const empty = Object.keys(pieces).find(
            (s) => pieces[s].includes("empty") && !p.answers[from + s],
          );
          if (!danger) await click(from);
          await click(empty);
          await expect(status).toHaveText(/empty|first|doesn’t/);
          await page.click("#hint");
          await expect(status).toContainText("Look at");
          await page.click("#show");
          await expect(status).toContainText(Object.values(p.answers)[0]);
          await page.click("#retry");
          if (!danger) await click(from);
          await click(to);
          await expect(status).toHaveText("Well spotted! " + explanation);
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBe(width);
          expect(
            await cell(to)
              .locator("i")
              .evaluate((i) => parseFloat(getComputedStyle(i).fontSize)),
          ).toBeGreaterThan(27);
          await page.click("#next");
          seen.add(side);
          if (seen.size === 2) break;
        }
        expect(seen.size).toBe(2);
      }
    });
  });
}
test("keyboard navigation and selection", async ({ page }) => {
  await page.addInitScript(() => {
    let seed = 123;
    Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  });
  await page.goto("./");
  const first = page.locator("#board button").first();
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#board button").nth(1)).toBeFocused();
  const side = (await page.locator("#side").innerText()).split(" ").at(-1);
  const own = page.locator('button[aria-label*="' + side + '"]').first();
  await own.press("Enter");
  await expect(own).toHaveAttribute("aria-pressed", "true");
  await own.press("Space");
  await expect(own).toHaveAttribute("aria-pressed", "false");
});
