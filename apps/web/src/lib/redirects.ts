import { siteLocales, toLocalePath } from "../i18n/locales.ts";
import { trips } from "./trips.ts";

const formerTrips = trips.map((trip) => [
  trip.source.replace(".html", ""),
  trip.slug,
]);

export const redirects = [
  ...siteLocales.map((locale) => ({
    source:
      locale === "en" ? "/planning-brief.pdf" : `/planning-brief-${locale}.pdf`,
    destination: toLocalePath("/plan#enquiry-forms", locale),
  })),
  ...formerTrips.flatMap(([from, to]) => [
    { source: `/${from}.html`, destination: `/trips/${to}` },
    { source: `/inquiry/${from}.html`, destination: `/plan?trip=${to}` },
    { source: `/booking/${from}.html`, destination: `/plan?trip=${to}` },
  ]),
  ...[
    "7/updated-notice-regarding-arrival-facilitation",
    "6/visa-info",
    "5/things-to-know-about-jungle-safari",
    "4/upper-mustang-hiking-and-treking",
    "3/everest-base-camp-treking",
    "2/mardi-himal-trek-information",
    "category/3/climbing-news",
    "category/6/tourist-info",
    "category/4/tours-news",
    "category/5/travel-news",
    "category/2/trek-news",
  ].flatMap((path) =>
    (path.startsWith("category/") ? [".html"] : [".html", ".html.html"]).map(
      (suffix) => ({
        source: `/blog/${path}${suffix}`,
        destination: "/discover/planning-notes",
      })
    )
  ),
  ...Object.entries({
    "legal-documents": "/credentials",
    "legal-documents-928": "/credentials",
    company: "/pages/about",
    "team-members": "/discover/team",
    "mr-jenjen-lama": "/discover/team",
    "dawa-phinjo-bhote": "/discover/team",
    "mr-phurpu-ab": "/discover/team",
    "why-choose-us-942": "/discover/community",
    "social-services": "/discover/community",
    partner: "/discover/partnerships",
    outbound: "/discover/beyond-nepal",
    india: "/discover/beyond-nepal",
    bhutan: "/discover/beyond-nepal",
    pakistan: "/regions/pakistan",
    tibet: "/regions/tibet",
    "bhotkhola-trek": "/discover/planning-notes",
    "dolop-region": "/regions/dolpo",
    "makalu-region": "/regions/makalu",
    "kanchenjunga-region": "/regions/kanchenjunga",
    treking: "/trips?activity=Trekking",
    expedition: "/trips?activity=Expedition",
    "expedition-above-8000m": "/trips?activity=Expedition",
    "expedition-above-7000m": "/trips?activity=Expedition",
    "peak-climbing-995": "/trips?activity=Peak%20climbing",
    "important-trip-notes": "/discover/planning-notes",
    "essential-information": "/pages/travel-guide",
    "trekking-details": "/pages/travel-guide",
    blogs: "/pages/travel-guide",
  }).map(([name, destination]) => ({ source: `/${name}.html`, destination })),
  { source: "/about-us.html", destination: "/pages/about" },
  { source: "/contact-us.html", destination: "/plan" },
  { source: "/customize-trip.html", destination: "/plan?purpose=custom" },
  { source: "/social-image", destination: "/frontier-share.png" },
  { source: "/packages.html", destination: "/trips" },
  { source: "/trekking-information.html", destination: "/pages/travel-guide" },
  ...["everest", "annapurna", "langtang", "mustang", "manaslu"].map(
    (region) => ({
      source: `/${region}-region.html`,
      destination: `/regions/${region}`,
    })
  ),
].map((rule) => ({ ...rule, permanent: true }));
