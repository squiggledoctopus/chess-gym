import { test, expect } from "@playwright/test";
import { Chess } from "chess.js";
import { names, intention } from "./trainer.js";
import bank from "./puzzles.js";
import { squares } from "./trainer.js";
const beacon = "https://static.cloudflareinsights.com/beacon.min.js";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    let seed = 123;
    Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  });
  await page.route(beacon, (route) => route.abort("blockedbyclient"));
});
async function start(page, mode = "capture") {
  await page.locator('[data-mode="' + mode + '"]').click();
  await expect(page.locator("#progress")).toHaveText("Exercise 1 of 10");
}
for (const width of [320, 390, 1280]) {
  test.describe(String(width), () => {
    test.use({ viewport: { width, height: 800 }, hasTouch: width < 500 });
    test("play every mode", async ({ page }) => {
      const blocked = page.waitForEvent(
        "requestfailed",
        (r) => r.url() === beacon,
      );
      await page.goto("./");
      await blocked;
      await page.selectOption("#colour", "both");
      const cell = (s) => page.locator('[data-square="' + s + '"]');
      const click = async (s) =>
        width < 500 ? cell(s).tap() : cell(s).click();
      const status = page.getByRole("status");
      for (const mode of [
        "capture",
        "danger",
        "mate",
        "consequence",
        "fork",
        "mixed",
      ]) {
        await start(page, mode);
        const seen = new Set();
        for (let n = 0; n < 10; n++) {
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
          const actual = await readBoard(page);
          const p = identify(bank, actual, side);
          expect(p).toBeDefined();
          expect(actual).toEqual(expectedBoard(new Chess(p.fen), side));
          if (mode !== "mixed") expect(p.mode).toBe(mode);
          const danger = p.mode === "danger";
          await expect(page.locator("#turn")).toHaveText(
            ((side === "w") !== danger ? "White" : "Black") + " to move",
          );
          const lesson = p.mode === "consequence";
          const [move, explanation] = lesson
            ? Object.entries(p.answers)[0]
            : Object.entries(p.answers).at(-1);
          const from = move.slice(0, 2),
            to = move.slice(2);
          const empty = actual.find(
            ([sq, , piece]) => !piece && !p.answers[from + sq],
          )[0];
          if (lesson) {
            if (mode === "consequence")
              await expect(page.locator("#title")).toHaveText(
                "Predict the reply",
              );
            await expect(page.locator("#before")).toHaveAttribute(
              "aria-pressed",
              "true",
            );
            const before = await readBoard(page);
            expect(before).toEqual(expectedBoard(new Chess(p.fen), side));
            await expect(cell(p.proposal.slice(0, 2))).toHaveClass(/selected/);
            await expect(cell(p.proposal.slice(2))).toHaveClass(/target/);
            await page.click("#after");
            if (mode === "consequence")
              await expect(page.locator("#title")).toHaveText(
                "Find the danger",
              );
            await expect(page.locator("#after")).toHaveAttribute(
              "aria-pressed",
              "true",
            );
            expect(await readBoard(page)).toEqual(
              expectedBoard(new Chess(p.after), side),
            );
            await expect(page.locator("#turn")).toHaveText(
              side === "w" ? "Black to move" : "White to move",
            );
            await page.click("#before");
            expect(await readBoard(page)).toEqual(before);
            await page.click("#after");
            await click(
              new Chess(p.after).findPiece({ type: "k", color: side })[0],
            );
            await expect(status).toContainText("Try again");
          } else {
            if (!danger) await click(from);
            await click(empty);
            await expect(status).toHaveText(/empty|first|doesn’t/);
          }
          await page.click("#hint");
          await expect(status).toContainText("Look");
          await page.click("#show");
          await expect(status).toContainText(Object.values(p.answers)[0]);
          if (mode === "consequence")
            await expect(page.locator("#title")).toHaveText("The reply");
          await expect(status).not.toHaveClass(/good/);
          await page.click("#retry");
          if (lesson) {
            expect(await readBoard(page)).toEqual(
              expectedBoard(new Chess(p.fen), side),
            );
            await page.click("#after");
          } else if (!danger) await click(from);
          await click(to);
          await expect(status).toHaveText("Well spotted! " + explanation);
          await expect(status).toHaveClass(/good/);
          if (mode === "fork") {
            const game = new Chess(p.fen);
            game.move(move);
            const { king, reply, take } = p.examples[move];
            const example = page.locator("#example");
            await expect(cell(king)).toHaveClass(/threat/);
            await expect(cell(take.slice(2))).toHaveClass(/threat/);
            await expect(example).toHaveAccessibleName(
              "Show one possible reply",
            );
            await example.press("Enter");
            game.move(reply);
            expect(await readBoard(page)).toEqual(expectedBoard(game, side));
            await expect(status).toContainText("One possible reply");
            await example.press("Space");
            game.move(take);
            expect(await readBoard(page)).toEqual(expectedBoard(game, side));
            await expect(page.locator("#next")).toBeInViewport({ ratio: 1 });
            await example.click();
          }
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBe(width);
          expect(
            await cell(to)
              .locator("svg")
              .evaluate((svg) => svg.getBoundingClientRect().width),
          ).toBeGreaterThan(27);
          await page.click("#next");
          seen.add(side);
          if (seen.size === 2) break;
        }
        expect(seen.size).toBe(2);
        await page.click("#back");
        await expect(page.locator("#colour")).toHaveValue("both");
      }
    });
  });
}
test("keyboard navigation and selection", async ({ page }) => {
  await page.goto("./");
  await start(page);
  const first = page.locator("#board button").first();
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#board button").nth(1)).toBeFocused();
  const side = "White";
  const own = page.locator('button[aria-label*="' + side + '"]').first();
  await own.press("Enter");
  await expect(own).toBeFocused();
  await expect(own).toHaveAttribute("aria-pressed", "true");
  await own.press("Space");
  await expect(own).toBeFocused();
  await expect(own).toHaveAttribute("aria-pressed", "false");
});

