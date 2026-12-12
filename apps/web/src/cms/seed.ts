import { getPayload } from "payload";

import type {
  Page,
  SerializedLexicalElementBase,
  SerializedTextNode,
} from "../payload-types";
import config from "../payload.config";

interface Article extends Pick<Page, "illustration" | "illustrationAlt"> {
  slug: string;
  title: string;
  summary: string;
  sections: [string, string][];
  isFixture?: boolean;
}

const about: Article = {
  slug: "about",
  illustration: "boudha",
  illustrationAlt:
    "Prayer flags fan out from the golden spire of Boudha stupa above Kathmandu rooftops.",
  title: "About Frontier Treks",
  summary:
    "We’re a team of trekking and climbing guides based in Boudha, Kathmandu. We plan journeys through Nepal, from the rhododendron forests above Pokhara to the ice of the high Himalaya.",
  sections: [
    [
      "A route starts with a conversation",
      "Tell us about a walk you loved, the people travelling with you and the time you have. A photographer who wants to wait for morning light and a climber heading for Imja Tse might start on the same trail. Their days will look very different.",
    ],
    [
      "Time in the valley",
      "For many of us, a trip is as much about the places between the peaks. If you want to spend longer in a village, visit a monastery or include a homestay, bring it up while we plan the route together.",
    ],
    [
      "From Boudha to the trail",
      "Contact our Kathmandu office to discuss a route, compare what different trips involve or request a plan for your own group. We can also talk through a climbing objective with you before you settle on dates.",
    ],
  ],
};

const guide: Article = {
  slug: "travel-guide",
  illustration: "langtang",
  illustrationAlt:
    "A stone trail passes a white stupa beneath the snow peaks of Langtang Valley.",
  title: "Nepal travel guide",
  summary:
    "Start with the time you have. Then choose the kind of day you’d like to wake up to, from a stone village in the foothills to a tent above the tree line.",
  sections: [
    [
      "How much time do you have?",
      "With ten days, compare Poon Hill and Langtang Valley. Both take you through villages, but the lookout above Ghorepani faces a wide sweep of mountains, while Langtang takes you deep into one valley. With two or three weeks, compare the high passes on the Annapurna and Manaslu circuits.",
    ],
    [
      "When to go",
      "Spring brings rhododendrons to the forest trails around Ghorepani. In autumn, the end of the monsoon often leaves clear views across the Khumbu. Upper Mustang lies in the rain shadow of the Annapurnas. Ask which routes suit your travel window and how weather could affect the journey in and out.",
    ],
    [
      "Read beyond the grade",
      "The high point alone tells you little about the rhythm of the walk. Ask for daily walking times, sleeping elevations, rest days, the amount of climbing and the longest stretch between lodges. For peak climbs and expeditions, describe any glacier travel or climbing experience when you enquire.",
    ],
    [
      "What to ask for in a quote",
      "Check the start and finish in Nepal and which days are spent travelling. Ask about accommodation, meals, permits, guide and porter arrangements, equipment and transfers. Get a written breakdown of inclusions and the terms for changes before you book.",
    ],
    [
      "On the trail",
      "Ask before making a portrait or entering a courtyard, and follow local instructions at shrines and monasteries. Leave time to stop at a tea shop or turn a short walk into a long conversation.",
    ],
  ],
};

const fixture: Article = {
  slug: "foundation",
  title: "Foundation fixture",
  summary: "A local sample page for checking the publishing workflow.",
  isFixture: true,
  sections: [
    [
      "A page in Payload",
      "Editors can update this page, save a draft, preview the saved revision, and publish it.",
    ],
  ],
};

// Lexical's serialized node types still require the deprecated version field.
/* oxlint-disable typescript/no-deprecated */
const element = (
  text: string
): SerializedLexicalElementBase<SerializedTextNode> => ({
  children: [
    {
      detail: 0,
      format: 0,
      mode: "normal",
      style: "",
      text,
      type: "text",
      version: 1,
    },
  ],
  direction: "ltr",
  format: "",
  indent: 0,
  version: 1,
});

const richText = (sections: Article["sections"]): Page["body"] => ({
  root: {
    type: "root",
    version: 1,
    direction: "ltr",
    format: "",
    indent: 0,
    children: sections.flatMap(([title, content]) => [
      { ...element(title), type: "heading" as const, tag: "h2" as const },
      {
        ...element(content),
        type: "paragraph" as const,
        textFormat: 0,
        textStyle: "",
      },
    ]),
  },
});
/* oxlint-enable typescript/no-deprecated */

const payload = await getPayload({ config });

const seedArticle = async (article: Article, relatedReading?: number) => {
  const { sections, ...fields } = article;

  // A draft may rename a still-published slug. Preserve both revisions.
  const findExisting = async (draft: boolean) => {
    const { docs } = await payload.find({
      collection: "pages",
      depth: 0,
      limit: 1,
      overrideAccess: true,
      draft,
      where: { slug: { equals: fields.slug } },
    });

    return docs.at(0);
  };

  const existing = (await findExisting(true)) ?? (await findExisting(false));

  if (existing !== undefined) {
    if (existing.isFixture !== (fields.isFixture ?? false)) {
      throw new Error(
        `The existing page at ${fields.slug} has a different visibility.`
      );
    }

    return { id: existing.id, created: false };
  }

  const page = await payload.create({
    collection: "pages",
    overrideAccess: true,
    data: {
      ...fields,
      relatedReading,
      body: richText(sections),
      _status: "published",
      isFixture: fields.isFixture ?? false,
    },
  });

  payload.logger.info(`Published /pages/${fields.slug}.`);

  return { id: page.id, created: true };
};

try {
  const aboutPage = await seedArticle(about);
  const guidePage = await seedArticle(guide, aboutPage.id);

  if (aboutPage.created) {
    await payload.update({
      collection: "pages",
      id: aboutPage.id,
      overrideAccess: true,
      data: { relatedReading: guidePage.id, _status: "published" },
    });
  }

  await seedArticle(fixture);
} finally {
  await payload.destroy();
}
