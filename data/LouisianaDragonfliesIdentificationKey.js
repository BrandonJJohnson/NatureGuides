/* Dragonflies of Louisiana: the dataset LouisianaDragonfliesIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaDragonfliesIdentificationKey",
  "pageTitle": "Louisiana Dragonflies Identification Key",
  "description": "Interactive identification key and photo field guide to 60 species of Louisiana dragonflies, with iNaturalist data.",
  "title": "Dragonflies of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any dragonfly you encounter",
  "tabLabel": "Key Out a Dragonfly",
  "introTitle": "Identify Your Dragonfly",
  "intro": "This key guides you through a series of choices — each question narrows down the possibilities until you reach a species identification. It covers the 60 dragonflies most often recorded in Louisiana, from backyard pondhawks and dashers to rare bog and stream specialists.",
  "introNote": "Damselflies (slender, wings held closed over the back at rest) have their own guide: <a href=\"LouisianaDamselfliesIdentificationKey.html\">Damselflies of Louisiana</a>. Mature males are easiest to identify; females and young are often duller.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Skimmers & Pennants", "group": "skimmer"},
    {"label": "Darners", "group": "darner"},
    {"label": "Clubtails", "group": "clubtail"},
    {"label": "Cruisers & Baskettails", "group": "cruiser"},
    {"label": "Spiketails & Petaltail", "group": "spiketail"},
    {"label": "Most Common", "group": "common"},
    {"label": "Rare / Specialty", "group": "rare"}
  ],
  "againLabel": "Key Another Dragonfly",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Record counts: research-grade iNaturalist observations in Louisiana",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 47927, "placeId": 27},
  "resources": ["bugguide", "bugguidela"],
  "card": {
    "title": "Dragonflies",
    "description": "Identify 60 species of Louisiana dragonflies with a step-by-step key, photo gallery, and iNaturalist records.",
    "cover": "eastern_pondhawk"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "eastern_pondhawk": {
      "name": "Eastern Pondhawk",
      "sci": "Erythemis simplicicollis",
      "family": "Libellulidae",
      "length": "1.5–1.8 in",
      "features": [
        "Male powder-blue with a green face and white tip appendages",
        "Female and young bright green with black-ringed abdomen",
        "Perches on the ground or low leaves"
      ],
      "habitats": ["Ponds", "Marshes", "Lawns near water"],
      "note": "Louisiana’s most-recorded dragonfly. A fierce predator of other dragonflies.",
      "groups": ["skimmer", "common"],
      "introduced": false,
      "season": "Mar–Nov",
      "records": 4940,
      "months": [3, 10, 335, 1125, 930, 691, 680, 460, 422, 229, 50, 5],
      "taxonId": 61495,
      "bugguide": "577",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Erythemis simplicicollis",
        "url": "https://en.wikipedia.org/wiki/Erythemis_simplicicollis",
        "summary": "Erythemis simplicicollis, the eastern pondhawk, also known as the common pondhawk, is a dragonfly of the family Libellulidae, native to the eastern two-thirds of the United States and southern Ontario and Quebec, Canada. It is a dragonfly of ponds and still waters."
      }
    },
    "blue_dasher": {
      "name": "Blue Dasher",
      "sci": "Pachydiplax longipennis",
      "family": "Libellulidae",
      "length": "1.0–1.7 in",
      "features": [
        "White face and metallic green eyes",
        "Male abdomen blue with a black tip",
        "Thorax with yellow and brown stripes"
      ],
      "habitats": ["Ponds", "Ditches", "Marshes"],
      "note": "Perches on stem tips, often raising its abdomen high (obelisking) in heat.",
      "groups": ["skimmer", "common"],
      "introduced": false,
      "season": "Mar–Nov",
      "records": 4285,
      "months": [3, 9, 319, 1055, 683, 542, 668, 545, 277, 151, 33, 0],
      "taxonId": 59774,
      "bugguide": "598",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue dasher",
        "url": "https://en.wikipedia.org/wiki/Blue_dasher",
        "summary": "The blue dasher is an insect of the skimmer family. It is the only species in the genus Pachydiplax. It is widely distributed throughout North America and into the Bahamas."
      }
    },
    "great_blue_skimmer": {
      "name": "Great Blue Skimmer",
      "sci": "Libellula vibrans",
      "family": "Libellulidae",
      "length": "2.0–2.4 in",
      "features": [
        "Large; male entirely powder blue with a white face and blue eyes",
        "Female brown with a yellow stripe down the abdomen",
        "Dark wing tips in females and young"
      ],
      "habitats": ["Wooded ponds", "Swamps"],
      "note": "The largest skimmer in Louisiana; prefers shaded, wooded water.",
      "groups": ["skimmer", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 1889,
      "months": [0, 0, 21, 373, 472, 352, 311, 282, 78, 2, 0, 0],
      "taxonId": 104586,
      "bugguide": "576",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Great blue skimmer",
        "url": "https://en.wikipedia.org/wiki/Great_blue_skimmer",
        "summary": "The great blue skimmer is a dragonfly of the skimmer family. With a total length of 50 to 63 millimetres, it is one of the largest skimmers. The immature forms of the skimmer are brown in color and mature forms are blue-hued."
      }
    },
    "common_whitetail": {
      "name": "Common Whitetail",
      "sci": "Plathemis lydia",
      "family": "Libellulidae",
      "length": "1.6–1.9 in",
      "features": [
        "Male chalky-white abdomen and a broad dark band across each wing",
        "Female brown with three dark spots on each wing"
      ],
      "habitats": ["Ponds", "Ditches", "Lawns"],
      "note": "Often perches flat on the ground or on logs.",
      "groups": ["skimmer", "common"],
      "introduced": false,
      "season": "Feb–Oct",
      "records": 1066,
      "months": [1, 3, 124, 177, 126, 159, 220, 161, 84, 11, 1, 0],
      "taxonId": 84549,
      "bugguide": "603",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common whitetail",
        "url": "https://en.wikipedia.org/wiki/Common_whitetail",
        "summary": "The common whitetail or long-tailed skimmer is a common dragonfly across much of North America, with a striking and unusual appearance. The male's chunky white body, combined with the brownish-black bands on its otherwise translucent wings, give it a checkered look."
      }
    },
    "common_green_darner": {
      "name": "Common Green Darner",
      "sci": "Anax junius",
      "family": "Aeshnidae",
      "length": "2.7–3.1 in",
      "features": [
        "Bright green thorax with no stripes",
        "Male abdomen blue; female and young reddish-brown or purplish",
        "A dark \"bullseye\" spot on top of the face"
      ],
      "habitats": ["Ponds", "Marshes", "Fields"],
      "note": "Migratory: large swarms move south along the coast in fall. Rarely perches.",
      "groups": ["darner", "common"],
      "introduced": false,
      "season": "Year-round; most Feb–Nov",
      "records": 996,
      "months": [14, 11, 108, 123, 57, 20, 29, 93, 194, 246, 87, 14],
      "taxonId": 67731,
      "bugguide": "585",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Green darner",
        "url": "https://en.wikipedia.org/wiki/Green_darner",
        "summary": "The green darner or common green darner, after its resemblance to a darning needle, is a species of dragonfly in the family Aeshnidae. One of the most common and abundant species throughout North America, it also ranges south to Panama."
      }
    },
    "eastern_amberwing": {
      "name": "Eastern Amberwing",
      "sci": "Perithemis tenera",
      "family": "Libellulidae",
      "length": "0.8–1.0 in",
      "features": ["Tiny; male wings entirely amber-orange", "Female wings clear with dark spots", "Banded abdomen"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Wags its wings and abdomen and is thought to mimic a wasp.",
      "groups": ["skimmer", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 891,
      "months": [1, 0, 15, 157, 154, 119, 124, 128, 129, 57, 4, 4],
      "taxonId": 59776,
      "bugguide": "8058",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern amberwing",
        "url": "https://en.wikipedia.org/wiki/Eastern_amberwing",
        "summary": "The eastern amberwing is a species of dragonfly in the family Libellulidae. It is very small, reaching a total length of no more than 25 millimetres (0.98 in). The males have orange or amber wings, which likely contain pheomelanin. Both sexes have a red pterostigma."
      }
    },
    "needham_s_skimmer": {
      "name": "Needham's Skimmer",
      "sci": "Libellula needhami",
      "family": "Libellulidae",
      "length": "1.9–2.2 in",
      "features": [
        "Orange-red body; leading edge of wings golden",
        "Legs brown with a pale stripe",
        "Female duller yellow-brown"
      ],
      "habitats": ["Coastal marshes", "Ponds"],
      "note": "Very similar to Golden-winged Skimmer; most common near the coast.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Mar–Nov",
      "records": 648,
      "months": [0, 0, 1, 14, 99, 201, 184, 117, 31, 0, 0, 1],
      "taxonId": 68911,
      "bugguide": "15576",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Libellula needhami",
        "url": "https://en.wikipedia.org/wiki/Libellula_needhami",
        "summary": "Libellula needhami, or Needham's skimmer, is a species of skimmer in the family of dragonflies known as Libellulidae. It is found in the Bahamas, Cuba, Mexico, and the United States."
      }
    },
    "four_spotted_pennant": {
      "name": "Four-spotted Pennant",
      "sci": "Brachymesia gravida",
      "family": "Libellulidae",
      "length": "1.5–1.8 in",
      "features": [
        "Black (male) with a white wing spot (stigma)",
        "Small dark spot in the middle of each wing",
        "Perches on the very tip of a stem"
      ],
      "habitats": ["Ponds", "Ditches", "Coastal marshes"],
      "note": "Often seen fluttering atop tall stems like a flag in the wind.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Nov",
      "records": 644,
      "months": [0, 1, 1, 44, 105, 151, 133, 120, 71, 14, 4, 0],
      "taxonId": 68230,
      "bugguide": "18776",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Brachymesia gravida",
        "url": "https://en.wikipedia.org/wiki/Brachymesia_gravida",
        "summary": "Brachymesia gravida, the four-spotted pennant, is a species of skimmer in the dragonfly family Libellulidae. It is found in North America."
      }
    },
    "roseate_skimmer": {
      "name": "Roseate Skimmer",
      "sci": "Orthemis ferruginea",
      "family": "Libellulidae",
      "length": "1.8–2.0 in",
      "features": ["Male abdomen bright pink-magenta", "Thorax purplish", "Wings clear with small amber bases"],
      "habitats": ["Ponds", "Ditches", "Lakes"],
      "note": "A tropical species that has spread north; common in urban ponds.",
      "groups": ["skimmer", "common"],
      "introduced": false,
      "season": "Mar–Dec",
      "records": 566,
      "months": [3, 0, 0, 13, 52, 36, 73, 88, 128, 101, 59, 13],
      "taxonId": 68233,
      "bugguide": "2708",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Roseate skimmer",
        "url": "https://en.wikipedia.org/wiki/Roseate_skimmer",
        "summary": "The roseate skimmer is a species of dragonfly in the family Libellulidae. It is native to the Americas, where its distribution extends from the United States to Brazil. It is common and widespread. It is an introduced species in Hawaii."
      }
    },
    "slaty_skimmer": {
      "name": "Slaty Skimmer",
      "sci": "Libellula incesta",
      "family": "Libellulidae",
      "length": "1.9–2.2 in",
      "features": [
        "Male entirely dark slate-blue",
        "Black face and dark eyes",
        "Female brown with a yellow stripe and a black abdomen top"
      ],
      "habitats": ["Wooded ponds", "Swamps"],
      "note": "Perches on twigs over shaded ponds.",
      "groups": ["skimmer", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 560,
      "months": [0, 0, 0, 7, 56, 162, 207, 106, 21, 1, 0, 0],
      "taxonId": 104580,
      "bugguide": "2650",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Libellula incesta",
        "url": "https://en.wikipedia.org/wiki/Libellula_incesta",
        "summary": "Libellula incesta, the slaty skimmer, is a dragonfly of the skimmer family, native to eastern United States and southern Ontario, Quebec, and New Brunswick. Adults are 5.28 cm (2.08 in) long. Mature males are dark blue with black heads. Females and juveniles have brown abdomens with a darker stripe down their backs."
      }
    },
    "halloween_pennant": {
      "name": "Halloween Pennant",
      "sci": "Celithemis eponina",
      "family": "Libellulidae",
      "length": "1.2–1.6 in",
      "features": ["Orange wings with dark brown bands", "Flutters like a butterfly", "Perches on stem tips"],
      "habitats": ["Marshy ponds", "Lakes", "Fields"],
      "note": "Its orange-and-black wings explain the name.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 420,
      "months": [0, 0, 2, 13, 57, 146, 132, 54, 11, 4, 1, 0],
      "taxonId": 50147,
      "bugguide": "2591",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Halloween pennant",
        "url": "https://en.wikipedia.org/wiki/Halloween_pennant",
        "summary": "The Halloween pennant is a species of dragonfly in the family Libellulidae. It is native to eastern North America, as well as the West Indies."
      }
    },
    "blue_corporal": {
      "name": "Blue Corporal",
      "sci": "Ladona deplanata",
      "family": "Libellulidae",
      "length": "1.4–1.7 in",
      "features": [
        "Male powder-blue with dark streaks at the wing bases",
        "Female brown with two pale \"corporal\" stripes on the thorax"
      ],
      "habitats": ["Ponds", "Lakes"],
      "note": "An early-spring species; perches on the ground or logs.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Feb–May",
      "records": 270,
      "months": [1, 12, 146, 109, 2, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 103927,
      "bugguide": "27364",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue corporal",
        "url": "https://en.wikipedia.org/wiki/Blue_corporal",
        "summary": "The blue corporal, also known as little corporal, is a dragonfly in the Libellulidae, or skimmer family. First described as Libellula deplanata by Jules Pierre Rambur in 1842, it is common across much of the eastern United States."
      }
    },
    "wandering_glider": {
      "name": "Wandering Glider",
      "sci": "Pantala flavescens",
      "family": "Libellulidae",
      "length": "1.8–2.0 in",
      "features": ["Golden-yellow body", "Broad hindwings; flies almost constantly", "Wings clear"],
      "habitats": ["Open fields", "Ponds", "Coast"],
      "note": "The world’s most widespread dragonfly; flies across oceans.",
      "groups": ["skimmer", "common"],
      "introduced": false,
      "season": "Apr–Nov",
      "records": 264,
      "months": [0, 0, 0, 0, 4, 7, 56, 76, 56, 44, 20, 1],
      "taxonId": 108344,
      "bugguide": "8933",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Pantala flavescens",
        "url": "https://en.wikipedia.org/wiki/Pantala_flavescens",
        "summary": "Pantala flavescens, the globe skimmer, globe wanderer or wandering glider, is a wide-ranging dragonfly of the family Libellulidae. This species and Pantala hymenaea, the \"spot-winged glider\", are the only members of the genus Pantala. It was first described by Johan Christian Fabricius in 1798."
      }
    },
    "golden_winged_skimmer": {
      "name": "Golden-winged Skimmer",
      "sci": "Libellula auripennis",
      "family": "Libellulidae",
      "length": "1.9–2.2 in",
      "features": ["Orange-red body; leading edge of wings bright gold", "Legs black", "Female duller orange-brown"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Look-alike of Needham’s Skimmer; separated by leg colour.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 234,
      "months": [0, 0, 0, 7, 60, 62, 68, 32, 6, 0, 0, 0],
      "taxonId": 104571,
      "bugguide": "3825",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Libellula auripennis",
        "url": "https://en.wikipedia.org/wiki/Libellula_auripennis",
        "summary": "Libellula auripennis, the golden-winged skimmer, is a species of skimmer in the family Libellulidae. It is found in North America."
      }
    },
    "swamp_darner": {
      "name": "Swamp Darner",
      "sci": "Epiaeschna heros",
      "family": "Aeshnidae",
      "length": "3.3–3.6 in",
      "features": [
        "Very large; brown thorax with two broad green side stripes",
        "Abdomen brown with thin green rings",
        "Blue eyes in mature adults"
      ],
      "habitats": ["Wooded swamps", "Forest ponds"],
      "note": "One of the largest dragonflies in North America. Often flies into houses and garages.",
      "groups": ["darner"],
      "introduced": false,
      "season": "Mar–Jul",
      "records": 233,
      "months": [0, 2, 44, 51, 52, 45, 24, 10, 5, 0, 0, 0],
      "taxonId": 100034,
      "bugguide": "2584",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Epiaeschna heros",
        "url": "https://en.wikipedia.org/wiki/Epiaeschna_heros",
        "summary": "Epiaeschna heros, the swamp darner, is a species of darner in the dragonfly family Aeshnidae. It is found in eastern North America. It is the only extant member of the genus Epiaeschna, a genus that is well-represented in fossil specimens found in Eurasia, suggesting a wider distribution during the mid-Cenozoic."
      }
    },
    "black_saddlebags": {
      "name": "Black Saddlebags",
      "sci": "Tramea lacerata",
      "family": "Libellulidae",
      "length": "2.0–2.2 in",
      "features": ["Black body", "Large black patch at the base of each hindwing"],
      "habitats": ["Ponds", "Fields", "Coast"],
      "note": "The black patches look like saddlebags in flight. Migratory.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Mar–Nov",
      "records": 221,
      "months": [0, 0, 4, 22, 14, 17, 19, 24, 57, 47, 17, 0],
      "taxonId": 52865,
      "bugguide": "3821",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Black saddlebags",
        "url": "https://en.wikipedia.org/wiki/Black_saddlebags",
        "summary": "The black saddlebags is a species of skimmer dragonfly found throughout North America. It has distinctive wings with characteristic black blotches at their proximal ends, which make the dragonfly look as though it is wearing saddlebags."
      }
    },
    "variegated_meadowhawk": {
      "name": "Variegated Meadowhawk",
      "sci": "Sympetrum corruptum",
      "family": "Libellulidae",
      "length": "1.5–1.7 in",
      "features": [
        "Red to orange-brown abdomen with pale yellow-white side spots",
        "Two pale spots on each side of the thorax"
      ],
      "habitats": ["Ponds", "Fields"],
      "note": "A migrant that arrives in fall and stays through the winter in Louisiana.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Sep–May",
      "records": 206,
      "months": [2, 1, 25, 15, 5, 0, 0, 0, 0, 54, 83, 23],
      "taxonId": 68138,
      "bugguide": "6538",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Variegated meadowhawk",
        "url": "https://en.wikipedia.org/wiki/Variegated_meadowhawk",
        "summary": "The variegated meadowhawk is a dragonfly of the family Libellulidae, native to North America."
      }
    },
    "seaside_dragonlet": {
      "name": "Seaside Dragonlet",
      "sci": "Erythrodiplax berenice",
      "family": "Libellulidae",
      "length": "1.1–1.4 in",
      "features": ["Male black with a bluish tint", "Female variable: striped yellow-and-black or male-like", "Small"],
      "habitats": ["Salt marshes", "Coastal ponds"],
      "note": "The only North American dragonfly that breeds in salt water.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Mar–Nov",
      "records": 176,
      "months": [0, 0, 3, 45, 25, 36, 26, 16, 21, 4, 0, 0],
      "taxonId": 100391,
      "bugguide": "3826",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Erythrodiplax berenice",
        "url": "https://en.wikipedia.org/wiki/Erythrodiplax_berenice",
        "summary": "Erythrodiplax berenice, commonly known as the seaside dragonlet, is a species of dragonfly in the family Libellulidae. It is found mainly at coastal marshes, mangrove swamps, and alkaline lakes of eastern North America. It is unique among dragonflies of the western hemisphere in that it can breed in seawater."
      }
    },
    "banded_pennant": {
      "name": "Banded Pennant",
      "sci": "Celithemis fasciata",
      "family": "Libellulidae",
      "length": "1.2–1.6 in",
      "features": ["Black body", "Wings clear with dark bands across them"],
      "habitats": ["Marshy ponds", "Lakes"],
      "note": "Perches on stem tips over water.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 174,
      "months": [0, 0, 0, 17, 58, 37, 34, 19, 7, 3, 0, 0],
      "taxonId": 96907,
      "bugguide": "594",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Celithemis fasciata",
        "url": "https://en.wikipedia.org/wiki/Celithemis_fasciata",
        "summary": "Celithemis fasciata, commonly known as the banded pennant, is a species of dragonfly in the skimmer family. It is native to the United States, where it is found in the south-central, southeastern, and eastern regions."
      }
    },
    "little_blue_dragonlet": {
      "name": "Little Blue Dragonlet",
      "sci": "Erythrodiplax minuscula",
      "family": "Libellulidae",
      "length": "0.8–1.0 in",
      "features": ["Tiny; male powder-blue", "Dark face", "Female yellow with black stripes"],
      "habitats": ["Ponds", "Grassy marshes"],
      "note": "Perches low on grass stems.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Mar–Nov",
      "records": 170,
      "months": [0, 0, 7, 20, 32, 33, 18, 26, 16, 9, 3, 6],
      "taxonId": 100403,
      "bugguide": "590",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Erythrodiplax minuscula",
        "url": "https://en.wikipedia.org/wiki/Erythrodiplax_minuscula",
        "summary": "Erythrodiplax minuscula, the little blue dragonlet, is a species of skimmer in the dragonfly family Libellulidae. It is found in North America."
      }
    },
    "two_striped_forceptail": {
      "name": "Two-striped Forceptail",
      "sci": "Aphylla williamsoni",
      "family": "Gomphidae",
      "length": "2.4–2.6 in",
      "features": [
        "Two narrow dark stripes on each side of the thorax",
        "Abdomen ends in long curved claspers, no club",
        "Tip of the abdomen reddish-brown"
      ],
      "habitats": ["Ponds", "Lakes", "Slow rivers"],
      "note": "Perches on twigs over water with the abdomen raised.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "May–Sep",
      "records": 145,
      "months": [0, 0, 0, 1, 10, 38, 42, 45, 7, 2, 0, 0],
      "taxonId": 94282,
      "bugguide": "28713",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Aphylla williamsoni",
        "url": "https://en.wikipedia.org/wiki/Aphylla_williamsoni",
        "summary": "Aphylla williamsoni, the two-striped forceptail, is a species of clubtails in the family Gomphidae. It is found in North America."
      }
    },
    "red_saddlebags": {
      "name": "Red Saddlebags",
      "sci": "Tramea onusta",
      "family": "Libellulidae",
      "length": "1.7–1.9 in",
      "features": ["Red body", "Narrow red-brown band at the base of each hindwing"],
      "habitats": ["Ponds", "Fields"],
      "note": "A western and southern species; often glides with other saddlebags.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 121,
      "months": [1, 2, 3, 5, 2, 13, 15, 27, 15, 29, 9, 0],
      "taxonId": 114314,
      "bugguide": "6415",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red-mantled saddlebags",
        "url": "https://en.wikipedia.org/wiki/Red-mantled_saddlebags",
        "summary": "The red-mantled saddlebags or red saddlebags is a species of skimmer dragonfly found in North America, Central America, and the Caribbean."
      }
    },
    "calico_pennant": {
      "name": "Calico Pennant",
      "sci": "Celithemis elisa",
      "family": "Libellulidae",
      "length": "1.1–1.3 in",
      "features": ["Small; red heart-shaped marks along the abdomen top", "Dark spots at the wing bases and red veins"],
      "habitats": ["Marshy ponds"],
      "note": "Perches on stem tips; females have yellow markings instead of red.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 116,
      "months": [0, 0, 3, 40, 30, 9, 12, 17, 3, 2, 0, 0],
      "taxonId": 63160,
      "bugguide": "595",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Celithemis elisa",
        "url": "https://en.wikipedia.org/wiki/Celithemis_elisa",
        "summary": "The calico pennant is a species of dragonfly in the family Libellulidae. It is native to eastern Canada and eastern United States."
      }
    },
    "yellow_sided_skimmer": {
      "name": "Yellow-sided Skimmer",
      "sci": "Libellula flavida",
      "family": "Libellulidae",
      "length": "1.8–2.0 in",
      "features": [
        "Male pale blue with yellow sides to the thorax",
        "Female brown with a bright yellow side stripe",
        "Pale stigma"
      ],
      "habitats": ["Seeps", "Bogs", "Ponds"],
      "note": "A southeastern skimmer of boggy places.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 105,
      "months": [0, 0, 0, 5, 21, 35, 30, 10, 3, 1, 0, 0],
      "taxonId": 104576,
      "bugguide": "4087",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Libellula flavida",
        "url": "https://en.wikipedia.org/wiki/Libellula_flavida",
        "summary": "Libellula flavida, the yellow-sided skimmer, is a species of skimmer in the family of dragonflies known as Libellulidae. It is found in North America."
      }
    },
    "ashy_clubtail": {
      "name": "Ashy Clubtail",
      "sci": "Phanogomphus lividus",
      "family": "Gomphidae",
      "length": "1.9–2.1 in",
      "features": [
        "Dull grayish-brown overall with few markings",
        "Small club at the abdomen tip",
        "Eyes widely separated"
      ],
      "habitats": ["Streams", "Lakes with sandy shores"],
      "note": "An early-spring clubtail; perches on the ground or leaves.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "Mar–May",
      "records": 100,
      "months": [0, 0, 60, 37, 1, 0, 0, 0, 0, 0, 1, 1],
      "taxonId": 520951,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Phanogomphus lividus",
        "url": "https://en.wikipedia.org/wiki/Phanogomphus_lividus",
        "summary": "Phanogomphus lividus, the ashy clubtail, is a species of clubtail in the dragonfly family Gomphidae."
      }
    },
    "carolina_saddlebags": {
      "name": "Carolina Saddlebags",
      "sci": "Tramea carolina",
      "family": "Libellulidae",
      "length": "1.9–2.1 in",
      "features": ["Red body", "Large dark red-brown patch at the base of each hindwing"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Differs from Red Saddlebags by the larger, darker wing patch.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 99,
      "months": [1, 0, 1, 8, 24, 14, 14, 10, 13, 11, 3, 0],
      "taxonId": 68229,
      "bugguide": "3828",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Tramea carolina",
        "url": "https://en.wikipedia.org/wiki/Tramea_carolina",
        "summary": "Tramea carolina, the Carolina saddlebags, is a species of dragonfly native to eastern North America."
      }
    },
    "common_sanddragon": {
      "name": "Common Sanddragon",
      "sci": "Progomphus obscurus",
      "family": "Gomphidae",
      "length": "2.1–2.5 in",
      "features": ["Brown and yellow with a long, slender abdomen", "Very small club", "Rests flat on sand or low twigs"],
      "habitats": ["Sandy streams", "Sandy lakeshores"],
      "note": "Larvae burrow in sand; adults are usually found right on sandy banks.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 95,
      "months": [1, 0, 6, 8, 23, 25, 18, 6, 3, 2, 1, 2],
      "taxonId": 110625,
      "bugguide": "573",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Progomphus obscurus",
        "url": "https://en.wikipedia.org/wiki/Progomphus_obscurus",
        "summary": "Progomphus obscurus, the common sanddragon, is a species of dragonfly in the family Gomphidae, found in eastern United States and southern Ontario."
      }
    },
    "lancet_clubtail": {
      "name": "Lancet Clubtail",
      "sci": "Phanogomphus exilis",
      "family": "Gomphidae",
      "length": "1.6–1.8 in",
      "features": ["Small; black and yellow", "Yellow stripe along the top of the abdomen", "Narrow club"],
      "habitats": ["Ponds", "Lakes", "Slow streams"],
      "note": "One of the most widespread small clubtails; perches on the ground near water.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "Mar–Jun",
      "records": 92,
      "months": [0, 2, 56, 32, 2, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 520958,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Phanogomphus exilis",
        "url": "https://en.wikipedia.org/wiki/Phanogomphus_exilis",
        "summary": "Phanogomphus exilis, the lancet clubtail, is a species of dragonfly in the family Gomphidae widespread and common throughout southern Manitoba, Ontario, and the northeastern United States."
      }
    },
    "regal_darner": {
      "name": "Regal Darner",
      "sci": "Coryphaeschna ingens",
      "family": "Aeshnidae",
      "length": "3.4–3.8 in",
      "features": [
        "Very long, slender abdomen, dark with small pale green spots",
        "Brown thorax with thin green stripes",
        "Green-blue eyes"
      ],
      "habitats": ["Lakes", "Large ponds", "Swamps"],
      "note": "A southern species of lakes with emergent vegetation; flies high and fast.",
      "groups": ["darner"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 88,
      "months": [0, 0, 2, 25, 22, 12, 8, 6, 11, 2, 0, 0],
      "taxonId": 98538,
      "bugguide": "3991",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Coryphaeschna ingens",
        "url": "https://en.wikipedia.org/wiki/Coryphaeschna_ingens",
        "summary": "Coryphaeschna ingens, the regal darner, is a species of darner in the dragonfly family Aeshnidae. It is found in the Caribbean Sea and North America."
      }
    },
    "prince_baskettail": {
      "name": "Prince Baskettail",
      "sci": "Epitheca princeps",
      "family": "Corduliidae",
      "length": "2.6–3.1 in",
      "features": [
        "Three dark spots on each wing: base, middle and tip",
        "Brown, hairy thorax; green eyes",
        "Long, slender brown abdomen"
      ],
      "habitats": ["Lakes", "Large ponds", "Rivers"],
      "note": "Flies continuously high over open water, often for hours.",
      "groups": ["cruiser"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 85,
      "months": [0, 0, 1, 9, 22, 36, 13, 4, 0, 0, 0, 0],
      "taxonId": 100215,
      "bugguide": "4057",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Epitheca princeps",
        "url": "https://en.wikipedia.org/wiki/Epitheca_princeps",
        "summary": "Epitheca princeps, the prince baskettail, is a species of emerald dragonfly in the family Corduliidae. It is found in North America."
      }
    },
    "widow_skimmer": {
      "name": "Widow Skimmer",
      "sci": "Libellula luctuosa",
      "family": "Libellulidae",
      "length": "1.7–2.0 in",
      "features": [
        "Dark brown on the inner half of each wing",
        "Mature male has a white band beyond the dark",
        "Abdomen whitish-blue in males"
      ],
      "habitats": ["Ponds", "Ditches"],
      "note": "Perches on twigs and weed tops around ponds.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "May–Sep",
      "records": 83,
      "months": [0, 0, 0, 0, 17, 34, 17, 13, 2, 0, 0, 0],
      "taxonId": 47934,
      "bugguide": "586",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Widow skimmer",
        "url": "https://en.wikipedia.org/wiki/Widow_skimmer",
        "summary": "The widow skimmer is one of the group of dragonflies known as king skimmers. The nymphs live in the water, molting and growing until they are ready to emerge from the water and then molting a final time to reveal their wings."
      }
    },
    "gray_petaltail": {
      "name": "Gray Petaltail",
      "sci": "Tachopteryx thoreyi",
      "family": "Petaluridae",
      "length": "2.8–3.2 in",
      "features": ["Gray and black body", "Eyes widely separated", "Clear wings with long dark stigma"],
      "habitats": ["Forest seeps", "Wooded hillsides"],
      "note": "An ancient lineage. Often lands on tree trunks — and on people.",
      "groups": ["spiketail", "rare"],
      "introduced": false,
      "season": "Apr–Jul",
      "records": 83,
      "months": [0, 0, 12, 23, 31, 12, 4, 0, 0, 1, 0, 0],
      "taxonId": 113722,
      "bugguide": "4019",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Tachopteryx",
        "url": "https://en.wikipedia.org/wiki/Tachopteryx",
        "summary": "Tachopteryx thoreyi, commonly known as the gray petaltail and Thorey's grayback, is a species of dragonfly. It is native to the East Coast of the United States from New York to Florida, and west to Texas. This species is the only member of the monotypic genus Tachopteryx."
      }
    },
    "painted_skimmer": {
      "name": "Painted Skimmer",
      "sci": "Libellula semifasciata",
      "family": "Libellulidae",
      "length": "1.6–1.8 in",
      "features": ["Yellow-orange body", "Wings with dark spots along the leading edge and amber patches"],
      "habitats": ["Marshy ponds", "Ditches"],
      "note": "An early-summer species of weedy ponds.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Aug",
      "records": 79,
      "months": [0, 1, 14, 40, 13, 8, 3, 0, 0, 0, 0, 0],
      "taxonId": 104585,
      "bugguide": "4085",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Libellula semifasciata",
        "url": "https://en.wikipedia.org/wiki/Libellula_semifasciata",
        "summary": "Libellula semifasciata, the painted skimmer, is an uncommon eastern North American skimmer dragonfly, found from New Brunswick, Canada as far south as Texas and Florida."
      }
    },
    "sarracenia_spiketail": {
      "name": "Sarracenia Spiketail",
      "sci": "Zoraena sarracenia",
      "family": "Cordulegastridae",
      "length": "2.4–2.6 in",
      "features": [
        "Black with yellow side spots running down the abdomen",
        "Green eyes that just touch on top",
        "Female has a spike-like ovipositor"
      ],
      "habitats": ["Pitcher-plant bogs", "Seepage streams"],
      "note": "A rare Gulf Coast specialty of pitcher-plant (Sarracenia) bogs. Only described in 2000.",
      "groups": ["spiketail", "rare"],
      "introduced": false,
      "season": "Mar–May",
      "records": 77,
      "months": [1, 0, 38, 38, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 1578652,
      "status": {"iucn": "EN"}
    },
    "spot_winged_glider": {
      "name": "Spot-winged Glider",
      "sci": "Pantala hymenaea",
      "family": "Libellulidae",
      "length": "1.8–2.0 in",
      "features": ["Brownish-gold body", "Small round dark spot at the base of each hindwing"],
      "habitats": ["Open fields", "Ponds"],
      "note": "A strong flier and migrant like Wandering Glider.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Nov",
      "records": 75,
      "months": [0, 0, 0, 3, 12, 15, 20, 21, 4, 0, 0, 0],
      "taxonId": 52584,
      "bugguide": "25585",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Pantala hymenaea",
        "url": "https://en.wikipedia.org/wiki/Pantala_hymenaea",
        "summary": "Pantala hymenaea is a dragonfly of the family Libellulidae. It is a migratory species and is native to North, Central and South America, travelling widely and breeding in temporary water bodies. It looks very similar to the wandering glider, with the addition of a dark basal spot on the hindwing."
      }
    },
    "cyrano_darner": {
      "name": "Cyrano Darner",
      "sci": "Nasiaeschna pentacantha",
      "family": "Aeshnidae",
      "length": "2.8–3.1 in",
      "features": [
        "Forehead juts forward like a nose in side view",
        "Brown thorax with green stripes",
        "Abdomen with blue-green spots"
      ],
      "habitats": ["Wooded ponds", "Slow streams", "Swamps"],
      "note": "Named for Cyrano de Bergerac’s nose. Patrols shaded shorelines.",
      "groups": ["darner"],
      "introduced": false,
      "season": "Apr–Aug",
      "records": 67,
      "months": [0, 1, 15, 17, 8, 14, 5, 5, 1, 0, 0, 1],
      "taxonId": 106623,
      "bugguide": "18152",
      "status": {"iucn": "LC"}
    },
    "marl_pennant": {
      "name": "Marl Pennant",
      "sci": "Macrodiplax balteata",
      "family": "Libellulidae",
      "length": "1.5–1.7 in",
      "features": ["Male black with a dark brown band across the hindwing base", "Female dark with yellow markings"],
      "habitats": ["Coastal marshes", "Brackish ponds"],
      "note": "A coastal species that perches on stems over brackish water.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 63,
      "months": [0, 0, 0, 1, 9, 7, 15, 5, 15, 11, 0, 0],
      "taxonId": 104993,
      "bugguide": "18786",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Macrodiplax balteata",
        "url": "https://en.wikipedia.org/wiki/Macrodiplax_balteata",
        "summary": "Macrodiplax balteata, the marl pennant, is a species of dragonfly in the genus Macrodiplax. It occurs in the southern United States, the Caribbean and South America."
      }
    },
    "hyacinth_glider": {
      "name": "Hyacinth Glider",
      "sci": "Miathyria marcella",
      "family": "Libellulidae",
      "length": "1.4–1.6 in",
      "features": ["Reddish body; violet-blue face in males", "Amber patch at the base of each hindwing"],
      "habitats": ["Ponds with floating plants"],
      "note": "Breeds among water hyacinth and other floating plants.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Nov",
      "records": 58,
      "months": [0, 0, 1, 2, 3, 6, 5, 8, 10, 20, 3, 0],
      "taxonId": 105699,
      "bugguide": "72020",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Miathyria marcella",
        "url": "https://en.wikipedia.org/wiki/Miathyria_marcella",
        "summary": "Miathyria marcella, the hyacinth glider, is a species of skimmer in the dragonfly family Libellulidae. It is found in the Caribbean Sea, Central America, North America, and South America."
      }
    },
    "broad_striped_forceptail": {
      "name": "Broad-striped Forceptail",
      "sci": "Aphylla angustifolia",
      "family": "Gomphidae",
      "length": "2.4–2.6 in",
      "features": [
        "One broad dark stripe on each side of the thorax",
        "Long curved claspers, no club",
        "Abdomen tip reddish"
      ],
      "habitats": ["Lakes", "Slow rivers"],
      "note": "Very similar to Two-striped Forceptail: count the stripes on the thorax side.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "May–Sep",
      "records": 55,
      "months": [0, 0, 0, 0, 9, 17, 22, 6, 1, 0, 0, 0],
      "taxonId": 94273,
      "bugguide": "61133",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Aphylla angustifolia",
        "url": "https://en.wikipedia.org/wiki/Aphylla_angustifolia",
        "summary": "Aphylla angustifolia, the broad-striped forceptail, is a species of clubtail in the family of dragonflies known as Gomphidae. It is found in Central America and North America."
      }
    },
    "oklahoma_clubtail": {
      "name": "Oklahoma Clubtail",
      "sci": "Phanogomphus oklahomensis",
      "family": "Gomphidae",
      "length": "1.7–1.9 in",
      "features": ["Small; black and yellow", "Abdomen mostly black with little yellow on top", "Narrow club"],
      "habitats": ["Forest streams", "Small rivers"],
      "note": "Look-alike of Lancet Clubtail, but darker and found along streams.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "Mar–May",
      "records": 55,
      "months": [0, 0, 21, 31, 3, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 520993,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Phanogomphus oklahomensis",
        "url": "https://en.wikipedia.org/wiki/Phanogomphus_oklahomensis",
        "summary": "Phanogomphus oklahomensis, the Oklahoma clubtail, is a species of clubtail in the dragonfly family Gomphidae. It is found in the south central United States."
      }
    },
    "arrowhead_spiketail": {
      "name": "Arrowhead Spiketail",
      "sci": "Zoraena obliqua",
      "family": "Cordulegastridae",
      "length": "2.6–3.1 in",
      "features": [
        "Black with yellow arrowhead-shaped marks along the top of the abdomen",
        "Green eyes that just touch on top"
      ],
      "habitats": ["Small forest streams", "Seeps"],
      "note": "Patrols tiny trickling forest streams low over the water.",
      "groups": ["spiketail", "rare"],
      "introduced": false,
      "season": "May–Jul",
      "records": 53,
      "months": [0, 0, 3, 4, 22, 18, 5, 0, 0, 0, 0, 1],
      "taxonId": 1578650,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Zoraena obliqua",
        "url": "https://en.wikipedia.org/wiki/Zoraena_obliqua",
        "summary": "Zoraena obliqua, the arrowhead spiketail, is a species of spiketail in the dragonfly family Cordulegastridae. It is found in North America, often in clearings near small rivers and streams."
      }
    },
    "red_tailed_pennant": {
      "name": "Red-tailed Pennant",
      "sci": "Brachymesia furcata",
      "family": "Libellulidae",
      "length": "1.4–1.7 in",
      "features": ["Red abdomen tip with a darker thorax", "Small brown spot at the hindwing base"],
      "habitats": ["Coastal ponds", "Lakes"],
      "note": "A southern species found mainly near the coast.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "May–Oct",
      "records": 52,
      "months": [0, 0, 0, 0, 5, 12, 5, 15, 8, 7, 0, 0],
      "taxonId": 95982,
      "bugguide": "27006",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Brachymesia furcata",
        "url": "https://en.wikipedia.org/wiki/Brachymesia_furcata",
        "summary": "Brachymesia furcata, commonly known as the red-tailed pennant, is part of the dragonfly order Odonata. It is a species of skimmer belonging to Libellulidae, one of the largest dragonfly families in the world."
      }
    },
    "black_shouldered_spinyleg": {
      "name": "Black-shouldered Spinyleg",
      "sci": "Dromogomphus spinosus",
      "family": "Gomphidae",
      "length": "2.3–2.6 in",
      "features": [
        "Very long hind legs with long spines",
        "Black stripe on the \"shoulder\" of the thorax",
        "Club with yellow sides"
      ],
      "habitats": ["Rivers", "Large streams", "Lakes"],
      "note": "Perches on rocks, logs and the ground near water.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "May–Sep",
      "records": 52,
      "months": [0, 0, 0, 0, 11, 22, 16, 2, 0, 0, 0, 2],
      "taxonId": 99609,
      "bugguide": "6388",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Dromogomphus spinosus",
        "url": "https://en.wikipedia.org/wiki/Dromogomphus_spinosus",
        "summary": "Dromogomphus spinosus, the black-shouldered spinyleg, is a species of dragonflies in the family Gomphidae."
      }
    },
    "blue_faced_meadowhawk": {
      "name": "Blue-faced Meadowhawk",
      "sci": "Sympetrum ambiguum",
      "family": "Libellulidae",
      "length": "1.2–1.4 in",
      "features": ["Bright blue face", "Red abdomen (male); brown in females"],
      "habitats": ["Wooded ponds", "Swamps"],
      "note": "Perches in shade at the edges of wooded ponds.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Jun–Nov",
      "records": 48,
      "months": [0, 0, 0, 0, 3, 2, 3, 4, 5, 15, 15, 1],
      "taxonId": 113498,
      "bugguide": "593",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Sympetrum ambiguum",
        "url": "https://en.wikipedia.org/wiki/Sympetrum_ambiguum",
        "summary": "Sympetrum ambiguum, the blue-faced meadowhawk, is a dragonfly of the family Libellulidae."
      }
    },
    "spangled_skimmer": {
      "name": "Spangled Skimmer",
      "sci": "Libellula cyanea",
      "family": "Libellulidae",
      "length": "1.4–1.7 in",
      "features": [
        "Wing spot (stigma) half black, half white",
        "Male powder-blue with a dark face",
        "Female brown with yellow stripes"
      ],
      "habitats": ["Ponds", "Lakes"],
      "note": "The black-and-white stigma is unique among Louisiana skimmers.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Aug",
      "records": 47,
      "months": [0, 0, 0, 7, 25, 15, 0, 0, 0, 0, 0, 0],
      "taxonId": 104575,
      "bugguide": "600",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Libellula cyanea",
        "url": "https://en.wikipedia.org/wiki/Libellula_cyanea",
        "summary": "Libellula cyanea, the spangled skimmer, is a species of dragonfly in the genus Libellula, native to the United States of America. Males have a blue thorax and abdomen."
      }
    },
    "swift_river_cruiser": {
      "name": "Swift River Cruiser",
      "sci": "Macromia illinoiensis",
      "family": "Macromiidae",
      "length": "2.7–3.0 in",
      "features": [
        "Black with one yellow stripe on each side of the thorax",
        "Yellow ring around the middle of the abdomen",
        "Bright green eyes"
      ],
      "habitats": ["Rivers", "Lakes"],
      "note": "Patrols long beats over open water without perching.",
      "groups": ["cruiser"],
      "introduced": false,
      "season": "May–Aug",
      "records": 46,
      "months": [4, 1, 1, 1, 14, 6, 2, 11, 3, 1, 1, 1],
      "taxonId": 105034,
      "bugguide": "18213",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Macromia illinoiensis",
        "url": "https://en.wikipedia.org/wiki/Macromia_illinoiensis",
        "summary": "Macromia illinoiensis, also known as the swift river cruiser or the Illinois river cruiser, is a species of dragonfly in the family Macromiidae. It was described by Walsh in 1862."
      }
    },
    "stream_cruiser": {
      "name": "Stream Cruiser",
      "sci": "Macromia transversa",
      "family": "Macromiidae",
      "length": "2.2–2.6 in",
      "features": ["Brown thorax with a yellow side stripe", "Small yellow spots along the abdomen", "Green eyes"],
      "habitats": ["Forest streams"],
      "note": "A smaller cruiser of small forest streams.",
      "groups": ["cruiser"],
      "introduced": false,
      "season": "Apr–Jun",
      "records": 46,
      "months": [0, 4, 27, 12, 1, 0, 0, 0, 0, 0, 1, 1],
      "taxonId": 1618798,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Macromia transversa",
        "url": "https://en.wikipedia.org/wiki/Macromia_transversa",
        "summary": "Macromia transversa, commonly known as the stream cruiser, is a species of dragonfly in the family Macromiidae. It is found in North America."
      }
    },
    "dragonhunter": {
      "name": "Dragonhunter",
      "sci": "Hagenius brevistylus",
      "family": "Gomphidae",
      "length": "3.1–3.6 in",
      "features": [
        "Very large; black with yellow stripes and spots",
        "Small head for its size, eyes widely separated",
        "Long legs"
      ],
      "habitats": ["Rivers", "Large streams"],
      "note": "Catches and eats other large dragonflies, even swallowtail butterflies.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "May–Sep",
      "records": 44,
      "months": [1, 0, 2, 2, 10, 6, 5, 9, 0, 2, 1, 6],
      "taxonId": 102006,
      "bugguide": "17837",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Dragonhunter",
        "url": "https://en.wikipedia.org/wiki/Dragonhunter",
        "summary": "The dragonhunter is a clubtail dragonfly of the eastern United States and southeastern Canada."
      }
    },
    "russet_tipped_clubtail": {
      "name": "Russet-tipped Clubtail",
      "sci": "Stylurus plagiatus",
      "family": "Gomphidae",
      "length": "2.3–2.6 in",
      "features": ["Greenish thorax with brown stripes", "Rusty-orange tip to the abdomen", "Green eyes"],
      "habitats": ["Rivers", "Large lakes"],
      "note": "A late-summer clubtail that hangs from leaves of trees near rivers.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "Jul–Oct",
      "records": 44,
      "months": [0, 0, 1, 0, 2, 11, 16, 9, 5, 0, 0, 0],
      "taxonId": 113407,
      "bugguide": "5568",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Stylurus plagiatus",
        "url": "https://en.wikipedia.org/wiki/Stylurus_plagiatus",
        "summary": "Stylurus plagiatus, the russet-tipped clubtail, is a species of clubtail in the dragonfly family Gomphidae. It is found in Central America and North America."
      }
    },
    "jade_clubtail": {
      "name": "Jade Clubtail",
      "sci": "Arigomphus submedianus",
      "family": "Gomphidae",
      "length": "2.2–2.4 in",
      "features": ["Pale jade-green thorax with few dark stripes", "Blue-green eyes", "Club with yellow-orange sides"],
      "habitats": ["Ponds", "Lakes"],
      "note": "A pond clubtail; perches on the ground or floating vegetation.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "Apr–Jul",
      "records": 43,
      "months": [0, 0, 1, 2, 17, 10, 6, 7, 0, 0, 0, 0],
      "taxonId": 94624,
      "bugguide": "10864",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Jade clubtail",
        "url": "https://en.wikipedia.org/wiki/Jade_clubtail",
        "summary": "The jade clubtail is a dragonfly in the family Gomphidae. Its total length is 51 to 55 mm. The jade clubtail species typically are around for the spring and summer season, from April to July."
      }
    },
    "cocoa_clubtail": {
      "name": "Cocoa Clubtail",
      "sci": "Gomphurus hybridus",
      "family": "Gomphidae",
      "length": "2.2–2.5 in",
      "features": ["Brown thorax with yellow stripes", "Wide club with bright yellow side spots", "Gray-green eyes"],
      "habitats": ["Rivers", "Large streams"],
      "note": "Perches on leaves and sand along rivers.",
      "groups": ["clubtail"],
      "introduced": false,
      "season": "Apr–Jun",
      "records": 43,
      "months": [0, 0, 28, 13, 2, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 520975,
      "status": {"iucn": "LC"}
    },
    "fawn_darner": {
      "name": "Fawn Darner",
      "sci": "Boyeria vinosa",
      "family": "Aeshnidae",
      "length": "2.4–2.8 in",
      "features": [
        "Overall fawn-brown with paired pale yellow spots on the thorax",
        "Abdomen brown with small pale spots",
        "Wings slightly smoky"
      ],
      "habitats": ["Shaded streams", "Rivers"],
      "note": "Flies low along stream banks, mostly at dawn and dusk; hangs in shade during the day.",
      "groups": ["darner"],
      "introduced": false,
      "season": "May–Oct",
      "records": 42,
      "months": [1, 0, 2, 0, 15, 6, 5, 7, 0, 1, 1, 4],
      "taxonId": 95958,
      "bugguide": "4302",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Boyeria vinosa",
        "url": "https://en.wikipedia.org/wiki/Boyeria_vinosa",
        "summary": "Boyeria vinosa, the fawn darner, is a species of dragonfly in the family Aeshnidae. It is found in south-eastern Canada and eastern USA. Its natural habitat is rivers. They are most active at dusk, and may be common but overlooked in an area due to only being active in low light conditions."
      }
    },
    "bar_winged_skimmer": {
      "name": "Bar-winged Skimmer",
      "sci": "Libellula axilena",
      "family": "Libellulidae",
      "length": "1.8–2.1 in",
      "features": ["Dark bar along the leading edge of each wing", "Male powder-blue with a white face"],
      "habitats": ["Wooded ponds", "Swamps"],
      "note": "Similar to Great Blue Skimmer but smaller, with dark wing bars.",
      "groups": ["skimmer"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 38,
      "months": [0, 0, 0, 3, 8, 9, 9, 8, 1, 0, 0, 0],
      "taxonId": 81943,
      "bugguide": "4090",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Libellula axilena",
        "url": "https://en.wikipedia.org/wiki/Libellula_axilena",
        "summary": "Libellula axilena, the bar-winged skimmer, is a species of skimmer in the dragonfly family Libellulidae. It is found in North America."
      }
    },
    "royal_river_cruiser": {
      "name": "Royal River Cruiser",
      "sci": "Macromia taeniolata",
      "family": "Macromiidae",
      "length": "3.3–3.5 in",
      "features": [
        "Very large; dark with one yellow thorax stripe",
        "Faint yellow ring on the abdomen",
        "Bright green eyes"
      ],
      "habitats": ["Large rivers", "Lakes"],
      "note": "The largest cruiser; hangs from high branches when it rests.",
      "groups": ["cruiser"],
      "introduced": false,
      "season": "May–Aug",
      "records": 38,
      "months": [0, 0, 0, 0, 7, 9, 9, 9, 2, 0, 0, 2],
      "taxonId": 105049,
      "bugguide": "39700",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Macromia taeniolata",
        "url": "https://en.wikipedia.org/wiki/Macromia_taeniolata",
        "summary": "Macromia taeniolata, the royal river cruiser is a species of dragonfly in the family Macromiidae. It is a long, slender insect with bright green eyes and a dark brown body with yellow stripes. The sexes are alike. It is found along large streams and rivers."
      }
    },
    "bayou_clubtail": {
      "name": "Bayou Clubtail",
      "sci": "Arigomphus maxwelli",
      "family": "Gomphidae",
      "length": "2.2–2.4 in",
      "features": ["Very pale, washed-out greenish-gray thorax", "Pale blue-gray eyes", "Abdomen gray-brown"],
      "habitats": ["Muddy ponds", "Bayous"],
      "note": "A Gulf Coast plain species of muddy, turbid ponds.",
      "groups": ["clubtail", "rare"],
      "introduced": false,
      "season": "Apr–Jun",
      "records": 36,
      "months": [0, 0, 0, 8, 18, 8, 2, 0, 0, 0, 0, 0],
      "taxonId": 94622,
      "bugguide": "115486",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Arigomphus maxwelli",
        "url": "https://en.wikipedia.org/wiki/Arigomphus_maxwelli",
        "summary": "Arigomphus maxwelli is a dragonfly in the genus Arigomphus, in the family Gomphidae (\"clubtails\"). A common name for Arigomphus maxwelli is \"bayou clubtail\". Arigomphus maxwelli is found in North America."
      }
    },
    "southern_snaketail": {
      "name": "Southern Snaketail",
      "sci": "Ophiogomphus australis",
      "family": "Gomphidae",
      "length": "1.8–2.0 in",
      "features": ["Bright green thorax with thin brown stripes", "Black and yellow abdomen with a small club"],
      "habitats": ["Sandy streams"],
      "note": "A rare snaketail of clean, sandy Gulf Coast streams.",
      "groups": ["clubtail", "rare"],
      "introduced": false,
      "season": "Apr–Jun",
      "records": 34,
      "months": [0, 0, 26, 7, 1, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 107652,
      "bugguide": "43534",
      "status": {"iucn": "NT", "louisiana": "S1"},
      "wiki": {
        "title": "Ophiogomphus australis",
        "url": "https://en.wikipedia.org/wiki/Ophiogomphus_australis",
        "summary": "Ophiogomphus australis, the southern snaketail, is a dragonfly in the genus Ophiogomphus (\"snaketails\"), in the family Gomphidae (\"clubtails\"). Ophiogomphus australis is found in North America."
      }
    },
    "amanda_s_pennant": {
      "name": "Amanda's Pennant",
      "sci": "Celithemis amanda",
      "family": "Libellulidae",
      "length": "1.0–1.2 in",
      "features": ["Small; male red", "Amber patches at the wing bases"],
      "habitats": ["Sandy ponds", "Lakes"],
      "note": "A southeastern coastal-plain species of clear ponds.",
      "groups": ["skimmer", "rare"],
      "introduced": false,
      "season": "May–Aug",
      "records": 30,
      "months": [0, 0, 0, 0, 2, 3, 15, 7, 3, 0, 0, 0],
      "taxonId": 96905,
      "bugguide": "11204",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Amanda's pennant",
        "url": "https://en.wikipedia.org/wiki/Amanda's_pennant",
        "summary": "Amanda's pennant is a species of dragonfly in the family Libellulidae. It is native to the southeastern United States."
      }
    },
    "banner_clubtail": {
      "name": "Banner Clubtail",
      "sci": "Hylogomphus apomyius",
      "family": "Gomphidae",
      "length": "1.6–1.7 in",
      "features": ["Small; black and yellow", "Bright yellow \"banner\" spots on the sides of the club"],
      "habitats": ["Sandy forest streams"],
      "note": "Perches on leaves in sunny spots along small streams.",
      "groups": ["clubtail", "rare"],
      "introduced": false,
      "season": "Apr–Jun",
      "records": 30,
      "months": [0, 0, 8, 21, 1, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 520985,
      "status": {"iucn": "LC"}
    },
    "common_baskettail": {
      "name": "Common Baskettail",
      "sci": "Epitheca cynosura",
      "family": "Corduliidae",
      "length": "1.6–1.9 in",
      "features": [
        "Brown, hairy thorax; green eyes",
        "Dark patch at the hindwing base (size varies)",
        "Abdomen dark with yellowish side spots"
      ],
      "habitats": ["Ponds", "Lakes", "Slow streams"],
      "note": "An early-spring species; often feeds in swarms along woodland edges.",
      "groups": ["cruiser"],
      "introduced": false,
      "season": "Feb–May",
      "records": 27,
      "months": [0, 2, 16, 9, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 100212,
      "bugguide": "10646",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common baskettail",
        "url": "https://en.wikipedia.org/wiki/Common_baskettail",
        "summary": "The common baskettail is a species of dragonfly in the family Corduliidae."
      }
    },
    "laura_s_clubtail": {
      "name": "Laura's Clubtail",
      "sci": "Stylurus laurae",
      "family": "Gomphidae",
      "length": "2.3–2.5 in",
      "features": ["Green thorax with brown stripes", "Black abdomen with a slim club edged in yellow", "Blue-green eyes"],
      "habitats": ["Shaded forest streams"],
      "note": "A secretive species that hangs in the forest canopy near streams.",
      "groups": ["clubtail", "rare"],
      "introduced": false,
      "season": "Jun–Sep",
      "records": 26,
      "months": [0, 0, 1, 0, 8, 7, 3, 2, 0, 0, 4, 1],
      "taxonId": 113402,
      "bugguide": "28387",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Stylurus laurae",
        "url": "https://en.wikipedia.org/wiki/Stylurus_laurae",
        "summary": "Stylurus laurae, or Laura's clubtail, is a species of clubtail in the family of dragonflies known as Gomphidae. It is found in North America."
      }
    }
  },
  "key": {
    "root": {
      "q": "Do the eyes meet on top of the head?",
      "tip": "Look at the head from above or in a sharp photo. Clubtails and petaltails have a clear gap between the eyes.",
      "choices": [
        {"text": "Eyes clearly separated by a gap", "next": "separate", "photo": "common_sanddragon"},
        {"text": "Eyes touch or meet along a seam", "next": "touch", "photo": "blue_dasher"}
      ]
    },
    "separate": {
      "q": "How large is it, and where does it rest?",
      "tip": "Petaltails are big and gray; clubtails are smaller and usually striped yellow-and-black or green.",
      "choices": [
        {"text": "Large, gray and black; often lands on tree trunks in forests", "species": "gray_petaltail"},
        {"text": "Usually yellow/green and black, often with a widened \"club\" at the abdomen tip", "next": "clubtail", "photo": "lancet_clubtail"}
      ]
    },
    "clubtail": {
      "q": "Which best describes it?",
      "tip": "Clubtails perch on the ground, rocks or leaves, with the abdomen horizontal.",
      "choices": [
        {"text": "Huge (over 3 in), black with yellow, small head", "species": "dragonhunter"},
        {"text": "Abdomen ends in long curved claspers with no club; tip reddish", "next": "forceptail", "photo": "two_striped_forceptail"},
        {"text": "Very long, spiny hind legs and a black \"shoulder\" stripe", "species": "black_shouldered_spinyleg"},
        {"text": "Thorax mostly green", "next": "green_clubtail", "photo": "jade_clubtail"},
        {"text": "Thorax brown, gray or yellow with dark stripes", "next": "brown_clubtail", "photo": "lancet_clubtail"}
      ]
    },
    "forceptail": {
      "q": "Look at the side of the thorax.",
      "tip": "Count the dark stripes between the wings and legs.",
      "choices": [
        {"text": "Two narrow dark stripes", "species": "two_striped_forceptail"},
        {"text": "One broad dark stripe", "species": "broad_striped_forceptail"}
      ]
    },
    "green_clubtail": {
      "q": "What else do you see?",
      "tip": "Note the eye colour and the abdomen tip.",
      "choices": [
        {"text": "Pale green thorax with few stripes; blue-green or blue-gray eyes; ponds", "next": "pond_clubtail", "photo": "jade_clubtail"},
        {"text": "Rusty-orange abdomen tip; rivers, late summer", "species": "russet_tipped_clubtail"},
        {"text": "Bright green thorax, black-and-yellow abdomen; sandy streams", "species": "southern_snaketail"},
        {"text": "Slim club edged in yellow; shaded forest streams", "species": "laura_s_clubtail"}
      ]
    },
    "pond_clubtail": {
      "q": "How bright is it?",
      "tip": "Both perch at ponds; Bayou Clubtail is much paler overall.",
      "choices": [
        {"text": "Jade-green thorax; club with yellow-orange sides", "species": "jade_clubtail"},
        {"text": "Washed-out greenish-gray; muddy bayous and ponds", "species": "bayou_clubtail"}
      ]
    },
    "brown_clubtail": {
      "q": "Which best describes it?",
      "tip": "Size: small is under 2 inches.",
      "choices": [
        {"text": "Wide club with bright yellow side spots; brown thorax; rivers", "species": "cocoa_clubtail"},
        {"text": "Long slender body with tiny club; rests flat on sand", "species": "common_sanddragon"},
        {"text": "Small, dull gray-brown with few markings; early spring", "species": "ashy_clubtail"},
        {"text": "Small, black and yellow; club with bright yellow \"banner\" spots on its sides", "species": "banner_clubtail"},
        {"text": "Small, black and yellow; narrow club without bold side spots", "next": "small_clubtail", "photo": "lancet_clubtail"}
      ]
    },
    "small_clubtail": {
      "q": "Look at the top of the abdomen.",
      "tip": "",
      "choices": [
        {"text": "Yellow stripe along most of the top; ponds and lakes", "species": "lancet_clubtail"},
        {"text": "Mostly black on top; forest streams", "species": "oklahoma_clubtail"}
      ]
    },
    "touch": {
      "q": "How does it rest, and what is its build?",
      "tip": "Watch where it lands: hanging from a twig, or perched on a stem tip or the ground.",
      "choices": [
        {"text": "Large and long-bodied; eyes meet in a long seam; hangs vertically from twigs", "next": "darner", "photo": "common_green_darner"},
        {"text": "Black with yellow spots or rings; eyes just touch at one point; forest streams", "next": "spiketail", "photo": "arrowhead_spiketail"},
        {"text": "Bright emerald-green eyes; patrols long beats over water", "next": "cruiser", "photo": "swift_river_cruiser"},
        {"text": "Perches on stem tips, twigs or the ground, abdomen level or raised", "next": "skimmer", "photo": "eastern_pondhawk"}
      ]
    },
    "darner": {
      "q": "Which best describes it?",
      "tip": "Darners rarely perch; a photo of a hanging individual helps.",
      "choices": [
        {"text": "Bright green thorax with no stripes", "species": "common_green_darner"},
        {"text": "Forehead juts forward like a nose; abdomen with blue-green spots", "species": "cyrano_darner"},
        {"text": "Fawn-brown with pale paired spots; shaded streams at dusk", "species": "fawn_darner"},
        {"text": "Very large; brown thorax with green side stripes", "next": "big_darner", "photo": "swamp_darner"}
      ]
    },
    "big_darner": {
      "q": "Look at the abdomen.",
      "tip": "",
      "choices": [
        {"text": "Thick, brown with thin green rings; wooded swamps", "species": "swamp_darner"},
        {"text": "Very long and slender, dark with small pale spots; open lakes", "species": "regal_darner"}
      ]
    },
    "spiketail": {
      "q": "Look at the yellow markings.",
      "tip": "",
      "choices": [
        {"text": "Arrowhead-shaped marks along the top of the abdomen", "species": "arrowhead_spiketail"},
        {"text": "Spots along the sides; pitcher-plant bogs in spring", "species": "sarracenia_spiketail"}
      ]
    },
    "cruiser": {
      "q": "Which best describes it?",
      "tip": "Cruisers are black with a yellow thorax stripe; baskettails are brown and hairy.",
      "choices": [
        {"text": "Brown, hairy thorax; dark spots on the wings", "next": "baskettail", "photo": "prince_baskettail"},
        {"text": "Very large (over 3.2 in); faint abdomen ring; big rivers and lakes", "species": "royal_river_cruiser"},
        {"text": "Bold yellow ring around the middle of the abdomen; rivers", "species": "swift_river_cruiser"},
        {"text": "Smaller; small yellow spots along the abdomen; forest streams", "species": "stream_cruiser"}
      ]
    },
    "baskettail": {
      "q": "Count the dark spots on each wing.",
      "tip": "",
      "choices": [
        {"text": "Three: at the base, middle and tip", "species": "prince_baskettail"},
        {"text": "Only a patch at the hindwing base", "species": "common_baskettail"}
      ]
    },
    "skimmer": {
      "q": "What colour is the body?",
      "tip": "Use an adult male when you can; females and young are usually brown or yellow and harder to name.",
      "choices": [
        {"text": "Blue, powder-blue or chalky white", "next": "blue", "photo": "blue_dasher"},
        {"text": "Red, pink or orange", "next": "red", "photo": "roseate_skimmer"},
        {"text": "Black, brown or golden-yellow", "next": "dark", "photo": "black_saddlebags"},
        {"text": "Bright green with black rings on the abdomen", "species": "eastern_pondhawk"}
      ]
    },
    "blue": {
      "q": "Look at the wings.",
      "tip": "",
      "choices": [
        {"text": "Dark bands, patches or bars on the wings", "next": "blue_wings", "photo": "common_whitetail"},
        {"text": "Wings clear", "next": "blue_clear", "photo": "great_blue_skimmer"}
      ]
    },
    "blue_wings": {
      "q": "Which wing pattern?",
      "tip": "",
      "choices": [
        {"text": "One broad dark band across the middle of each wing; abdomen chalky white", "species": "common_whitetail"},
        {"text": "Inner half of each wing dark brown", "species": "widow_skimmer"},
        {"text": "Short dark streaks at the wing bases; early spring", "species": "blue_corporal"},
        {"text": "Dark bar along the leading edge of each wing", "species": "bar_winged_skimmer"}
      ]
    },
    "blue_clear": {
      "q": "How big is it?",
      "tip": "Large is about 2 inches or more.",
      "choices": [
        {"text": "Large", "next": "blue_large", "photo": "great_blue_skimmer"},
        {"text": "Medium to tiny", "next": "blue_small", "photo": "blue_dasher"}
      ]
    },
    "blue_large": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "White face and blue eyes", "species": "great_blue_skimmer"},
        {"text": "Dark slate-blue all over, black face", "species": "slaty_skimmer"},
        {"text": "Wing spot (stigma) half black, half white", "species": "spangled_skimmer"},
        {"text": "Yellow on the sides of the thorax; boggy places", "species": "yellow_sided_skimmer"}
      ]
    },
    "blue_small": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Green face, white tip appendages; perches on the ground", "species": "eastern_pondhawk"},
        {"text": "White face, metallic green eyes, black abdomen tip", "species": "blue_dasher"},
        {"text": "Tiny (under 1 in); perches low on grass", "species": "little_blue_dragonlet"},
        {"text": "Blue-black; salt marshes", "species": "seaside_dragonlet"}
      ]
    },
    "red": {
      "q": "Look at the wings.",
      "tip": "",
      "choices": [
        {"text": "Large dark or amber patch at the hindwing base", "next": "red_saddle", "photo": "carolina_saddlebags"},
        {"text": "Bands, spots or amber over much of the wing", "next": "red_pattern", "photo": "halloween_pennant"},
        {"text": "Mostly clear (maybe gold along the leading edge)", "next": "red_clear", "photo": "roseate_skimmer"}
      ]
    },
    "red_saddle": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Large dark red-brown patch", "species": "carolina_saddlebags"},
        {"text": "Narrow red-brown band", "species": "red_saddlebags"},
        {"text": "Smaller amber patch; violet-blue face", "species": "hyacinth_glider"}
      ]
    },
    "red_pattern": {
      "q": "Which wing pattern?",
      "tip": "",
      "choices": [
        {"text": "Orange wings with dark brown bands", "species": "halloween_pennant"},
        {"text": "Tiny; wings entirely amber-orange", "species": "eastern_amberwing"},
        {"text": "Dark spots along the leading edge, yellow-orange body", "species": "painted_skimmer"},
        {"text": "Small dark spots at wing bases; red heart marks on the abdomen", "species": "calico_pennant"},
        {"text": "Small; amber patches at wing bases", "species": "amanda_s_pennant"}
      ]
    },
    "red_clear": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Pink-magenta abdomen", "species": "roseate_skimmer"},
        {"text": "Gold along the leading edge of the wings", "next": "golden", "photo": "golden_winged_skimmer"},
        {"text": "Pale spots along the abdomen sides", "species": "variegated_meadowhawk"},
        {"text": "Bright blue face", "species": "blue_faced_meadowhawk"},
        {"text": "Red tip of the abdomen, small brown spot at hindwing base", "species": "red_tailed_pennant"}
      ]
    },
    "golden": {
      "q": "Look at the legs.",
      "tip": "These two are very alike; check a close photo.",
      "choices": [
        {"text": "Legs black; freshwater ponds", "species": "golden_winged_skimmer"},
        {"text": "Legs brown with a pale stripe; common near the coast", "species": "needham_s_skimmer"}
      ]
    },
    "dark": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Golden-yellow or brown; broad hindwings; flies almost constantly", "next": "glider", "photo": "wandering_glider"},
        {"text": "Large black patch at each hindwing base", "species": "black_saddlebags"},
        {"text": "Dark bands across the wings", "species": "banded_pennant"},
        {"text": "White stigma and a dark spot mid-wing; perches on stem tips", "species": "four_spotted_pennant"},
        {"text": "Brown band across the hindwing base; coastal marshes", "species": "marl_pennant"}
      ]
    },
    "glider": {
      "q": "Look at the hindwing base.",
      "tip": "",
      "choices": [
        {"text": "No dark spot", "species": "wandering_glider"},
        {"text": "Small round dark spot", "species": "spot_winged_glider"}
      ]
    }
  }
};
