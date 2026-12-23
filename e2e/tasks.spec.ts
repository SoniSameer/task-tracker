import { test, expect } from "@playwright/test";

test("user can add and delete a task", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel("New task").fill("Learn Kubernetes");
  await page.getByRole("button", { name: "Add" }).click();
  await expect(page.getByRole("listitem")).toContainText("Learn Kubernetes");

  await page.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByRole("listitem")).toHaveCount(0);
});