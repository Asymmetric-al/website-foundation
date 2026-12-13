import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import process from "node:process";

interface RequestOptions {
  body?: string;
  cookie?: string;
  extraHeaders?: Record<string, string>;
  method?: "DELETE" | "GET" | "PATCH" | "POST";
  origin?: string | null;
}

interface DraftResponse {
  doc: { id: number };
}

const isDraftResponse = (value: unknown): value is DraftResponse => {
  if (typeof value !== "object" || value === null || !("doc" in value)) {
    return false;
  }

  const { doc } = value;

  return (
    typeof doc === "object" &&
    doc !== null &&
    "id" in doc &&
    typeof doc.id === "number"
  );
};

const {
  CMS_VERIFY_BOOTSTRAP,
  CMS_VERIFY_CANONICAL_ORIGIN,
  CMS_VERIFY_ORIGIN,
  CMS_VERIFY_EMAIL,
  CMS_VERIFY_PASSWORD,
} = process.env;

const appURL = new URL(CMS_VERIFY_ORIGIN ?? "http://127.0.0.1:3000");

assert.ok(
  appURL.protocol === "http:" &&
    ["127.0.0.1", "localhost", "[::1]"].includes(appURL.hostname),
  "Use a loopback HTTP origin for CMS_VERIFY_ORIGIN."
);

const request = async (
  path: string,
  { body, cookie, extraHeaders, method = "GET", origin }: RequestOptions = {}
) => {
  const headers = new Headers();

  if (cookie !== undefined) {
    headers.set("Cookie", cookie);

    const requestOrigin =
      origin === undefined ? CMS_VERIFY_CANONICAL_ORIGIN : origin;

    if (requestOrigin !== undefined && requestOrigin !== null) {
      headers.set("Origin", requestOrigin);
    }
  }

  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (extraHeaders !== undefined) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      headers.set(key, value);
    }
  }

  return await fetch(new URL(path, appURL), {
    body,
    headers,
    method,
    redirect: "manual",
  });
};

const requestOK = async (path: string, options?: RequestOptions) => {
  const response = await request(path, options);

  assert.ok(
    response.ok,
    `${new URL(response.url).pathname} returned HTTP ${response.status}`
  );

  return response;
};

const bootstrap = CMS_VERIFY_BOOTSTRAP === "1";

const email = bootstrap
  ? `review-${randomUUID()}@example.test`
  : CMS_VERIFY_EMAIL;

const password = bootstrap
  ? randomBytes(24).toString("hex")
  : CMS_VERIFY_PASSWORD;

assert.ok(
  email !== undefined && password !== undefined,
  "Set the credentials of a local editor."
);

if (bootstrap) {
  await requestOK("/api/users/first-register", {
    body: JSON.stringify({ email, password }),
    method: "POST",
  });
}

const login = await requestOK("/api/users/login", {
  body: JSON.stringify({ email, password }),
  method: "POST",
});

const setCookieHeader = login.headers
  .getSetCookie()
  .find((value) => value.startsWith("payload-token="));

const cookie = setCookieHeader?.split(";", 1)[0];

assert.ok(
  cookie !== undefined && cookie !== "",
  "Payload login did not issue a session cookie."
);

if (CMS_VERIFY_CANONICAL_ORIGIN !== undefined) {
  assert.match(
    setCookieHeader ?? "",
    /;\s*Secure\b/iu,
    "HTTPS deployment must issue Secure Payload auth cookies."
  );
  assert.match(
    setCookieHeader ?? "",
    /;\s*SameSite=Lax\b/iu,
    "Payload auth cookie must include SameSite=Lax."
  );
}

const slug = `editorial-proof-${randomUUID()}`;
const draftTitle = `First draft ${slug}`;
const publishedTitle = `Published revision ${slug}`;
const laterDraftTitle = `New draft ${slug}`;
const publicPath = `/pages/${slug}`;
const previewPath = `/preview/${slug}`;
const relatedSlug = `reading-${randomUUID()}`;
const relatedTitle = `Published reading ${relatedSlug}`;
const privateTitle = `Unpublished reading ${randomUUID()}`;
const relatedHref = `href="/pages/${relatedSlug}"`;
const illustrationAlt = `Boudha stupa ${slug}`;
const revisedAlt = `Langtang Valley ${slug}`;

