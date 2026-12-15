import type { SiteLocale } from "@/i18n/locales";
import type { Story } from "@/lib/company";

export interface TeamMember {
  id: string;
  img: string;
  alt: string;
  name: string;
  role: string;
  description: string;
  objectPosition?: string;
}

export interface TeamShowcaseData {
  members: TeamMember[];
  remainingSections: Story["sections"];
}

interface BuildTeamShowcaseParams {
  locale: SiteLocale;
  story: Story;
  corePortraitAlts: readonly [string, string, string];
}

interface SplitStaffTitle {
  name: string;
  role: string;
}

interface FillerMemberCopy {
  name: string;
  role: string;
  description: string;
  alt: string;
}

// The local design preview pairs these disclosures with the sample roster.
export const teamPreviewNotice: Record<SiteLocale, string> = {
  en: "Preview only. All portraits are illustrations. Pemba Sherpa and Tshering Lama are fictional profiles.",
  de: "Nur Vorschau. Alle Porträts sind Illustrationen. Die Profile von Pemba Sherpa und Tshering Lama sind frei erfunden.",
  fr: "Aperçu uniquement. Les portraits sont des illustrations. Les profils de Pemba Sherpa et Tshering Lama sont fictifs.",
  es: "Vista previa. Los retratos son ilustraciones. Los perfiles de Pemba Sherpa y Tshering Lama son ficticios.",
  da: "Forhåndsvisning. Alle portrætter er illustrationer. Profilerne for Pemba Sherpa og Tshering Lama er fiktive.",
  sv: "Förhandsvisning. Alla porträtt är illustrationer. Profilerna för Pemba Sherpa och Tshering Lama är fiktiva.",
  fi: "Esikatselu. Kaikki muotokuvat ovat kuvituksia. Pemba Sherpan ja Tshering Laman profiilit ovat kuvitteellisia.",
  pt: "Prévia. Todos os retratos são ilustrações. Os perfis de Pemba Sherpa e Tshering Lama são fictícios.",
  ru: "Предпросмотр. Все портреты — иллюстрации. Профили Pemba Sherpa и Tshering Lama вымышлены.",
  zh: "仅供预览。所有肖像均为插图，Pemba Sherpa 和 Tshering Lama 的个人资料均为虚构。",
  ar: "للمعاينة فقط. جميع الصور الشخصية توضيحية، والملفان التعريفيان لـ Pemba Sherpa وTshering Lama خياليان.",
};

const fillerStaffByLocale: Record<
  SiteLocale,
  readonly [FillerMemberCopy, FillerMemberCopy]