function identify(pool, actual, side) {
  const key = (side === "w" ? actual : [...actual].reverse())
    .map((c) => c[2] ?? ".")
    .join("");
  return pool.find(
    (p) => p.side === side && Object.values(squares(p.fen)).join("") === key,
  );
}
function expectedBoard(game, side) {
  const cells = game
    .board()
    .flat()
    .map((piece, i) => {
      const sq = "abcdefgh"[i % 8] + (8 - Math.floor(i / 8));
      if (!piece) return [sq, sq + " empty", null, null];
      const white = piece.color === "w";
      return [
        sq,
        sq + (white ? " White " : " Black ") + names[piece.type],
        white ? piece.type.toUpperCase() : piece.type,
        white ? "rgb(255, 255, 255)" : "rgb(16, 33, 44)",
      ];
    });
  return side === "w" ? cells : cells.reverse();
}
async function readBoard(page) {
  return page.locator("#board button").evaluateAll((cells) =>
    cells.map((cell) => {
      const svg = cell.querySelector("svg");
      return [
        cell.dataset.square,
        cell.getAttribute("aria-label"),
        svg?.dataset.piece ?? null,
        svg ? getComputedStyle(svg).fill : null,
      ];
    }),
  );
}
for (const pref of ["w", "b", "both"])
  test("complete mixed round " + pref, async ({ page }) => {
    await page.goto("./");
    await expect(page.locator("#colour")).toHaveValue("w");
    if (pref !== "w") await page.selectOption("#colour", pref);
    await start(page);
    const count = 10;
    await expect(page.locator("#progress")).toHaveText(
      "Exercise 1 of " + count,
    );
    await page.click("#next");
    await expect(page.locator("#progress")).toHaveText("Exercise 2 of 10");
    await page.click("#back");
    await start(page, "mixed");
    const remaining = new Set(
      bank.filter((p) => pref === "both" || p.side === pref),
    );
    const played = [];
    for (let i = 1; i <= count; i++) {
      await expect(page.locator("#progress")).toHaveText(
        "Exercise " + i + " of " + count,
      );
      const actual = await readBoard(page);
      const side = actual[0][0] === "a8" ? "w" : "b";
      const puzzle = identify([...remaining], actual, side);
      played.push(puzzle);
      expect(puzzle).toBeDefined();
      remaining.delete(puzzle);
      const game = new Chess(puzzle.fen);
      expect(actual).toEqual(expectedBoard(game, side));
      await expect(page.locator("#turn")).toHaveText(
        game.turn() === "w" ? "White to move" : "Black to move",
      );
      const [move, explanation] = Object.entries(puzzle.answers)[0];
      if (puzzle.proposal) {
        await expect(page.locator("#title")).toHaveText("Blunder check");
        await expect(page.locator("#prompt")).toHaveText(intention(puzzle));
        game.move(puzzle.proposal);
        await page.locator("#after").press("Enter");
        expect(await readBoard(page)).toEqual(expectedBoard(game, side));
        await expect(page.locator("#prompt")).toContainText(
          "Which of your pieces",
        );
        await page.locator("#before").press("Enter");
        await expect(page.locator("#prompt")).toHaveText(intention(puzzle));
        await expect(page.locator("#progress")).toHaveText(
          "Exercise " + i + " of " + count,
        );
      }
      game.move(move);
      await page.locator("#show").press("Enter");
      expect(await readBoard(page)).toEqual(expectedBoard(game, side));
      await expect(page.getByRole("status")).toContainText(explanation);
      await page.locator("#next").press("Enter");
    }
    for (const mode of ["capture", "danger", "mate", "consequence"]) {
      expect([2, 3]).toContain(played.filter((p) => p.mode === mode).length);
    }
    if (pref === "both")
      expect(played.filter((p) => p.side === "w")).toHaveLength(5);
    await expect(page.locator("#practice")).toContainText("10 reps practised");
    await page.click("#again");
    const next = await readBoard(page);
    const side = next[0][0] === "a8" ? "w" : "b";
    const first = identify(bank, next, side);
    expect(first).toBeDefined();
    expect(first).not.toBe(played[0]);
    if (pref !== "both") expect(side).toBe(pref);
    await expect(page.locator("#progress")).toHaveText(
      "Exercise 1 of " + count,
    );
  });

