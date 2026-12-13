export interface Story {
  slug: string;
  title: string;
  intro: string;
  image: string;
  imageAlt?: string;
  sections: { title: string; body: string }[];
  action: string;
  href: string;
}

export const stories: Story[] = [
  {
    slug: "team",
    title: "Meet the team",
    image: "trek-trail-group",
    imageAlt:
      "A Nepali trekking guide pausing on a stone-paved Himalayan mountain trail to point out a distant snow-capped ridge to two trekkers carrying daypacks and trekking poles in clear morning light",
    intro:
      "When you write to our office in Boudha-6, Kathmandu, you plan directly with the people behind Frontier Treks & Expedition—not an overseas call centre or anonymous reseller.",
    sections: [
      {
        title: "Phurpu AB — Founder & International Managing Director",
        body: "Our founder Phurpu AB traces his guiding career back to 1989, when he first climbed Island Peak (Imja Tse). Alongside planning journeys in Nepal and working with overseas travel partners, he has long been connected with schooling and practical skills training for families in his home region of Bhotkhola, Sankhuwasabha.",
      },
      {
        title: "Jenjen Lama — Senior Mountain Guide",
        body: "Born in the Makalu region of Sankhuwasabha, Jenjen brings deep knowledge of both classic corridors and remote eastern and western valleys—including the Arun Valley, Dolpa and Rolwaling—and has described working on the Everest rope-fixing team on 13 May 2018.",
      },
      {
        title: "Dawa Phinjo Bhote — Mountain Guide & Instructor",
        body: "Dawa’s background spans mountain guiding, climbing instruction and long-line rescue work. Whenever an itinerary moves from valley trekking onto glacier or fixed-line terrain, we talk through who leads each stage and where the climbing team joins your group.",
      },
      {
        title: "Matching the right guide to your group",
        body: "Tell us your dates, preferred languages and walking or climbing background. Before you confirm a trip, we confirm who is available to lead your route, share their relevant experience on that trail or peak, and—for larger or mixed-speed groups—plan assistant guide support so no one is rushed or left behind.",
      },
      {
        title: "Company records, licences and references",
        body: "Whether you’re travelling privately or vetting an operator for a walking club, agency or fellowship, you can inspect our public verification structure on our Credentials & licences page or ask our Boudha office for current registration copies, relevant guide licences and references alongside your written proposal.",
      },
    ],
    action: "Plan a trip with our guides",
    href: "/plan?purpose=guide",
  },
  {
    slug: "community",
    title: "Community work in the Himalayas",
    image: "valley",
    intro:
      "We call our approach “Business As Mission”. Every traveller is welcome on our trails regardless of background or belief—there is no religious expectation on any trek or climb—while our faith and roots in mountain communities like Bhotkhola shape how we work and why we stay connected with Reaching Himalayas Center (RHC).",
    sections: [
      {
        title: "Two distinct organisations, one shared care for high valleys",
        body: "Frontier Treks & Expedition Pvt. Ltd. is our commercial trekking and climbing company in Kathmandu; Reaching Himalayas Center (RHC) is a separate local organisation focused on spiritual and practical care in remote Himalayan valleys. We keep the two clearly distinct and share RHC’s story openly so you can see where our community ties live.",
      },
      {
        title: "Schooling close to home in Bhotkhola",
        body: "In Linggam (Lingam), Bhotkhola—in the upper Arun Valley of Sankhuwasabha—sending young children away for school can separate families for months. RHC supports local education by helping pupils at Arun Top English School with fees, warm clothes and school bags, alongside scholarships at Arunodaya Higher Secondary School in the same village.",
      },
      {
        title: "Local livelihoods in the mountain valleys",
        body: "RHC’s community projects focus on everyday independence rather than short-term charity—from tailoring and agricultural training to small seed capital for local enterprises such as potato farming, goat herding and yak transport, helping families earn a living locally and pass skills on.",
      },
      {
        title: "Practical care and relief",
        body: "Over the years, RHC has also shared accounts of food and clothing support for widows, care for children, practical help with travel expenses for families seeking cleft lip and palate care, and shelter, water and blankets after earthquakes. Because local needs shift from year to year, we’re happy to tell you which initiatives are active today.",
      },
      {
        title: "Transparency on funding",
        body: "We set aside part of Frontier Treks’ income to support community work. Rather than printing an unaudited percentage claim or implying a fixed per-booking donation on this page, we invite anyone who is interested to ask our Kathmandu office directly which projects received support recently and how to hear from local project leaders.",
      },
      {
        title: "Fellowships and invitation-only visits",
        body: "If you’re planning a fellowship trek or want to learn about RHC’s work in Bhotkhola, tell us what brings your group to Nepal. We do not sell drop-in school or village tours—any visit to a school, family or health camp requires an explicit invitation from local organisers, clear safeguarding and appropriate professional oversight.",
      },
    ],
    action: "Ask about community work",
    href: "/plan?purpose=community",
  },
  {
    slug: "partnerships",
    title: "Travel partnerships",
    image: "trek-briefing",
    imageAlt:
      "A Nepali mountain guide and two trekkers seated around a weathered wooden teahouse terrace table with mugs of tea, reviewing a folded topographic map with terraced foothills and distant Himalayan peaks behind",
    intro:
      "Organising a Himalayan journey for a travel agency, walking club, school or visiting fellowship? Write to our Boudha office with the support you need on the ground—a rough outline is plenty for a first conversation.",
    sections: [
      {
        title: "Tell us about your organisation",
        body: "Share your name, role, organisation and country, along with whether you’re exploring options for a future season or working towards fixed departure dates and a review deadline.",
      },
      {
        title: "Built around real group dynamics",
        body: "A walking club may want two daily pace options so faster and slower walkers both enjoy the trail; an agency may need one cohesive ground schedule for guests arriving on separate flights. Tell us your expected group size, experience range and where everyone needs to meet.",
      },
      {
        title: "Clear division of responsibilities",
        body: "Before anything is booked, we agree clearly on who handles airport pickups, domestic flights, permits, guide and porter contracts, lodging and on-trail decision-making—especially when your own trip leader is travelling alongside our Kathmandu guides.",
      },
      {
        title: "What we put in writing for every partner proposal",
        body: "We prepare an itemised written proposal in your named currency for your target group size—showing how per-person pricing scales if fewer guests travel, leader terms, how long the quote stands, what is included versus extra, and our written change and cancellation terms, plus company registration or guide records whenever your committee needs them.",
      },
      {
        title: "Respectful coordination with local hosts",
        body: "For fellowship visits or trips connected with community work or medical camps, we work with you to identify the local host organiser, confirm written invitations and permissions, and keep professional and safeguarding responsibilities crystal clear.",
      },
    ],
    action: "Plan a partner trip",
    href: "/plan?purpose=partner",
  },
  {
    slug: "beyond-nepal",
    title: "Beyond Nepal",
    image: "alpine",
    intro:
      "Alongside our nine regions inside Nepal, our Kathmandu office handles bespoke enquiries for India, Tibet, Bhutan, Pakistan and Xinjiang (China). Because border ports, permits, royalty rules and local operators shift by season, tell us where you want to start and finish—we’ll tell you plainly what is open, what we run directly and where we coordinate with vetted local partners.",
    sections: [
      {
        title: "India",
        body: "Tell us which Indian Himalayan region or town you have in mind—whether a standalone mountain walk or guided days added onto a wider Indian trip. Keep in mind that Indian e-Visas are valid only at designated airports, seaports and select land crossings (not all Nepal overland borders such as Sunauli), restricted border valleys in Sikkim, Ladakh, Uttarakhand and Himachal require state Protected or Inner Line Permits (with minimum-two-foreigner rules in Sikkim), and peak climbs require Indian Mountaineering Foundation booking at least 90 days ahead with a mountaineering visa and Liaison Officer.",
      },
      {
        title: "Tibet",
        body: "Let us know whether you’re planning a cultural plateau journey or a mountain approach from Nepal. Foreign travel requires a Tibet Travel Permit through a licensed Tibetan operator, while entering from Nepal requires a China Group Visa issued in Kathmandu (involving physical passports, biometrics, 3–5 working days and group-entry rules—and overriding any existing Chinese visa). Because Gyirong and Zhangmu overland crossings and CTMA climbing permits for Cho Oyu and Shishapangma open and close by administrative decision, we verify live seasonal access before you book flights.",
      },
      {
        title: "Bhutan",
        body: "Share your preferred balance between monasteries, valleys, festivals and days on foot—plus whether you plan to connect on Drukair or Bhutan Airlines between Kathmandu and Paro. Bhutan’s Sustainable Development Fee is currently set at USD 100 per adult per night (extended through 2029, separate from hotels, transport and trekking crews, alongside a USD 40 visa fee), and Bhutan’s Department of Tourism requires international visitors to travel with a licensed Bhutanese guide throughout Paro, Thimphu and all trekking routes.",
      },
      {
        title: "Pakistan",
        body: "For the Karakoram and western Himalaya, let us know whether you’re walking to a base camp or planning an 8,000 m expedition, your prior altitude experience, and what ground support you need from Islamabad and Skardu or Chilas. Restricted-zone expeditions work through DTS-licensed Pakistani handling partners under Gilgit-Baltistan’s individual per-climber royalty fees, Liaison Officer mandates and park waste rules—with overland Karakoram Highway buffers recommended around weather-sensitive Skardu flights.",
      },
      {
        title: "Xinjiang (China)",
        body: "For Muztagh Ata in the Eastern Pamirs, foreign teams require Xinjiang Mountaineering Association (XMA/CMA) permit approval two to three months in advance, a Chinese visa, Kashgar border-area clearance along the Karakoram Highway, and pre-arranged operator handovers if crossing overland from Kyrgyzstan via Torugart Pass.",
      },
      {
        title: "Clear cross-border handovers",
        body: "For any journey crossing borders or linking Nepal with a neighbouring country, we set out a dated written plan naming which local operator handles each stage, exact meeting points, transfer costs and which entry visas or permits you’ll arrange with official authorities.",
      },
    ],
    action: "Plan a trip beyond Nepal",
    href: "/plan?purpose=custom&idea=Beyond+Nepal",
  },
  {
    slug: "planning-notes",
    title: "Plan a trip of your own",
    image: "canyon",
    intro:
      "Have a free day in Kathmandu, a week between flights, a shorter ridge walk in mind, or a classic route you’d like to slow down? Start with the days you have and what you most want to experience—we’ll shape a realistic plan around you.",
    sections: [
      {
        title: "Bhotkhola or Mardi Himal",
        body: "Two very different Nepal walks we love discussing beyond the main catalogue: Bhotkhola offers remote cultural village trails in the upper Arun Valley of far-eastern Sankhuwasabha, while Mardi Himal climbs a short, dramatic high ridge above Pokhara directly beneath Machhapuchhre. Tell us your days and preferred style, and we’ll share current routes, overnight stops and costs.",
      },
      {
        title: "A day in the Kathmandu Valley",
        body: "Explore historic Newar towns, courtyards and UNESCO valley heritage with a local guide, or head out for a rim-trail day hike. Tell us where you’re staying, how long you want to walk and when you need to be back.",
      },
      {
        title: "Homestays and wildlife safaris",
        body: "Want to pair mountain walking with a village homestay or a lowland wildlife park? We’ll explain who hosts you, what meals and rooms to expect, and how much actual park time you get once travel to and from the reserve is factored in.",
      },
      {
        title: "Mountain flights and helicopter options",
        body: "We arrange enquiries for both fixed-wing scenic mountain flights and chartered or shared helicopter tours. Before you book, we confirm departure points, any permitted landing stops, baggage limits and written weather-cancellation terms.",
      },
      {
        title: "Helpful details to share in your first note",
        body: "Include your rough dates (or season), group size, walking or climbing background, room preferences (for example, two twin rooms with breakfast), and a target budget with its currency—noting whether it’s per person or for the whole group.",
      },
      {
        title: "What we put in your day-by-day plan",
        body: "Your written proposal marks every night in town, teahouse lodges or tents, alongside realistic walking times, sleeping elevations, what to pack, and clear expectations on extra nights or changed transfers if mountain weather delays a flight.",
      },
      {
        title: "Current visas and seasonal route updates",
        body: "Entry rules, domestic flight routings and trail roads change from season to season. Always verify current visa requirements with official immigration authorities and your airline, and ask our Boudha office for an up-to-date itinerary tailored to your exact travel window.",
      },
    ],
    action: "Plan a custom trip",
    href: "/plan?purpose=custom&idea=Custom+Nepal+itinerary",
  },
];
