const formerTrips = [
  ["everest-base-camp", "everest-base-camp"],
  ["annapurna-base-camp-abc", "annapurna-base-camp"],
  ["mera-peak-climbing", "mera-peak"],
  ["manaslu-round-trek", "manaslu-circuit"],
  ["everest-base-camp-via-gokyo-lake", "gokyo-lakes"],
  ["upper-mustang-trek", "upper-mustang"],
  ["mt-ama-dablam", "ama-dablam"],
  ["annapurna-circuit-trek", "annapurna-circuit"],
  ["langtang-valley-trek", "langtang-valley"],
  ["island-peak-climbing", "island-peak"],
  ["poon-hill-trek", "poon-hill"],
  ["mt-everest-expedition", "everest-expedition"],
];

export const redirects = [
  ...formerTrips.flatMap(([from, to]) => [
    { source: `/${from}.html`, destination: `/trips/${to}` },
    { source: `/inquiry/${from}.html`, destination: `/plan?trip=${to}` },
    { source: `/booking/${from}.html`, destination: `/plan?trip=${to}` },
  ]),
  { source: "/about-us.html", destination: "/pages/about" },
  { source: "/contact-us.html", destination: "/plan" },
  { source: "/customize-trip.html", destination: "/plan" },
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