for (const side of ["w", "b"])
  test("compare captures for " + side, async ({ page }) => {
    await page.goto("./");
    if (side === "b") await page.selectOption("#colour", side);
    await start(page);
    const cell = (s) => page.locator('[data-square="' + s + '"]');
    const play = async (move) => {
      await cell(move.slice(0, 2)).press("Enter");
      await cell(move.slice(2)).press("Enter");
    };
    const pool = bank.filter((p) => p.side === side && p.mode === "capture");
    for (let i = 0; i < 10; i++) {
      const actual = await readBoard(page);
      const index = pool.findIndex(
        (p) =>
          JSON.stringify(expectedBoard(new Chess(p.fen), side)) ===
          JSON.stringify(actual),
      );
      expect(index).toBeGreaterThanOrEqual(0);
      const [p] = pool.splice(index, 1);
      expect(p.tier).toBe(i < 2 ? "warmup" : i < 6 ? "choice" : "busy");
      for (const [move, replies] of Object.entries(p.recaptures)) {
        const game = new Chess(p.fen);
        const take = game.move(move),
          reply = game.move(replies[0]);
        await play(move);
        await expect(page.getByRole("status")).toContainText(
          `their ${names[reply.piece]} on ${reply.from} can take your ${names[take.piece]} back on ${reply.to}`,
        );
        expect(await readBoard(page)).toEqual(actual);
        await page.locator("#retry").press("Enter");
      }
      for (const [move, message] of Object.entries(p.answers)) {
        await play(move);
        await expect(page.getByRole("status")).toHaveText(
          "Well spotted! " + message,
        );
        await page.locator("#retry").press("Enter");
      }
      await page.locator("#next").press("Enter");
    }
  });
test("both kings share a prominent cross distinct from the queen", async ({
  page,
}) => {
  await page.goto("./");
  await start(page);
  const paths = await page.evaluate(async () => {
    const { pieceSVG } = await import("./pieces.js");
    return ["K", "k", "Q", "q"].map((piece) => {
      const el = document.createElement("div");
      el.innerHTML = pieceSVG(piece);
      return [...el.querySelectorAll("path")].map((path) =>
        path.getAttribute("d"),
      );
    });
  });
  expect(paths[0][0]).toBe(paths[1][0]);
  for (const [i, piece] of paths.entries()) {
    if (i < 2) expect(piece[2]).toContain("M24 4V20M15 10.5H33");
    else expect(piece[0]).not.toBe(paths[0][0]);
  }
  for (const colour of ["White", "Black"]) {
    await expect(
      page.getByRole("button", { name: new RegExp(colour + " king") }),
    ).toHaveCount(1);
  }
});

