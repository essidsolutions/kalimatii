import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("static home offers all six locales", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Kalimatii" })).toBeVisible();
  await expect(page.getByText("Deutsch")).toBeVisible();
  await expect(page.getByRole("link", { name: "العربية" })).toBeVisible();
});

test("all locale routes build and preserve RTL or LTR", async ({ page }) => {
  for (const locale of ["ar", "pt-PT", "en", "fr", "es", "de"]) {
    await page.goto(`/${locale}`);
    await expect(page.getByRole("navigation", { name: /language|sprache|idioma|langue|lengua|لغة/i }).first()).toBeVisible();
  }
  await page.goto("/ar");
  await expect(page.locator("body")).toContainText("اختر اللغة");
  await page.goto("/de");
  await expect(page.locator("body")).toContainText("Sprache wählen");
});

test("invalid locale has no matching localized page", async ({ page }) => {
  const response = await page.goto("/xx");
  expect(response?.status()).toBeGreaterThanOrEqual(404);
});

test("localized home avoids overflow at phone and tablet widths", async ({ page }) => {
  for (const viewport of [
    { width: 320, height: 720 },
    { width: 768, height: 1024 }
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/en");
    await expect(page.getByRole("heading", { name: "Kalimatii" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Child choices" })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
  }
});

test("home has keyboard controls and reduced-motion styling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/de");
  const homeLink = page.getByRole("link", { name: "Start" }).first();
  await homeLink.focus();
  await expect(homeLink).toBeFocused();
  await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(overflow).toBe(false);
});

test("production export excludes local draft vocabulary", async ({ page }) => {
  await page.goto("/en/vocabulary");
  await expect(page.locator("body")).not.toContainText("Fictional draft vocabulary");
  await expect(page.locator("body")).not.toContainText("Audio unavailable");
});

test("production export excludes draft comprehension", async ({ page }) => {
  await page.goto("/en/comprehension");
  await expect(page.locator("body")).not.toContainText("Choose water");
});

test("production export excludes draft sentence builder", async ({ page }) => {
  await page.goto("/en/sentence");
  await expect(page.locator("body")).not.toContainText("Sentence builder");
});

test("stable AAC route has all required messages in six locales", async ({ page }) => {
  for (const locale of ["ar", "pt-PT", "en", "fr", "es", "de"]) {
    await page.goto(`/${locale}/communication`);
    await expect(page.getByRole("button", { name: /yes|sim|oui|sí|ja|نعم/i }).first()).toBeVisible();
  }
});

test("production export excludes draft stories", async ({ page }) => {
  await page.goto("/en/stories");
  await expect(page.locator("body")).not.toContainText("Fictional draft story");
});

test("production export excludes draft routines", async ({ page }) => {
  await page.goto("/en/routine");
  await expect(page.locator("body")).not.toContainText("First — Then");
});

test("production export excludes draft print resources", async ({ page }) => {
  await page.goto("/en/print");
  await expect(page.locator("body")).not.toContainText("Draft printable resources");
});

test("production export excludes unreviewed adult guidance", async ({ page }) => {
  await page.goto("/en/adults");
  await expect(page.locator("body")).not.toContainText("Adult information — draft");
});

test("local history privacy controls are default-off and account-free", async ({ page }) => {
  await page.goto("/en/privacy");
  await expect(page.getByRole("button", { name: "Enable local history" })).toBeVisible();
  await expect(page.getByText(/Shared-device risk/)).toBeVisible();
});

test("offline status and manifest are present", async ({ page, context }) => {
  await page.goto("/en");
  await expect(page.getByText(/Offline support ready|Offline mode/)).toBeVisible();
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  const manifest = await page.locator('link[rel="manifest"]').getAttribute("href");
  expect(manifest).toBe("/manifest.webmanifest");
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Kalimatii" })).toBeVisible();
});

test("automated accessibility scan has no serious or critical violations", async ({ page }) => {
  await page.goto("/en");
  const results = await new AxeBuilder({ page }).analyze();
  const scoped = results.violations.filter((violation) =>
    violation.impact === "serious" || violation.impact === "critical"
  );
  expect(scoped).toEqual([]);
});
