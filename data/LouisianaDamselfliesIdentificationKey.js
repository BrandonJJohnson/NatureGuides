/* Damselflies of Louisiana: the dataset LouisianaDamselfliesIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaDamselfliesIdentificationKey",
  "pageTitle": "Louisiana Damselflies Identification Key",
  "description": "Interactive identification key and photo field guide to 32 species of Louisiana damselflies, with iNaturalist data.",
  "title": "Damselflies of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any damselfly you encounter",
  "tabLabel": "Key Out a Damselfly",
  "introTitle": "Identify Your Damselfly",
  "intro": "This key guides you through a series of choices — each question narrows down the possibilities until you reach a species identification. It covers the 32 damselflies most often recorded in Louisiana, from jewelwings of shady streams to the tiny forktails of every backyard pond.",
  "introNote": "Damselflies are slender and hold their wings closed over the back (or half open) at rest. Dragonflies have their own guide: <a href=\"LouisianaDragonfliesIdentificationKey.html\">Dragonflies of Louisiana</a>. Mature males are easiest to identify.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Jewelwings & Rubyspots", "group": "broadwing"},
    {"label": "Spreadwings", "group": "spreadwing"},
    {"label": "Dancers", "group": "dancer"},
    {"label": "Bluets", "group": "bluet"},
    {"label": "Forktails & Sprites", "group": "forktail"},
    {"label": "Most Common", "group": "common"},
    {"label": "Rare / Specialty", "group": "rare"}
  ],
  "againLabel": "Key Another Damselfly",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Record counts: research-grade iNaturalist observations in Louisiana",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 47928, "placeId": 27},
  "resources": ["bugguide", "bugguidela"],
  "card": {
    "title": "Damselflies",
    "description": "Identify 32 species of Louisiana damselflies with a step-by-step key, photo gallery, and iNaturalist records.",
    "cover": "ebony_jewelwing"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "fragile_forktail": {
      "name": "Fragile Forktail",
      "sci": "Ischnura posita",
      "family": "Coenagrionidae",
      "length": "0.8–1.1 in",
      "features": [
        "Green shoulder stripes broken into \"exclamation points\"",
        "Black abdomen with a blue tip (male)",
        "Females pale blue-gray, darkening with age"
      ],
      "habitats": ["Ponds", "Ditches", "Shady seeps"],
      "note": "Louisiana’s most-recorded damselfly; often in shade.",
      "groups": ["forktail", "common"],
      "introduced": false,
      "season": "Year-round",
      "records": 1054,
      "months": [17, 89, 228, 183, 161, 127, 79, 57, 44, 39, 20, 10],
      "taxonId": 103498,
      "bugguide": "604",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ischnura posita",
        "url": "https://en.wikipedia.org/wiki/Ischnura_posita",
        "summary": "Ischnura posita, the fragile forktail, is a species of damselfly in the genus Ischnura. It is 21 to 29 millimetres long. It is native to most all of eastern North America."
      }
    },
    "rambur_s_forktail": {
      "name": "Rambur's Forktail",
      "sci": "Ischnura ramburii",
      "family": "Coenagrionidae",
      "length": "1.0–1.4 in",
      "features": [
        "Green thorax with full black stripes",
        "Black abdomen with sky-blue segment 8 (male)",
        "Females green, or bright orange when young"
      ],
      "habitats": ["Ponds", "Marshes", "Brackish water"],
      "note": "A voracious predator that eats other damselflies.",
      "groups": ["forktail", "common"],
      "introduced": false,
      "season": "Year-round",
      "records": 981,
      "months": [3, 12, 69, 136, 188, 187, 108, 76, 67, 89, 40, 6],
      "taxonId": 70191,
      "bugguide": "607",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Rambur's forktail",
        "url": "https://en.wikipedia.org/wiki/Rambur's_forktail",
        "summary": "Rambur's forktail is a member of the damselfly family Coenagrionidae. Males are green with blue on abdominal segments 8 and 9. Females are orange-red, olive green, or similar to males in coloration."
      }
    },
    "ebony_jewelwing": {
      "name": "Ebony Jewelwing",
      "sci": "Calopteryx maculata",
      "family": "Calopterygidae",
      "length": "1.5–2.2 in",
      "features": ["Wings entirely black (male) or smoky brown with a white wing spot (female)", "Body metallic green"],
      "habitats": ["Shaded forest streams"],
      "note": "Flutters like a butterfly in shady stream glades. Louisiana’s most-recorded broad-winged damsel.",
      "groups": ["broadwing", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 481,
      "months": [1, 0, 34, 155, 116, 64, 56, 30, 20, 5, 0, 0],
      "taxonId": 84481,
      "bugguide": "601",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ebony jewelwing",
        "url": "https://en.wikipedia.org/wiki/Ebony_jewelwing",
        "summary": "The ebony jewelwing is a species of broad-winged damselfly. One of about 150 species of Calopterygidae, it is found in the eastern U.S. and southeastern Canada, ranging west to the Great Plains. Other common names include black-winged damselfly."
      }
    },
    "citrine_forktail": {
      "name": "Citrine Forktail",
      "sci": "Ischnura hastata",
      "family": "Coenagrionidae",
      "length": "0.7–1.0 in",
      "features": ["Tiny; male bright yellow abdomen and green thorax", "Females orange when young, later dull gray"],
      "habitats": ["Grassy ponds", "Wet meadows"],
      "note": "The smallest damselfly in North America; flies low in grass.",
      "groups": ["forktail", "common"],
      "introduced": false,
      "season": "Year-round",
      "records": 382,
      "months": [3, 13, 43, 81, 61, 58, 44, 23, 20, 25, 6, 5],
      "taxonId": 103494,
      "bugguide": "597",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Citrine forktail",
        "url": "https://en.wikipedia.org/wiki/Citrine_forktail",
        "summary": "The citrine forktail is a damselfly of the family Coenagrionidae."
      }
    },
    "blue_tipped_dancer": {
      "name": "Blue-tipped Dancer",
      "sci": "Argia tibialis",
      "family": "Coenagrionidae",
      "length": "1.3–1.6 in",
      "features": ["Dark violet-black body", "Only the abdomen tip blue (male)"],
      "habitats": ["Shaded streams", "Forest pools"],
      "note": "Perches on the ground and low leaves in shade.",
      "groups": ["dancer", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 328,
      "months": [0, 0, 10, 75, 89, 56, 48, 27, 19, 4, 0, 0],
      "taxonId": 94575,
      "bugguide": "14911",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Argia tibialis",
        "url": "https://en.wikipedia.org/wiki/Argia_tibialis",
        "summary": "Argia tibialis, the blue-tipped dancer, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in Central America and North America."
      }
    },
    "blue_fronted_dancer": {
      "name": "Blue-fronted Dancer",
      "sci": "Argia apicalis",
      "family": "Coenagrionidae",
      "length": "1.1–1.4 in",
      "features": ["Pale blue thorax (male), darkening as it warms", "Black abdomen with a blue tip"],
      "habitats": ["Rivers", "Lakes", "Muddy streams"],
      "note": "Perches on bare ground and rocks along shores.",
      "groups": ["dancer", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 184,
      "months": [0, 0, 0, 24, 34, 43, 34, 21, 20, 6, 2, 0],
      "taxonId": 47975,
      "bugguide": "2642",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue-fronted dancer",
        "url": "https://en.wikipedia.org/wiki/Blue-fronted_dancer",
        "summary": "The blue-fronted dancer is a species of damselfly in the family Coenagrionidae, native to parts of North America. It was first described by the American zoologist Thomas Say in 1840."
      }
    },
    "orange_bluet": {
      "name": "Orange Bluet",
      "sci": "Enallagma signatum",
      "family": "Coenagrionidae",
      "length": "1.1–1.5 in",
      "features": ["Orange and black (male)", "Abdomen tip orange", "Females yellow-green"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Most active late in the day, into dusk.",
      "groups": ["bluet"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 140,
      "months": [0, 3, 33, 40, 18, 10, 7, 6, 9, 11, 3, 0],
      "taxonId": 99924,
      "bugguide": "583",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Orange bluet",
        "url": "https://en.wikipedia.org/wiki/Orange_bluet",
        "summary": "The orange bluet is a species of damselfly in the family Coenagrionidae."
      }
    },
    "smoky_rubyspot": {
      "name": "Smoky Rubyspot",
      "sci": "Hetaerina titia",
      "family": "Calopterygidae",
      "length": "1.6–1.9 in",
      "features": [
        "Deep red patch at the base of each wing",
        "Rest of the wing smoky brown, sometimes darker at the tip",
        "Body dark metallic red-brown"
      ],
      "habitats": ["Slow streams", "Rivers"],
      "note": "Perches on overhanging twigs along slow, muddy streams.",
      "groups": ["broadwing"],
      "introduced": false,
      "season": "May–Nov",
      "records": 111,
      "months": [0, 0, 0, 0, 4, 8, 74, 8, 3, 10, 3, 1],
      "taxonId": 102672,
      "bugguide": "11324",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Hetaerina titia",
        "url": "https://en.wikipedia.org/wiki/Hetaerina_titia",
        "summary": "Hetaerina titia, the smoky rubyspot, is a species of broad-winged damselfly in the family Calopterygidae. It is found in Central America and North America."
      }
    },
    "powdered_dancer": {
      "name": "Powdered Dancer",
      "sci": "Argia moesta",
      "family": "Coenagrionidae",
      "length": "1.4–1.6 in",
      "features": ["Older males frosted white on the thorax and abdomen tip", "Brown and black when young"],
      "habitats": ["Rocky streams", "Rivers"],
      "note": "Perches on rocks and logs in streams.",
      "groups": ["dancer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 95,
      "months": [0, 0, 0, 5, 8, 18, 26, 21, 15, 1, 1, 0],
      "taxonId": 94557,
      "bugguide": "2640",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Powdered dancer",
        "url": "https://en.wikipedia.org/wiki/Powdered_dancer",
        "summary": "The powdered dancer is a damselfly of the family Coenagrionidae. It is native to North America. It may be seen year-round in at least some of its range."
      }
    },
    "familiar_bluet": {
      "name": "Familiar Bluet",
      "sci": "Enallagma civile",
      "family": "Coenagrionidae",
      "length": "1.1–1.5 in",
      "features": ["Bright blue with thin black rings on the abdomen", "Blue tip with black marks"],
      "habitats": ["Ponds", "Lakes", "Ditches"],
      "note": "The most widespread bluet; perches on vegetation over water.",
      "groups": ["bluet", "common"],
      "introduced": false,
      "season": "Year-round",
      "records": 70,
      "months": [0, 1, 4, 3, 9, 8, 15, 10, 3, 10, 4, 3],
      "taxonId": 99897,
      "bugguide": "596",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Familiar bluet",
        "url": "https://en.wikipedia.org/wiki/Familiar_bluet",
        "summary": "The familiar bluet is a narrow-winged damselfly of the family Coenagrionidae, which is native to much of the United States and southern Canada. In a broader sense, it is a part of the order Odonata. It is an order that consists of predatory flying insects, such as dragonflies and damselflies."
      }
    },
    "southern_spreadwing": {
      "name": "Southern Spreadwing",
      "sci": "Lestes australis",
      "family": "Lestidae",
      "length": "1.3–1.6 in",
      "features": ["Holds its wings half open at rest", "Dark metallic body; male with pale blue eyes and frosted tip"],
      "habitats": ["Ponds", "Marshes"],
      "note": "Flies mainly in spring around grassy ponds.",
      "groups": ["spreadwing"],
      "introduced": false,
      "season": "Feb–Jun",
      "records": 69,
      "months": [0, 1, 13, 13, 8, 1, 8, 4, 7, 7, 6, 1],
      "taxonId": 104419,
      "bugguide": "43386",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Lestes australis",
        "url": "https://en.wikipedia.org/wiki/Lestes_australis",
        "summary": "Lestes australis, the southern spreadwing, is a species of spreadwing in the damselfly family Lestidae. It is found in North America."
      }
    },
    "seepage_dancer": {
      "name": "Seepage Dancer",
      "sci": "Argia bipunctulata",
      "family": "Coenagrionidae",
      "length": "1.0–1.2 in",
      "features": ["Small; blue with a black stripe on the thorax", "Black abdomen with a blue tip"],
      "habitats": ["Seeps", "Springs", "Boggy streams"],
      "note": "A specialist of seepage areas in pine woods.",
      "groups": ["dancer", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 54,
      "months": [0, 0, 2, 24, 5, 10, 4, 3, 3, 3, 0, 0],
      "taxonId": 94538,
      "bugguide": "4092",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Argia bipunctulata",
        "url": "https://en.wikipedia.org/wiki/Argia_bipunctulata",
        "summary": "Argia bipunctulata, the seepage dancer, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in North America."
      }
    },
    "sparkling_jewelwing": {
      "name": "Sparkling Jewelwing",
      "sci": "Calopteryx dimidiata",
      "family": "Calopterygidae",
      "length": "1.6–2.0 in",
      "features": ["Wings clear with black tips (male)", "Body metallic green"],
      "habitats": ["Sandy coastal-plain streams"],
      "note": "Males flick their black wing tips in display.",
      "groups": ["broadwing"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 51,
      "months": [0, 0, 8, 26, 6, 3, 2, 5, 1, 0, 0, 0],
      "taxonId": 96485,
      "bugguide": "10731",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Calopteryx dimidiata",
        "url": "https://en.wikipedia.org/wiki/Calopteryx_dimidiata",
        "summary": "Calopteryx dimidiata, the sparkling jewelwing, is a species of damselfly in the family Calopterygidae. It is endemic to the eastern and southeastern United States. Its natural habitat is woodland and open areas near forest rivers and streams."
      }
    },
    "big_bluet": {
      "name": "Big Bluet",
      "sci": "Enallagma durum",
      "family": "Coenagrionidae",
      "length": "1.4–1.9 in",
      "features": ["Large; mostly blue with black rings", "Thick-bodied for a bluet"],
      "habitats": ["Large lakes", "Brackish coastal water"],
      "note": "Flies low over open water away from shore.",
      "groups": ["bluet"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 48,
      "months": [0, 0, 6, 13, 12, 8, 2, 1, 1, 5, 0, 0],
      "taxonId": 99908,
      "bugguide": "18244",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Enallagma durum",
        "url": "https://en.wikipedia.org/wiki/Enallagma_durum",
        "summary": "Enallagma durum, the big bluet, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in northern Mexico and southern and eastern United States."
      }
    },
    "duckweed_firetail": {
      "name": "Duckweed Firetail",
      "sci": "Telebasis byersi",
      "family": "Coenagrionidae",
      "length": "0.9–1.1 in",
      "features": ["Bright red abdomen (male)", "Dark thorax with red tint", "Females tan"],
      "habitats": ["Ponds covered with duckweed"],
      "note": "Lives on mats of duckweed in shady ponds.",
      "groups": ["forktail"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 47,
      "months": [1, 0, 1, 4, 20, 10, 2, 4, 5, 0, 0, 0],
      "taxonId": 113832,
      "bugguide": "19138",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Duckweed firetail",
        "url": "https://en.wikipedia.org/wiki/Duckweed_firetail",
        "summary": "The duckweed firetail is a small species of damselfly in the family Coenagrionidae. It occurs only in the United States, primarily the southeast."
      }
    },
    "blue_ringed_dancer": {
      "name": "Blue-ringed Dancer",
      "sci": "Argia sedula",
      "family": "Coenagrionidae",
      "length": "1.1–1.3 in",
      "features": ["Narrow blue rings along the dark abdomen", "Blue-violet thorax with black stripes"],
      "habitats": ["Streams", "Rivers"],
      "note": "Perches on rocks and vegetation in sunny streams.",
      "groups": ["dancer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 32,
      "months": [0, 1, 0, 8, 6, 7, 3, 5, 1, 1, 0, 0],
      "taxonId": 94571,
      "bugguide": "2641",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Argia sedula",
        "url": "https://en.wikipedia.org/wiki/Argia_sedula",
        "summary": "Argia sedula, the blue-ringed dancer, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in Central America and North America."
      }
    },
    "rainpool_spreadwing": {
      "name": "Rainpool Spreadwing",
      "sci": "Lestes forficula",
      "family": "Lestidae",
      "length": "1.4–1.7 in",
      "features": ["Holds its wings half open at rest", "Pale green and yellow with dark stripes; slender"],
      "habitats": ["Temporary rain pools", "Ditches"],
      "note": "A tropical species that breeds in short-lived pools.",
      "groups": ["spreadwing", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 31,
      "months": [0, 1, 0, 3, 2, 4, 5, 5, 4, 3, 4, 0],
      "taxonId": 104432,
      "bugguide": "39124",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Lestes forficula",
        "url": "https://en.wikipedia.org/wiki/Lestes_forficula",
        "summary": "Lestes forficula, the rainpool spreadwing, is a species of spreadwing in the damselfly family Lestidae. It is found in the Caribbean Sea, Central America, North America, and South America."
      }
    },
    "variable_dancer": {
      "name": "Variable Dancer",
      "sci": "Argia fumipennis",
      "family": "Coenagrionidae",
      "length": "1.1–1.3 in",
      "features": ["Violet or purple body (males in the South)", "Abdomen tip pale blue"],
      "habitats": ["Ponds", "Streams"],
      "note": "Its colour varies across North America, hence the name.",
      "groups": ["dancer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 29,
      "months": [0, 0, 4, 6, 7, 4, 3, 4, 1, 0, 0, 0],
      "taxonId": 94545,
      "bugguide": "584",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Variable dancer",
        "url": "https://en.wikipedia.org/wiki/Variable_dancer",
        "summary": "The variable dancer is a damselfly of the family Coenagrionidae. It is native to North America, where it is widespread throughout the east and present in the interior western United States."
      }
    },
    "american_rubyspot": {
      "name": "American Rubyspot",
      "sci": "Hetaerina americana",
      "family": "Calopterygidae",
      "length": "1.5–1.8 in",
      "features": ["Bright red patch at the base of each wing", "Rest of the wing clear", "Metallic red thorax"],
      "habitats": ["Rivers", "Large streams"],
      "note": "Prefers faster, clearer water than Smoky Rubyspot.",
      "groups": ["broadwing", "rare"],
      "introduced": false,
      "season": "May–Oct",
      "records": 28,
      "months": [0, 0, 1, 5, 0, 6, 5, 3, 2, 6, 0, 0],
      "taxonId": 51761,
      "bugguide": "2593",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American rubyspot",
        "url": "https://en.wikipedia.org/wiki/American_rubyspot",
        "summary": "The American rubyspot is a damselfly of the family Calopterygidae. Males have a lustrous red head and thorax and a large red spot at the base of each wing. The abdomen of both genders is brilliant green."
      }
    },
    "lilypad_forktail": {
      "name": "Lilypad Forktail",
      "sci": "Ischnura kellicotti",
      "family": "Coenagrionidae",
      "length": "1.0–1.3 in",
      "features": ["Blue and black (male)", "Perches on lily pads"],
      "habitats": ["Ponds with lily pads"],
      "note": "Almost never far from water lilies.",
      "groups": ["forktail", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 26,
      "months": [0, 0, 0, 3, 1, 10, 5, 3, 4, 0, 0, 0],
      "taxonId": 103495,
      "bugguide": "18246",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ischnura kellicotti",
        "url": "https://en.wikipedia.org/wiki/Ischnura_kellicotti",
        "summary": "Ischnura kellicotti, the lilypad forktail, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in North America."
      }
    },
    "southern_sprite": {
      "name": "Southern Sprite",
      "sci": "Nehalennia integricollis",
      "family": "Coenagrionidae",
      "length": "0.9–1.1 in",
      "features": ["Tiny and very thin", "Metallic green-black back with a blue tip"],
      "habitats": ["Grassy ponds", "Boggy marshes"],
      "note": "Hides in dense grass at the water’s edge.",
      "groups": ["forktail"],
      "introduced": false,
      "season": "Mar–Nov",
      "records": 26,
      "months": [0, 0, 0, 4, 13, 4, 1, 3, 1, 0, 0, 0],
      "taxonId": 106652,
      "bugguide": "43567",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Nehalennia integricollis",
        "url": "https://en.wikipedia.org/wiki/Nehalennia_integricollis",
        "summary": "Nehalennia integricollis, the southern sprite, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in North America."
      }
    },
    "turquoise_bluet": {
      "name": "Turquoise Bluet",
      "sci": "Enallagma divagans",
      "family": "Coenagrionidae",
      "length": "1.1–1.3 in",
      "features": ["Turquoise-blue thorax", "Mostly black abdomen with a blue tip"],
      "habitats": ["Shaded streams", "Ponds"],
      "note": "Prefers shady streams in forests.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 23,
      "months": [0, 0, 3, 16, 4, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 99905,
      "bugguide": "3536",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Enallagma divagans",
        "url": "https://en.wikipedia.org/wiki/Enallagma_divagans",
        "summary": "Enallagma divagans, the turquoise bluet, is a species of narrow-winged damselfly in the family Coenagrionidae. It is endemic to the United States."
      }
    },
    "swamp_spreadwing": {
      "name": "Swamp Spreadwing",
      "sci": "Lestes vigilax",
      "family": "Lestidae",
      "length": "1.7–2.3 in",
      "features": ["Holds its wings half open at rest", "Large and very long; metallic green thorax with pale stripes"],
      "habitats": ["Wooded swamps", "Bogs"],
      "note": "The largest spreadwing; perches in shady swamp vegetation.",
      "groups": ["spreadwing", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 21,
      "months": [0, 0, 0, 1, 6, 2, 3, 2, 2, 5, 0, 0],
      "taxonId": 104464,
      "bugguide": "2944",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Lestes vigilax",
        "url": "https://en.wikipedia.org/wiki/Lestes_vigilax",
        "summary": "Lestes vigilax, the swamp spreadwing, is a damselfly of the genus Lestes. It grows between 42 and 55 mm long. It ranges from eastern North America west to Minnesota, Oklahoma, and Texas, south to Georgia and South Carolina, and north through southern Ontario. It is most commonly seen between May and October."
      }
    },
    "furtive_forktail": {
      "name": "Furtive Forktail",
      "sci": "Ischnura prognata",
      "family": "Coenagrionidae",
      "length": "1.1–1.4 in",
      "features": ["Dark, dull body with green shoulder stripes", "Little or no blue at the tip"],
      "habitats": ["Shaded seeps", "Swamps"],
      "note": "Secretive: stays deep in shaded vegetation.",
      "groups": ["forktail", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 17,
      "months": [0, 1, 6, 5, 1, 1, 3, 0, 0, 0, 0, 0],
      "taxonId": 103499,
      "bugguide": "9226",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ischnura prognata",
        "url": "https://en.wikipedia.org/wiki/Ischnura_prognata",
        "summary": "Ischnura prognata, the furtive forktail, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in North America."
      }
    },
    "vesper_bluet": {
      "name": "Vesper Bluet",
      "sci": "Enallagma vesperum",
      "family": "Coenagrionidae",
      "length": "1.1–1.4 in",
      "features": ["Yellow thorax and black abdomen with a blue tip (male)", "Females yellow-green"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Flies late in the evening, sometimes after sunset.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "May–Sep",
      "records": 14,
      "months": [0, 0, 4, 4, 2, 1, 2, 0, 1, 0, 0, 0],
      "taxonId": 50176,
      "bugguide": "6505",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Enallagma vesperum",
        "url": "https://en.wikipedia.org/wiki/Enallagma_vesperum",
        "summary": "Enallagma vesperum, the vesper bluet, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in southern Canada and central and eastern United States."
      }
    },
    "atlantic_bluet": {
      "name": "Atlantic Bluet",
      "sci": "Enallagma doubledayi",
      "family": "Coenagrionidae",
      "length": "1.1–1.3 in",
      "features": ["Blue with black rings", "Abdomen tip blue"],
      "habitats": ["Sandy coastal-plain ponds"],
      "note": "A southeastern bluet of clear, sandy ponds.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Mar–Sep",
      "records": 14,
      "months": [0, 0, 0, 2, 7, 0, 3, 1, 0, 1, 0, 0],
      "taxonId": 99906,
      "bugguide": "6525",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Enallagma doubledayi",
        "url": "https://en.wikipedia.org/wiki/Enallagma_doubledayi",
        "summary": "Enallagma doubledayi, the Atlantic bluet, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in the Caribbean and North America."
      }
    },
    "skimming_bluet": {
      "name": "Skimming Bluet",
      "sci": "Enallagma geminatum",
      "family": "Coenagrionidae",
      "length": "0.9–1.1 in",
      "features": ["Small; mostly black on top", "Blue tip", "Flies just above the water"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Named for its low flight over the surface.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 14,
      "months": [0, 0, 1, 9, 3, 0, 1, 0, 0, 0, 0, 0],
      "taxonId": 99912,
      "bugguide": "7572",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Enallagma geminatum",
        "url": "https://en.wikipedia.org/wiki/Enallagma_geminatum",
        "summary": "Enallagma geminatum, the skimming bluet, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in North America."
      }
    },
    "burgundy_bluet": {
      "name": "Burgundy Bluet",
      "sci": "Enallagma dubium",
      "family": "Coenagrionidae",
      "length": "1.0–1.2 in",
      "features": ["Dark body with a burgundy-red sheen", "Bright red eyes"],
      "habitats": ["Swamps", "Ponds with lilies"],
      "note": "A southeastern bluet of lily ponds and swamps.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 12,
      "months": [0, 0, 0, 5, 1, 2, 2, 2, 0, 0, 0, 0],
      "taxonId": 99907,
      "bugguide": "43627",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Enallagma dubium",
        "url": "https://en.wikipedia.org/wiki/Enallagma_dubium",
        "summary": "Enallagma dubium is a damselfly in the Coenagrionidae family. It occurs across twelve U.S. states, and is classified as Least Concern on the IUCN Red List. E. dubium was first described in 1924 by Francis Metcalf Root."
      }
    },
    "attenuated_bluet": {
      "name": "Attenuated Bluet",
      "sci": "Enallagma daeckii",
      "family": "Coenagrionidae",
      "length": "1.4–1.8 in",
      "features": ["Very long, thin abdomen", "Mostly black with blue on the thorax"],
      "habitats": ["Swampy ponds"],
      "note": "Its abdomen is unusually long for its size.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 9,
      "months": [0, 0, 0, 4, 5, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 99902,
      "bugguide": "43625",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Enallagma daeckii",
        "url": "https://en.wikipedia.org/wiki/Enallagma_daeckii",
        "summary": "Enallagma daeckii, the attenuated bluet, is a species of narrow-winged damselfly in the family Coenagrionidae. It is endemic to the Eastern United States."
      }
    },
    "stream_bluet": {
      "name": "Stream Bluet",
      "sci": "Enallagma exsulans",
      "family": "Coenagrionidae",
      "length": "1.2–1.5 in",
      "features": ["Blue thorax", "Black abdomen with a blue tip"],
      "habitats": ["Streams", "Rivers"],
      "note": "One of the few bluets of running water.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 9,
      "months": [0, 0, 0, 0, 1, 0, 0, 7, 1, 0, 0, 0],
      "taxonId": 99911,
      "bugguide": "10949",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Stream bluet",
        "url": "https://en.wikipedia.org/wiki/Stream_bluet",
        "summary": "The stream bluet is a species of American bluet damselflies in the family Coenagrionidae. Its length is 29–37 mm. Many bluet species prefer ponds and lakes; the stream bluet as its name implies is most at home along moving waters. It can be found along small to medium-sized rivers."
      }
    },
    "sphagnum_sprite": {
      "name": "Sphagnum Sprite",
      "sci": "Nehalennia gracilis",
      "family": "Coenagrionidae",
      "length": "0.9–1.1 in",
      "features": ["Tiny and thin", "Metallic green back with a blue tip"],
      "habitats": ["Sphagnum bogs", "Pitcher-plant bogs"],
      "note": "Lives in sphagnum moss bogs.",
      "groups": ["forktail", "rare"],
      "introduced": false,
      "season": "Apr–Aug",
      "records": 7,
      "months": [0, 0, 0, 4, 3, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 106651,
      "bugguide": "18228",
      "status": {"iucn": "LC", "louisiana": "S1"},
      "wiki": {
        "title": "Nehalennia gracilis",
        "url": "https://en.wikipedia.org/wiki/Nehalennia_gracilis",
        "summary": "Nehalennia gracilis, the sphagnum sprite, is a species of narrow-winged damselfly in the family Coenagrionidae. It is found in North America."
      }
    },
    "double_striped_bluet": {
      "name": "Double-striped Bluet",
      "sci": "Enallagma basidens",
      "family": "Coenagrionidae",
      "length": "1.0–1.2 in",
      "features": ["A pale line splits the black shoulder stripe in two", "Blue with black rings"],
      "habitats": ["Ponds", "Lakes"],
      "note": "A small bluet that has spread east from the Southwest.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 5,
      "months": [0, 0, 0, 1, 1, 0, 1, 2, 0, 0, 0, 0],
      "taxonId": 99892,
      "bugguide": "6468",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Double-striped bluet",
        "url": "https://en.wikipedia.org/wiki/Double-striped_bluet",
        "summary": "The double-striped bluet is a species of damselfly in the family Coenagrionidae. This species grows to lengths 21–28 mm. Its common name from the peculiar black shoulder stripe, which is divided in two by a thin blue stripe."
      }
    }
  },
  "key": {
    "root": {
      "q": "Look at the wings.",
      "tip": "Damselflies hold their wings closed over the back at rest; spreadwings hold them half open.",
      "choices": [
        {"text": "Wings black, smoky or with red patches; broad", "next": "broadwing", "photo": "ebony_jewelwing"},
        {"text": "Wings clear and held half open at rest", "next": "spreadwing", "photo": "southern_spreadwing"},
        {"text": "Wings clear and held closed over the back", "next": "pond", "photo": "familiar_bluet"}
      ]
    },
    "broadwing": {
      "q": "What colour are the wings?",
      "tip": "",
      "choices": [
        {"text": "Black or dark tips; body metallic green", "next": "jewelwing", "photo": "ebony_jewelwing"},
        {"text": "Red patch at each wing base", "next": "rubyspot", "photo": "smoky_rubyspot"}
      ]
    },
    "jewelwing": {
      "q": "How much of the wing is dark?",
      "tip": "",
      "choices": [
        {"text": "Entire wing black or smoky", "species": "ebony_jewelwing"},
        {"text": "Wings clear with black tips", "species": "sparkling_jewelwing"}
      ]
    },
    "rubyspot": {
      "q": "Beyond the red patch, the wings are…",
      "tip": "",
      "choices": [
        {"text": "Smoky brown, often darker at the tip; slow muddy streams", "species": "smoky_rubyspot"},
        {"text": "Clear; faster rivers", "species": "american_rubyspot"}
      ]
    },
    "spreadwing": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Large and very long; metallic green; wooded swamps", "species": "swamp_spreadwing"},
        {"text": "Pale green and yellow; temporary rain pools", "species": "rainpool_spreadwing"},
        {"text": "Dark metallic with pale blue eyes; spring, grassy ponds", "species": "southern_spreadwing"}
      ]
    },
    "pond": {
      "q": "What colour is the body?",
      "tip": "Use an adult male when you can; females are often duller, and some are orange when young.",
      "choices": [
        {"text": "Blue (or violet) and black", "next": "blue", "photo": "familiar_bluet"},
        {"text": "Mostly black or dark, with green on the thorax", "next": "green", "photo": "fragile_forktail"},
        {"text": "Red, orange or yellow", "next": "warm", "photo": "citrine_forktail"}
      ]
    },
    "warm": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Tiny; bright yellow abdomen, green thorax", "species": "citrine_forktail"},
        {"text": "Orange and black, with an orange tip", "species": "orange_bluet"},
        {"text": "Yellow thorax, black abdomen with a blue tip; flies at dusk", "species": "vesper_bluet"},
        {"text": "Bright red abdomen; lives on duckweed mats", "species": "duckweed_firetail"},
        {"text": "Dark with a burgundy sheen and bright red eyes", "species": "burgundy_bluet"}
      ]
    },
    "green": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Green shoulder stripes broken into \"exclamation points\"; blue tip", "species": "fragile_forktail"},
        {"text": "Full green-and-black stripes; sky-blue band near the tip", "species": "rambur_s_forktail"},
        {"text": "Dull and dark, little blue; deep in shaded seeps", "species": "furtive_forktail"},
        {"text": "Tiny and thread-thin; metallic green back, blue tip", "next": "sprite", "photo": "southern_sprite"}
      ]
    },
    "sprite": {
      "q": "Where is it?",
      "tip": "",
      "choices": [
        {"text": "Grassy pond edges and marshes", "species": "southern_sprite"},
        {"text": "Sphagnum moss and pitcher-plant bogs", "species": "sphagnum_sprite"}
      ]
    },
    "blue": {
      "q": "Where and how does it perch?",
      "tip": "Dancers have a jerky, bouncing flight and perch flat on the ground or rocks.",
      "choices": [
        {"text": "On the ground, rocks or logs; often violet or with only the tip blue", "next": "dancer", "photo": "blue_fronted_dancer"},
        {"text": "On lily pads", "species": "lilypad_forktail"},
        {"text": "On stems and leaves over water", "next": "bluet", "photo": "familiar_bluet"}
      ]
    },
    "dancer": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Dark violet-black with only the tip blue; shade", "species": "blue_tipped_dancer"},
        {"text": "Pale blue thorax, black abdomen with blue tip; open shores", "species": "blue_fronted_dancer"},
        {"text": "Frosted white thorax and tip", "species": "powdered_dancer"},
        {"text": "Violet or purple body", "species": "variable_dancer"},
        {"text": "Narrow blue rings along the abdomen", "species": "blue_ringed_dancer"},
        {"text": "Small; at seeps and springs", "species": "seepage_dancer"}
      ]
    },
    "bluet": {
      "q": "Look at the top of the abdomen.",
      "tip": "",
      "choices": [
        {"text": "Mostly blue with black rings", "next": "bluet_blue", "photo": "familiar_bluet"},
        {"text": "Mostly black, blue at the tip", "next": "bluet_dark", "photo": "stream_bluet"}
      ]
    },
    "bluet_blue": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Common; bright blue, thin black rings; tip with black marks", "species": "familiar_bluet"},
        {"text": "Large and thick; big lakes and brackish water", "species": "big_bluet"},
        {"text": "Tip all blue; clear sandy ponds", "species": "atlantic_bluet"},
        {"text": "Pale line splitting the black shoulder stripe", "species": "double_striped_bluet"}
      ]
    },
    "bluet_dark": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Very long, thin abdomen", "species": "attenuated_bluet"},
        {"text": "Small; flies just above the water surface", "species": "skimming_bluet"},
        {"text": "Turquoise thorax; shaded streams", "species": "turquoise_bluet"},
        {"text": "Blue thorax; open streams and rivers", "species": "stream_bluet"}
      ]
    }
  }
};
