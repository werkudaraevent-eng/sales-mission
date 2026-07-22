import { expect, test } from "@playwright/test";

test("login page renders Microsoft sign-in entry point", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Sign in to continue" })).toBeVisible();
});

test("login form exposes Microsoft OAuth action", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("button", { name: "Continue with Microsoft" })).toBeVisible();
});

