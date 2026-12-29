import { Chess, SQUARES } from "chess.js";
import { test, expect } from "@playwright/test";
for (const width of [320, 390, 1280]) {
  test.describe("Foundations " + width, () => {
    test.use({
      viewport: { width, height: width === 320 ? 568 : 800 },
      hasTouch: width < 500,
      reducedMotion: "reduce",
    });
    test("choose, locate, name, set up and finish", async ({ page }) => {
      await page.route("**/beacon.min.js*", (r) => r.abort());
      await page.goto("./");
      const at = (s) => page.locator(s);
      const tap = (s) => (width < 500 ? at(s).tap() : at(s).click());
      const card = (id) => tap('[data-mode="' + id + '"]');
      const square = (s) => '[data-square="' + s + '"]';
      async function layout() {
        await expect(at("#next")).toBeInViewport({ ratio: 1 });
        expect(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth &&
              document.querySelector("#scroll").scrollWidth <=
                document.querySelector("#scroll").clientWidth,
          ),
        ).toBe(true);
      }
      async function orientation(black) {
        const chess = new Chess();
        const squares = black ? SQUARES.slice().reverse() : SQUARES;
        expect(
          await at("#board button").evaluateAll((cells) =>
            cells.map((c) => [c.dataset.square, c.classList.contains("dark")]),
          ),
        ).toEqual(squares.map((s) => [s, chess.squareColor(s) === "dark"]));
      }
      await at("#colour").selectOption("b");
      await card("foundations");
      await expect(at("#choices button")).toHaveCount(2);
      await tap("#all");
      await card("foundations");
      await card("coordinates");
      await orientation(true);
      await expect(at("#board button").first()).toHaveAttribute(
        "data-square",
        "h1",
      );
      await expect(at(square("a8"))).not.toHaveClass(/dark/);
      await expect(at(square("a1"))).toHaveClass(/dark/);
      const target = (await at("#prompt").innerText()).slice(5, 7);
      await tap(square(target === "a1" ? "b1" : "a1"));
      await expect(at("#feedback")).toContainText("That’s");
      await tap(square(target));
      await expect(at("#feedback")).toContainText("Well done");
      await layout();
      for (let i = 0; i < 7; i++) await tap("#next");
      await expect(at("#naming button")).toBeInViewport({ ratio: 1 });
      await expect(at("#board b").first()).toBeHidden();
      const answer = await at("#board .selected").getAttribute("data-square");
      await at("#file").selectOption(answer[0] === "a" ? "b" : "a");
      await at("#rank").selectOption(answer[1]);
      await at("#naming button").press("Enter");
      await expect(at("#feedback")).toContainText("another look");
      await tap("#hint");
      await expect(at("#board b").first()).toBeVisible();
      await at("#file").selectOption(answer[0]);
      await at("#naming button").press("Enter");
      await expect(at("#feedback")).toContainText("Well done");
      await layout();
      await tap("#back");
      await expect(at("#colour")).toHaveValue("b");
      await at("#colour").selectOption("w");
      await card("foundations");
      await card("setup");
      await orientation(false);
      await expect(at("#step")).toHaveText("1 of 4");
      await expect(at(square("h1"))).not.toHaveClass(/dark/);
      await tap(square("h1"));
      await tap("#next");
      await expect(at("#piece svg")).toHaveAttribute("data-piece", "Q");
      await tap(square("e1"));
      await expect(at("#feedback")).toContainText("another square");
      await at(square("d1")).press("Enter");
      await expect(at(square("d1") + " svg")).toHaveAttribute(
        "data-piece",
        "Q",
      );
      await tap("#retry");
      await tap("#show");
      await tap("#next");
      await tap("#next");
      await layout();
      await expect(at("#next")).toHaveAccessibleName("Finish workout");
      await tap("#show");
      await expect(at("#board svg")).toHaveCount(32);
      await expect(at(square("d8") + " svg")).toHaveAttribute(
        "data-piece",
        "q",
      );
      await layout();
      await at("#next").press("Enter");
      await expect(at("#practice")).toContainText("3 reps");
    });
  });
}
