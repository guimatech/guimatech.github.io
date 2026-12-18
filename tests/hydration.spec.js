import { expect, test } from "@playwright/test";

test("hydrates when a browser extension adds attributes to body", async ({
  page,
}) => {
  const hydrationErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error" && /hydrat/i.test(message.text())) {
      hydrationErrors.push(message.text());
    }
  });
  await page.route("/", async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    await route.fulfill({
      response,
      body: html.replace(
        "<body",
        '<body data-new-gr-c-s-check-loaded="9.101.0" data-gr-ext-installed=""',
      ),
    });
  });

  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(hydrationErrors).toEqual([]);
});
