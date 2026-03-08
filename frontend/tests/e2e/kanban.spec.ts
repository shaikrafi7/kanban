import { test, expect } from "@playwright/test";

test.describe("Kanban Board", () => {
  test("loads with dummy data visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Kanban Board" })).toBeVisible();
    await expect(page.getByText("Backlog")).toBeVisible();
    await expect(page.getByText("To Do")).toBeVisible();
    await expect(page.getByText("Research competitors")).toBeVisible();
  });

  test("adds a card to a column", async ({ page }) => {
    await page.goto("/");
    const firstColumn = page.getByTestId("column-col-1");
    await firstColumn.getByText("Add card").click();
    await firstColumn.getByPlaceholder("Card title").fill("E2E test card");
    await firstColumn.getByRole("button", { name: "Add" }).click();
    await expect(page.getByText("E2E test card")).toBeVisible();
  });

  test("deletes a card", async ({ page }) => {
    await page.goto("/");
    const card = page.getByText("Research competitors");
    await expect(card).toBeVisible();
    await page.getByLabel("Delete card").first().click();
    await expect(card).not.toBeVisible();
  });

  test("renames a column", async ({ page }) => {
    await page.goto("/");
    await page.getByText("Backlog").click();
    const input = page.getByTestId("column-title-input");
    await input.fill("Renamed Column");
    await input.blur();
    await expect(page.getByText("Renamed Column")).toBeVisible();
  });

  test("drags a card from one column to another", async ({ page }) => {
    await page.goto("/");
    const card = page.getByText("Research competitors");
    const toDoColumn = page.getByTestId("column-col-2");

    await card.dragTo(toDoColumn, { steps: 20 });

    await expect(toDoColumn.getByText("Research competitors")).toBeVisible({ timeout: 10000 });
  });
});
