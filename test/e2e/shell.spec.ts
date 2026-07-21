import { expect, test } from "@playwright/test";

test("dashboard shell renders mission workspace", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Good morning, Arif." })).toBeVisible();
  await expect(page.getByText("Upcoming missions")).toBeVisible();
});