test("changing colour starts a new round using only the static bank", async ({
  page,
}) => {
  const paths = [];
  page.on("request", (request) => paths.push(new URL(request.url()).pathname));
  await page.goto("./");
  await start(page, "consequence");
  await page.click("#next");
  await expect(page.locator("#progress")).toHaveText("Exercise 2 of 10");
  await page.click("#back");
  await page.selectOption("#colour", "b");
  await start(page, "consequence");
  await expect(page.locator("#progress")).toHaveText("Exercise 1 of 10");
  await expect(page.locator("#board button").first()).toHaveAttribute(
    "data-square",
    "h1",
  );
  const p = identify(bank, await readBoard(page), "b");
  expect(p.mode).toBe("consequence");
  await expect(page.locator("#prompt")).toHaveText(intention(p));
  expect(paths.some((path) => path.endsWith("/puzzles.js"))).toBe(true);
  expect(
    paths.filter((path) =>
      /\/(tools\/|games\.json|rules\.js|move-rules\.js|node_modules\/)/.test(
        path,
      ),
    ),
  ).toEqual([]);
});

for (const width of [320, 390, 1280]) {
  test(`study and finish a partial workout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("./");
    await start(page);
    const press = (id) => page.locator("#" + id).press("Enter");
    await press("hint");
    const from = await page
      .locator("#board .selected")
      .getAttribute("data-square");
    const p = identify(bank, await readBoard(page), "w");
    const move = Object.keys(p.answers)[0];
    expect(from).toBe(move.slice(0, 2));
    await page.locator(`[data-square="${move.slice(2)}"]`).press("Enter");
    await expect(page.getByRole("status")).toContainText("Well spotted");
    await press("next");
    await press("hint");
    for (let i = 2; i < 10; i++) await press("next");
    await expect(page.locator("#next")).toHaveText("Finish workout");
    await press("show");
    await press("retry");
    await press("show");
    await expect(page.locator("#progress")).toHaveText("Exercise 10 of 10");
    await expect(page.getByRole("status")).toContainText("Here’s one way");
    await press("next");
    await expect(page.locator("#done")).toBeFocused();
    await expect(page.locator("#practice")).toContainText("2 reps practised");
    await expect(page.locator("#board")).toBeHidden();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.keyboard.press("Tab");
    await expect(page.locator("#again")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#board button").first()).toBeFocused();
    await expect(page.locator("#progress")).toHaveText("Exercise 1 of 10");
  });
}

test("empty workout encourages practice and settings remain usable", async ({
  page,
}) => {
  await page.goto("./");
  await start(page);
  for (let i = 0; i < 10; i++) await page.locator("#next").press("Enter");
  await expect(page.locator("#practice")).toHaveText(
    "Ready when you are. Try a hint or explore an answer next time.",
  );
  await page.click("#different");
  await page.selectOption("#colour", "b");
  await start(page, "mate");
  await expect(page.locator("#summary")).toBeHidden();
  await expect(page.locator("#progress")).toHaveText("Exercise 1 of 10");
  await expect(page.locator("#board button").first()).toHaveAttribute(
    "data-square",
    "h1",
  );
});

test("menu remembers colour across abandoned and completed workouts", async ({
  page,
}) => {
  await page.goto("./");
  await expect(page.locator("#train")).toBeHidden();
  await expect(page.locator("#choices button")).toHaveCount(7);
  await expect(page.getByLabel("Practice colour")).toHaveValue("w");
  await page.selectOption("#colour", "b");
  for (const mode of ["capture", "danger", "mate", "consequence", "mixed"]) {
    await start(page, mode);
    await expect(page.locator("#side")).toHaveText("You: Black");
    const p = identify(bank, await readBoard(page), "b");
    if (mode !== "mixed") expect(p.mode).toBe(mode);
    await page.click("#show");
    if (mode === "mixed") break;
    await page.click("#back");
    await expect(page.locator("#welcome")).toBeFocused();
  }
  for (let i = 0; i < 10; i++) await page.locator("#next").press("Enter");
  await expect(page.locator("#practice")).toContainText("1 rep practised");
  await page.click("#different");
  await expect(page.locator("#colour")).toHaveValue("b");
  await start(page, "mate");
  for (let i = 0; i < 10; i++) await page.locator("#next").press("Enter");
  await expect(page.locator("#practice")).toContainText("Ready when you are");
});

for (const [width, height] of [
  [320, 560],
  [360, 800],
  [390, 780],
  [1280, 850],
]) {
  test(`reachable actions and square board at ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("./");
    if (width === 320)
      await page.addStyleTag({ content: "html{font-size:150%}" });
    const fits = async () => {
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      expect(
        await page
          .locator("#scroll")
          .evaluate((e) => e.scrollWidth <= e.clientWidth),
      ).toBe(true);
      const box = await page.locator("#board").boundingBox();
      expect(Math.abs(box.width - box.height)).toBeLessThan(1);
      for (const id of ["retry", "hint", "show", "next"]) {
        const button = page.locator("#" + id);
        await expect(button).toBeInViewport({ ratio: 1 });
        expect((await button.boundingBox()).height).toBeGreaterThanOrEqual(44);
      }
    };
    await start(page, "consequence");
    for (let i = 0; i < 9; i++) await page.locator("#next").press("Enter");
    await page.click("#after");
    await page.click("#show");
    await expect(page.locator("#turn")).toBeEmpty();
    await fits();
    await expect(page.locator("#feedback")).toBeInViewport();
    await page.click("#next");
    await page.click("#different");
    await start(page);
    expect(await page.locator("#scroll").evaluate((e) => e.scrollTop)).toBe(0);
    const puzzle = identify(bank, await readBoard(page), "w");
    const move = Object.keys(puzzle.answers)[0];
    for (const sq of [move.slice(0, 2), move.slice(2)])
      await page.click('[data-square="' + sq + '"]');
    await expect(page.getByRole("status")).toContainText("Well spotted");
    await fits();
  });
}

