import { expect, test } from "@playwright/test";

test("renders the portfolio and switches theme", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "Construindo sistemas que escalam sem perder contexto.",
    }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Ativar modo escuro" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("link", { name: "Ver vídeo" }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("link", { name: "Ver vídeo" })).toHaveAttribute(
    "href",
    "https://youtu.be/S7AfmnLxnws?si=gSAYcxepo3MDMA8u",
  );
  await expect(page.getByRole("link", { name: "Ver vídeo" })).toHaveAttribute(
    "target",
    "_blank",
  );
});