> = {
  en: [
    {
      name: "Pemba Sherpa",
      role: "Senior Trekking Guide",
      description:
        "Leads classic teahouse circuits across Khumbu, Annapurna and Langtang—matching daily walking rhythms, acclimatisation rest days and lodge briefings to each group’s pace.",
      alt: "Nepali trekking guide in a charcoal and rust-terracotta weather shell with a daypack beside a dry-stacked stone trail wall overlooking pine slopes and snow-dusted Himalayan peaks",
    },
    {
      name: "Tshering Lama",
      role: "Operations & Logistics Coordinator",
      description:
        "Coordinates TIMS cards, national park and climbing permits, Lukla flight schedules and pre-trek briefings from our Boudha-6 office in Kathmandu so every departure runs smoothly.",
      alt: "Nepali trekking operations coordinator in a dark slate outdoor jacket over a cream knit sweater holding a folded topographic trail map on a sunlit brick-and-timber courtyard terrace in Kathmandu",
    },
  ],
  de: [
    {
      name: "Pemba Sherpa",
      role: "Leitender Trekking-Guide",
      description:
        "Führt klassische Lodge-Routen im Khumbu, in der Annapurna-Region und im Langtang und stimmt Tagesetappen, Akklimatisationstage und Briefings auf das Tempo jeder Gruppe ab.",
      alt: "Nepalesischer Trekking-Guide in anthrazit-terrakottafarbener Outdoor-Jacke mit Tagesrucksack an einer Natursteinmauer vor Pinienhängen und schneebedeckten Himalayagipfeln",
    },
    {
      name: "Tshering Lama",
      role: "Koordination & Tourenlogistik",
      description:
        "Organisiert TIMS-Karten, Nationalpark- und Gipfelpermits, Lukla-Flugpläne sowie Vorbesprechungen aus unserem Büro in Boudha-6, Kathmandu, für einen reibungslosen Start.",
      alt: "Nepalesische Tourenkoordinatorin in dunkelblauer Outdoor-Jacke über cremefarbenem Strickpullover mit gefalteter Wanderkarte auf einer sonnigen Backsteinterrasse in Kathmandu",
    },
  ],
  fr: [
    {
      name: "Pemba Sherpa",
      role: "Guide de trek senior",
      description:
        "Encadre les grands itinéraires en lodge au Khumbu, dans les Annapurnas et au Langtang en adaptant les étapes, les journées d’acclimatation et les briefings au rythme de chaque groupe.",
      alt: "Guide de trek népalais en veste technique anthracite et terre cuite avec sac à dos près d’un muret en pierre face aux pentes boisées et aux sommets enneigés de l’Himalaya",
    },
    {
      name: "Tshering Lama",
      role: "Coordinatrice des opérations et de la logistique",
      description:
        "Coordonne les cartes TIMS, permis de parcs nationaux et d’ascension, vols pour Lukla et briefings de départ depuis notre bureau de Boudha-6 à Katmandou.",
      alt: "Coordinatrice népalaise des opérations de trek en veste bleu ardoise sur pull crème tenant une carte topographique pliée sur une terrasse en briques ensoleillée à Katmandou",
    },
  ],
  es: [
    {
      name: "Pemba Sherpa",
      role: "Guía sénior de trekking",
      description:
        "Dirige rutas clásicas de albergues por Khumbu, Annapurna y Langtang, ajustando el ritmo diario, los días de aclimatación y las charlas de ruta a cada grupo.",
      alt: "Guía de trekking nepalí con chaqueta técnica gris carbón y terracota junto a un muro de piedra en un sendero del Himalaya con pinares y cumbres nevadas al fondo",
    },
    {
      name: "Tshering Lama",
      role: "Coordinadora de operaciones y logística",
      description:
        "Coordina tarjetas TIMS, permisos de parques nacionales y picos, vuelos a Lukla y sesiones informativas previas desde nuestra oficina en Boudha-6, Katmandú.",
      alt: "Coordinadora nepalí de operaciones de trekking con chaqueta azul pizarra sobre jersey crema sosteniendo un mapa topográfico doblado en una terraza de ladrillo en Katmandú",
    },
  ],
  da: [
    {
      name: "Pemba Sherpa",
      role: "Erfaren trekkingguide",
      description:
        "Leder klassiske tehus-ruter i Khumbu, Annapurna og Langtang og tilpasser dagsetaper, akklimatiseringsdage og rutesamtaler til den enkelte gruppes tempo.",
      alt: "Nepalesisk trekkingguide i koksgrå og rustrød skaljakke med dagtursrygsæk ved en stenmur på en solbeskinnet bjergsti med snedækkede Himalayatinder i baggrunden",
    },
    {
      name: "Tshering Lama",
      role: "Drifts- og logistikkoordinator",
      description:
        "Koordinerer TIMS-kort, nationalpark- og bjergtilladelser, Lukla-flytider og afrejsebriefer fra vores kontor i Boudha-6 i Kathmandu.",
      alt: "Nepalesisk driftskoordinator i mørk skiferblå jakke over cremefarvet strik med et sammenfoldet topografisk kort på en solrig murstensterrasse i Kathmandu",
    },
  ],
  sv: [
    {
      name: "Pemba Sherpa",
      role: "Senior vandringsguide",
      description:
        "Leder klassiska tehusvandringar i Khumbu, Annapurna och Langtang och anpassar dagsetapper, acklimatiseringsdagar och genomgångar efter gruppens tempo.",
      alt: "Nepalesisk vandringsguide i mörkgrå och terrakottafärgad skaljacka med dagsryggsäck vid en stenmur längs en solbelyst bergsled i Himalaya",
    },
    {
      name: "Tshering Lama",
      role: "Drift- och logistikkoordinator",
      description:
        "Samordnar TIMS-kort, nationalparks- och toppstillstånd, Lukla-flyg och genomgångar före avfärd från vårt kontor i Boudha-6 i Katmandu.",
      alt: "Nepalesisk driftkoordinator i mörkblå jacka över cremefärgad stickad tröja med en hopvikt topografisk karta på en solig tegelterrass i Katmandu",
    },
  ],
  fi: [
    {
      name: "Pemba Sherpa",
      role: "Vanhempi vaellusopas",
      description:
        "Vetää klassisia teetalovaelluksia Khumbussa, Annapurnassa ja Langtangissa sovittaen päivämatkat, totuttautumispäivät ja reittikatsaukset jokaisen ryhmän vauhtiin.",
      alt: "Nepalilainen vaellusopas hiilenharmaassa ja terrakotanvärisessä kuoritakissa kiviaidan vierellä aurinkoisella Himalajan polulla lumihuippujen edessä",
    },
    {
      name: "Tshering Lama",
      role: "Operaatio- ja logistiikkakoordinaattori",
      description:
        "Huolehtii TIMS-korteista, kansallispuisto- ja kiipeilyluvista, Luklan lennoista ja lähtöinfoista Boudha-6:n toimistoltamme Katmandussa.",
      alt: "Nepalilainen vaelluskoordinaattori tummansinisessä ulkoilutakissa ja kermanvärisessä neuleessa taitettu maastokartta kädessään aurinkoisella tiiliterassilla Katmandussa",
    },
  ],
  pt: [
    {
      name: "Pemba Sherpa",
      role: "Guia Sênior de Trekking",
      description:
        "Conduz travessias clássicas em casas de chá por Khumbu, Annapurna e Langtang, ajustando jornadas diárias, dias de aclimatação e orientações ao ritmo de cada grupo.",
      alt: "Guia de trekking nepalês com jaqueta técnica cinza-carvão e terracota e mochila junto a um muro de pedra em trilha ensolarada do Himalaia",
    },
    {
      name: "Tshering Lama",
      role: "Coordenadora de Operações e Logística",
      description:
        "Coordena cartões TIMS, licenças de parques nacionais e picos, voos para Lukla e reuniões prévias no nosso escritório em Boudha-6, Katmandu.",
      alt: "Coordenadora nepalesa de operações de trekking de jaqueta azul-ardósia e suéter creme segurando um mapa topográfico dobrado em terraço de tijolos em Katmandu",
    },
  ],
  ru: [
    {
      name: "Pemba Sherpa",
      role: "Старший треккинговый гид",
      description:
        "Ведёт классические лодж-маршруты в Кхумбу, Аннапурне и Лангтанге, выстраивая темп переходов, дни акклиматизации и вечерние брифинги под конкретную группу.",
      alt: "Непальский треккинговый гид в тёмно-серой и терракотовой мембранной куртке с рюкзаком у каменной стены на солнечной горной тропе в Гималаях",
    },
    {
      name: "Tshering Lama",
      role: "Координатор операций и логистики",
      description:
        "Оформляет карты TIMS, пермиты национальных парков и вершин, расписание рейсов в Луклу и предстартовые брифинги из нашего офиса в Боудха-6, Катманду.",
      alt: "Непальская координатор экспедиционных операций в тёмно-синей куртке и кремовом свитере со сложенной топографической картой на солнечной кирпичной террасе в Катманду",
    },
  ],
  zh: [
    {
      name: "Pemba Sherpa",
      role: "资深徒步向导",
      description:
        "负责昆布、安纳普尔纳与朗塘等经典茶屋徒步线路，根据每支队伍的体能与节奏安排每日行程、海拔适应日和营地讲解。",
      alt: "一位身穿炭灰与赤陶色户外冲锋衣、背负日间背包的尼泊尔徒步向导站在阳光照耀的喜马拉雅石墙步道旁，背景为松林山坡与雪山",
    },
    {
      name: "Tshering Lama",
      role: "运营与后勤协调主管",
      description:
        "在加德满都博达哈6区办公室统筹 TIMS 卡、国家公园与登山许可证、卢克拉航班衔接及行前说明会，确保每趟行程顺畅出发。",
      alt: "一位身穿深石板蓝轻便户外夹克与米色针织衫的尼泊尔女性运营协调员手持折叠地形图，站在阳光明媚的加德满都红砖木雕庭院露台上",
    },
  ],
  ar: [
    {
      name: "Pemba Sherpa",
      role: "مرشد مسارات جبلية أول",
      description:
        "يقود المسارات الكلاسيكية عبر نُزل خومبو وأنابورنا ولانغتانغ، ويضبط إيقاع المشي اليومي وأيام التأقلم مع الارتفاع وإحاطات المسار بما يلائم وتيرة كل مجموعة.",
      alt: "مرشد مسارات نيبالي يرتدي سترة خارجية بلون رمادي فحمي وطيني مع حقيبة ظهر بجانب جدار حجري على ممر جبلي مشمس تطل خلفه قمم الهيمالايا المكسوة بالثلوج",
    },
    {
      name: "Tshering Lama",
      role: "منسقة العمليات والخدمات اللوجستية",
      description:
        "تنسّق بطاقات TIMS وتصاريح المتنزهات الوطنية والتسلق وجداول رحلات لوكلا وإحاطات ما قبل الانطلاق من مكتبنا في بودا-6 بكاتماندو لضمان انطلاق سلس لكل رحلة.",
      alt: "منسقة عمليات رحلات نيبالية ترتدي سترة خارجية زرقاء داكنة فوق كنزة كريمية وتحمل خريطة طبوغرافية مطوية على شرفة من الطوب والخشب المنحوت في كاتماندو",
    },
  ],
};

