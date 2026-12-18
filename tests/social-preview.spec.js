import { expect, test } from "@playwright/test";

test("provides publicly accessible social preview metadata", async ({
  page,
  request,
}) => {
  const origin =
    process.env.PLAYWRIGHT_STATIC === "true"
      ? "https://guimatech.github.io"
      : "https://www.guimaraes-lucas.com.br";

  await page.goto("/");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Lucas Guimarães | Senior Backend Engineer",
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    origin,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    `${origin}/social-card.png`,
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  const image = await request.get("/social-card.png");
  expect(image.ok()).toBe(true);
  expect(image.headers()["content-type"]).toContain("image/png");

  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain("Allow: /");
});
