import { expect, test } from "@playwright/test";

test("unfinished /plan draft persists in RAM across soft locale switches with zero browser storage PII", async ({
  page,
}) => {
  await page.goto("/plan?trip=everest-base-camp");

  const datesInput = page.locator('input[name="dates"]');
  const nameInput = page.locator('input[name="name"]');
  const notesInput = page.locator('textarea[name="notes"]');

  await datesInput.fill("October 2027");
  await nameInput.fill("Elena Novak");
  await notesInput.fill("Wir möchten einen Ruhetag in Namche.");

  await page.locator('[data-locale-switcher="header"]').click();
  await page.getByRole("dialog").getByRole("link", { name: "Deutsch" }).click();
  await expect(page).toHaveURL(/\/de\/plan\?trip=everest-base-camp$/u);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");

  await expect(page.locator('input[name="dates"]')).toHaveValue("October 2027");
  await expect(page.locator('input[name="name"]')).toHaveValue("Elena Novak");
  await expect(page.locator('textarea[name="notes"]')).toHaveValue(
    "Wir möchten einen Ruhetag in Namche."
  );

  await page.locator('[data-locale-switcher="header"]').click();
  await page.getByRole("dialog").getByRole("link", { name: "العربية" }).click();
  await expect(page).toHaveURL(/\/ar\/plan\?trip=everest-base-camp$/u);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator('input[name="name"]')).toHaveValue("Elena Novak");

  const leakedPii = await page.evaluate(() => {
    const localValues = Object.values(localStorage).join(" ");
    const sessionValues = Object.values(sessionStorage).join(" ");
    const cookieValues = document.cookie;

    return `${localValues} ${sessionValues} ${cookieValues}`;
  });

  expect(leakedPii).not.toContain("Elena Novak");
  expect(leakedPii).not.toContain("Namche");
  expect(leakedPii).not.toContain("October 2027");
});

test("empty /de/plan submission renders explicit FieldError elements instead of browser native popups", async ({
  page,
}) => {
  await page.goto("/de/plan");
  await page.locator('form button[type="submit"]').click();

  const errors = page.locator('[id$="-error"]');
  await expect(errors.first()).toBeVisible();
  await expect(errors.first()).not.toBeEmpty();
});

test("non-English Step 2 supports English header + UTF-8 notes, format toggle, and UTF-8 mailto length warning", async ({
  page,
}) => {
  await page.goto("/zh/plan?trip=everest-base-camp");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-Hans");

  await page.locator('input[name="dates"]').fill("2027年10月");
  await page.locator('input[name="name"]').fill("王小明");
  await page
    .locator('textarea[name="notes"]')
    .fill("请问十月珠峰大本营需要几天缓冲？");
  await page.locator('form button[type="submit"]').click();

  const draftBody = page.locator("#draft-body");
  await expect(draftBody).toBeVisible();
  await expect(draftBody).toHaveValue(/Hello Frontier Treks,/u);
  await expect(draftBody).toHaveValue(/Everest Base Camp/u);
  await expect(draftBody).toHaveValue(/请问十月珠峰大本营需要几天缓冲？/u);

  const mailtoHref = await page
    .locator('.review-enquiry a[href^="mailto:"]')
    .first()
    .getAttribute("href");

  expect(mailtoHref).toBeTruthy();
  expect(decodeURIComponent(mailtoHref ?? "")).toContain(
    "请问十月珠峰大本营需要几天缓冲？"
  );

  // Switch between English operational header and local language format.
  const localToggle = page.locator('[data-draft-format="local"]');
  const englishToggle = page.locator('[data-draft-format="english-header"]');
  await expect(englishToggle).toHaveAttribute("aria-pressed", "true");
  await localToggle.click();
  await expect(localToggle).toHaveAttribute("aria-pressed", "true");
  await expect(draftBody).not.toHaveValue(/Hello Frontier Treks,/u);
  await expect(draftBody).toHaveValue(/Frontier Treks 团队您好：/u);
  await expect(draftBody).toHaveValue(/请问十月珠峰大本营需要几天缓冲？/u);

  // Long non-Latin draft triggers the UTF-8 mailto length warning.
  const longText =
    "我们计划秋季前往珠峰大本营徒步，请提供行程与详细报价。".repeat(12);

  await draftBody.fill(longText);
  await expect(page.locator(".draft-warning")).toBeVisible();
});