const body = {
  root: {
    children: [
      {
        children: [
          {
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: "Local workflow proof",
            type: "text",
            version: 1,
          },
        ],
        direction: "ltr",
        format: "",
        indent: 0,
        textFormat: 0,
        textStyle: "",
        type: "paragraph",
        version: 1,
      },
    ],
    direction: "ltr",
    format: "",
    indent: 0,
    type: "root",
    version: 1,
  },
};

const invalidPage = await request("/api/pages", {
  cookie,
  body: JSON.stringify({
    _status: "published",
    body,
    isFixture: true,
    slug: "Invalid Slug",
    summary: "Local workflow proof",
    title: draftTitle,
  }),
  method: "POST",
});

assert.equal(invalidPage.status, 400, "The editor must reject invalid slugs.");

const createDraft = async (
  pageSlug: string,
  title: string,
  isFixture: boolean
) => {
  const response = await requestOK("/api/pages?draft=true", {
    cookie,
    body: JSON.stringify({
      _status: "draft",
      body,
      isFixture,
      slug: pageSlug,
      summary: "Local workflow proof",
      title,
    }),
    method: "POST",
  });

  const created: unknown = await response.json();
  assert.ok(
    isDraftResponse(created),
    "Payload did not return an ID for the draft."
  );

  return created.doc.id;
};

const assertImage = (html: string, key: string, alt: string) => {
  const images = html.match(/<img\b[^>]*>/gu) ?? [];
  assert.ok(
    images.some(
      (tag) =>
        tag.includes(`alt="${alt}"`) &&
        tag.replaceAll("%2F", "/").includes(`/images/${key}.webp`)
    ),
    `Expected the ${key} illustration with its saved alt text.`
  );
};

const id = await createDraft(
  slug,
  draftTitle,
  CMS_VERIFY_CANONICAL_ORIGIN === undefined
);

const apiPath = `/api/pages/${id}`;

let relatedPath: string | undefined;

const rejectMedia = async (invalid: {
  illustration: string;
  illustrationAlt?: string;
}) => {
  const rejected = await request(apiPath, {
    cookie,
    body: JSON.stringify({ _status: "published", ...invalid }),
    method: "PATCH",
  });

  assert.equal(
    rejected.status,
    400,
    "Invalid artwork should block publication."
  );
  assert.match(await rejected.text(), /illustration/iu);
};

