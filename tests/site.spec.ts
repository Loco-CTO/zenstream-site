import { test, expect } from "@playwright/test";
import { locales, localPath } from "../src/i18n/config";
for (const lang of locales) {
  test(lang + " published tag before manifest refresh", async ({ page }) => {
    const product = localPath("/download/android", lang);
    await page.goto(product + "#v999.0.0");
    const fallback = page.locator("#pending-release a");
    await expect(fallback).toBeVisible();
    await expect(fallback).toHaveAttribute(
      "href",
      "https://github.com/Loco-CTO/zenstream-mobile/releases/tag/v999.0.0",
    );
    await expect(page.locator(".package:visible")).toHaveCount(0);
    await page.goto(product + "#v1.12.1");
    await expect(fallback).toBeHidden();
    await expect(page.locator(".package:visible a.btn")).toHaveAttribute(
      "href",
      /\/v1\.12\.1\/zenstream-mobile-v1\.12\.1\.apk$/,
    );
    await page.goto(product + "#https://example.invalid");
    await expect(fallback).toBeHidden();
  });
  test(lang + " navigation, search and downloads", async ({ page }) => {
    const path = (url: string) => localPath(url, lang);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const layout = async () => {
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBeTruthy();
    };
    await page.goto(path("/"));
    await layout();
    const nav = (url: string) =>
      page.locator('header nav a[href="' + path(url) + '"]');
    await nav("/download").click();
    await layout();
    await page
      .locator('main a[href="' + path("/download/android") + '"]')
      .first()
      .click();
    await layout();
    const apk = page.locator("main a.btn:visible").first();
    await expect(apk).toHaveAttribute(
      "href",
      /^https:\/\/github\.com\/.*\/releases\/download\/.*\.apk$/i,
    );
    const latest = await apk.getAttribute("href");
    await page.locator("#versions summary").click();
    await page.locator("#versions a[data-tag]:visible").nth(1).click();
    await expect(apk).not.toHaveAttribute("href", latest!);
    await nav("/docs").click();
    await page.waitForLoadState("load");
    await layout();
    await page.keyboard.press("Control+k");
    await expect(page.locator("#site-search")).toBeVisible();
    await page.locator("#site-search input").fill("Docker Compose");
    await page
      .locator('#matches a[href="' + path("/docs/docker") + '"]')
      .first()
      .click();
    await expect(page.locator("main article")).toBeVisible();
    await layout();
    expect(errors).toEqual([]);
  });
  test(lang + " guide language switch", async ({ page }) => {
    const other = lang === "ja" ? "en" : "ja";
    const guide = "/docs/docker";
    await page.goto(localPath(guide, lang));
    const hash = await page.locator("article h2").first().getAttribute("id");
    await page.evaluate((id) => {
      location.hash = id!;
    }, hash);
    await page.locator(".globe").click();
    await page.locator('#languages [data-language="' + other + '"]').click();
    await expect(page).toHaveURL(
      new RegExp(localPath(guide, other) + "/?#" + hash + "$"),
    );
    await expect(page.locator("main time")).toHaveAttribute(
      "datetime",
      /^\d{4}-\d{2}-\d{2}$/,
    );
    await expect(page.locator("article h2").first()).toBeInViewport();
  });
}
