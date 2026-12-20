/* Frogs & Toads of Louisiana: the dataset LouisianaFrogIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaFrogIdentificationKey",
  "pageTitle": "Louisiana Frog & Toad Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 31 species of Louisiana frogs and toads, with frog calls via iNaturalist.",
  "title": "Frogs & Toads of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any frog or toad you encounter · includes frog calls",
  "tabLabel": "Key Out a Frog",
  "introTitle": "Identify Your Frog or Toad",
  "intro": "This key guides you through a series of choices — each question narrows down the possibilities until you reach a species identification. 31 species covered: true frogs, treefrogs, toads, spadefoots, and narrowmouth toads.",
  "galleryNote": "click any card for full details · CC-licensed photos & calls via iNaturalist",
  "filters": [
    {"label": "True Frogs", "group": "Ranidae"},
    {"label": "Treefrogs", "group": "Hylidae"},
    {"label": "Toads", "group": "Bufonidae"},
    {"label": "Spadefoots", "group": "Scaphiopodidae"},
    {"label": "Narrowmouth", "group": "Microhylidae"}
  ],
  "againLabel": "Key Another Frog",
  "footer": "Photos & audio: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) &nbsp;·&nbsp; Key covers all regularly occurring Louisiana species &nbsp;·&nbsp; Juveniles may differ from adult descriptions",
  "headerPattern": "circles",
  "soundLabel": "Play Call",
  "inaturalist": {"ancestor": 20979, "placeId": 27},
  "resources": ["amphibiaweb"],
  "card": {
    "title": "Frogs & Toads",
    "description": "Identify 31 species of Louisiana frogs and toads with a step-by-step key, photo gallery, and calls via iNaturalist.",
    "cover": "green_treefrog"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "bullfrog": {
      "name": "American Bullfrog",
      "sci": "Lithobates catesbeianus",
      "family": "Ranidae",
      "length": "3.5–6 in",
      "features": [
        "Habitat: Lakes, ponds, slow rivers, swamps",
        "Louisiana range: Statewide",
        "Call: Deep resonant 'jug-o-rum' or 'br-wum'",
        "Diet: Invertebrates, crayfish, fish, frogs, small vertebrates"
      ],
      "habitats": [],
      "note": "Louisiana's largest native frog. Males have tympanum distinctly larger than the eye; females equal. No dorsolateral ridges. Very abundant in ponds and lakes.",
      "groups": ["Ranidae"],
      "records": 2547,
      "months": [11, 43, 88, 168, 91, 60, 35, 37, 50, 53, 12, 11],
      "taxonId": 65979,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "American bullfrog",
        "url": "https://en.wikipedia.org/wiki/American_bullfrog",
        "summary": "The American bullfrog, often simply known as the bullfrog in Canada and the United States, is a species of large frog in the family Ranidae. The species is native to eastern North America. It typically inhabits large permanent water bodies such as swamps, ponds, and lakes."
      }
    },
    "green_frog": {
      "name": "Green Frog",
      "sci": "Lithobates clamitans",
      "family": "Ranidae",
      "length": "2–4 in",
      "features": [
        "Habitat: Stream and pond margins, springs",
        "Louisiana range: North and central Louisiana",
        "Call: Banjo-like single twang: 'gung!'",
        "Diet: Invertebrates, small vertebrates"
      ],
      "habitats": [],
      "note": "Prominent dorsolateral folds. A distinct ridge runs from the tympanum to the shoulder. Male tympanum larger than eye; female equal to eye.",
      "groups": ["Ranidae"],
      "records": 447,
      "months": [56, 190, 370, 601, 320, 195, 181, 156, 131, 78, 76, 70],
      "taxonId": 65982,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Lithobates clamitans",
        "url": "https://en.wikipedia.org/wiki/Lithobates_clamitans",
        "summary": "Lithobates clamitans or Rana clamitans, commonly known as the green frog, is a species of frog native to eastern North America. The two subspecies are the bronze frog and the northern green frog."
      }
    },
    "pig_frog": {
      "name": "Pig Frog",
      "sci": "Lithobates grylio",
      "family": "Ranidae",
      "length": "3–5 in",
      "features": [
        "Habitat: Deep open water, marshes, cypress swamps",
        "Louisiana range: South Louisiana coastal marshes",
        "Call: Deep pig-like grunt or snore; often heard in chorus at night",
        "Diet: Crayfish, large insects, fish"
      ],
      "habitats": [],
      "note": "Very large tympanum (distinctly larger than eye). Prominent dorsolateral folds. Hindlegs fully webbed. Lives in deep water. An important game species in Louisiana.",
      "groups": ["Ranidae"],
      "records": 812,
      "months": [3, 1, 30, 31, 25, 21, 14, 11, 7, 7, 0, 5],
      "taxonId": 65986,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Pig frog",
        "url": "https://en.wikipedia.org/wiki/Pig_frog",
        "summary": "The pig frog is a species of aquatic frog found in the Southeastern United States, from South Carolina to Texas. Some sources also refer to it as the lagoon frog or the southern bullfrog."
      }
    },
    "river_frog": {
      "name": "River Frog",
      "sci": "Lithobates heckscheri",
      "family": "Ranidae",
      "length": "3–5 in",
      "features": [
        "Habitat: Large rivers, permanent swamps, backwaters",
        "Louisiana range: South and southeast Louisiana",
        "Call: Loud snoring roar; low-pitched",
        "Diet: Invertebrates, crayfish, small vertebrates"
      ],
      "habitats": [],
      "note": "Dark brownish-black above; cream belly with dark marbling. No dorsolateral folds. Rough, granular skin. White spots on lip. Found in large permanent water bodies.",
      "groups": ["Ranidae"],
      "records": 88,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 65987,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Lithobates heckscheri",
        "url": "https://en.wikipedia.org/wiki/Lithobates_heckscheri",
        "summary": "The river frog is a species of aquatic frog in the family Ranidae. It is endemic to the southeastern United States. Its natural habitats are temperate rivers, swamps, freshwater lakes and freshwater marshes. It is threatened by habitat loss."
      }
    },
    "pickerel_frog": {
      "name": "Pickerel Frog",
      "sci": "Lithobates palustris",
      "family": "Ranidae",
      "length": "1.75–3 in",
      "features": [
        "Habitat: Cool springs, seeps, upland streams",
        "Louisiana range: North Louisiana uplands",
        "Call: Low guttural snore lasting 1–2 seconds",
        "Diet: Insects, spiders, small invertebrates"
      ],
      "habitats": [],
      "note": "Two rows of square or rectangular dark spots on back — the only Louisiana frog with this pattern. Bright yellow or yellow-green on hidden surfaces of groin and thighs. Skin secretions mildly toxic.",
      "groups": ["Ranidae"],
      "records": 118,
      "months": [1, 1, 0, 6, 1, 6, 3, 4, 6, 2, 9, 1],
      "taxonId": 66002,
      "status": {"louisiana": "S4", "iucn": "LC"},
      "wiki": {
        "title": "Pickerel frog",
        "url": "https://en.wikipedia.org/wiki/Pickerel_frog",
        "summary": "The pickerel frog is a North American frog, characterized by the appearance of seemingly \"hand-drawn\" squares on its dorsal surface."
      }
    },
    "leopard_frog": {
      "name": "Southern Leopard Frog",
      "sci": "Lithobates sphenocephalus",
      "family": "Ranidae",
      "length": "2–3.5 in",
      "features": [
        "Habitat: Moist fields, pond/ditch margins, swamps, wet woods",
        "Louisiana range: Statewide; very abundant",
        "Call: Stuttering croaks and clucking sounds",
        "Diet: Insects, worms, small invertebrates"
      ],
      "habitats": [],
      "note": "Louisiana's most abundant true frog. Numerous round brown spots on tan or greenish background. Distinct white stripe along upper lip. Pointed snout. Dorsolateral folds present.",
      "groups": ["Ranidae"],
      "records": 3621,
      "months": [32, 91, 171, 251, 220, 143, 156, 117, 158, 90, 40, 33],
      "taxonId": 60341,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Southern leopard frog",
        "url": "https://en.wikipedia.org/wiki/Southern_leopard_frog",
        "summary": "Lithobates sphenocephalus or Rana sphenocephala, commonly known as the southern leopard frog, is a medium-sized anuran in the family Ranidae. The southern leopard frog is one of the 36 species currently or formerly classified in the Rana genus found in North America."
      }
    },
    "crawfish_frog": {
      "name": "Crawfish Frog",
      "sci": "Lithobates areolatus",
      "family": "Ranidae",
      "length": "2.5–4 in",
      "features": [
        "Habitat: Prairie, pasture, agricultural fields; crayfish burrows",
        "Louisiana range: North and central Louisiana",
        "Call: Deep, loud, rattling snore",
        "Diet: Insects, crayfish, small vertebrates"
      ],
      "habitats": [],
      "note": "Heavy-bodied. Very large tympanum. Dorsal spots ringed by a light border. Strongly associated with crayfish burrows where it shelters year-round.",
      "groups": ["Ranidae"],
      "records": 72,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 65974,
      "status": {"louisiana": "S1", "iucn": "LC"},
      "wiki": {
        "title": "Crawfish frog",
        "url": "https://en.wikipedia.org/wiki/Crawfish_frog",
        "summary": "The crawfish frog is a medium-sized species of frog native to the prairies and grasslands of the central United States. It gets its name because it inhabits the burrows of crayfish for most of the year. They have defined golden or black circles all over their body."
      }
    },
    "gopher_frog": {
      "name": "Gopher Frog",
      "sci": "Lithobates capito",
      "family": "Ranidae",
      "length": "2.5–4.5 in",
      "features": [
        "Habitat: Longleaf pine uplands; gopher tortoise burrows",
        "Louisiana range: Southeast Louisiana; rare",
        "Call: Deep hoarse snoring roar",
        "Diet: Invertebrates, small vertebrates"
      ],
      "habitats": [],
      "note": "Heavy-bodied with rough, warty skin. Bold dark spots on whitish or buff ground. Associated with gopher tortoise burrows. State-listed species of conservation concern.",
      "groups": ["Ranidae"],
      "records": 23,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 65978,
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Gopher frog",
        "url": "https://en.wikipedia.org/wiki/Gopher_frog",
        "summary": "The gopher frog is a species of frog in the family Ranidae, endemic to the southeastern United States. It primarily inhabits the threatened sandhill communities, flatwoods, and scrub in the Atlantic coastal plain, where it is usually found near ponds."
      }
    },
    "green_treefrog": {
      "name": "Green Treefrog",
      "sci": "Hyla cinerea",
      "family": "Hylidae",
      "length": "1.5–2.5 in",
      "features": [
        "Habitat: Wetland vegetation, pond margins, swamps",
        "Louisiana range: Statewide; common",
        "Call: Loud nasal 'queenk' repeated rapidly",
        "Diet: Insects and small invertebrates"
      ],
      "habitats": [],
      "note": "Bright green with a sharp white or cream stripe from lip along side to groin. One of Louisiana's most recognizable treefrogs. Commonly found on vegetation at night.",
      "groups": ["Hylidae"],
      "records": 4312,
      "months": [56, 186, 469, 548, 383, 233, 309, 340, 385, 320, 234, 103],
      "taxonId": 1668858,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "American green tree frog",
        "url": "https://en.wikipedia.org/wiki/American_green_tree_frog",
        "summary": "The American green tree frog is a common arboreal species of New World tree frog belonging to the family Hylidae. This nocturnal insectivore is moderately sized and has a bright green to reddish-brown coloration. Sometimes, light yellowish spots are present on the dorsum."
      }
    },
    "barking_treefrog": {
      "name": "Barking Treefrog",
      "sci": "Hyla gratiosa",
      "family": "Hylidae",
      "length": "2–2.75 in",
      "features": [
        "Habitat: Forest ponds, large tree cavities, oak uplands",
        "Louisiana range: North and central Louisiana",
        "Call: Loud single 'toonk' or barking 'took-took-took' from treetops",
        "Diet: Large insects"
      ],
      "habitats": [],
      "note": "Louisiana's largest treefrog. Bright green with round yellow-edged spots. Heavily granular skin. Can change color from green to gray-brown. Often calls from high in trees.",
      "groups": ["Hylidae"],
      "records": 176,
      "months": [0, 0, 3, 9, 5, 6, 4, 3, 1, 2, 0, 0],
      "taxonId": 1668962,
      "status": {"louisiana": "S3S4", "iucn": "LC"},
      "wiki": {
        "title": "Dryophytes gratiosus",
        "url": "https://en.wikipedia.org/wiki/Dryophytes_gratiosus",
        "summary": "Dryophytes gratiosus, commonly known as the barking tree frog, is a species of tree frog endemic to the south-eastern United States. Formerly known as Hyla gratiosa."
      }
    },
    "gray_treefrog": {
      "name": "Gray Treefrog",
      "sci": "Hyla versicolor",
      "family": "Hylidae",
      "length": "1.5–2.5 in",
      "features": [
        "Habitat: Woodland ponds, tree cavities near water",
        "Louisiana range: Statewide",
        "Call: Slow, musical, melodic trill lasting 1–3 seconds",
        "Diet: Insects and invertebrates"
      ],
      "habitats": [],
      "note": "Gray or brownish with lichen-like mottling. Bright orange-yellow on hidden thigh surfaces. Visually identical to Cope's Gray Treefrog — call is the most reliable field character. Tetraploid (4N).",
      "groups": ["Hylidae"],
      "records": 318,
      "months": [16, 24, 71, 184, 100, 63, 54, 69, 62, 65, 25, 16],
      "taxonId": 1668899,
      "wiki": {
        "title": "Gray treefrog",
        "url": "https://en.wikipedia.org/wiki/Gray_treefrog",
        "summary": "The gray treefrog is a species of small arboreal frog in the family Hylidae. The species is native to much of the eastern United States and southeastern Canada."
      }
    },
    "copes_gray": {
      "name": "Cope's Gray Treefrog",
      "sci": "Hyla chrysoscelis",
      "family": "Hylidae",
      "length": "1.25–2.25 in",
      "features": [
        "Habitat: Woodland ponds, forest edges",
        "Louisiana range: Statewide; more common in uplands",
        "Call: Fast, short, harsh trill — noticeably faster than Gray Treefrog",
        "Diet: Insects and invertebrates"
      ],
      "habitats": [],
      "note": "Diploid counterpart to Gray Treefrog. Virtually identical in appearance; separated by call rate. Orange-yellow on hidden thighs. Lichen-like gray dorsal pattern.",
      "groups": ["Hylidae"],
      "records": 274,
      "months": [16, 22, 69, 179, 96, 60, 54, 65, 59, 64, 25, 15],
      "taxonId": 1668922,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Cope's gray treefrog",
        "url": "https://en.wikipedia.org/wiki/Cope's_gray_treefrog",
        "summary": "Cope's gray treefrog is a species of treefrog found in the United States and Canada. It is almost indistinguishable from the gray treefrog, and shares much of its geographic range. Both species are variable in color, mottled gray to gray-green, resembling the bark of trees."
      }
    },
    "squirrel_treefrog": {
      "name": "Squirrel Treefrog",
      "sci": "Hyla squirella",
      "family": "Hylidae",
      "length": "1–1.75 in",
      "features": [
        "Habitat: Suburban gardens, woods, shrubs near water",
        "Louisiana range: South and coastal Louisiana",
        "Call: Rapid raspy 'ennk-ennk-ennk'",
        "Diet: Small insects and invertebrates"
      ],
      "habitats": [],
      "note": "Highly variable color — green, brown, spotted, or plain. No bold stripe or spots. One of the most adaptable treefrogs; very common in suburban areas.",
      "groups": ["Hylidae"],
      "records": 942,
      "months": [36, 49, 104, 213, 210, 171, 137, 110, 110, 114, 95, 48],
      "taxonId": 1668859,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Squirrel tree frog",
        "url": "https://en.wikipedia.org/wiki/Squirrel_tree_frog",
        "summary": "The squirrel tree frog is a small species of tree frog found in the southeastern United States, from Texas to Virginia. It is an introduced species to the Bahamas. Squirrel tree frogs are small frogs, about 1.5 inches in length as adults."
      }
    },
    "birdvoiced_treefrog": {
      "name": "Bird-voiced Treefrog",
      "sci": "Hyla avivoca",
      "family": "Hylidae",
      "length": "1.25–2.1 in",
      "features": [
        "Habitat: Flooded bottomland forest, swamps, tupelo/cypress wetlands",
        "Louisiana range: North and central Louisiana floodplains",
        "Call: Rapid bird-like whistling; series of musical whistles",
        "Diet: Insects and invertebrates"
      ],
      "habitats": [],
      "note": "Green with white spots below the eye and sometimes on dorsum. Inner thigh surface whitish-green (not bright orange). Found in permanently flooded swamps.",
      "groups": ["Hylidae"],
      "records": 92,
      "months": [3, 1, 11, 57, 28, 21, 11, 10, 13, 6, 3, 3],
      "taxonId": 1668927,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Bird-voiced tree frog",
        "url": "https://en.wikipedia.org/wiki/Bird-voiced_tree_frog",
        "summary": "The bird-voiced tree frog is a species of frog in the family Hylidae, endemic to the United States. Its natural habitats are temperate forests, shrub-dominated wetlands, and swamps."
      }
    },
    "pinewoods_treefrog": {
      "name": "Pine Woods Treefrog",
      "sci": "Hyla femoralis",
      "family": "Hylidae",
      "length": "1–1.75 in",
      "features": [
        "Habitat: Pine flatwoods, pitcher plant bogs",
        "Louisiana range: Southeast Louisiana",
        "Call: Rapid 'dit-dit-dit-dit' resembling Morse code",
        "Diet: Small insects"
      ],
      "habitats": [],
      "note": "Brown with small white spot below eye. Hidden thigh surfaces orange or reddish with dark spots. Restricted to SE Louisiana's longleaf pine ecosystem.",
      "groups": ["Hylidae"],
      "records": 31,
      "months": [17, 23, 73, 182, 101, 63, 59, 65, 59, 64, 30, 16],
      "taxonId": 1668953,
      "status": {"louisiana": "S4", "iucn": "LC"},
      "wiki": {
        "title": "Pine woods tree frog",
        "url": "https://en.wikipedia.org/wiki/Pine_woods_tree_frog",
        "summary": "The pine woods tree frog is a species of frog in the family Hylidae, endemic to the southeastern United States."
      }
    },
    "spring_peeper": {
      "name": "Spring Peeper",
      "sci": "Pseudacris crucifer",
      "family": "Hylidae",
      "length": "0.75–1.5 in",
      "features": [
        "Habitat: Wooded ponds, swamps, flooded fields",
        "Louisiana range: Statewide; common",
        "Call: High-pitched clear whistle 'peep!'; early spring choruses are very loud",
        "Diet: Small insects and invertebrates"
      ],
      "habitats": [],
      "note": "The bold X or cross mark on the back is diagnostic. Dark stripe through the eye. Brown to tan overall. One of the first frogs to call in late winter/early spring.",
      "groups": ["Hylidae"],
      "records": 276,
      "months": [32, 70, 42, 32, 16, 18, 8, 10, 12, 7, 12, 37],
      "taxonId": 24268,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Spring peeper",
        "url": "https://en.wikipedia.org/wiki/Spring_peeper",
        "summary": "The spring peeper is a small chorus frog widespread throughout the eastern United States and eastern Canada. It prefers permanent ponds due to its advantage in avoiding predation; however, it is very adaptable with respect to the habitat it can live in."
      }
    },
    "upland_chorus": {
      "name": "Upland Chorus Frog",
      "sci": "Pseudacris feriarum",
      "family": "Hylidae",
      "length": "0.75–1.5 in",
      "features": [
        "Habitat: Grassy uplands, flooded ditches, temporary pools",
        "Louisiana range: North Louisiana uplands",
        "Call: Rising 'creeee' like running a thumb along the teeth of a comb",
        "Diet: Small insects and invertebrates"
      ],
      "habitats": [],
      "note": "Three dark stripes on back, usually continuous. Belly white with few spots. 5th toe approximately equal to 4th. Found in upland grassland and agricultural areas.",
      "groups": ["Hylidae"],
      "records": 108,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 24263,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Upland chorus frog",
        "url": "https://en.wikipedia.org/wiki/Upland_chorus_frog",
        "summary": "The upland chorus frog is a species of chorus frog found in the United States. It was recently separated from the Western chorus frog, being identified as an individual species rather than a subspecies. They are a rarely seen species, but their calls are frequently heard soon after rains in the spring time."
      }
    },
    "southern_chorus": {
      "name": "Southern Chorus Frog",
      "sci": "Pseudacris nigrita",
      "family": "Hylidae",
      "length": "0.75–1.25 in",
      "features": [
        "Habitat: Coastal flatwoods, pine bogs, wet savannas",
        "Louisiana range: South Louisiana; coastal",
        "Call: Fast 'creek-creek-creek' repeated rapidly",
        "Diet: Small insects"
      ],
      "habitats": [],
      "note": "Three dark stripes often broken into irregular spots. Belly mottled or spotted. Associated with wet pine flatwoods and pitcher plant savannas.",
      "groups": ["Hylidae"],
      "records": 57,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 24261,
      "status": {"louisiana": "SNR", "iucn": "LC"},
      "wiki": {
        "title": "Southern chorus frog",
        "url": "https://en.wikipedia.org/wiki/Southern_chorus_frog",
        "summary": "The southern chorus frog is a species of frog in the family Hylidae, endemic to the southeastern United States."
      }
    },
    "cajun_chorus": {
      "name": "Cajun Chorus Frog",
      "sci": "Pseudacris fouquettei",
      "family": "Hylidae",
      "length": "0.75–1.4 in",
      "features": [
        "Habitat: Flooded fields, ditches, grassy wetlands",
        "Louisiana range: Central and east Louisiana",
        "Call: Rising 'creeee'; very similar to Upland Chorus Frog",
        "Diet: Small insects"
      ],
      "habitats": [],
      "note": "Formerly lumped with Upland Chorus Frog. Key character: 5th toe noticeably longer than 4th toe. Most common chorus frog in central and eastern Louisiana. Breeds in winter and early spring.",
      "groups": ["Hylidae"],
      "records": 648,
      "months": [53, 64, 39, 27, 10, 5, 5, 5, 1, 7, 11, 34],
      "taxonId": 66952,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Pseudacris fouquettei",
        "url": "https://en.wikipedia.org/wiki/Pseudacris_fouquettei",
        "summary": "Cajun chorus frog is a species of chorus frog found in the south-eastern United States. It was recently separated from similar species, Pseudacris feriarum."
      }
    },
    "ornate_chorus": {
      "name": "Ornate Chorus Frog",
      "sci": "Pseudacris ornata",
      "family": "Hylidae",
      "length": "0.9–1.5 in",
      "features": [
        "Habitat: Wet pine flatwoods, longleaf pine savannas",
        "Louisiana range: Southeast Louisiana",
        "Call: Rapid metallic peeping; choruses in flooded areas",
        "Diet: Small insects"
      ],
      "habitats": [],
      "note": "Bold dark spots (not stripes) on back. Strong dark face mask through the eye. Pinkish-red or salmon coloring on sides. One of the most distinctively patterned chorus frogs.",
      "groups": ["Hylidae"],
      "records": 42,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 24266,
      "status": {"louisiana": "SH", "iucn": "LC"},
      "wiki": {
        "title": "Ornate chorus frog",
        "url": "https://en.wikipedia.org/wiki/Ornate_chorus_frog",
        "summary": "The ornate chorus frog is a species of chorus frog endemic to the Southeastern United States. Their distribution ranges from North Carolina, east to the very eastern part of Louisiana, and south to northern parts of Florida."
      }
    },
    "little_grass": {
      "name": "Little Grass Frog",
      "sci": "Pseudacris ocularis",
      "family": "Hylidae",
      "length": "0.5–0.75 in",
      "features": [
        "Habitat: Grassy wetland edges, pitcher plant bogs",
        "Louisiana range: Southeast Louisiana; local",
        "Call: Very high-pitched thin peeping; often mistaken for insects",
        "Diet: Tiny insects and springtails"
      ],
      "habitats": [],
      "note": "North America's smallest frog. Reddish-brown to greenish with a dark side stripe. Found in sedge meadows and bog edges. Easily overlooked due to tiny size.",
      "groups": ["Hylidae"],
      "records": 14,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 24262,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Little grass frog",
        "url": "https://en.wikipedia.org/wiki/Little_grass_frog",
        "summary": "The little grass frog is a species of chorus frog endemic to the Southeastern United States. It is currently the smallest North American anuran and occurs in a wide variety of ephemeral and semi-permanent wetlands."
      }
    },
    "n_cricket": {
      "name": "Northern Cricket Frog",
      "sci": "Acris crepitans",
      "family": "Hylidae",
      "length": "0.6–1.5 in",
      "features": [
        "Habitat: Open stream and pond edges, emergent vegetation",
        "Louisiana range: Statewide; very abundant",
        "Call: Rapid clicking 'gick-gick-gick' like pebbles struck together",
        "Diet: Small insects and invertebrates"
      ],
      "habitats": [],
      "note": "Skin notably rough/bumpy for a treefrog. Dark triangle between the eyes. Back stripe varies: green, red, or gray. Toe pads small. One of Louisiana's most abundant frogs.",
      "groups": ["Hylidae"],
      "records": 3814,
      "months": [61, 96, 246, 217, 62, 38, 53, 49, 53, 111, 115, 70],
      "taxonId": 24230,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Northern cricket frog",
        "url": "https://en.wikipedia.org/wiki/Northern_cricket_frog",
        "summary": "The northern cricket frog is a species of small hylid frog native to the United States and northeastern Mexico. These frogs are majorly in grey, green, and brown color with blotching patterns. Many have a brown or orange stripe down the center of their back and a triangular marking on the top of their head."
      }
    },
    "s_cricket": {
      "name": "Southern Cricket Frog",
      "sci": "Acris gryllus",
      "family": "Hylidae",
      "length": "0.6–1.25 in",
      "features": [
        "Habitat: Coastal marsh edges, pine flatwood ponds",
        "Louisiana range: South Louisiana; coastal",
        "Call: Clicking similar to Northern Cricket Frog",
        "Diet: Small insects"
      ],
      "habitats": [],
      "note": "Very similar to Northern Cricket Frog. Slightly smoother skin. Back stripe often reddish or orange. More coastal and southern distribution.",
      "groups": ["Hylidae"],
      "records": 218,
      "months": [6, 21, 34, 18, 4, 7, 6, 2, 4, 6, 10, 8],
      "taxonId": 24233,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Southern cricket frog",
        "url": "https://en.wikipedia.org/wiki/Southern_cricket_frog",
        "summary": "The southern cricket frog or southeastern cricket frog is a small hylid frog native to the Southeastern United States. It is very similar in appearance and habits to the northern cricket frog, Acris crepitans, and was considered formerly conspecific."
      }
    },
    "american_toad": {
      "name": "American Toad",
      "sci": "Anaxyrus americanus",
      "family": "Bufonidae",
      "length": "2–4 in",
      "features": [
        "Habitat: Moist woodlands, gardens, fields near breeding ponds",
        "Louisiana range: North Louisiana; uncommon",
        "Call: Long sustained high-pitched musical trill up to 30 seconds",
        "Diet: Insects, worms, slugs"
      ],
      "habitats": [],
      "note": "Subspecies charlesmithi in Louisiana. Parotoid glands large and oval, clearly separated from the cranial crests. 1–2 warts per dark spot. Belly lightly spotted.",
      "groups": ["Bufonidae"],
      "records": 43,
      "months": [0, 2, 6, 12, 4, 0, 0, 1, 0, 3, 3, 1],
      "taxonId": 64968,
      "status": {"louisiana": "S3S4", "iucn": "LC"},
      "wiki": {
        "title": "American toad",
        "url": "https://en.wikipedia.org/wiki/American_toad",
        "summary": "The American toad is a common species of toad found throughout the eastern half of Canada and the United States. It is divided into three subspecies: the eastern American toad, the dwarf American toad and the rare Hudson Bay toad. Taxonomic treatments in 2006 placed this species in the genus Anaxyrus instead of Bufo."
      }
    },
    "fowlers_toad": {
      "name": "Fowler's Toad",
      "sci": "Anaxyrus fowleri",
      "family": "Bufonidae",
      "length": "1.5–3.5 in",
      "features": [
        "Habitat: Sandy areas, floodplains, urban yards",
        "Louisiana range: Statewide; common",
        "Call: Nasal 'waaaah' like a bleating sheep; lasts 1–4 seconds",
        "Diet: Insects, worms, invertebrates"
      ],
      "habitats": [],
      "note": "The most common toad statewide. 3 or more warts per dark spot. Parotoid glands elongate, connected to cranial crests by a spur. Belly heavily spotted.",
      "groups": ["Bufonidae"],
      "records": 374,
      "months": [6, 43, 126, 154, 94, 64, 72, 67, 58, 63, 36, 21],
      "taxonId": 992298,
      "wiki": {
        "title": "Anaxyrus fowleri",
        "url": "https://en.wikipedia.org/wiki/Anaxyrus_fowleri",
        "summary": "Anaxyrus fowleri, Fowler's toad, is a species of toad in the family Bufonidae. The species is native to North America, where it occurs in much of the eastern United States and parts of adjacent Canada. It was previously considered a subspecies of Woodhouse's toad."
      }
    },
    "gulf_toad": {
      "name": "Gulf Coast Toad",
      "sci": "Incilius nebulifer",
      "family": "Bufonidae",
      "length": "2–4 in",
      "features": [
        "Habitat: Urban/suburban areas, gardens; coastal",
        "Louisiana range: South and coastal Louisiana; very common",
        "Call: Short low trill lasting 3–8 seconds",
        "Diet: Insects, snails, small invertebrates"
      ],
      "habitats": [],
      "note": "No cranial crests (or extremely faint). Very large kidney-shaped parotoid glands with a deep groove. Dark stripe along each side. Extremely common in urban coastal Louisiana.",
      "groups": ["Bufonidae"],
      "records": 1512,
      "months": [23, 37, 122, 414, 461, 450, 392, 345, 310, 147, 67, 26],
      "taxonId": 65849,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Incilius nebulifer",
        "url": "https://en.wikipedia.org/wiki/Incilius_nebulifer",
        "summary": "Incilius nebulifer, also known as the coastal plains toad or Gulf coast toad, is a species of toad in the family Bufonidae. It is found on the coast of Gulf of Mexico from Veracruz in Mexico to Mississippi in the United States. It was removed from the synonymy of Incilius valliceps in 2000."
      }
    },
    "oak_toad": {
      "name": "Oak Toad",
      "sci": "Anaxyrus quercicus",
      "family": "Bufonidae",
      "length": "0.75–1.3 in",
      "features": [
        "Habitat: Sandy longleaf pine flatwoods",
        "Louisiana range: Southeast Louisiana; pine regions",
        "Call: High-pitched birdlike 'peep-peep-peep'; large choruses sound like birds",
        "Diet: Small insects"
      ],
      "habitats": [],
      "note": "North America's smallest toad. Usually has a pale or yellowish dorsal stripe. Small parotoid glands. Found only in sandy longleaf pine areas in SE Louisiana.",
      "groups": ["Bufonidae"],
      "records": 52,
      "months": [0, 0, 1, 3, 4, 0, 1, 1, 1, 0, 0, 0],
      "taxonId": 64985,
      "status": {"louisiana": "S3S4", "iucn": "LC"},
      "wiki": {
        "title": "Oak toad",
        "url": "https://en.wikipedia.org/wiki/Oak_toad",
        "summary": "The oak toad is a species of toad in the family Bufonidae that is endemic to the coastal regions of southeastern United States. It is regarded as the smallest species of toad in North America, with a length of 19 to 33 mm."
      }
    },
    "southern_toad": {
      "name": "Southern Toad",
      "sci": "Anaxyrus terrestris",
      "family": "Bufonidae",
      "length": "1.5–3.5 in",
      "features": [
        "Habitat: Sandy soils, pine woodlands, gardens",
        "Louisiana range: Statewide; common",
        "Call: High-pitched sustained trill lasting 4–8 seconds",
        "Diet: Insects, worms, invertebrates"
      ],
      "habitats": [],
      "note": "Knobby, prominently raised cranial crests that touch and often fuse directly to the parotoid glands. This fusion with the crests is the key field mark distinguishing it from Fowler's Toad.",
      "groups": ["Bufonidae"],
      "records": 416,
      "months": [0, 1, 3, 4, 2, 0, 1, 1, 2, 2, 2, 1],
      "taxonId": 64988,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Southern toad",
        "url": "https://en.wikipedia.org/wiki/Southern_toad",
        "summary": "The southern toad is a true toad native to the southeastern United States, from eastern Louisiana and southeastern Virginia south to Florida, where it is the largest toad found in that range. It often lives in areas with sandy soils. It is nocturnal and spends the day in a burrow."
      }
    },
    "e_spadefoot": {
      "name": "Eastern Spadefoot",
      "sci": "Scaphiopus holbrookii",
      "family": "Scaphiopodidae",
      "length": "1.5–2.5 in",
      "features": [
        "Habitat: Sandy or loamy upland soils, pine woods",
        "Louisiana range: North and central Louisiana",
        "Call: Loud explosive 'waaank' or 'orrrk'; huge choruses after heavy rain",
        "Diet: Insects, worms, small invertebrates"
      ],
      "habitats": [],
      "note": "Hard dark sickle-shaped spade on inner hind foot. Raised boss between the eyes. Vertical slit pupil. Fossorial — spends most time underground. Breeds explosively after heavy rains.",
      "groups": ["Scaphiopodidae"],
      "records": 174,
      "months": [5, 4, 3, 22, 5, 10, 10, 3, 3, 8, 1, 16],
      "taxonId": 26695,
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Scaphiopus holbrookii",
        "url": "https://en.wikipedia.org/wiki/Scaphiopus_holbrookii",
        "summary": "Scaphiopus holbrookii, commonly known as the eastern spadefoot, is a species of American spadefoot toad endemic to the eastern United States. It is not considered a true toad, with Bufonidae being the family of \"true toads\"."
      }
    },
    "hurterii_spadefoot": {
      "name": "Hurter's Spadefoot",
      "sci": "Scaphiopus hurterii",
      "family": "Scaphiopodidae",
      "length": "1.75–3 in",
      "features": [
        "Habitat: Sandy or loamy soils, floodplains, river bottoms",
        "Louisiana range: West and central Louisiana",
        "Call: Similar to Eastern Spadefoot; loud 'waaank'",
        "Diet: Insects, worms"
      ],
      "habitats": [],
      "note": "Similar to Eastern Spadefoot but no boss between eyes; slightly larger and more robust. Tan to brown with irregular dark blotches. Sickle-shaped spade on inner hind foot.",
      "groups": ["Scaphiopodidae"],
      "records": 71,
      "months": [2, 1, 1, 1, 4, 0, 4, 1, 1, 0, 0, 2],
      "taxonId": 26693,
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Hurter's spadefoot toad",
        "url": "https://en.wikipedia.org/wiki/Hurter's_spadefoot_toad",
        "summary": "Hurter's spadefoot toad or Hurter's spadefoot is a species of American spadefoot toad found in the south central United States ; its range might extend to the adjacent northern Mexico. It was once classified as a subspecies of the eastern spadefoot toad, but it has been granted its own species status."
      }
    },
    "narrowmouth": {
      "name": "Eastern Narrowmouth Toad",
      "sci": "Gastrophryne carolinensis",
      "family": "Microhylidae",
      "length": "1–1.5 in",
      "features": [
        "Habitat: Moist debris, leaf litter, under logs near ponds",
        "Louisiana range: Statewide; common",
        "Call: High-pitched nasal buzzing bleat like an angry bee; lasts 1–4 seconds",
        "Diet: Ants, termites, small insects"
      ],
      "habitats": [],
      "note": "The narrow, sharply pointed head and conspicuous fold of skin across the back of the head are diagnostic. Smooth gray to brown skin. Secretive; usually found under cover.",
      "groups": ["Microhylidae"],
      "records": 644,
      "months": [22, 28, 74, 179, 174, 102, 103, 83, 43, 39, 24, 22],
      "taxonId": 25078,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Gastrophryne carolinensis",
        "url": "https://en.wikipedia.org/wiki/Gastrophryne_carolinensis",
        "summary": "Gastrophryne carolinensis, the eastern narrow-mouthed toad, is a species of microhylid frog. It is a relatively small, toad-like amphibian found in damp, shady habitats. The species is highly fossorial, and feeds primarily on ants."
      }
    }
  },
  "key": {
    "root": {
      "q": "Overall body form and skin texture",
      "tip": "Look at the overall shape. Is it very chunky/warty (toad-like), or more streamlined with smoother skin?",
      "choices": [
        {"text": "Body very stocky and robust; skin heavily warty and bumpy; no visible disc-like adhesive toe pads", "next": "n2", "photo": "southern_toad"},
        {"text": "Body not strongly toad-like; skin smooth to slightly rough, OR distinct disc-like toe pads clearly visible at toe tips", "next": "n5", "photo": "leopard_frog"}
      ]
    },
    "n2": {
      "q": "Inner hind foot — hard digging spade?",
      "tip": "Look at the underside of the first (innermost) hind toe for a single hard, dark, sickle-shaped digging spade.",
      "choices": [
        {"text": "Single hard, dark, sickle-shaped spade on inner hind foot; pupil a vertical slit in bright light", "next": "n3", "photo": "e_spadefoot"},
        {"text": "No distinct spade; pupil horizontal oval", "next": "n4", "photo": "fowlers_toad"}
      ]
    },
    "n3": {
      "q": "Spadefoot — raised boss between the eyes?",
      "tip": "A 'boss' is a raised, firm, rounded bump on the top of the head between the eyes.",
      "choices": [
        {"text": "Raised boss (hard bump) between the eyes; back brown with two vague yellowish lines; 1.5–2.5 in", "species": "e_spadefoot", "photo": "e_spadefoot"},
        {"text": "No boss between eyes; tan to brown with irregular dark blotches; stockier build; 1.75–3 in", "species": "hurterii_spadefoot", "photo": "hurterii_spadefoot"}
      ]
    },
    "n4": {
      "q": "Toad size — adult snout-to-vent length",
      "tip": "Estimate the adult body length. A U.S. quarter is about 1 inch diameter.",
      "choices": [
        {"text": "Very small adult (≤ 1.3 in); usually a pale yellow, orange, or cream stripe down the back", "species": "oak_toad", "photo": "oak_toad"},
        {"text": "Medium to large adult (> 1.3 in); no distinctive yellow dorsal stripe", "next": "n4b", "photo": "gulf_toad"}
      ]
    },
    "n4b": {
      "q": "Cranial crests — bony ridges on top of head?",
      "tip": "Cranial crests are raised, firm, bony ridges running along the top of the head. Look just behind the nostrils.",
      "choices": [
        {"text": "NO cranial crests; parotoid glands huge and kidney-shaped with a groove between them; dark stripe down belly; 2–4 in", "species": "gulf_toad", "photo": "gulf_toad"},
        {"text": "Cranial crests clearly present", "next": "n4c", "photo": "southern_toad"}
      ]
    },
    "n4c": {
      "q": "Do the cranial crests touch or fuse with the parotoid glands?",
      "tip": "The parotoid glands are the large oval swellings behind each eye. Follow the crest toward the gland — do they meet?",
      "choices": [
        {"text": "Cranial crests prominent and knobby; crests touching or directly fused to the parotoid glands; 1.5–3.5 in", "species": "southern_toad", "photo": "southern_toad"},
        {"text": "Cranial crests present but clearly separated from parotoid glands", "next": "n4d", "photo": "fowlers_toad"}
      ]
    },
    "n4d": {
      "q": "American vs Fowler's Toad — warts per spot and belly pattern",
      "tip": "Count the warts inside each dark dorsal spot. Flip the toad and look at the belly.",
      "choices": [
        {"text": "1–2 warts per dark spot; parotoid glands oval, well-separated from crests; belly whitish with few spots; 2–4 in", "species": "american_toad", "photo": "american_toad"},
        {"text": "3 or more warts per dark spot; parotoid glands elongate, connected to crests by a spur; belly heavily blotched; 1.5–3.5 in", "species": "fowlers_toad", "photo": "fowlers_toad"}
      ]
    },
    "n5": {
      "q": "Head shape — very narrow and pointed with neck fold?",
      "tip": "Look at the head from above. Is it sharply triangular? Is there a fold of skin stretching across the back of the head?",
      "choices": [
        {"text": "Head very narrow and sharply pointed; prominent fold of skin across back of head; tiny (1–1.5 in); no toe disc pads", "species": "narrowmouth", "photo": "narrowmouth"},
        {"text": "Head normal shape; no fold across back of head", "next": "n6", "photo": "green_treefrog"}
      ]
    },
    "n6": {
      "q": "Adhesive toe disc pads present?",
      "tip": "Disc pads are flattened, sticky structures at the toe tips used for climbing. Treefrogs have obvious ones; true frogs do not.",
      "choices": [
        {"text": "Distinct enlarged disc-like pads at toe tips; frog often found in vegetation above ground", "next": "n7", "photo": "green_treefrog"},
        {"text": "No enlarged toe disc pads; toes taper to points; mostly aquatic or ground-dwelling", "next": "n10", "photo": "bullfrog"}
      ]
    },
    "n7": {
      "q": "Treefrog adult size",
      "tip": "Estimate the adult snout-to-vent length.",
      "choices": [
        {"text": "Adult small (under 1.5 in); often on low grasses, sedges, or shrubs near water", "next": "n8", "photo": "spring_peeper"},
        {"text": "Adult medium to large (1.5 in or longer); often in trees or shrubs", "next": "n9", "photo": "green_treefrog"}
      ]
    },
    "n8": {
      "q": "Small treefrog — back pattern",
      "tip": "Look carefully at the dorsal pattern.",
      "choices": [
        {"text": "Bold X or cross-shaped marking on back; dark stripe through the eye; 0.75–1.5 in", "species": "spring_peeper", "photo": "spring_peeper"},
        {"text": "No X mark on back", "next": "n8b", "photo": "n_cricket"}
      ]
    },
    "n8b": {
      "q": "Size and skin texture",
      "tip": "Compare to a dime (0.7 in). Is the skin bumpy or smooth?",
      "choices": [
        {"text": "Extremely tiny (adult ≤ 0.75 in, smaller than a dime); greenish or reddish-brown; thin dark side stripe", "species": "little_grass", "photo": "little_grass"},
        {"text": "Skin notably rough/bumpy; dark triangle between eyes; toe pads present but very small; 0.6–1.5 in", "next": "n8d", "photo": "n_cricket"},
        {"text": "Skin relatively smooth; toe pads moderate; usually striped or spotted; no triangle between eyes", "next": "n8e", "photo": "cajun_chorus"}
      ]
    },
    "n8d": {
      "q": "Cricket Frog — back stripe color and range",
      "tip": "Look at the dorsal stripe color. Range is often the best clue as these two are very similar.",
      "choices": [
        {"text": "Back stripe (if present) usually green or tan; statewide, especially north/central Louisiana", "species": "n_cricket", "photo": "n_cricket"},
        {"text": "Back stripe (if present) often reddish or orange; south/coastal Louisiana", "species": "s_cricket", "photo": "s_cricket"}
      ]
    },
    "n8e": {
      "q": "Chorus Frog — dorsal pattern",
      "tip": "Look at the pattern of markings on the back.",
      "choices": [
        {"text": "Bold dark SPOTS (not stripes) on back; strong dark mask through eye; pinkish sides; 0.9–1.5 in; SE Louisiana", "species": "ornate_chorus", "photo": "ornate_chorus"},
        {"text": "3 dark stripes on back (may be broken or interrupted)", "next": "n8f", "photo": "cajun_chorus"}
      ]
    },
    "n8f": {
      "q": "5th toe length vs 4th toe",
      "tip": "Look at the outermost (5th) toe on the hind foot. Is it noticeably longer than the 4th toe?",
      "choices": [
        {"text": "5th toe noticeably longer than 4th toe; 3 distinct stripes; central and eastern Louisiana", "species": "cajun_chorus", "photo": "cajun_chorus"},
        {"text": "5th toe about equal to or shorter than 4th toe; stripes may be broken", "next": "n8g", "photo": "upland_chorus"}
      ]
    },
    "n8g": {
      "q": "Belly pattern and Louisiana range",
      "tip": "Check the belly and note where the frog was found.",
      "choices": [
        {"text": "3 stripes usually continuous; belly white with few spots; upland or northern Louisiana", "species": "upland_chorus", "photo": "upland_chorus"},
        {"text": "Stripes often broken into spots; belly mottled; southern or coastal Louisiana", "species": "southern_chorus", "photo": "southern_chorus"}
      ]
    },
    "n9": {
      "q": "Large Treefrog — main dorsal color",
      "tip": "Look at the color of the frog's back. Many treefrogs can change color with temperature and stress.",
      "choices": [
        {"text": "Predominantly bright, vivid green", "next": "n9a", "photo": "green_treefrog"},
        {"text": "Gray, brownish-gray, or brown; often mottled with lichen-like pattern", "next": "n9c", "photo": "gray_treefrog"}
      ]
    },
    "n9a": {
      "q": "Green Treefrog — stripe and spots",
      "tip": "Look for a bold white stripe along the lip/side and large round spots.",
      "choices": [
        {"text": "Sharp white or cream stripe along upper lip, continuing along the side of the body to the groin; 1.5–2.5 in", "species": "green_treefrog", "photo": "green_treefrog"},
        {"text": "Very large (2–2.75 in); bright green with round yellow-edged spots on back; loud barking call", "species": "barking_treefrog", "photo": "barking_treefrog"},
        {"text": "Green to brown, highly variable; no bold stripe or yellow-edged spots; squarish build; 1–1.75 in", "species": "squirrel_treefrog", "photo": "squirrel_treefrog"},
        {"text": "Green; small white spots on face and sometimes dorsum; orange on hidden thigh surface; bird-whistle call", "species": "birdvoiced_treefrog", "photo": "birdvoiced_treefrog"}
      ]
    },
    "n9c": {
      "q": "Gray/Brown Treefrog — hidden thigh color",
      "tip": "Lift the hind leg and look at the inner thigh surface (the part hidden when at rest).",
      "choices": [
        {"text": "Hidden thigh surface bright yellow or orange; gray mottled lichen-like dorsal pattern; 1.5–2.5 in; call a trill", "next": "n9d", "photo": "gray_treefrog"},
        {"text": "Hidden thigh surface orange-red with dark spots; small white spot below eye; brown; pine flatwoods; 1–1.75 in", "species": "pinewoods_treefrog", "photo": "pinewoods_treefrog"}
      ]
    },
    "n9d": {
      "q": "Gray vs Cope's Gray Treefrog — call rate",
      "tip": "These two species are visually nearly identical. The call is the most reliable field character.",
      "choices": [
        {"text": "Call a slow, musical, melodic trill (1–3 seconds per call); statewide in woodland ponds", "species": "gray_treefrog", "photo": "gray_treefrog"},
        {"text": "Call a fast, short, harsh trill with rapid pulsing (noticeably faster); more common in upland areas", "species": "copes_gray", "photo": "copes_gray"}
      ]
    },
    "n10": {
      "q": "True Frog (Ranidae) — dorsolateral folds present?",
      "tip": "Dorsolateral folds are raised ridges of skin running from behind the eye along each side of the back.",
      "choices": [
        {"text": "NO dorsolateral folds; back smooth-sided without ridges; large frogs", "next": "n11", "photo": "bullfrog"},
        {"text": "Dorsolateral folds present (raised ridges running along sides of back)", "next": "n12", "photo": "leopard_frog"}
      ]
    },
    "n11": {
      "q": "No-fold large frog — color and skin",
      "tip": "Compare overall color, belly, and skin texture.",
      "choices": [
        {"text": "Green to olive-brown; tympanum larger than eye (in males); smooth skin; 3.5–6 in; statewide in ponds and lakes", "species": "bullfrog", "photo": "bullfrog"},
        {"text": "Dark brownish-black; cream belly marbled with dark spots; rough granular skin; loud snoring call; 3–5 in", "species": "river_frog", "photo": "river_frog"}
      ]
    },
    "n12": {
      "q": "Dorsolateral fold frog — tympanum size",
      "tip": "Compare the diameter of the round tympanum (disc behind eye) to the eye diameter.",
      "choices": [
        {"text": "Tympanum MUCH larger than eye (1.5× or more); pig-like grunt call; deep marsh water; 3–5 in", "species": "pig_frog", "photo": "pig_frog"},
        {"text": "Tympanum similar to or only moderately larger than eye", "next": "n12b", "photo": "leopard_frog"}
      ]
    },
    "n12b": {
      "q": "Dorsal spot shape",
      "tip": "Look at the shape and arrangement of dark spots on the back.",
      "choices": [
        {"text": "Two rows of square-ish or rectangular dark spots; bright yellow or yellow-green in groin and on thighs; 1.75–3 in", "species": "pickerel_frog", "photo": "pickerel_frog"},
        {"text": "Round or oval dark spots; no bright yellow in groin", "next": "n12c", "photo": "leopard_frog"}
      ]
    },
    "n12c": {
      "q": "Build, skin texture, and habitat",
      "tip": "Look at body build, skin roughness, and note the habitat.",
      "choices": [
        {"text": "Distinct fold/ridge runs from behind tympanum to shoulder; medium build; banjo-twang call; stream margins; 2–4 in", "species": "green_frog", "photo": "green_frog"},
        {"text": "Very large tympanum; stocky; dark-ringed dorsal spots; associated with crayfish burrows; 2.5–4 in", "species": "crawfish_frog", "photo": "crawfish_frog"},
        {"text": "Rough granular skin; heavy-bodied; bold dark spots on whitish ground; sandy upland habitats; 2.5–4.5 in", "species": "gopher_frog", "photo": "gopher_frog"},
        {"text": "Slender; numerous round brown spots; white upper lip stripe; very abundant statewide; 2–3.5 in", "species": "leopard_frog", "photo": "leopard_frog"}
      ]
    }
  }
};
