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
    "We’re a Kathmandu-based trekking, peak-climbing and expedition team rooted in Boudha-6—planning honest, personally paced journeys across Nepal and the wider Himalaya directly with the people walking beside you.",
  sections: [
    [
      "A route starts with a real conversation",
      "Tell us about a walk you loved, who is travelling with you and the days you have. A photographer hoping to linger for morning light in a village and a climber preparing for Island Peak (Imja Tse) might begin on the same valley trail, yet their days should look very different. Planning directly with our Boudha office means your schedule fits your group—not a copy-paste brochure.",
    ],
    [
      "Rooted in Kathmandu and Nepal’s high valleys",
      "Our founder, Phurpu AB, traces his guiding career back to his first climb of Island Peak in 1989. Alongside our guiding team—including senior guides with roots in Sankhuwasabha and the Makalu region—we plan 54 published routes across Nepal, Pakistan, Tibet and Xinjiang, from 10-day foothill walks to 6,000 m peaks and high-altitude expedition enquiries.",
    ],
    [
      "Time in the valleys, not just the passes",
      "For many travellers, a Himalayan trip is as much about the villages, monasteries and tea-shop conversations between the peaks as the high point itself. Whether you want an extra acclimatisation day, a quieter off-road trail, a cultural walk in the Kathmandu Valley or a homestay, bring it up while we shape your route together.",
    ],
    [
      "Business As Mission and community ties",
      "We describe our approach as “Business As Mission”. Travellers of every background and belief are warmly welcomed on our trails with zero religious expectation. At the same time, our faith and lifelong ties to Bhotkhola shape how we work and why we stay connected with Reaching Himalayas Center (RHC), a separate local organisation supporting schooling, livelihoods and practical care in high-valley communities.",
    ],
    [
      "Clear plans and open records before you book",
      "Every enquiry starts with an editable email draft you send directly from your own inbox—no forced checkout and no obligation. Before you commit, we put your day-by-day stages, sleeping elevations, inclusions, extras and change terms in writing, and we’re glad to share company registration records, guide details or references on request.",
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
    "Plain-spoken help for choosing the right Himalayan route, timing your flights and acclimatisation, reading beyond broad difficulty labels, and knowing what belongs in a written quote.",
  sections: [
    [
      "Start with the days you actually have",
      "Count your arrival day, departure day and weather buffer days before choosing a trail. With 8 to 10 days, compare Poon Hill (a foothill ridge walk above Ghorepani with sweeping views of Dhaulagiri and the Annapurnas, plus steep stone steps), Mardi Himal (a short high ridge beneath Machhapuchhre) and Langtang Valley (a single deep valley reached by road from Kathmandu with no domestic flight risk). With two to three weeks, compare classic Everest Base Camp, quieter Gokyo Lakes, Annapurna Base Camp, or the high-pass circuits of Annapurna and Manaslu.",
    ],
    [
      "Seasons, rain shadows and road vs. foot trails",
      "Spring (March–May) brings blooming rhododendrons to the foothills and active climbing seasons on 6,000 m to 8,000 m peaks. Autumn (late September–November) follows the monsoon with crisp mountain visibility across Khumbu, Annapurna and Manaslu. Upper Mustang and Dolpo sit in the rain shadow of both the Annapurna and Dhaulagiri ranges, making them viable even during summer monsoon months. Because motorable roads now reach parts of the Annapurna Circuit and Upper Mustang, ask us how we keep your days on quieter foot trails.",
    ],
    [
      "Lukla flights, Manthali (Ramechhap) and weather buffer days",
      "Mountain airstrips such as Lukla, Jomsom and Juphal depend heavily on morning visibility and wind. During peak spring and autumn seasons, many Lukla flights operate from Manthali Airport (Ramechhap)—roughly a four-to-five-hour early-morning drive from Kathmandu—rather than directly from Tribhuvan Airport. Always build at least two buffer days in Kathmandu at the end of a flight-dependent trek before your international flight home, and ask how extra nights or helicopter alternatives are handled if clouds hold flights back.",
    ],
    [
      "Read beyond the grade: walking vs. climbing vs. expeditions",
      "A single word like “Moderate” or “Difficult” never tells the full story. Compare activity tier first: Trekking stays on walking trails and high passes (with either teahouse lodges or tented camps); Peak climbing (5,600–6,600 m) adds glacier travel, crampons, fixed ropes and pre-dawn snow starts—even on routes called “trekking peaks”; Expeditions (6,800–8,849 m) require multi-week base-camp logistics and verified high-altitude experience. For example, on Everest choose EBC for the classic trail and Kala Patthar viewpoint, Gokyo for turquoise lakes and Cho La, or Three Passes for sustained 5,300 m+ crossings; among 6,000 m peaks, Mera Peak tests high-altitude glacier endurance, Island Peak adds a steeper fixed-line headwall, and Lobuche East brings sharper rock-and-snow ridge climbing (ask whether your plan finishes at the false ridge top or true summit).",
    ],
    [
      "Acclimatisation, altitude decisions and insurance",
      "Overnight sleeping elevation matters far more than a brief daytime high point. Well-paced itineraries follow a gradual “walk high, sleep low” rhythm with dedicated rest days (such as Namche Bazaar and Dingboche in the Khumbu). No honest guide guarantees a summit, pass crossing or helicopter landing—health, weather and trail conditions always come first, and turning back early is sound mountain judgment. Carry travel insurance that explicitly covers high-altitude trekking or climbing up to your route’s maximum elevation, emergency evacuation and your insurer’s pre-authorisation steps.",
    ],
    [
      "Guides, porters and regional permit rules",
      "A licensed trekking guide manages pacing, route choices, lodge coordination and altitude awareness; porters carry main duffel bags so you walk with a lighter daypack; climbing Sherpas lead technical rope and high-camp stages. Permit rules vary by region: Restricted Areas—including Manaslu, Tsum Valley, Nar Phu, Upper Mustang, Dolpo and Kanchenjunga—require agency-arranged Restricted Area Permits (RAPs) and a licensed guide, alongside national park or conservation permits.",
    ],
    [
      "What to check in a quote—and what to budget in cash on the trail",
      "Ask for an itemised written quote naming currency, start and finish points in Nepal, domestic flights or road transfers, accommodation, meals, permits, guide and porter arrangements, and written change or cancellation terms. Also budget trail-side cash in Nepali rupees for typical personal extras that lodges charge separately: hot showers, battery charging, Wi-Fi, boiled drinking water, lunches and dinners in Kathmandu or Pokhara, and customary staff tips (plus climbing Sherpa summit bonuses on peaks and expeditions).",
    ],
    [
      "Respect on the trail",
      "Ask before photographing people or entering monastery courtyards, walk clockwise around stupas and mani walls, and follow local customs in sacred areas such as Tsum Valley’s non-violence zone or Muktinath’s shrines. Leave unhurried room in your day to stop at a tea shop—that is often where the mountains feel closest.",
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