try {
  const duplicateDraftSlug = await request("/api/pages?draft=true", {
    cookie,
    body: JSON.stringify({
      _status: "draft",
      body,
      isFixture: true,
      slug,
      summary: "Duplicate draft slug check",
      title: `Duplicate ${slug}`,
    }),
    method: "POST",
  });

  assert.equal(
    duplicateDraftSlug.status,
    400,
    "Native slug field must reject duplicate draft slugs."
  );

  const relatedID = await createDraft(relatedSlug, privateTitle, false);
  relatedPath = `/api/pages/${relatedID}`;
  const media = { illustration: "boudha", illustrationAlt };

  await rejectMedia({
    ...media,
    illustration: "https://example.test/unknown.webp",
  });
  await rejectMedia({ ...media, illustrationAlt: "   " });
  await rejectMedia({ illustration: "boudha" });

  await requestOK(`${apiPath}?draft=true`, {
    cookie,
    body: JSON.stringify({
      _status: "draft",
      ...media,
      relatedReading: relatedID,
    }),
    method: "PATCH",
  });

  const draftPublicPage = await request(publicPath);
  const anonymousPreview = await request(previewPath);

  assert.equal(
    draftPublicPage.status,
    404,
    "A draft-only page should be absent publicly."
  );
  assert.equal(
    anonymousPreview.status,
    404,
    "Anonymous preview should be absent."
  );

  const draftPreview = await requestOK(previewPath, { cookie });
  const draftHTML = await draftPreview.text();

  assert.match(draftPreview.headers.get("X-Robots-Tag") ?? "", /noindex/u);
  assert.ok(
    draftHTML.includes(draftTitle),
    "The signed-in preview should show the first draft."
  );
  assertImage(draftHTML, "boudha", illustrationAlt);
  assert.ok(
    !draftHTML.includes(privateTitle) && !draftHTML.includes(relatedHref)
  );

  const adminPage = await requestOK(`/admin/collections/pages/${id}`, {
    cookie,
  });

  assert.equal(adminPage.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(adminPage.headers.get("X-Frame-Options"), "DENY");
  assert.match(
    adminPage.headers.get("Content-Security-Policy") ?? "",
    /frame-ancestors 'none'/u
  );
  assert.match(
    adminPage.headers.get("Content-Security-Policy") ?? "",
    /object-src 'none'/u
  );

  const adminHTML = await adminPage.text();

  assert.ok(
    adminHTML.includes(`href="${previewPath}"`),
    "The editor should show a direct preview link."
  );

  await requestOK(relatedPath, {
    cookie,
    body: JSON.stringify({ _status: "published", title: relatedTitle }),
    method: "PATCH",
  });
  await requestOK(apiPath, {
    cookie,
    body: JSON.stringify({
      _status: "published",
      title: publishedTitle,
      ...media,
      relatedReading: relatedID,
    }),
    method: "PATCH",
  });
  const publishedPage = await requestOK(publicPath);
  const publishedHTML = await publishedPage.text();

  assert.ok(publishedHTML.includes(publishedTitle));
  assertImage(publishedHTML, "boudha", illustrationAlt);
  assert.ok(
    publishedHTML.includes(relatedHref) && publishedHTML.includes(relatedTitle)
  );

  if (CMS_VERIFY_CANONICAL_ORIGIN !== undefined) {
    const canonical = new URL(publicPath, CMS_VERIFY_CANONICAL_ORIGIN).href;

    assert.equal(publishedPage.headers.get("X-Robots-Tag"), null);
    assert.ok(publishedHTML.includes(`rel="canonical" href="${canonical}"`));

    const jsonLd =
      /<script type="application\/ld\+json">(?<schema>[^<]+)<\/script>/u.exec(
        publishedHTML
      )?.groups?.schema;

    assert.ok(jsonLd !== undefined);
    assert.deepEqual(JSON.parse(jsonLd), {
      "@context": "https://schema.org",
      "@type": "WebPage",
      url: canonical,
      name: publishedTitle,
      description: "Local workflow proof",
    });

    const sitemap = await requestOK("/sitemap.xml");
    const sitemapText = await sitemap.text();
    const robots = await requestOK("/robots.txt");
    const robotsText = await robots.text();
    const seededFixture = await request("/pages/foundation");

    assert.ok(sitemapText.includes(`<loc>${canonical}</loc>`));
    assert.ok(!sitemapText.includes("/pages/foundation"));
    assert.ok(
      robotsText.includes(`Sitemap: ${CMS_VERIFY_CANONICAL_ORIGIN}/sitemap.xml`)
    );
    assert.equal(seededFixture.status, 404);
  }

  await requestOK(`${relatedPath}?draft=true`, {
    cookie,
    body: JSON.stringify({ _status: "draft", title: privateTitle }),
    method: "PATCH",
  });

  const revision = {
    title: laterDraftTitle,
    illustration: "langtang",
    illustrationAlt: revisedAlt,
  };

  await requestOK(`${apiPath}?draft=true`, {
    cookie,
    body: JSON.stringify({ _status: "draft", ...revision }),
    method: "PATCH",
  });
  const publicAfterDraft = await requestOK(publicPath, { cookie });
  const publicHTML = await publicAfterDraft.text();
  const previewAfterDraft = await requestOK(previewPath, { cookie });
  const previewHTML = await previewAfterDraft.text();

  assert.ok(
    publicHTML.includes(publishedTitle) && !publicHTML.includes(laterDraftTitle)
  );
  assert.ok(previewHTML.includes(laterDraftTitle));
  assertImage(publicHTML, "boudha", illustrationAlt);
  assert.ok(!publicHTML.includes(revisedAlt));
  assertImage(previewHTML, "langtang", revisedAlt);

  for (const html of [publicHTML, previewHTML]) {
    assert.ok(html.includes(relatedHref) && html.includes(relatedTitle));
    assert.ok(
      !html.includes(privateTitle),
      "A related draft title must stay private."
    );
  }

  const publicAPI = await requestOK(apiPath);
  const publicDocument = await publicAPI.text();

  assert.ok(
    publicDocument.includes(publishedTitle) &&
      !publicDocument.includes(laterDraftTitle) &&
      !publicDocument.includes(privateTitle) &&
      !publicDocument.includes(revisedAlt)
  );
  assert.ok(
    !publicDocument.includes('"createdBy"') &&
      !publicDocument.includes('"updatedBy"'),
    "Anonymous REST page reads must not expose editor authorship IDs."
  );

  const authorshipFilter = await request(
    "/api/pages?where[createdBy.value][equals]=1"
  );

  assert.equal(
    authorshipFilter.status,
    400,
    "Anonymous REST queries must not filter on private authorship fields."
  );

  const anonymousDraft = await request(`${apiPath}?draft=true`);

  const anonymousVersions = await request(
    `/api/pages/versions?where[parent][equals]=${id}`
  );

  assert.equal(
    anonymousDraft.status,
    403,
    "Anonymous REST draft read should be denied."
  );

  const methodOverrideDraft = await request(apiPath, {
    body: JSON.stringify({ draft: true }),
    extraHeaders: { "X-HTTP-Method-Override": "GET" },
    method: "POST",
  });

  assert.equal(
    methodOverrideDraft.status,
    403,
    "Method-override draft read must be denied anonymously."
  );

  assert.equal(
    anonymousVersions.status,
    403,
    "Anonymous version listing should be denied."
  );

  if (CMS_VERIFY_CANONICAL_ORIGIN !== undefined) {
    const crossOriginPatch = await request(apiPath, {
      body: JSON.stringify({ title: "Cross-site attempt" }),
      cookie,
      method: "PATCH",
      origin: "https://untrusted.example",
    });

    assert.equal(
      crossOriginPatch.status,
      403,
      "Cross-origin authenticated mutation must be rejected by CSRF allowlist."
    );
  }

  const unsafeLinkBody = {
    root: {
      children: [
        {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: "normal",
                  style: "",
                  text: "Unsafe link",
                  type: "text",
                  version: 1,
                },
              ],
              direction: "ltr",
              fields: {
                linkType: "custom",
                newTab: false,
                url: "data:text/html,<script>alert(1)</script>",
              },
              format: "",
              indent: 0,
              type: "link",
              version: 3,
            },
          ],
          direction: "ltr",
          format: "",
          indent: 0,
          textFormat: 0,
          textStyle: "",
          type: "paragraph",
          version: 1,
        },
      ],
      direction: "ltr",
      format: "",
      indent: 0,
      type: "root",
      version: 1,
    },
  };

  const unsafeLinkResponse = await request(apiPath, {
    body: JSON.stringify({ _status: "published", body: unsafeLinkBody }),
    cookie,
    method: "PATCH",
  });

  assert.equal(
    unsafeLinkResponse.status,
    400,
    "Unsafe data: URI links in Lexical rich text must be rejected."
  );

  const backslashProtocolRelativeBody = {
    root: {
      children: [
        {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: "normal",
                  style: "",
                  text: "Backslash link",
                  type: "text",
                  version: 1,
                },
              ],
              direction: "ltr",
              fields: {
                linkType: "custom",
                newTab: false,
                url: "/\\evil.example",
              },
              format: "",
              indent: 0,
              type: "link",
              version: 3,
            },
          ],
          direction: "ltr",
          format: "",
          indent: 0,
          textFormat: 0,
          textStyle: "",
          type: "paragraph",
          version: 1,
        },
      ],
      direction: "ltr",
      format: "",
      indent: 0,
      type: "root",
      version: 1,
    },
  };

  const backslashLinkResponse = await request(apiPath, {
    body: JSON.stringify({
      _status: "published",
      body: backslashProtocolRelativeBody,
    }),
    cookie,
    method: "PATCH",
  });

  assert.equal(
    backslashLinkResponse.status,
    400,
    "Protocol-relative /\\ URLs in Lexical rich text must be rejected."
  );

  const uploadInjectionBody = {
    root: {
      children: [
        {
          fields: null,
          format: "",
          id: "injected-upload",
          relationTo: "pages",
          type: "upload",
          value: {
            filename: "InjectedPayloadUpload",
            mimeType: "text/plain",
            url: ["javascript", "alert(1)"].join(":"),
          },
          version: 3,
        },
      ],
      direction: "ltr",
      format: "",
      indent: 0,
      type: "root",
      version: 1,
    },
  };

  await requestOK(`${apiPath}?draft=true`, {
    body: JSON.stringify({ _status: "draft", body: uploadInjectionBody }),
    cookie,
    method: "PATCH",
  });

  const injectedPreview = await requestOK(previewPath, { cookie });
  const injectedPreviewHTML = await injectedPreview.text();
  const scriptScheme = ["javascript", ""].join(":");

  assert.ok(
    !injectedPreviewHTML.includes("InjectedPayloadUpload") &&
      !injectedPreviewHTML.includes(scriptScheme),
    "Disabled Lexical upload nodes must not render unvalidated links."
  );

  const queryLinkBody = {
    root: {
      children: [
        {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: "normal",
                  style: "",
                  text: "About with query",
                  type: "text",
                  version: 1,
                },
              ],
              direction: "ltr",
              fields: {
                linkType: "custom",
                newTab: false,
                url: "/pages/about?q=a+b",
              },
              format: "",
              id: "link-resave-proof",
              indent: 0,
              type: "link",
              version: 3,
            },
          ],
          direction: "ltr",
          format: "",
          indent: 0,
          textFormat: 0,
          textStyle: "",
          type: "paragraph",
          version: 1,
        },
      ],
      direction: "ltr",
      format: "",
      indent: 0,
      type: "root",
      version: 1,
    },
  };

  await requestOK(`${apiPath}?draft=true`, {
    body: JSON.stringify({ _status: "draft", body: queryLinkBody }),
    cookie,
    method: "PATCH",
  });
  await requestOK(apiPath, {
    body: JSON.stringify({
      _status: "published",
      body: queryLinkBody,
      ...revision,
    }),
    cookie,
    method: "PATCH",
  });
  const revised = await requestOK(publicPath);
  const revisedHTML = await revised.text();
  assert.ok(revisedHTML.includes(laterDraftTitle));
  assertImage(revisedHTML, "langtang", revisedAlt);
  assert.ok(revisedHTML.includes(relatedHref));
  assert.ok(
    revisedHTML.includes('href="/pages/about?q=a+b"') &&
      !revisedHTML.includes("%2Fpages%2Fabout"),
    "Relative Lexical links with query strings must survive re-save intact."
  );

  await requestOK(relatedPath, {
    cookie,
    body: JSON.stringify({ _status: "published", isFixture: true }),
    method: "PATCH",
  });

  const checkFixture = async (path: string) => {
    const response = await requestOK(path, { cookie });
    const html = await response.text();
    assert.ok(
      !html.includes(relatedHref) &&
        !html.includes(relatedTitle) &&
        !html.includes(privateTitle),
      "A fixture must never appear as related reading."
    );
  };

  await Promise.all([checkFixture(publicPath), checkFixture(previewPath)]);
} finally {
  try {
    await requestOK(apiPath, { cookie, method: "DELETE" });
  } finally {
    if (relatedPath !== undefined) {
      await requestOK(relatedPath, { cookie, method: "DELETE" });
    }
  }
}

process.stdout.write(
  "Verified draft creation, editor-only preview, publishing, and isolation of a newer draft.\n"
);
