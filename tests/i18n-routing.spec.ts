import { expect, test } from "@playwright/test";

test("English remains default at unprefixed URLs despite Accept-Language and cookies", async ({
  request,
  isMobile,
}) => {
  test.skip(isMobile, "HTTP routing checks are viewport-independent.");

  const root = await request.get("/", {
    headers: {
      "Accept-Language": "ar,de;q=0.9,zh-CN;q=0.8",
      Cookie: "NEXT_LOCALE=de",
    },
    maxRedirects: 0,
  });

  expect(root.status()).toBe(200);
  expect(root.headers()["set-cookie"]).toBeUndefined();
  expect(root.headers().link ?? "").not.toContain("hreflang");
  expect(root.headers().link ?? "").not.toContain("alternate");
  const rootHtml = await root.text();
  expect(rootHtml).toMatch(/<html[^>]*lang="en"/u);
  expect(rootHtml).toMatch(/<html[^>]*dir="ltr"/u);

  const explicitEn = await request.get("/en/trips", { maxRedirects: 0 });
  expect(explicitEn.status()).toBe(307);
  expect(explicitEn.headers().location).toBe("/trips");

  const legacyRedirect = await request.get("/treking.html", {
    maxRedirects: 0,
  });

  expect(legacyRedirect.status()).toBe(308);
  expect(legacyRedirect.headers().location).toBe("/trips?activity=Trekking");
});

test("explicit locale routes serve matching lang, dir, and localized 404 pages", async ({
  request,
  isMobile,
}) => {
  test.skip(isMobile, "HTTP routing checks are viewport-independent.");

  const cases = [
    ["/zh", 'lang="zh-Hans"', 'dir="ltr"', "页面未找到"],
    ["/de", 'lang="de"', 'dir="ltr"', "Seite nicht gefunden"],
    ["/pt", 'lang="pt-BR"', 'dir="ltr"', "Página não encontrada"],
    ["/ru", 'lang="ru"', 'dir="ltr"', "Страница не найдена"],
    ["/ar", 'lang="ar"', 'dir="rtl"', "الصفحة غير موجودة"],
  ] as const;

  await Array.fromAsync(
    cases,
    async ([prefix, langAttr, dirAttr, notFoundHeading]) => {
      const home = await request.get(prefix, { maxRedirects: 0 });
      expect(home.status(), prefix).toBe(200);
      expect(home.headers()["set-cookie"], prefix).toBeUndefined();
      const homeHtml = await home.text();
      expect(homeHtml, prefix).toContain(langAttr);
      expect(homeHtml, prefix).toContain(dirAttr);

      const missing = await request.get(`${prefix}/definitely-missing-route`, {
        maxRedirects: 0,
      });

      expect(missing.status(), `${prefix} 404`).toBe(404);
      const missingHtml = await missing.text();
      expect(missingHtml, `${prefix} 404`).toContain(notFoundHeading);
      expect(missingHtml, `${prefix} 404`).toContain("noindex");
    }
  );

  const unsupported = await request.get("/xx/trips", { maxRedirects: 0 });
  expect(unsupported.status()).toBe(404);
  const unsupportedHtml = await unsupported.text();
  expect(unsupportedHtml).toContain("Page not found");
});