test("Mixed identifies an exercise even without a dedicated menu card", async ({
  page,
}) => {
  await page.route(/\/workouts\.js\?v=/, async (route) => {
    await route.fulfill({
      contentType: "text/javascript",
      body: `
    import {createCatalog,exercises,workouts} from "./workouts.js?defaults";
    export const catalog=createCatalog(exercises, workouts, ["mixed"]);
    `,
    });
  });
  await page.goto("./");
  await expect(page.locator("#choices button")).toHaveCount(1);
  await start(page, "mixed");
  const puzzle = identify(bank, await readBoard(page), "w");
  const labels = {
    capture: "Spot the capture",
    danger: "Spot the danger",
    mate: "Checkmate in one",
    consequence: "Blunder check",
  };
  await expect(page.locator("#title")).toHaveText(labels[puzzle.mode]);
  await page.click("#show");
  await expect(page.getByRole("status")).toContainText(
    Object.values(puzzle.answers)[0],
  );
});

test("first load leaves focus alone and versions every local asset", async ({
  page,
}) => {
  const assets = [];
  page.on("request", (r) => {
    const url = new URL(r.url());
    if (
      url.pathname.startsWith("/chess-gym/") &&
      /\.(js|css)$/.test(url.pathname)
    )
      assets.push(url);
  });
  await page.goto("./");
  await expect(page.locator('[data-mode="foundations"]')).toBeVisible();
  await expect(page.locator("#welcome")).not.toBeFocused();
  await expect(page.locator("#welcome")).toHaveCSS("outline-style", "none");
  await page.keyboard.press("Tab");
  await expect(page.locator("#colour")).toBeFocused();
  expect(
    assets.some((u) => u.pathname.endsWith("/exercises/foundations.js")),
  ).toBe(true);
  for (const url of assets)
    expect(url.search, url.pathname).toMatch(/^\?v=[a-f0-9]{12}$/);
});

