"use strict";
const { test, expect } = require("@playwright/test");
test.beforeEach(async ({ page }) => { await page.goto("/"); });

test("service search filters categories and shows explanatory details", async ({ page }) => {
  await page.getByLabel("Caută un serviciu public").fill("pașaport");
  await page.getByRole("button", { name: "Caută" }).click();
  await expect(page.locator("#servicii")).toContainText("1 serviciu găsit");
  await expect(page.locator("#servicii")).toContainText("Pașaport");
  await expect(page.locator("#servicii")).not.toContainText("Carte de Identitate");
  await page.getByRole("button", { name: /Pașaport/ }).click();
  await expect(page.getByRole("region", { name: "Detalii pentru Pașaport" })).toContainText("Concept demonstrativ");
});

test("popular search applies a query and no-results recovery restores all services", async ({ page }) => {
  await page.getByRole("button", { name: "Plată taxe" }).click();
  await expect(page.locator("#servicii")).toContainText("Taxe și Impozite");
  await page.getByLabel("Caută un serviciu public").fill("un serviciu inexistent");
  await page.getByRole("button", { name: "Caută" }).click();
  await expect(page.locator("#servicii")).toContainText("Nu am găsit un serviciu");
  await page.getByRole("button", { name: "Arată toate serviciile" }).click();
  await expect(page.locator("#servicii")).toContainText("6 servicii disponibile");
});

test("service details can be closed and do not imply a real transaction", async ({ page }) => {
  await page.getByRole("button", { name: /Carte de Identitate/ }).click();
  await expect(page.getByRole("region", { name: "Detalii pentru Carte de Identitate" })).toBeVisible();
  await expect(page.locator("#servicii")).toContainText("Nu trimite cereri");
  await page.getByRole("button", { name: "Închide detaliile" }).click();
  await expect(page.getByRole("region", { name: "Detalii pentru Carte de Identitate" })).toHaveCount(0);
});
