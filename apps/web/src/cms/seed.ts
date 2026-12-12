import { getPayload } from "payload";

import type { Page } from "../payload-types";
import config from "../payload.config";

// Lexical requires a version field in serialized node types.
/* oxlint-disable typescript/no-deprecated */
const body: Page["body"] = {
  root: {
    children: [
      {
        children: [
          {
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: "This local fixture demonstrates a page authored in Payload CMS. Editors can update its content, save a draft, preview the saved revision, and publish it.",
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
/* oxlint-enable typescript/no-deprecated */

const payload = await getPayload({ config });

try {
  const slug = "foundation";

  const {
    docs: [existing],
  } = await payload.find({
    collection: "pages",
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { slug: { equals: slug } },
  });

  if (existing === undefined) {
    await payload.create({
      collection: "pages",
      data: {
        _status: "published",
        body,
        isFixture: true,
        slug,
        summary: "A local sample page for checking the publishing workflow.",
        title: "Foundation fixture",
      },
      overrideAccess: true,
    });
    payload.logger.info(
      "Published the foundation fixture at /pages/foundation."
    );
  } else if (existing.isFixture) {
    payload.logger.info("The foundation fixture already exists.");
  } else {
    throw new Error(
      'The seed slug "foundation" is already used by an editorial page.'
    );
  }
} finally {
  await payload.destroy();
}
