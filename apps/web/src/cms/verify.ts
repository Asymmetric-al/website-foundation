import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import process from "node:process";

interface RequestOptions {
  body?: string;
  cookie?: string;
  method?: "DELETE" | "GET" | "PATCH" | "POST";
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
  { body, cookie, method = "GET" }: RequestOptions = {}
) => {
  const headers = new Headers();

  if (cookie !== undefined) {
    headers.set("Cookie", cookie);
  }

  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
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

const cookie = login.headers
  .getSetCookie()
  .find((value) => value.startsWith("payload-token="))
  ?.split(";", 1)[0];

assert.ok(
  cookie !== undefined && cookie !== "",
  "Payload login did not issue a session cookie."
);

const slug = `editorial-proof-${randomUUID()}`;
const draftTitle = `First draft ${slug}`;
const publishedTitle = `Published revision ${slug}`;
const laterDraftTitle = `New draft ${slug}`;
const publicPath = `/pages/${slug}`;
const previewPath = `/preview/${slug}`;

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

const createdDraft = await requestOK("/api/pages?draft=true", {
  cookie,
  body: JSON.stringify({
    _status: "draft",
    body,
    isFixture: CMS_VERIFY_CANONICAL_ORIGIN === undefined,
    slug,
    summary: "Local workflow proof",
    title: draftTitle,
  }),
  method: "POST",
});

const created: unknown = await createdDraft.json();

assert.ok(
  isDraftResponse(created),
  "Payload did not return an ID for the draft."
);

const { id } = created.doc;
const apiPath = `/api/pages/${id}`;

try {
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

  const adminPage = await requestOK(`/admin/collections/pages/${id}`, {
    cookie,
  });

  const adminHTML = await adminPage.text();

  assert.ok(
    adminHTML.includes(`href="${previewPath}"`),
    "The editor should show a direct preview link."
  );

  await requestOK(apiPath, {
    cookie,
    body: JSON.stringify({ _status: "published", title: publishedTitle }),
    method: "PATCH",
  });
  const publishedPage = await requestOK(publicPath);
  const publishedHTML = await publishedPage.text();

  assert.ok(publishedHTML.includes(publishedTitle));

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

  await requestOK(`${apiPath}?draft=true`, {
    cookie,
    body: JSON.stringify({ _status: "draft", title: laterDraftTitle }),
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

  const publicAPI = await requestOK(apiPath);
  const publicDocument = await publicAPI.text();

  assert.ok(
    publicDocument.includes(publishedTitle) &&
      !publicDocument.includes(laterDraftTitle)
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
  assert.equal(
    anonymousVersions.status,
    403,
    "Anonymous version listing should be denied."
  );
} finally {
  await requestOK(apiPath, { cookie, method: "DELETE" });
}

process.stdout.write(
  "Verified draft creation, editor-only preview, publishing, and isolation of a newer draft.\n"
);
