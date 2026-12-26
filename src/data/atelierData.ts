import heroAtelierImg from '../assets/images/hero_atelier_hands_1798279380843.jpg';
import aboutTailorImg from '../assets/images/about_tailor_work_1798279382919.jpg';
import dressSilkImg from '../assets/images/dress_alteration_silk_1798279381696.jpg';
import suitJacketImg from '../assets/images/suit_jacket_tailoring_1798279382903.jpg';
import fabricsToolsImg from '../assets/images/atelier_fabrics_tools_1798279381868.jpg';
import trouserHemImg from '../assets/images/trouser_hemming_craft_1798279383419.jpg';

/**
 * Centrinis Mamos Atelier verslo informacijos ir turinio failas.
 * Norėdami atnaujinti kontaktus, darbo laiką, paslaugas ar nuotraukas,
 * redaguokite tik šį failą.
 */

export const BUSINESS_INFO = {
  brandName: 'Mamos Atelier',
  wordmarkTop: 'MAMOS',
  wordmarkBottom: 'ATELIER',
  category: 'Drabužių taisymas, koregavimas ir individualus pritaikymas',
  streetAddress: 'Konstitucijos pr. 8A',
  city: 'Vilnius',
  postalCode: '09308',
  country: 'Lietuva',
  fullAddress: 'Konstitucijos pr. 8A, Vilnius, 09308',
  shortLocation: 'Konstitucijos pr. 8A, Vilnius',
  phoneDisplay: '+370 618 46856',
  phoneHref: 'tel:+37061846856',
  bookingUrl: 'https://calendly.com/mamosatelier/konsultacija',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Konstitucijos+pr.+8A,+Vilnius,+09308',
  mapsReviewsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Mamos+Atelier+Vilnius',
  openingHours: {
    weekdaysLabel: 'I–V',
    weekdaysTime: '10:00–18:00',
    weekendLabel: 'VI–VII',
    weekendTime: 'Nedirbame',
    fullSummary: 'I–V 10:00–18:00 · VI–VII Nedirbame',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Pradžia', href: '#pradzia' },
  { label: 'Paslaugos', href: '#paslaugos' },
  { label: 'Apie mus', href: '#apie-mus' },
  { label: 'Galerija', href: '#galerija' },
  { label: 'DUK', href: '#duk' },
  { label: 'Kontaktai', href: '#kontaktai' },
] as const;

export interface AtelierService {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  examples: string[];
  whatToBring: string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
  imageScaleClass?: string;
  /**
   * Pastaba ateljė savininkui: viešai patvirtinta veiklos sritis yra
   * drabužių taisymas ir koregavimas. Pažymėtos paslaugos (true) turėtų
   * būti patikslintos arba patvirtintos prieš galutinį paleidimą.
   */
  needsOwnerVerification: boolean;
}

export const ATELIER_SERVICES: AtelierService[] = [
  {
    id: 'drabuziu-taisymas',
    number: '01',
    title: 'Drabužių taisymas',
    shortDescription: 'Iširusių siūlių, įplyšimų ir nusidėvėjusių vietų tvarkymas, išsaugant audinio išvaizdą.',
    fullDescription:
      'Atliekame kruopštų kasdienių ir šventinių drabužių taisymą. Prieš pradedant darbus įvertiname audinio būklę ir parenkame tvarkingiausią bei ilgaamžiškiausią taisymo būdą.',
    examples: [
      'Iširusių siūlių ir kraštų sutvirtinimas',
      'Smulkių įplyšimų bei skylučių taisymas',
      'Sagų, kilpų ir kitų detalių tvarkymas',
      'Pamušalo pataisymai',
    ],
    whatToBring: [
      'Švarų drabužį, kurį norite pataisyti',
      'Jei turite – atsarginę sagą ar audinio skiautę',
    ],
    image: heroAtelierImg,
    imageAlt: 'Iliustracinė nuotrauka: rankomis kruopščiai taisoma šviesaus švarko siūlė',
    imagePosition: 'object-[55%_68%]',
    needsOwnerVerification: false,
  },
  {
    id: 'drabuziu-siaurinimas',
    number: '02',
    title: 'Drabužių siaurinimas',
    shortDescription: 'Drabužių pritaikymas pagal jūsų figūrą ties liemeniu, pečiais, klubais ar rankovėmis.',
    fullDescription:
      'Net ir kokybiškas drabužis gražiausiai atrodo tada, kai tiksliai atitinka figūros linijas. Atlikdami primatavimą pažymime proporcingus pakeitimus, kad išliktų natūralus drabužio kritimas ir patogumas judant.',
    examples: [
      'Kelnių, sijonų ar suknelių liemens siaurinimas',
      'Marškinių bei palaidinių silueto pritaikymas',
      'Rankovių ar klešnių pločio koregavimas',
    ],
    whatToBring: [
      'Drabužį, kurį planuojate pritaikyti',
      'Avalynę ar apatinius drabužius, kuriuos dažniausiai dėvite kartu',
    ],
    image: aboutTailorImg,
    imageAlt: 'Iliustracinė nuotrauka: švarko liemens pritaikymas ant siuvimo manekeno',
    imagePosition: 'object-[42%_38%]',
    needsOwnerVerification: false,
  },
  {
    id: 'kelniu-trumpinimas',
    number: '03',
    title: 'Kelnių trumpinimas',
    shortDescription: 'Tikslus ilgio parinkimas ir tvarkingas palenkimas, pritaikytas audiniui bei avalynei.',
    fullDescription:
      'Kiekvienam audiniui parenkame tinkamiausią palenkimo techniką – nuo nematomos rankinės siūlės klasikinei vilnai iki tvarkingos apdailos kasdienėms ar džinsinėms kelnėms.',
    examples: [
      'Klasikinių vilnonių kelnių trumpinimas',
      'Laisvalaikio ir lininių kelnių ilgio koregavimas',
      'Džinsų trumpinimas pagal suderintą palenkimą',
    ],
    whatToBring: [
      'Kelnes, kurias norite sutrumpinti',
      'Batus, su kuriais šias kelnes dažniausiai dėvite',
    ],
    image: trouserHemImg,
    imageAlt: 'Iliustracinė nuotrauka: kruopštus tamsių vilnonių kelnių palenkimas rankomis',
    imagePosition: 'object-center',
    needsOwnerVerification: true,
  },
  {
    id: 'sukneliu-taisymas',
    number: '04',
    title: 'Suknelių taisymas',
    shortDescription: 'Suknelių ilgio, liemens, petnešėlių ir silueto koregavimas išlaikant lengvą kritimą.',
    fullDescription:
      'Pritaikome kasdienes, dalykines ir progines sukneles. Dėmesį skiriame subtiliems audiniams – šilkui, viskozei, linui ar kelių sluoksnių pamušalui – kad kiekviena linija atrodytų natūraliai.',
    examples: [
      'Suknelės ilgio ir sluoksnių trumpinimas',
      'Liemens ar krūtinės linijos koregavimas',
      'Petnešėlių bei rankovių pritaikymas',
    ],
    whatToBring: [
      'Suknelę',
      'Batus ir apatinius, kuriuos dėvėsite prie šios suknelės',
    ],
    image: dressSilkImg,
    imageAlt: 'Iliustracinė nuotrauka: dramblio kaulo spalvos šilkinė suknelė ant manekeno primatavimui',
    imagePosition: 'object-[50%_28%]',
    needsOwnerVerification: true,
  },
  {
    id: 'svarku-kostiumu-koregavimas',
    number: '05',
    title: 'Švarkų ir kostiumų koregavimas',
    shortDescription: 'Individualus švarkų rankovių, liemens ir proporcijų pritaikymas tvarkingam siluetui.',
    fullDescription:
      'Švarkai ir kostiumai reikalauja tikslumo dėl konstrukcijos, įdėklų ir pamušalo. Konsultacijos metu įvertiname drabužio struktūrą ir aptariame, kokie pakeitimai leis pasiekti geriausią rezultatą.',
    examples: [
      'Rankovių ilgio koregavimas',
      'Liemens ir nugaros linijos pritaikymas',
      'Pamušalo sutvarkymas ar smulkūs pataisymai',
    ],
    whatToBring: [
      'Švarką ar visą kostiumą',
      'Marškinius, kuriuos planuojate vilkėti po švarku',
    ],
    image: suitJacketImg,
    imageAlt: 'Iliustracinė nuotrauka: tamsus vilnonis švarkas su siuvimo kreida ir žirklėmis ant lino stalo',
    imagePosition: 'object-[40%_50%]',
    needsOwnerVerification: true,
  },
  {
    id: 'uztrauktuku-keitimas',
    number: '06',
    title: 'Užtrauktukų keitimas',
    shortDescription: 'Sugedusių užtrauktukų keitimas kelnėse, sijonuose, suknelėse ar viršutiniuose drabužiuose.',
    fullDescription:
      'Sugedęs užtrauktukas dažnai nereikalauja atsisakyti mėgstamo drabužio. Parinksime arba suderinsime tinkamo ilgio ir atspalvio užtrauktuką, kad jis tvarkingai derėtų prie originalaus siuvinio.',
    examples: [
      'Paslėptų užtrauktukų keitimas suknelėse ir sijonuose',
      'Metalinių ar plastikinių užtrauktukų keitimas kelnėse',
      'Striukių ar džemperių užtrauktukų keitimas',
    ],
    whatToBring: [
      'Drabužį su sugedusiu užtrauktuku',
      'Jei jau įsigijote – naują užtrauktuką (kitaip pasirinkimą aptarsime vietoje)',
    ],
    image: fabricsToolsImg,
    imageAlt: 'Iliustracinė nuotrauka: siuvimo reikmenys, adatos, siūlų ritės ir audiniai ant šviesaus paviršiaus',
    imagePosition: 'object-[22%_72%]',
    needsOwnerVerification: true,
  },
  {
    id: 'paltu-striukiu-taisymas',
    number: '07',
    title: 'Paltų ir striukių taisymas',
    shortDescription: 'Viršutinių drabužių taisymas, rankovių ar ilgio koregavimas ir pamušalo atnaujinimas.',
    fullDescription:
      'Tvarkome sezoninius paltus ir striukes, kad jie tarnautų ne vieną sezoną. Konsultacijos metu patikriname siūlių, pamušalo ir furnitūros būklę bei aptariame galimus sprendimus.',
    examples: [
      'Paltų rankovių ir ilgio trumpinimas',
      'Pamušalo taisymas ir sutvirtinimas',
      'Sagų ir smulkių detalių tvarkymas',
    ],
    whatToBring: [
      'Paltą arba striukę',
      'Megztinį ar švarką, kurį įprastai dėvite po šiuo viršutiniu drabužiu',
    ],
    image: suitJacketImg,
    imageAlt: 'Iliustracinė nuotrauka: struktūruotas vilnonis viršutinis drabužis ir siuvimo įrankiai',
    imagePosition: 'object-[70%_35%]',
    needsOwnerVerification: true,
  },
  {
    id: 'individualus-siuvimas',
    number: '08',
    title: 'Individualus siuvimas',
    shortDescription: 'Konsultacijos dėl individualaus drabužių pritaikymo ir siuvimo projektų galimybių.',
    fullDescription:
      'Jei turite konkrečią drabužio idėją ar norimą audinį, kviečiame pasitarti konsultacijos metu. Aptarsime modelį, audinio savybes, galimus terminus ir darbo eigą.',
    examples: [
      'Modelio ir audinio tinkamumo aptarimas',
      'Turimo drabužio perdarimo idėjų įvertinimas',
      'Individualaus pritaikymo konsultacija',
    ],
    whatToBring: [
      'Turimą audinį ar įkvėpimo nuotraukas (jei turite)',
      'Pavyzdinį drabužį, kurio siluetas ar dydis jums patinka',
    ],
    image: fabricsToolsImg,
    imageAlt: 'Iliustracinė nuotrauka: natūralių vilnos, šilko ir lino audinių pavyzdžiai ateljė',
    imagePosition: 'object-[76%_35%]',
    needsOwnerVerification: true,
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Individualus pritaikymas',
  'Kruopštus darbas',
  'Dėmesys audiniui',
  'Aiški komunikacija',
] as const;

export const CRAFTSMANSHIP_BLOCKS = [
  {
    id: 'audiniu-teksturos',
    number: '01',
    title: 'Audinių tekstūros',
    description:
      'Vilna, šilkas, linas ar kašmyras reikalauja skirtingo požiūrio. Parenkame adatas, siūlus ir spaudimo temperatūrą taip, kad audinys išlaikytų savo natūralią faktūrą ir kritimą.',
    image: fabricsToolsImg,
    imageAlt: 'Iliustracinė nuotrauka: lino, vilnos, šilko ir kašmyro audinių pavyzdžiai su siūlų ritėmis',
    imagePosition: 'object-center',
  },
  {
    id: 'tikslios-siules',
    number: '02',
    title: 'Tikslios siūlės',
    description:
      'Tvarkinga siūlė turėtų atrodyti taip, tarsi jos niekada nebūtų reikėję taisyti. Kruopštus darbas ir dėmesys detalėms padeda prailginti mėgstamo drabužio tarnavimo laiką.',
    image: trouserHemImg,
    imageAlt: 'Iliustracinė nuotrauka: tiksli rankinė siūlė ir kreidos žymėjimas ant vilnonio audinio',
    imagePosition: 'object-[50%_58%]',
  },
  {
    id: 'individualus-pritaikymas',
    number: '03',
    title: 'Individualus pritaikymas',
    description:
      'Kiekviena figūra yra savita. Atidžiai atliktas primatavimas ir proporcijų suderinimas leidžia drabužiams patogiai priglusti ir atrodyti harmoningai.',
    image: suitJacketImg,
    imageAlt: 'Iliustracinė nuotrauka: švarkas su kreidos žymėmis, matavimo juosta ir žalvarinėmis žirklėmis',
    imagePosition: 'object-[45%_55%]',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'individualus-poziuris',
    title: 'Individualus požiūris',
    description:
      'Kiekvieną drabužį vertiname atskirai – atsižvelgiame į jūsų figūrą, dėvėjimo įpročius ir norimą rezultatą.',
    icon: 'scissors' as const,
  },
  {
    id: 'kruopstus-atlikimas',
    title: 'Kruopštus atlikimas',
    description:
      'Neskubame praleisti smulkmenų: nuo siūlo atspalvio parinkimo iki tvarkingos vidinės siūlių apdailos.',
    icon: 'sparkles' as const,
  },
  {
    id: 'praktiniai-sprendimai',
    title: 'Praktiniai sprendimai',
    description:
      'Pasiūlome aiškius, realistiškus taisymo būdus ir atvirai pasakome, kada drabužį verta koreguoti.',
    icon: 'ruler' as const,
  },
  {
    id: 'patogi-vieta',
    title: 'Patogi vieta Vilniuje',
    description:
      'Ateljė įsikūrusi Konstitucijos pr. 8A, todėl patogu atvykti tiek iš centro, tiek iš kitų miesto rajonų.',
    icon: 'map-pin' as const,
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Registracija',
    description: 'Užsiregistruokite konsultacijai internetu arba susisiekite telefonu.',
  },
  {
    number: '02',
    title: 'Primatavimas',
    description: 'Aptarkite norimus pakeitimus ir kartu įvertinkite drabužio prigludimą.',
  },
  {
    number: '03',
    title: 'Darbų suderinimas',
    description: 'Suderinkite geriausią sprendimą, darbų kainą ir preliminarų terminą.',
  },
  {
    number: '04',
    title: 'Atsiėmimas',
    description: 'Atsiimkite kruopščiai pataisytą ir paruoštą dėvėti drabužį sutartu laiku.',
  },
] as const;

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  aspectClass: string;
  isIllustrative: boolean;
}

/**
 * Galerijos nuotraukų sąrašas.
 * Norėdami pridėti tikrųjų Mamos Atelier darbų nuotraukas, pakeiskite `image`,
 * `title`, `caption` ir nustatykite `isIllustrative: false`.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Rankinis atlapo siuvimas',
    category: 'Rankinis darbas',
    caption: 'Iliustracinė nuotrauka: švelni natūrali šviesa ir kruopštus darbas su šviesia vilna.',
    image: heroAtelierImg,
    imageAlt: 'Iliustracinė nuotrauka: siuvėjos rankos, siuvančios dramblio kaulo spalvos švarką',
    imagePosition: 'object-[68%_32%]',
    aspectClass: 'aspect-[3/4]',
    isIllustrative: true,
  },
  {
    id: 'gal-2',
    title: 'Šilkinės suknelės siluetas',
    category: 'Suknelių taisymas',
    caption: 'Iliustracinė nuotrauka: proginės suknelės liemens formavimas smeigtukais ant manekeno.',
    image: dressSilkImg,
    imageAlt: 'Iliustracinė nuotrauka: dramblio kaulo ir šampano spalvos šilkinė suknelė ant manekeno',
    imagePosition: 'object-[50%_20%]',
    aspectClass: 'aspect-[3/4]',
    isIllustrative: true,
  },
  {
    id: 'gal-3',
    title: 'Audinių ir siūlų paletė',
    category: 'Audinių tekstūros',
    caption: 'Iliustracinė nuotrauka: lino, vilnos, šilko ir kašmyro deriniai neutralioje paletėje.',
    image: fabricsToolsImg,
    imageAlt: 'Iliustracinė nuotrauka: sulankstyti neutralių atspalvių audiniai ir siuvimo reikmenys',
    imagePosition: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-4',
    title: 'Tamsus vilnonis švarkas',
    category: 'Švarkai ir kostiumai',
    caption: 'Iliustracinė nuotrauka: matavimo juosta, kreidos žymės ir žalvarinės žirklės ant lino.',
    image: suitJacketImg,
    imageAlt: 'Iliustracinė nuotrauka: espresso atspalvio vilnonis švarkas su siuvimo įrankiais',
    imagePosition: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-5',
    title: 'Nematoma kelnių siūlė',
    category: 'Kelnių trumpinimas',
    caption: 'Iliustracinė nuotrauka: tiksli rankinė palenkimo siūlė palei kreidos liniją.',
    image: trouserHemImg,
    imageAlt: 'Iliustracinė nuotrauka: rankomis atliekamas vilnonių kelnių palenkimas',
    imagePosition: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-6',
    title: 'Liemens linijos primatavimas',
    category: 'Individualus pritaikymas',
    caption: 'Iliustracinė nuotrauka: švarko konstrukcijos ir proporcijų derinimas ateljė šviesoje.',
    image: aboutTailorImg,
    imageAlt: 'Iliustracinė nuotrauka: švarko pritaikymas ant lininio manekeno dienos šviesoje',
    imagePosition: 'object-[42%_35%]',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-7',
    title: 'Siuvimo įrankių detalės',
    category: 'Ateljė įrankiai',
    caption: 'Iliustracinė nuotrauka: žalvarinis antpirštis, adatos ir smulkūs smeigtukai.',
    image: fabricsToolsImg,
    imageAlt: 'Iliustracinė nuotrauka: stambus planas siuvimo antpirščio, adatų ir siūlų ričių',
    imagePosition: 'object-[18%_78%]',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-8',
    title: 'Suknelės apačios kritimas',
    category: 'Apdailos detalės',
    caption: 'Iliustracinė nuotrauka: kruopščiai suklostuotas audinio kraštas natūralioje šviesoje.',
    image: dressSilkImg,
    imageAlt: 'Iliustracinė nuotrauka: lengvas dramblio kaulo spalvos suknelės sijono kritimas',
    imagePosition: 'object-[50%_82%]',
    aspectClass: 'aspect-[3/4]',
    isIllustrative: true,
  },
  {
    id: 'gal-9',
    title: 'Kreida ir matavimo tikslumas',
    category: 'Konstrukcija',
    caption: 'Iliustracinė nuotrauka: tikslus linijų žymėjimas ir rankinis pasiruošimas siuvimui.',
    image: suitJacketImg,
    imageAlt: 'Iliustracinė nuotrauka: žalvarinės žirklės, matavimo juosta ir siūlų ritė šalia švarko',
    imagePosition: 'object-[78%_68%]',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'kaina',
    question: 'Kiek kainuoja drabužių taisymas?',
    answer:
      'Kaina priklauso nuo drabužio tipo, audinio sudėtingumo, pamušalo ir reikiamų darbų apimties. Tikslią kainą visuomet aptariame ir suderiname primatavimo arba konsultacijos metu prieš pradedant darbus.',
  },
  {
    id: 'kelnės',
    question: 'Ar galima sutrumpinti kelnes?',
    answer:
      'Taip, ilgio koregavimas ir palenkimas – viena dažniausių užklausų. Patariame atsinešti avalynę, su kuria kelnes dėvite dažniausiai, kad ilgis būtų parinktas kuo tiksliau.',
  },
  {
    id: 'suknele',
    question: 'Ar galima pakoreguoti suknelę?',
    answer:
      'Taip, konsultacijos metu įvertiname suknelės konstrukciją, audinį ir pamušalą bei aptariame, kaip geriausiai pakoreguoti ilgį, liemenį, petnešėles ar bendrą siluetą.',
  },
  {
    id: 'striukes',
    question: 'Ar taisote striukes?',
    answer:
      'Viršutinių drabužių taisymo ir koregavimo galimybes įvertiname apžiūrėję konkretų drabužį. Galite užsiregistruoti trumpai konsultacijai arba paskambinti ir trumpai apibūdinti reikalingą darbą.',
  },
  {
    id: 'trukme',
    question: 'Kiek laiko trunka drabužių taisymas?',
    answer:
      'Terminas priklauso nuo darbo sudėtingumo ir tuo metu esamo užimtumo ateljė. Preliminarų atsiėmimo laiką visada suderiname konsultacijos metu, kai aiškiai žinome darbų apimtį.',
  },
  {
    id: 'is-anksto',
    question: 'Ar reikia registruotis iš anksto?',
    answer:
      'Rekomenduojame iš anksto užsiregistruoti konsultacijai – taip galime skirti jums ramų laiką be skubėjimo ir atidžiai atlikti primatavimą. Taip pat galite paskambinti darbo valandomis.',
  },
  {
    id: 'internetu',
    question: 'Ar galima užsiregistruoti internetu?',
    answer:
      'Taip, patogų konsultacijos laiką galite pasirinkti tiesiogiai mūsų registracijos sistemoje internetu arba spustelėję mygtuką „Registruotis konsultacijai“ bet kurioje svetainės vietoje.',
  },
];

export const HERO_MEDIA = {
  image: heroAtelierImg,
  alt: 'Iliustracinė nuotrauka: Mamos Atelier atmosfera – rankomis kruopščiai siuvamas šviesus vilnonis drabužis prie siuvimo manekeno',
} as const;

export const ABOUT_MEDIA = {
  image: dressSilkImg,
  alt: 'Iliustracinė nuotrauka: dramblio kaulo ir šampano atspalvio suknelė ant siuvimo manekeno šviesioje ateljė',
} as const;
