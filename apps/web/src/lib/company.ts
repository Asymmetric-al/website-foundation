export interface Story {
  slug: string;
  title: string;
  intro: string;
  image: string;
  sections: { title: string; body: string }[];
  action: string;
  href: string;
}

export const stories: Story[] = [
  {
    slug: "team",
    title: "Meet the team",
    image: "walking",
    intro:
      "Meet three of the people behind Frontier Treks & Expedition, from the founder who works with travel partners overseas to the guides who lead climbs in Nepal.",
    sections: [
      {
        title: "Phurpu AB",
        body: "Phurpu traces his guiding career back to 1989, when he first climbed Island Peak. The founder and international managing director also describes helping families in Bhotkhola with schooling and skills training.",
      },
      {
        title: "Jenjen Lama",
        body: "Jenjen comes from the Makalu region of Sankhuwasabha. The senior mountain guide describes leading groups through the Arun Valley, Dolpa and Rolwaling. He recalls fixing ropes on Everest with his team on 13 May 2018.",
      },
      {
        title: "Dawa Phinjo Bhote",
        body: "Frontier Treks describes Dawa’s work as a mountain guide, instructor and long-line rescue specialist. If your group will move from a walking approach to a technical climb, ask who leads each stage and where the climbing team joins you.",
      },
      {
        title: "Who will walk with you?",
        body: "Ask the office in Boudha who’s available for your dates. Tell us which languages your group speaks and how much experience you have. Ask about the proposed guide’s qualifications and recent work on the route. For a larger party, ask how the guides would look after people walking at different speeds.",
      },
      {
        title: "Company records and references",
        body: "For a club or a group booking, you may need a copy of the company registration, a guide’s licence or a recent reference. Name the document you need and any deadline for your review. Check that the company named on the agreement matches the records you receive.",
      },
    ],
    action: "Ask about your guide",
    href: "/plan?purpose=guide",
  },
  {
    slug: "community",
    title: "Community work in the Himalayas",
    image: "valley",
    intro:
      "Frontier Treks calls its approach “Business As Mission”. To explain how faith shapes its work, the team shares stories from Reaching Himalayas Center (RHC) and the mountain communities it serves.",
    sections: [
      {
        title: "Faith and practical service",
        body: "RHC describes a vision of spiritual and social change in the high Himalayas. It brings together local organisations, fellowships and individual supporters to help families meet everyday needs and earn a living.",
      },
      {
        title: "School close to home",
        body: "In Linggam, Bhotkhola, the cost of sending children away to study can mean families living apart. RHC describes supporting pupils at Arun Top English School with fees, warm clothing and school bags. It also describes scholarships at Arunodaya Higher Secondary School in the same village.",
      },
      {
        title: "Work in the high valleys",
        body: "The projects range from tailoring and agricultural training to small sums of capital for local businesses. A potato business, a goat herd and a yak transport service are among the examples RHC gives. The aim is for people to earn a living locally and pass skills on to others.",
      },
      {
        title: "Care and relief",
        body: "RHC describes help with food and clothing for widows, care for children and practical support for families travelling for cleft lip and palate treatment. It also recounts providing shelter, water and blankets after earthquakes. Ask which projects are active today and who organises them locally.",
      },
      {
        title: "How is the work funded?",
        body: "Frontier Treks describes setting aside part of its income for community work. Ask the Kathmandu team which projects received support last year, how the funds were used and who can share a recent account.",
      },
      {
        title: "Fellowship and visits",
        body: "If you’re travelling as a fellowship or interested in a community project, tell us what brings you to Nepal. Ask local organisers what help they’ve requested. Visits to a school, a family or a health camp need a separate invitation.",
      },
    ],
    action: "Ask about community work",
    href: "/plan?purpose=community",
  },
  {
    slug: "partnerships",
    title: "Travel partnerships",
    image: "map",
    intro:
      "Planning on behalf of an agency, club or visiting group? Write to the Kathmandu office with the part of the journey you’d like Frontier Treks to organise. An outline is enough for a first conversation.",
    sections: [
      {
        title: "Introduce your organisation",
        body: "Give your name, role, organisation and country, along with the best way to reply. Say whether you’re gathering ideas for next season or working towards a fixed departure. Include the date by which you need an answer.",
      },
      {
        title: "Describe the group",
        body: "A walking club may want two different distances each day. An agency might need a single itinerary for people arriving on three flights. Tell us how many people you expect, what they’ve done before and where the group needs to come together.",
      },
      {
        title: "Agree who does what",
        body: "List any arrangements you’ve made already. Ask who would meet the group, contract guides, organise permits and book accommodation. If your own leader is travelling, agree who makes decisions on the trail and who contacts the office when plans change.",
      },
      {
        title: "Get a proposal you can compare",
        body: "Request a price in a named currency for a specific group size. Ask how it changes if fewer guests travel, what the leader pays and how long the quote stands. Confirm the terms for changes and cancellations in writing before offering places to your group.",
      },
      {
        title: "Working with local hosts",
        body: "For a fellowship visit or a project involving a health camp, identify the local organiser and the purpose of the visit. Ask which arrangements the hosts have agreed to, who is responsible for the work and what permissions are still outstanding.",
      },
    ],
    action: "Start a partner enquiry",
    href: "/plan?purpose=partner",
  },
  {
    slug: "beyond-nepal",
    title: "Beyond Nepal",
    image: "alpine",
    intro:
      "Frontier Treks lists India, Tibet, Bhutan and Pakistan as destinations for enquiries. Tell the Kathmandu team where you want to begin and end. Ask which parts of the journey they can arrange for your dates.",
    sections: [
      {
        title: "India",
        body: "Start with the region or town you have in mind. If you’d like to add a few walking days to a longer visit, give the dates you can leave your main itinerary and where you need to rejoin it.",
      },
      {
        title: "Tibet",
        body: "Is your main interest a cultural visit or a mountain approach? Explain what you’d like to see and whether you hope to travel from Nepal. Ask which starting points are possible, who would receive you and which arrangements need separate confirmation.",
      },
      {
        title: "Bhutan",
        body: "If a particular festival is the reason for your visit, include its name and the dates you’re considering. Otherwise, describe the balance you’d like between time in towns and days on foot. Ask how much of the proposed itinerary you’d spend on the road.",
      },
      {
        title: "Pakistan",
        body: "For a journey into the Karakoram, distinguish between walking to a base camp and joining a climbing expedition. Say what support your group already has and ask who would arrange transport, staff and equipment for the approach.",
      },
      {
        title: "Connecting two trips",
        body: "Ask for a dated plan naming the operator at each stage, the meeting points and the cost of transfers. Check entry and transit requirements with the relevant authorities before committing to onward travel.",
      },
    ],
    action: "Enquire about a destination",
    href: "/plan?purpose=custom",
  },
  {
    slug: "planning-notes",
    title: "Plan a trip of your own",
    image: "canyon",
    intro:
      "Perhaps you have a free afternoon in Kathmandu, a week between flights or a trek you want to extend. Start with the days you have and the one thing you’d most like to make time for.",
    sections: [
      {
        title: "A trek in Bhotkhola or Mardi Himal",
        body: "Bhotkhola and Mardi Himal are possibilities to discuss with the team. Tell us how many days you have and whether you prefer a village walk or a high ridge. Ask for the current approach, overnight stops and cost before choosing.",
      },
      {
        title: "A day in the Kathmandu Valley",
        body: "If you’d like to learn about Newar culture, ask about a guided walk in the valley. If you’d prefer a day hike, tell us where you’re staying, how long you’d like to walk and what time you need to be back.",
      },
      {
        title: "A homestay or a wildlife safari",
        body: "For a homestay, ask who would host you, which meals you’d share and what sort of room to expect. For a wildlife safari, ask how much time you’d have with a local guide once you allow for the journey to and from the park.",
      },
      {
        title: "Seeing the mountains by air",
        body: "Frontier Treks describes both mountain flights and helicopter tours. Ask which options are available, where the flight starts, whether it lands along the way and what happens to your booking if the flight can’t leave.",
      },
      {
        title: "What to put in your request",
        body: "Give your dates, group size and a budget with its currency. Say whether that figure is per person or for everyone. If you want a hotel, specify the room arrangement and meals you’d like. For example, ask for two twin rooms with breakfast and a transfer for four.",
      },
      {
        title: "Read the plan day by day",
        body: "Mark the nights you’ll be in town, in lodges or under canvas. Ask for walking times, overnight elevations and a list of what to bring. Check who pays for extra nights or a changed transfer if the group gets back a day late.",
      },
      {
        title: "Visas and arrival requirements",
        body: "If you’ve read our visa and arrival notices from 2020 and 2021, check what’s changed with the immigration authority and your carrier. For trips to Upper Mustang, Everest Base Camp or Mardi Himal, ask the team for an updated itinerary for your dates.",
      },
    ],
    action: "Request a custom plan",
    href: "/plan?purpose=custom",
  },
];