test("Back unwinds screens, Forward opens a fresh lesson and home can exit", async ({
  page,
}) => {
  await page.goto("../");
  const outside = page.url();
  await page.goto("./");
  const home = page.locator('[data-mode="foundations"]');
  const setup = page.locator('[data-mode="setup"]');
  await page.selectOption("#colour", "b");
  await home.click();
  await page.goBack();
  await expect(home).toBeVisible();
  await page.goForward();
  await setup.click();
  await page.click("#next");
  await page.goBack();
  await expect(setup).toBeVisible();
  await expect(page.locator("#colour")).toHaveValue("b");
  await page.goForward();
  await expect(page.locator("#step")).toHaveText("1 of 4");
  await page.reload();
  await expect(page.locator("#step")).toHaveText("1 of 4");
  await page.click("#back");
  await expect(home).toBeVisible();
  await start(page, "mate");
  await page.goBack();
  await expect(home).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(outside);
});

test("keyboard fork examples count once through Finish", async ({ page }) => {
  await page.goto("./");
  await page.setViewportSize({ width: 320, height: 568 });
  await start(page, "fork");
  for (let i = 1; i <= 10; i++) {
    await page.locator("#show").press("Enter");
    for (let i = 0; i < 2; i++) {
      await expect(page.locator("#board")).toBeInViewport({ ratio: 1 });
      await expect(page.locator("#example")).toBeInViewport({ ratio: 1 });
      await page.locator("#example").press("Enter");
    }
    if (i === 10)
      await expect(page.locator("#next")).toHaveAccessibleName(
        "Finish workout",
      );
    await page.locator("#next").press("Enter");
  }
  await expect(page.locator("#practice")).toContainText("10 reps");
});

test("menu and workout completion use the local avatar and favicon", async ({
  page,
}) => {
  await page.goto("./");
  const header = page.locator("#brand img");
  await expect(header).toBeVisible();
  const src = await header.getAttribute("src");
  expect(src).toBe("./squiggledoctopus.webp");
  await header.evaluate((image) => image.decode());
  const icon = await page.locator('link[rel="icon"]').getAttribute("href");
  expect(icon).toBe("./favicon.png");
  expect(
    await page.evaluate(async (url) => {
      const image = new Image();
      image.src = url;
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    }, icon),
  ).toEqual([64, 64]);
  await start(page);
  for (let i = 0; i < 10; i++) await page.locator("#next").press("Enter");
  const summary = page.locator("#summary img");
  await expect(summary).toBeVisible();
  await expect(summary).toHaveAttribute("src", src);
  await summary.evaluate((image) => image.decode());
  for (const avatar of [header, summary]) {
    await expect(avatar).toHaveCSS("border-radius", "50%");
    await expect(avatar).toHaveCSS(
      "border-top",
      "2px solid rgb(255, 255, 255)",
    );
    const { width, height } = await avatar.boundingBox();
    expect(width).toBe(height);
  }
  await expect(summary).toHaveCSS("width", "104px");
});

test("light, dark and forced dark preserve the painted board", async ({
  page,
}) => {
  const cdp = await page.context().newCDPSession(page);
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("./");
  await start(page, "capture");
  await page.mouse.move(0, 0);
  const board = page.locator("#board");
  // Forced darkening occurs after CSS computation. Compare real rendered pixels.
  async function pixels(colorScheme, enabled) {
    await page.emulateMedia({ colorScheme });
    await cdp.send("Emulation.setAutoDarkModeOverride", { enabled });
    const png = await board.screenshot();
    return png.toString("base64");
  }
  const light = await pixels("light", false);
  for (const [scheme, auto] of [
    ["dark", false],
    ["dark", true],
    ["light", true],
  ]) {
    const sample = await pixels(scheme, auto);
    const changes = await page.evaluate(
      async (images) => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        async function read(data) {
          const image = new Image();
          image.src = "data:image/png;base64," + data;
          await image.decode();
          canvas.width = image.width;
          canvas.height = image.height;
          ctx.drawImage(image, 0, 0);
          // Ignore the curved edge where the surrounding page shows through.
          return ctx.getImageData(4, 4, image.width - 8, image.height - 8).data;
        }
        const a = await read(images[0]),
          b = await read(images[1]);
        return a.reduce(
          (count, value, i) => count + (Math.abs(value - b[i]) > 40),
          0,
        );
      },
      [light, sample],
    );
    expect(changes, scheme + " forced=" + auto).toBeLessThan(100);
  }
});