const splitNameAndRole = (title: string): SplitStaffTitle => {
  const parts = title.split(/\s+[—–]\s+/u);

  if (parts.length >= 2) {
    const [name, ...rest] = parts;

    return { name: name.trim(), role: rest.join(" — ").trim() };
  }

  return { name: title.trim(), role: "" };
};

export const buildTeamShowcaseMembers = ({
  locale,
  story,
  corePortraitAlts,
}: BuildTeamShowcaseParams): TeamShowcaseData => {
  const coreAssets = [
    {
      id: "phurpu-ab",
      img: "/images/guide-lead.webp",
      alt: corePortraitAlts[0],
      objectPosition: "50% 8%",
    },
    {
      id: "jenjen-lama",
      img: "/images/guide-mountain.webp",
      alt: corePortraitAlts[1],
      objectPosition: "50% 24%",
    },
    {
      id: "dawa-phinjo-bhote",
      img: "/images/guide-instructor.webp",
      alt: corePortraitAlts[2],
      objectPosition: "50% 20%",
    },
  ] as const;

  const coreMembers: TeamMember[] = coreAssets.flatMap((asset, index) => {
    const section = story.sections[index];

    if (section === undefined) {
      return [];
    }

    const { name, role } = splitNameAndRole(section.title);

    return [
      {
        id: asset.id,
        img: asset.img,
        alt: asset.alt,
        name,
        role,
        description: section.body,
        objectPosition: asset.objectPosition,
      },
    ];
  });

  const [trekkingFiller, operationsFiller] = fillerStaffByLocale[locale];

  const fillerMembers: TeamMember[] = [
    {
      id: "pemba-sherpa",
      img: "/images/guide-trekking.webp",
      alt: trekkingFiller.alt,
      name: trekkingFiller.name,
      role: trekkingFiller.role,
      description: trekkingFiller.description,
      objectPosition: "50% 18%",
    },
    {
      id: "tshering-lama",
      img: "/images/guide-operations.webp",
      alt: operationsFiller.alt,
      name: operationsFiller.name,
      role: operationsFiller.role,
      description: operationsFiller.description,
      objectPosition: "50% 18%",
    },
  ];

  return {
    members: [...coreMembers, ...fillerMembers],
    remainingSections: story.sections.slice(coreAssets.length),
  };
};
