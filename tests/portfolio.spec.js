import { expect, test } from "@playwright/test";

test("renders the portfolio and switches theme", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "Building systems that scale without losing context.",
    }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page
    .getByRole("link", { name: "Watch video" })
    .scrollIntoViewIfNeeded();
  await expect(page.getByRole("link", { name: "Watch video" })).toHaveAttribute(
    "href",
    "https://youtu.be/S7AfmnLxnws?si=gSAYcxepo3MDMA8u",
  );
  await expect(page.getByRole("link", { name: "Watch video" })).toHaveAttribute(
    "target",
    "_blank",
  );

  await expect(
    page.getByRole("link", {
      name: "Read article: Git for when things go wrong",
    }),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/pulse/git-para-quando-dá-ruim-lucas-guimarães-/",
  );

  await expect(
    page.getByRole("link", { name: "Open LinkedIn certificate · 1" }),
  ).toBeVisible();
});

test("loads AWS and certificate assets and keeps the technology label clear", async ({
  page,
}) => {
  await page.goto("/");

  const aws = page.locator('.tech-rail img[src="/icons/aws.svg"]').first();
  const certificate = page.getByRole("link", {
    name: "Open LinkedIn certificate · 4",
  });
  await expect(certificate).toHaveAttribute(
    "href",
    "/certificates/certificate-4.png",
  );
  await certificate.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      certificate.locator("img").evaluate((image) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.locator(".tech-section").scrollIntoViewIfNeeded();
  await expect
    .poll(() => aws.evaluate((image) => image.naturalWidth))
    .toBeGreaterThan(0);

  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const label = await page.locator(".tech-section > p").boundingBox();
    const window = await page.locator(".tech-window").boundingBox();
    expect(label).not.toBeNull();
    expect(window).not.toBeNull();
    if (width > 720) {
      expect(label.x + label.width).toBeLessThanOrEqual(window.x);
    } else {
      expect(label.y + label.height).toBeLessThanOrEqual(window.y);
    }
    await expect(page.locator(".tech-window")).toHaveCSS("overflow", "hidden");
    await expect(page.locator(".tech-rail")).toHaveCSS(
      "animation-name",
      "rail-scroll",
    );
  }
});

test("switches languages and preserves the selection after reload", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("combobox", { name: "Language" }).selectOption("pt");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(
    page.getByRole("heading", {
      name: "Construindo sistemas que escalam sem perder contexto.",
    }),
  ).toBeVisible();
  await expect(
    page.getByLabel("Tempo de carreira em programação"),
  ).toContainText("desde TopSoft");
  await page.getByRole("combobox", { name: "Idioma" }).selectOption("es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(
    page.getByRole("heading", {
      name: "Construyendo sistemas que escalan sin perder el contexto.",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Artículo en portugués", { exact: false }).first(),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByRole("combobox", { name: "Idioma" })).toHaveValue(
    "es",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.getByRole("combobox", { name: "Idioma" }).selectOption("en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("maintains contact and footer contrast in both themes", async ({
  page,
}) => {
  await page.goto("/");
  for (const theme of ["light", "dark"]) {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    const contrast = await page.evaluate(() => {
      function rgb(selector, property) {
        return getComputedStyle(document.querySelector(selector))
          [property].match(/\d+/g)
          .slice(0, 3)
          .map(Number);
      }
      function luminance(color) {
        return color
          .map((channel) => {
            const value = channel / 255;
            return value <= 0.04045
              ? value / 12.92
              : ((value + 0.055) / 1.055) ** 2.4;
          })
          .reduce((sum, channel, index) => {
            return sum + channel * [0.2126, 0.7152, 0.0722][index];
          }, 0);
      }
      function ratio(foreground, background) {
        const values = [luminance(foreground), luminance(background)].sort(
          (a, b) => b - a,
        );
        return (values[0] + 0.05) / (values[1] + 0.05);
      }
      const background = rgb(".contact-section", "backgroundColor");
      return [
        ratio(rgb(".contact-inner h2", "color"), background),
        ratio(rgb(".contact-inner .eyebrow", "color"), background),
        ratio(rgb(".contact-actions .button-secondary", "color"), background),
        ratio(
          rgb(".contact-actions .button-primary", "color"),
          rgb(".contact-actions .button-primary", "backgroundColor"),
        ),
        ratio(rgb("footer", "color"), rgb("footer", "backgroundColor")),
      ];
    });
    for (const value of contrast) expect(value).toBeGreaterThanOrEqual(4.5);
  }
});
