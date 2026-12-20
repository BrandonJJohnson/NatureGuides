/* Snakes of Louisiana: the dataset LouisianaSnakeIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaSnakeIdentificationKey",
  "pageTitle": "Louisiana Snake Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 38 species of Louisiana snakes, with venomous species, look-alikes, and habitat notes.",
  "title": "Snakes of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any snake you encounter",
  "tabLabel": "Key Out a Snake",
  "introTitle": "Identify Your Snake",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. Observe from a safe distance. Never handle an unknown snake.",
  "introNote": "If you cannot safely observe key features (pupils, head shape, heat pit), default to treating any unfamiliar snake as potentially venomous and give it space.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Venomous", "group": "v"},
    {"label": "Non-Venomous", "group": "nv"},
    {"label": "Water Snakes", "group": "water"},
    {"label": "Small (<20 in)", "group": "small"}
  ],
  "againLabel": "Key Another Snake",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "snake",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 26172, "placeId": 27},
  "resources": ["reptiledb"],
  "card": {
    "title": "Snakes",
    "description": "Distinguish venomous species and look-alikes among the 38 snake species recorded in Louisiana, with habitat notes.",
    "cover": "corn_snake"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-19",
  "monthBaseline": [28995, 35923, 80745, 156117, 96650, 69783, 73261, 64224, 62565, 67935, 46700, 34712],
  "species": {
    "cottonmouth": {
      "name": "Eastern Cottonmouth",
      "sci": "Agkistrodon piscivorus",
      "family": "Pit Viper",
      "length": "24–48 in",
      "features": [
        "Adults dark olive to nearly black; adults often uniformly dark; bold crossbands visible in juveniles",
        "White interior of mouth displayed as threat (giving the name 'cottonmouth')",
        "Heavy blocky body; triangular head clearly distinct from neck",
        "Vertical slit pupils; heat pit between eye and nostril",
        "Stands ground rather than fleeing; may vibrate tail"
      ],
      "habitats": ["Swamps", "Bayous", "Marshes", "Rice fields", "Slow water"],
      "note": "Most commonly confused with non-venomous Brown Water Snake. Key difference: cottonmouth has triangular head, slit pupils, and eyes on the sides; water snake has oval head, round pupils, eyes set high on top.",
      "groups": ["v", "water"],
      "venomous": true,
      "aka": "Water Moccasin",
      "records": 2021,
      "months": [46, 86, 233, 442, 325, 189, 163, 160, 167, 187, 101, 55],
      "taxonId": 904170,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Agkistrodon piscivorus",
        "url": "https://en.wikipedia.org/wiki/Agkistrodon_piscivorus",
        "summary": "Agkistrodon piscivorus is a species of venomous snake, a pit viper in the subfamily Crotalinae of the family Viperidae. It is one of the world's few semiaquatic vipers, and is native to the Southeastern United States. As an adult, it is large and capable of delivering a painful and potentially fatal bite."
      }
    },
    "copperhead": {
      "name": "Southern Copperhead",
      "sci": "Agkistrodon contortrix",
      "family": "Pit Viper",
      "length": "22–36 in",
      "features": [
        "Pinkish-tan to reddish-brown ground color",
        "Distinctive hourglass-shaped crossbands: widest on sides, pinched at spine",
        "Copper-colored head; vertical slit pupils; heat pit visible",
        "More slender than cottonmouth; not typically aquatic",
        "Excellent leaf-litter camouflage"
      ],
      "habitats": ["Mixed forest", "Rocky hillsides", "Suburban edges", "Leaf litter"],
      "note": "Most bites occur when the snake is accidentally stepped on. Often confused with Corn Snake — check for slit pupils and hourglass (not separate blotch) pattern.",
      "groups": ["v"],
      "venomous": true,
      "records": 523,
      "months": [10, 17, 57, 130, 86, 35, 42, 40, 49, 49, 29, 15],
      "taxonId": 912622,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Eastern copperhead",
        "url": "https://en.wikipedia.org/wiki/Eastern_copperhead",
        "summary": "The eastern copperhead, also known simply as the copperhead, is a widespread species of venomous snake, a pit viper, endemic to eastern United States of America; it is a member of the subfamily Crotalinae in the family Viperidae."
      }
    },
    "timber_rattle": {
      "name": "Timber Rattlesnake",
      "sci": "Crotalus horridus",
      "family": "Pit Viper",
      "length": "36–60 in",
      "features": [
        "Yellow-brown, gray, or nearly black with dark chevron crossbands",
        "Reddish-brown dorsal stripe often present",
        "Segmented rattle; black tail tip",
        "Louisiana's largest venomous snake; very heavy-bodied",
        "Generally calm; gives clear warning before striking"
      ],
      "habitats": ["Hardwood forest", "River swamps", "Pine ridges"],
      "groups": ["v"],
      "venomous": true,
      "records": 225,
      "months": [9, 4, 18, 35, 28, 38, 20, 25, 20, 20, 17, 5],
      "taxonId": 30746,
      "status": {"iucn": "LC", "louisiana": "S3S4"},
      "wiki": {
        "title": "Timber rattlesnake",
        "url": "https://en.wikipedia.org/wiki/Timber_rattlesnake",
        "summary": "The timber rattlesnake, commonly known as the Banded rattlesnake, or the canebrake rattlesnake in the Southern United States, is a species of pit vipers in the family Viperidae. The species is native to the Eastern United States. Like all pit vipers, it is venomous."
      }
    },
    "pygmy_rattle": {
      "name": "Pygmy Rattlesnake",
      "sci": "Sistrurus miliarius",
      "family": "Pit Viper",
      "length": "15–24 in",
      "features": [
        "Gray with dark dorsal blotches; reddish-brown middorsal stripe",
        "Tiny rattle produces only a faint insect-like buzz — often missed",
        "Small and slender; easily overlooked",
        "Venom causes significant local tissue damage",
        "Triangular head; vertical pupils"
      ],
      "habitats": ["Pine forest", "Hardwood bottomland", "Wetland edges"],
      "note": "Small size and near-silent rattle make this species easy to step on accidentally. Any small gray blotched snake should be treated with caution.",
      "groups": ["v"],
      "venomous": true,
      "records": 19,
      "months": [0, 0, 2, 1, 2, 3, 0, 6, 4, 2, 0, 0],
      "taxonId": 30983,
      "status": {"louisiana": "S2", "iucn": "LC"},
      "wiki": {
        "title": "Sistrurus miliarius",
        "url": "https://en.wikipedia.org/wiki/Sistrurus_miliarius",
        "summary": "Sistrurus miliarius, commonly called the pygmy rattlesnake, is a species of venomous snake in the subfamily Crotalinae of the family Viperidae. The species is endemic to the Southeastern United States. Three subspecies are currently recognized."
      }
    },
    "coral": {
      "name": "Texas Coral Snake",
      "sci": "Micrurus tener",
      "family": "Elapid",
      "length": "20–30 in",
      "features": [
        "Bold red, yellow, and black bands encircling entire body including belly",
        "Round pupils — no heat pit organ (unlike pit vipers)",
        "Small blunt head not distinct from neck",
        "Secretive; found in leaf litter and under debris",
        "Neurotoxic venom — onset of serious symptoms may be delayed"
      ],
      "habitats": ["Pine forest", "Mixed forest", "Leaf litter", "Under logs"],
      "note": "Only Louisiana snake with red touching yellow bands. Harmless Scarlet Kingsnake mimics this: red touches black, not yellow. Rhyme: 'Red touches yellow, kill a fellow.'",
      "groups": ["v"],
      "venomous": true,
      "records": 64,
      "months": [1, 2, 5, 15, 13, 4, 10, 10, 1, 3, 4, 1],
      "taxonId": 30494,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Texas coral snake",
        "url": "https://en.wikipedia.org/wiki/Texas_coral_snake",
        "summary": "Micrurus tener, commonly known as the Texas coral snake and el coralillo tejano in Mexican Spanish, is a species of venomous snake in the family Elapidae. The species is native to the southern and southwestern United States and adjacent northeastern and central Mexico."
      }
    },
    "diamond_water": {
      "name": "Diamondback Water Snake",
      "sci": "Nerodia rhombifer",
      "family": "Natricidae",
      "length": "30–48 in",
      "features": [
        "Bold diamond-chain pattern along spine on brown ground",
        "Extremely stout; among Louisiana's largest water snakes",
        "Keeled scales; round pupils; oval head",
        "Dark bars connect dorsal diamonds to lateral blotches",
        "Frequently defensive; may flatten body when threatened"
      ],
      "habitats": ["Rivers and lakes", "Swamps", "Lowland streams"],
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 1057,
      "months": [37, 102, 201, 289, 155, 70, 49, 49, 48, 40, 30, 30],
      "taxonId": 29310,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Nerodia rhombifer",
        "url": "https://en.wikipedia.org/wiki/Nerodia_rhombifer",
        "summary": "Nerodia rhombifer, commonly known as the diamondback water snake, is a species of nonvenomous natricine colubrid endemic to the central United States and northern Mexico. There are three recognized subspecies of N. rhombifer, including the nominotypical subspecies."
      }
    },
    "banded_water": {
      "name": "Banded Water Snake",
      "sci": "Nerodia fasciata",
      "family": "Natricidae",
      "length": "24–42 in",
      "features": [
        "Gray, brown, or reddish with wide dark crossbands",
        "Belly with distinctive half-moon blotches on yellow-orange ground",
        "Round pupils; keeled scales; oval head",
        "Most common Louisiana water snake",
        "Often found in vegetation at water's edge"
      ],
      "habitats": ["Ponds and marshes", "Drainage ditches", "Slow streams"],
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 2793,
      "months": [52, 174, 591, 784, 350, 218, 135, 152, 160, 120, 67, 65],
      "taxonId": 29317,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Banded water snake",
        "url": "https://en.wikipedia.org/wiki/Banded_water_snake",
        "summary": "The banded water snake or southern water snake is a species of mostly aquatic, nonvenomous, colubrid snakes most commonly found in the Midwest, Southeastern United States."
      }
    },
    "plainbelly_water": {
      "name": "Plain-bellied Water Snake",
      "sci": "Nerodia erythrogaster",
      "family": "Natricidae",
      "length": "24–40 in",
      "features": [
        "Olive-brown to reddish-brown above",
        "Plain yellow-orange to reddish belly — no blotches, diagnostic",
        "Round pupils; keeled scales",
        "Found in larger rivers, swamps, and floodplains",
        "Adults may be nearly uniform dark above"
      ],
      "habitats": ["Rivers", "Cypress swamps", "Floodplain forest"],
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 900,
      "months": [12, 44, 140, 242, 155, 80, 46, 56, 69, 43, 22, 25],
      "taxonId": 29328,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Nerodia erythrogaster",
        "url": "https://en.wikipedia.org/wiki/Nerodia_erythrogaster",
        "summary": "Nerodia erythrogaster, also known as the plain-bellied water snake or plainbelly water snake, is a common species of semi-aquatic, non-venomous colubrid snake endemic to the United States."
      }
    },
    "saltmarsh_water": {
      "name": "Gulf Salt Marsh Snake",
      "sci": "Nerodia clarkii",
      "family": "Natricidae",
      "length": "15–30 in",
      "features": [
        "Brown with 4 dark longitudinal stripes (not crossbands)",
        "Restricted to coastal saltmarsh and brackish tidal habitats",
        "Relatively small; keeled scales; round pupils",
        "Often found under wrack (debris) on marsh banks"
      ],
      "habitats": ["Coastal saltmarsh", "Tidal zones", "Brackish water"],
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 82,
      "months": [3, 0, 16, 17, 9, 2, 5, 4, 17, 7, 4, 0],
      "taxonId": 29323,
      "status": {"louisiana": "SNR", "iucn": "LC"},
      "wiki": {
        "title": "Nerodia clarkii",
        "url": "https://en.wikipedia.org/wiki/Nerodia_clarkii",
        "summary": "Nerodia clarkii, commonly known as the salt marsh snake or the saltmarsh watersnake, is a species of semi-aquatic, nonvenomous, colubrid snake found in the southeastern United States."
      }
    },
    "mud_snake": {
      "name": "Mud Snake",
      "sci": "Farancia abacura",
      "family": "Colubridae",
      "length": "40–54 in",
      "features": [
        "Glossy black above; vivid red-and-black alternating belly",
        "Pointed spine at tail tip (used to probe substrate — not a stinger)",
        "Belly: alternating red half-moon and black square markings",
        "Secretive and aquatic; rarely seen above ground",
        "Eats amphiumas and sirens"
      ],
      "habitats": ["Cypress swamps", "Sluggish streams", "Marshy ponds"],
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 273,
      "months": [1, 11, 43, 49, 77, 63, 10, 7, 7, 7, 2, 6],
      "taxonId": 30106,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Mud snake",
        "url": "https://en.wikipedia.org/wiki/Mud_snake",
        "summary": "The mud snake is a species of nonvenomous, semiaquatic, colubrid snake endemic to the southeastern United States."
      }
    },
    "green_snake": {
      "name": "Rough Green Snake",
      "sci": "Opheodrys aestivus",
      "family": "Colubridae",
      "length": "22–32 in",
      "features": [
        "Uniform vivid grass-green above; pale yellow to white below",
        "Very slender; relatively large eyes",
        "Arboreal — hunts insects and spiders in shrubs and trees",
        "Virtually invisible among foliage",
        "Turns blue-gray after death"
      ],
      "habitats": ["Shrubs and vines", "Forest edge", "Near water"],
      "groups": ["nv"],
      "venomous": false,
      "records": 562,
      "months": [3, 13, 91, 139, 65, 56, 34, 43, 45, 62, 38, 7],
      "taxonId": 29200,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Opheodrys aestivus",
        "url": "https://en.wikipedia.org/wiki/Opheodrys_aestivus",
        "summary": "Opheodrys aestivus, commonly known as the rough green snake, is a species of nonvenomous North American snake in the subfamily Colubrinae of the family Colubridae. The species is sometimes called grass snake or green grass snake, but these names are more commonly applied to the smooth green snake."
      }
    },
    "hognose": {
      "name": "Eastern Hog-nosed Snake",
      "sci": "Heterodon platirhinos",
      "family": "Colubridae",
      "length": "20–33 in",
      "features": [
        "Tan, brown, or gray with irregular dark dorsal blotches",
        "Unmistakable upturned, keeled snout",
        "Dramatic bluff: flattens head/neck to mimic viper, hisses loudly",
        "Then feigns death: rolls over, mouth open, tongue lolling",
        "Mildly rear-fanged; saliva mildly toxic to amphibians only"
      ],
      "habitats": ["Sandy uplands", "Open forest", "Fields"],
      "note": "Often mistaken for cottonmouth when it flattens its neck. The upturned snout and eventual dramatic death-feigning behavior are diagnostic — no venomous snake does this.",
      "groups": ["nv"],
      "venomous": false,
      "records": 50,
      "months": [0, 2, 6, 9, 10, 5, 3, 4, 7, 6, 3, 0],
      "taxonId": 29925,
      "status": {"iucn": "LC", "louisiana": "S3"},
      "wiki": {
        "title": "Eastern hognose snake",
        "url": "https://en.wikipedia.org/wiki/Eastern_hognose_snake",
        "summary": "The eastern hog-nosed snake is a species of mildly venomous rear-fanged snake in the family Colubridae. The venom is specifically adapted to amphibian prey and is harmless to humans. However, some people may have an allergic reaction and as a result experience local swelling and other symptoms."
      }
    },
    "racer": {
      "name": "Eastern Racer",
      "sci": "Coluber constrictor",
      "family": "Colubridae",
      "length": "36–60 in",
      "features": [
        "Uniformly black or dark blue-gray above as adult",
        "White or cream chin and anterior belly",
        "Extremely fast — one of North America's fastest snakes",
        "Juveniles strongly gray-blotched (very different from adults)",
        "Smooth scales; round pupils"
      ],
      "habitats": ["Open forest", "Fields and meadows", "Forest edge"],
      "groups": ["nv"],
      "venomous": false,
      "records": 1396,
      "months": [21, 39, 201, 350, 233, 135, 100, 103, 86, 99, 71, 23],
      "taxonId": 27137,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Eastern racer",
        "url": "https://en.wikipedia.org/wiki/Eastern_racer",
        "summary": "The eastern racer, or North American racer, is a species of nonvenomous snake in the subfamily Colubrinae of the family Colubridae. The species is native to North America and Central America."
      }
    },
    "coachwhip": {
      "name": "Eastern Coachwhip",
      "sci": "Masticophis flagellum",
      "family": "Colubridae",
      "length": "48–72 in",
      "features": [
        "Two-toned: dark black or brown front half; pinkish-tan rear half",
        "Exceptionally long, thin, whip-like tapering tail",
        "Very fast; frequently active in open areas at midday",
        "Scales on tail have a braided 'coachwhip' texture",
        "Holds head high when active"
      ],
      "habitats": ["Open pine forest", "Fields", "Sandy uplands"],
      "groups": ["nv"],
      "venomous": false,
      "records": 67,
      "months": [0, 2, 4, 17, 15, 8, 4, 7, 5, 8, 2, 0],
      "taxonId": 547193,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Masticophis flagellum",
        "url": "https://en.wikipedia.org/wiki/Masticophis_flagellum",
        "summary": "Masticophis flagellum is a species of nonvenomous colubrid snake, commonly referred to as the coachwhip, whip snake or the red racer. It is endemic to the United States and Mexico. Three subspecies are recognized. It is listed as a species of Least Concern by the IUCN."
      }
    },
    "ratsnake": {
      "name": "Western Rat Snake",
      "sci": "Pantherophis obsoletus",
      "family": "Colubridae",
      "length": "42–72 in",
      "features": [
        "Adults typically very dark — black, dark gray, or dark brown with only faint blotch pattern",
        "Excellent climber — found in trees, barns, and attics throughout Louisiana",
        "Juveniles gray with dark blotches (very different from dark adults)",
        "Constrictor; primary predator of rodents and bird eggs",
        "May vibrate tail in leaf litter to mimic rattlesnake"
      ],
      "habitats": ["Forest and forest edge", "Farms and rural structures", "Arboreal"],
      "groups": ["nv"],
      "venomous": false,
      "aka": "Texas Rat Snake",
      "records": 948,
      "months": [10, 25, 119, 217, 192, 128, 62, 51, 71, 67, 43, 25],
      "taxonId": 73888,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Pantherophis obsoletus",
        "url": "https://en.wikipedia.org/wiki/Pantherophis_obsoletus",
        "summary": "Pantherophis obsoletus, also known commonly as the western rat snake, black rat snake, pilot black snake, or simply black snake, is a nonvenomous species of snake in the family Colubridae. The species is native to central North America west of the Mississippi River. No subspecies are recognized as being valid."
      }
    },
    "corn_snake": {
      "name": "Corn Snake",
      "sci": "Pantherophis guttatus",
      "family": "Colubridae",
      "length": "30–48 in",
      "features": [
        "Orange to reddish-orange blotches clearly bordered in black",
        "Pinkish-gray or tan ground color",
        "Boldly checkered black-and-white belly — diagnostic",
        "Round pupils; slender head",
        "Smooth scales; often found in fields and forest edges"
      ],
      "habitats": ["Mixed forest", "Agricultural areas", "Rocky hillsides"],
      "note": "Sometimes confused with Copperhead — check for round pupils (not slit), separate blotches (not hourglasses), and checkered belly.",
      "groups": ["nv"],
      "venomous": false,
      "records": 61,
      "months": [2, 2, 5, 15, 17, 6, 4, 1, 3, 6, 0, 3],
      "taxonId": 73887,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Corn snake",
        "url": "https://en.wikipedia.org/wiki/Corn_snake",
        "summary": "The corn snake, sometimes called the red rat snake, is a species of North American rat snake in the family Colubridae. The species subdues its small prey by constriction. It is found throughout the southeastern and south-central United States."
      }
    },
    "speckled_king": {
      "name": "Speckled Kingsnake",
      "sci": "Lampropeltis holbrooki",
      "family": "Colubridae",
      "length": "36–48 in",
      "features": [
        "Black body with a single pale yellow or cream speck on nearly every scale",
        "'Salt-and-pepper' or 'guinea hen' appearance",
        "Immune to pit viper venom; actively preys on other snakes",
        "Constrictor; also eats rodents, frogs, and lizards",
        "One of Louisiana's most common medium-large snakes"
      ],
      "habitats": ["Most habitats", "Very common statewide"],
      "note": "Ecologically valuable — a natural check on venomous snake populations.",
      "groups": ["nv"],
      "venomous": false,
      "records": 838,
      "months": [14, 26, 94, 214, 198, 110, 55, 31, 35, 35, 28, 22],
      "taxonId": 29818,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Speckled kingsnake",
        "url": "https://en.wikipedia.org/wiki/Speckled_kingsnake",
        "summary": "The speckled kingsnake is a species of nonvenomous kingsnake in the family Colubridae. The species is endemic to the United States."
      }
    },
    "eastern_king": {
      "name": "Eastern Kingsnake",
      "sci": "Lampropeltis getula",
      "family": "Colubridae",
      "length": "36–48 in",
      "features": [
        "Black with bold white or cream chain-link markings",
        "Crossbands that fork and connect on sides forming chains",
        "Immune to pit viper venom; eats other snakes",
        "Smooth scales; round pupils"
      ],
      "habitats": ["Swamp edges", "Mixed forest", "Agricultural areas"],
      "groups": ["nv"],
      "venomous": false,
      "records": 1050,
      "months": [15, 30, 110, 280, 246, 133, 67, 41, 51, 47, 35, 26],
      "taxonId": 1676766,
      "wiki": {
        "title": "Lampropeltis getula",
        "url": "https://en.wikipedia.org/wiki/Lampropeltis_getula",
        "summary": "Lampropeltis getula, commonly known as the eastern kingsnake, the common kingsnake, and the chain kingsnake, is a species of harmless snake in the subfamily Colubrinae of the family Colubridae. The species is native to the southeastern United States. It has long been a favorite among collectors."
      }
    },
    "prairie_king": {
      "name": "Prairie Kingsnake",
      "sci": "Lampropeltis calligaster",
      "family": "Colubridae",
      "length": "30–42 in",
      "features": [
        "Gray to brown with brown saddle-shaped dorsal blotches",
        "Two alternating rows of smaller lateral blotches",
        "Belly cream to yellowish with brown blotching",
        "Tends to remain under cover; less often seen than Speckled Kingsnake",
        "Smooth scales; round pupils"
      ],
      "habitats": ["Dry upland forest", "Grassland edges", "Agricultural fields"],
      "groups": ["nv"],
      "venomous": false,
      "records": 72,
      "months": [0, 1, 7, 16, 25, 7, 2, 1, 3, 7, 3, 0],
      "taxonId": 29823,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "Lampropeltis calligaster",
        "url": "https://en.wikipedia.org/wiki/Lampropeltis_calligaster",
        "summary": "Lampropeltis calligaster is a species of kingsnake known commonly as the prairie kingsnake or yellow-bellied kingsnake."
      }
    },
    "scarlet_king": {
      "name": "Scarlet Kingsnake",
      "sci": "Lampropeltis elapsoides",
      "family": "Colubridae",
      "length": "14–20 in",
      "features": [
        "Red, black, and yellow rings completely encircling body and belly",
        "Red bands touch black (not yellow) — key difference from Coral Snake",
        "Red snout",
        "Secretive; found under bark and in pine forest litter",
        "Smooth scales; round pupils"
      ],
      "habitats": ["Pine forest", "Under loose bark", "Sandy soils"],
      "note": "Harmless mimic of Texas Coral Snake. Key: red snout; red touches black NOT yellow. Coral Snake has red touching yellow.",
      "groups": ["nv"],
      "venomous": false,
      "records": 2,
      "months": [0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 29793,
      "status": {"iucn": "LC", "louisiana": "SNR"},
      "wiki": {
        "title": "Scarlet kingsnake",
        "url": "https://en.wikipedia.org/wiki/Scarlet_kingsnake",
        "summary": "The scarlet kingsnake is a species of kingsnake found in the southeastern and eastern portions of the United States. Like all kingsnakes, they are nonvenomous."
      }
    },
    "scarlet_snake": {
      "name": "Scarlet Snake",
      "sci": "Cemophora coccinea",
      "family": "Colubridae",
      "length": "14–20 in",
      "features": [
        "Red dorsal blotches bordered in black on whitish or gray ground",
        "Belly plain white — pattern does NOT encircle belly",
        "Red snout; pointed head",
        "Smooth scales; fossorial (burrowing)",
        "Secretive; rarely seen above ground"
      ],
      "habitats": ["Sandy pine forest", "Under logs", "Buried in soil"],
      "note": "Confused with Coral Snake and Scarlet Kingsnake. Definitive: plain white belly — the pattern does not wrap underneath.",
      "groups": ["nv"],
      "venomous": false,
      "records": 6,
      "months": [0, 0, 0, 1, 1, 3, 0, 0, 0, 0, 0, 1],
      "taxonId": 27376,
      "status": {"louisiana": "S3S4", "iucn": "LC"},
      "wiki": {
        "title": "Cemophora coccinea",
        "url": "https://en.wikipedia.org/wiki/Cemophora_coccinea",
        "summary": "Cemophora coccinea, commonly known as the scarlet snake, is a species of nonvenomous snake in the subfamily Colubrinae of the family Colubridae. The species is native to the southeastern United States. There are two subspecies of C. coccinea that are recognized as being valid."
      }
    },
    "ringneck": {
      "name": "Ring-necked Snake",
      "sci": "Diadophis punctatus",
      "family": "Colubridae",
      "length": "10–15 in",
      "features": [
        "Olive, gray, or dark brown above",
        "Vivid yellow, cream, or orange ring around neck — unmistakable",
        "Belly yellow-orange to red, sometimes with small dark spots",
        "Smooth scales; tiny and slender",
        "Defensive: curls tail to expose vivid belly"
      ],
      "habitats": ["Forest", "Under logs and bark", "Moist rocky areas"],
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 293,
      "months": [6, 19, 58, 77, 33, 17, 17, 11, 14, 24, 22, 15],
      "taxonId": 26575,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Ring-necked snake",
        "url": "https://en.wikipedia.org/wiki/Ring-necked_snake",
        "summary": "Diadophis punctatus, commonly known as the ring-necked snake or ringneck snake, is a small, harmless species of colubrid snake found throughout much of the United States, as well as south in Central Mexico and as far north as Nova Scotia, Canada."
      }
    },
    "dekay_brown": {
      "name": "DeKay's Brown Snake",
      "sci": "Storeria dekayi",
      "family": "Natricidae",
      "length": "9–15 in",
      "features": [
        "Brown or gray-brown above with two parallel rows of small dark spots",
        "Pale stripe sometimes visible down center of back",
        "Keeled scales; small and stout",
        "Very common in suburban gardens, compost piles, and debris piles",
        "Plain pale belly; sometimes pinkish"
      ],
      "habitats": ["Urban and suburban areas", "Gardens", "Under debris"],
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 1000,
      "months": [28, 85, 160, 133, 105, 65, 89, 79, 94, 82, 78, 53],
      "taxonId": 28562,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "DeKay's brown snake",
        "url": "https://en.wikipedia.org/wiki/DeKay's_brown_snake",
        "summary": "Storeria dekayi, commonly known as De Kay's brown snake, De Kay's snake, and simply the brown snake, is a small non-venomous species of snake in the family Colubridae. The species is native to North America and Central America."
      }
    },
    "redbelly": {
      "name": "Red-bellied Snake",
      "sci": "Storeria occipitomaculata",
      "family": "Natricidae",
      "length": "8–10 in",
      "features": [
        "Brown or gray above; vivid red or orange belly",
        "Three pale spots on nape (neck) just behind head — diagnostic",
        "Keeled scales; tiny",
        "No neck ring (distinguishes from Ring-necked Snake)",
        "Smooth belly scales"
      ],
      "habitats": ["Forest", "Under logs and stones", "Garden debris"],
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 98,
      "months": [4, 6, 11, 14, 12, 3, 11, 15, 10, 4, 12, 2],
      "taxonId": 28557,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Storeria occipitomaculata",
        "url": "https://en.wikipedia.org/wiki/Storeria_occipitomaculata",
        "summary": "Storeria occipitomaculata, commonly known as the redbelly snake or the red-bellied snake, is a species of harmless snake in the subfamily Natricinae of the family Colubridae. The species is native to North America."
      }
    },
    "ribbon_snake": {
      "name": "Western Ribbon Snake",
      "sci": "Thamnophis proximus",
      "family": "Natricidae",
      "length": "20–30 in",
      "features": [
        "Three bright yellow stripes on dark brown to black body",
        "Extremely slender; tail makes up over 25% of total length",
        "Plain white belly without dark markings",
        "Side stripe on scale rows 3 and 4",
        "Fast; often near water"
      ],
      "habitats": ["Wetland and bayou edges", "Near water"],
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 2500,
      "months": [60, 159, 501, 612, 298, 160, 144, 132, 150, 190, 122, 77],
      "taxonId": 60342,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Thamnophis proximus",
        "url": "https://en.wikipedia.org/wiki/Thamnophis_proximus",
        "summary": "Thamnophis proximus, commonly known as the western ribbon snake or western ribbonsnake, is a species of garter snake in the subfamily Natricinae of the family Colubridae. The species is found in the central and southern United States, Mexico, and Central America south to central Costa Rica."
      }
    },
    "garter": {
      "name": "Common Gartersnake",
      "sci": "Thamnophis sirtalis",
      "family": "Natricidae",
      "length": "18–26 in",
      "features": [
        "Three yellowish stripes on brown to black body",
        "Side stripe on scale rows 2 and 3 (vs rows 3–4 for ribbon snake)",
        "Belly often checkered with dark markings",
        "Stockier than Ribbon Snake; shorter tail",
        "Keeled scales"
      ],
      "habitats": ["Near water", "Fields", "Open forest", "Gardens"],
      "groups": ["nv"],
      "venomous": false,
      "records": 632,
      "months": [20, 35, 146, 121, 73, 43, 33, 37, 41, 42, 35, 24],
      "taxonId": 28362,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Common garter snake",
        "url": "https://en.wikipedia.org/wiki/Common_garter_snake",
        "summary": "The common garter snake is a species of snake in the subfamily Natricinae of the family Colubridae. The species is indigenous to North America and found widely across the continent. There are several recognized subspecies."
      }
    },
    "glossy_crayfish": {
      "name": "Glossy Crayfish Snake",
      "sci": "Liodytes rigida",
      "family": "Natricidae",
      "length": "14–24 in",
      "features": [
        "Uniformly brown to olive above; scales with glossy or shiny appearance",
        "Belly yellowish with a row of dark half-moon spots",
        "Heavy-bodied for its size",
        "Strongly associated with crayfish in swampy habitats",
        "Often found under debris near water"
      ],
      "habitats": ["Cypress swamps", "Marshes", "Crayfish habitat"],
      "groups": ["nv", "water", "small"],
      "venomous": false,
      "records": 125,
      "months": [4, 9, 16, 29, 16, 8, 7, 6, 20, 3, 7, 4],
      "taxonId": 539894,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Crayfish snake",
        "url": "https://en.wikipedia.org/wiki/Crayfish_snake",
        "summary": "The crayfish snake, also known commonly as the glossy crayfish snake, the glossy swampsnake, the glossy water snake, and the striped water snake, is a species of semiaquatic snake in the subfamily Natricinae of the family Colubridae."
      }
    },
    "worm_snake": {
      "name": "Eastern Worm Snake",
      "sci": "Carphophis amoenus",
      "family": "Colubridae",
      "length": "7–11 in",
      "features": [
        "Uniformly brown or pinkish-brown above; pink belly",
        "Head and tail both taper to nearly identical blunt points",
        "Smooth, glossy scales; tiny eyes",
        "Fossorial — found under rocks, logs, and leaf litter",
        "Eats earthworms almost exclusively"
      ],
      "habitats": ["Forest", "Under rocks and logs", "Moist soil"],
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 27,
      "months": [0, 3, 6, 3, 4, 1, 0, 2, 2, 4, 0, 2],
      "taxonId": 27388,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Carphophis amoenus",
        "url": "https://en.wikipedia.org/wiki/Carphophis_amoenus",
        "summary": "Carphophis amoenus, commonly known as the worm snake, is a species of nonvenomous colubrid snake endemic to the eastern United States. C. amoenus can be found east of the Mississippi, from southwest Massachusetts south to southern Alabama west to Louisiana and then north to Illinois."
      }
    },
    "pinewood_snake": {
      "name": "Pine Woods Snake",
      "sci": "Rhadinaea flavilata",
      "family": "Colubridae",
      "length": "10–13 in",
      "features": [
        "Uniform tan to reddish-brown above",
        "Faint dark stripe through or behind eye",
        "Plain pale yellow to white below",
        "Smooth scales; slender",
        "Restricted to sandy longleaf pine flatwoods — very habitat-specific"
      ],
      "habitats": ["Sandy pine flatwoods", "Under bark and logs"],
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 1,
      "months": [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 28816,
      "status": {"iucn": "LC", "louisiana": "S1"},
      "wiki": {
        "title": "Pine woods snake",
        "url": "https://en.wikipedia.org/wiki/Pine_woods_snake",
        "summary": "The pine woods snake, also commonly known as the yellow-lipped snake and the brown-headed snake, is a secretive species of snake in the subfamily Dipsadinae of the family Colubridae. The species is native to scattered locations across the southeastern United States."
      }
    },
    "crowned_snake": {
      "name": "Southeastern Crowned Snake",
      "sci": "Tantilla coronata",
      "family": "Colubridae",
      "length": "8–10 in",
      "features": [
        "Tan or light brown body",
        "Distinct dark crown or cap on head; pale collar band behind cap",
        "Plain pinkish or white belly",
        "Smooth scales; tiny",
        "Mildly rear-fanged — harmless to humans; eats centipedes"
      ],
      "habitats": ["Sandy forest soil", "Under bark and logs"],
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 28516,
      "status": {"iucn": "LC", "louisiana": "S1"},
      "wiki": {
        "title": "Southeastern crown snake",
        "url": "https://en.wikipedia.org/wiki/Southeastern_crown_snake",
        "summary": "The southeastern crown snake is a common species of small colubrid snake endemic to the southeastern United States."
      }
    },
    "rough_earth": {
      "name": "Rough Earth Snake",
      "sci": "Virginia striatula",
      "family": "Colubridae",
      "length": "7–10 in",
      "features": [
        "Plain gray, brown, or reddish-brown above; keeled scales",
        "Belly plain pale or whitish",
        "Pointed head; tiny; somewhat slender",
        "Very common under logs, boards, and garden debris",
        "Distinguished from Smooth Earth Snake by keeled scales"
      ],
      "habitats": ["Most terrestrial habitats", "Under debris", "Gardens"],
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 233,
      "months": [14, 24, 38, 52, 21, 9, 11, 18, 17, 11, 23, 13],
      "taxonId": 28102,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Virginia striatula",
        "url": "https://en.wikipedia.org/wiki/Virginia_striatula",
        "summary": "Virginia striatula, commonly called the rough earth snake, is a species of nonvenomous natricine colubrid snake native to the southeasten United States."
      }
    },
    "smooth_earth": {
      "name": "Smooth Earth Snake",
      "sci": "Virginia valeriae",
      "family": "Colubridae",
      "length": "7–10 in",
      "features": [
        "Plain gray to brownish above; smooth (not keeled) scales",
        "Belly plain pale or whitish",
        "Tiny; slender; pointed head",
        "May have tiny dark specks dorsally",
        "Indistinguishable from Rough Earth Snake without feeling scales"
      ],
      "habitats": ["Forest", "Under rocks and logs", "Moist areas"],
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 56,
      "months": [2, 3, 10, 15, 2, 2, 2, 6, 4, 5, 5, 5],
      "taxonId": 146718,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "Smooth earth snake",
        "url": "https://en.wikipedia.org/wiki/Smooth_earth_snake",
        "summary": "The smooth earth snake is a species of nonvenomous natricine colubrid snake native to the eastern half of the United States. There are three recognized subspecies."
      }
    },
    "pine_snake": {
      "name": "Louisiana Pine Snake",
      "sci": "Pituophis ruthveni",
      "family": "Colubridae",
      "length": "48–60 in",
      "features": [
        "White to cream with brown dorsal blotches; blotches larger and darker toward tail",
        "Very heavy-bodied; large wedge-shaped pointed snout used for burrowing",
        "Hisses loudly when threatened; may vibrate tail",
        "Powerful constrictor endemic to longleaf pine habitats of western Louisiana and east Texas",
        "State-listed species of conservation concern — restricted range"
      ],
      "habitats": ["Longleaf pine flatwoods", "Sandy uplands of western Louisiana", "Kisatchie National Forest area"],
      "groups": ["nv"],
      "venomous": false,
      "records": 8,
      "months": [0, 0, 0, 2, 1, 1, 1, 0, 0, 1, 0, 0],
      "taxonId": 29041,
      "status": {"louisiana": "S2", "iucn": "EN"},
      "wiki": {
        "title": "Louisiana pine snake",
        "url": "https://en.wikipedia.org/wiki/Louisiana_pine_snake",
        "summary": "The Louisiana pine snake is a species of large, non-venomous, constrictor in the family Colubridae. This powerful snake is notable because of its large eggs and small clutch sizes."
      }
    },
    "green_water": {
      "name": "Mississippi Green Water Snake",
      "sci": "Nerodia cyclopion",
      "family": "Natricidae",
      "length": "24–45 in",
      "features": [
        "Uniformly dark olive-green to brownish-green above with no distinct dorsal pattern",
        "One of Louisiana's most common water snakes despite lacking obvious markings",
        "Heavy-bodied; keeled scales; round pupils; oval head",
        "Belly yellowish-green with dark half-moon markings",
        "Small eyes set high on the head"
      ],
      "habitats": ["Cypress swamps", "Sluggish streams and bayous", "Oxbows and marshes"],
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 515,
      "months": [24, 49, 101, 124, 60, 15, 32, 30, 40, 15, 21, 23],
      "taxonId": 29327,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Green water snake",
        "url": "https://en.wikipedia.org/wiki/Green_water_snake",
        "summary": "The green water snake is a common species of nonvenomous natricine snake endemic to the southeastern United States."
      }
    },
    "gray_rat": {
      "name": "Gray Rat Snake",
      "sci": "Pantherophis spiloides",
      "family": "Colubridae",
      "length": "42–72 in",
      "features": [
        "Gray background with darker gray or brownish dorsal blotches",
        "Pattern may fade with age but usually visible; less dark than Western Rat Snake",
        "Keeled scales; excellent climber — found in trees, buildings, and wetland forest",
        "Common in bottomland hardwood forest of eastern and central Louisiana",
        "Constrictor; important rodent predator"
      ],
      "habitats": ["Bottomland hardwood forest", "Cypress swamps", "Mixed forest", "Farms and structures"],
      "groups": ["nv"],
      "venomous": false,
      "records": 423,
      "months": [6, 13, 33, 86, 108, 53, 37, 24, 28, 29, 18, 9],
      "taxonId": 1661279,
      "wiki": {
        "title": "Central ratsnake",
        "url": "https://en.wikipedia.org/wiki/Central_ratsnake",
        "summary": "The central ratsnake, also commonly known as the black ratsnake, chicken snake, gray ratsnake, midland ratsnake, and pilot black snake, is a species of nonvenomous snake in the subfamily Colubrinae of the family Colubridae. The gray ratsnake is one of eight species within the American ratsnake genus Pantherophis."
      }
    },
    "east_ribbon": {
      "name": "Common Ribbon Snake",
      "sci": "Thamnophis saurita",
      "family": "Natricidae",
      "length": "18–30 in",
      "features": [
        "Three vivid yellow stripes on dark brown to nearly black body",
        "Extremely slender — among the thinnest snakes in Louisiana",
        "Tail makes up more than 25% of total body length",
        "Plain white belly without dark markings",
        "Found primarily in eastern Louisiana parishes east of the Mississippi River"
      ],
      "habitats": ["Wetland edges and swamp margins", "Eastern Florida Parishes", "Near water"],
      "note": "Very similar to Western Ribbon Snake (T. proximus). Most reliably separated by range: Common Ribbon Snake is found primarily east of the Mississippi in the Florida Parishes; Western Ribbon Snake occurs throughout Louisiana.",
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 95,
      "months": [47, 145, 403, 549, 275, 146, 138, 118, 141, 177, 116, 70],
      "taxonId": 558951,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "Thamnophis saurita",
        "url": "https://en.wikipedia.org/wiki/Thamnophis_saurita",
        "summary": "Thamnophis saurita, also known as the eastern ribbon snake, common ribbon snake, or simply ribbon snake, is a common species of garter snake native to Eastern North America. It is a non-venomous species of snake in the subfamily Natricinae of the family Colubridae."
      }
    },
    "graham_crayfish": {
      "name": "Graham's Crayfish Snake",
      "sci": "Regina grahamii",
      "family": "Natricidae",
      "length": "18–28 in",
      "features": [
        "Brown or olive above with a distinct pale yellowish vertebral stripe along the spine",
        "Belly yellowish with a row of small dark half-moon spots",
        "Keeled scales; stocky and heavy-bodied for its size",
        "Strongly associated with crayfish and aquatic vegetation",
        "More distinctly striped than Glossy Crayfish Snake"
      ],
      "habitats": ["Crayfish habitats", "Swamps and marshes", "Flooded rice fields and ditches"],
      "groups": ["nv", "water", "small"],
      "venomous": false,
      "records": 57,
      "months": [1, 8, 15, 12, 6, 4, 1, 7, 3, 2, 2, 2],
      "taxonId": 111578,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "Regina grahamii",
        "url": "https://en.wikipedia.org/wiki/Regina_grahamii",
        "summary": "Regina grahamii, commonly known as Graham's Crayfish Snake, is a species of nonvenomous semiaquatic snake in the subfamily Natricinae of the family Colubridae. The species is endemic to the central United States."
      }
    },
    "blindsnake": {
      "name": "Brahminy Blind Snake",
      "sci": "Indotyphlops braminus",
      "family": "Typhlopidae",
      "length": "4–6 in",
      "features": [
        "Uniformly shiny dark purplish-brown or dark gray throughout — belly same color as back",
        "Both ends blunt and nearly identical — truly worm-like",
        "Tiny vestigial eyes visible only as small dots under the scales",
        "Introduced from Southeast Asia; now established in urban Louisiana",
        "Parthenogenetic — all individuals are female; reproduces without males"
      ],
      "habitats": ["Urban gardens and landscaping", "Under mulch and potted plants", "Disturbed moist soil"],
      "note": "Introduced species, frequently transported in potted plants. Cannot bite humans. Found almost exclusively in human-modified areas. Often mistaken for an earthworm.",
      "groups": ["nv", "small"],
      "venomous": false,
      "records": 44,
      "months": [4, 1, 9, 8, 4, 1, 3, 6, 2, 3, 2, 2],
      "taxonId": 539844,
      "status": {"louisiana": "SNA", "iucn": "LC"},
      "wiki": {
        "title": "Indotyphlops braminus",
        "url": "https://en.wikipedia.org/wiki/Indotyphlops_braminus",
        "summary": "Indotyphlops braminus, commonly known as the brahminy blind snake, is a non-venomous blind snake species, found mostly in Africa and Asia, and has been introduced in many other parts of the world."
      }
    },
    "milksnake": {
      "name": "Western Milk Snake",
      "sci": "Lampropeltis gentilis",
      "family": "Colubridae",
      "length": "18–36 in",
      "features": [
        "Complete rings of red (or orange), black, and white or pale cream encircle entire body",
        "Red bands touch black — NOT yellow (unlike the Coral Snake)",
        "White or pale cream bands — NOT vivid yellow (unlike Scarlet Kingsnake)",
        "Smooth scales; round pupils",
        "Secretive; found under logs, rocks, and bark"
      ],
      "habitats": ["Woodland edges", "Rocky hillsides", "Agricultural land", "Forest clearings"],
      "note": "Harmless Coral Snake mimic. Key: red bands touch black, not yellow. Distinguished from Scarlet Kingsnake by larger size and white/pale cream (not vivid yellow) pale bands.",
      "groups": ["nv"],
      "venomous": false,
      "records": 35,
      "months": [0, 1, 3, 7, 8, 4, 3, 6, 0, 0, 4, 1],
      "taxonId": 515414,
      "status": {"iucn": "LC", "louisiana": "SNR"},
      "wiki": {
        "title": "Lampropeltis gentilis",
        "url": "https://en.wikipedia.org/wiki/Lampropeltis_gentilis",
        "summary": "Lampropeltis gentilis, commonly known as the western milksnake, Central Plains milksnake, pale milksnake, Utah milksnake, or New Mexico milksnake, is a species of nonvenomous snake in the family Colubridae. It is found in the United States."
      }
    },
    "gp_rat": {
      "name": "Great Plains Rat Snake",
      "sci": "Pantherophis emoryi",
      "family": "Colubridae",
      "length": "24–48 in",
      "features": [
        "Gray ground color with brownish to orangish-tan dorsal blotches outlined in dark",
        "Less vivid coloration than Corn Snake — blotches more brownish, not orange-red",
        "Diagnostic dark stripe from behind the eye to the corner of the jaw",
        "Belly checkered but less boldly than Corn Snake",
        "Found in drier upland habitats; in Louisiana primarily in western parishes"
      ],
      "habitats": ["Dry upland forest and scrub", "Rocky or sandy soils", "Western Louisiana"],
      "note": "Sometimes called 'Slowinski's Corn Snake' (P. e. slowinskii) in Louisiana. Similar to Corn Snake but grayer, less vivid, with the diagnostic eye-to-jaw dark stripe.",
      "groups": ["nv"],
      "venomous": false,
      "records": 31,
      "months": [0, 1, 5, 13, 6, 2, 4, 1, 0, 1, 1, 1],
      "taxonId": 73884,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Pantherophis emoryi",
        "url": "https://en.wikipedia.org/wiki/Pantherophis_emoryi",
        "summary": "Pantherophis emoryi, commonly known as the Great Plains rat snake, is a species of non-venomous rat snake in the family Colubridae. The species is native to the central part of the United States, from Missouri to Nebraska, to Colorado, south to Texas, and into northern Mexico."
      }
    },
    "north_water": {
      "name": "Common Water Snake",
      "sci": "Nerodia sipedon",
      "family": "Natricidae",
      "length": "24–42 in",
      "features": [
        "Heavy crossbanding near the head that breaks into alternating lateral blotches toward the tail",
        "Belly with dark half-moon or irregular checkered pattern",
        "Heavy-bodied; keeled scales; round pupils",
        "Found primarily in rivers and streams of northern Louisiana",
        "Most often confused with Cottonmouth — check for round pupils and oval head"
      ],
      "habitats": ["Rivers and streams", "Northern Louisiana parishes", "Ponds and lakes"],
      "note": "Range in Louisiana is primarily the northern tier of parishes. Closely resembles Banded Water Snake but crossbanding becomes irregular blotches on the rear body half.",
      "groups": ["nv", "water"],
      "venomous": false,
      "records": 25,
      "months": [0, 0, 2, 3, 1, 8, 0, 6, 3, 1, 1, 0],
      "taxonId": 29305,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "Common watersnake",
        "url": "https://en.wikipedia.org/wiki/Common_watersnake",
        "summary": "The common watersnake is a species of large, nonvenomous, common snake in the family Colubridae. The species is native to North America. It is frequently mistaken for the venomous cottonmouth."
      }
    }
  },
  "key": {
    "root": {
      "q": "Does the snake have a rattle at the tip of the tail?",
      "tip": "Look for a series of interlocking keratin segments. Young rattlesnakes may have only a single button. Pygmy rattlesnake rattles produce a faint buzzing — do not discount small rattles.",
      "choices": [
        {"text": "Yes — rattle clearly present", "next": "rattle_size", "photo": "timber_rattle"},
        {"text": "No rattle visible", "next": "tricolor", "photo": "racer"}
      ]
    },
    "rattle_size": {
      "q": "Is the adult snake typically larger than 24 inches, with a loud, clearly audible rattle?",
      "tip": "Pygmy Rattlesnakes are small (15–24 in) and their tiny rattle sounds like a buzzing insect — easy to miss or misidentify as a cricket. Timber Rattlesnake rattles are unmistakably loud.",
      "choices": [
        {"text": "Large; rattle loud and distinct", "species": "timber_rattle", "photo": "timber_rattle"},
        {"text": "Small (under 24 in); rattle a faint insect-like buzz", "species": "pygmy_rattle", "photo": "pygmy_rattle"}
      ]
    },
    "tricolor": {
      "q": "Does the body show complete rings of three colors — red, yellow (or cream), and black — encircling the entire snake including the belly?",
      "tip": "All three colors must be present as complete rings wrapping all the way around to the belly. A snake with red blotches or two-color banding continues to the next step.",
      "choices": [
        {"text": "Yes — complete red/yellow/black rings all around", "next": "tricolor_order", "photo": "coral"},
        {"text": "No — fewer colors, blotches, or rings do not encircle belly", "next": "pit_viper_head", "photo": "corn_snake"}
      ]
    },
    "tricolor_order": {
      "q": "Do red bands directly touch yellow (or cream) bands?",
      "tip": "Count the color sequence carefully, especially in dim light. In Louisiana: red-yellow adjacent = Texas Coral Snake (venomous). Red-black adjacent = harmless mimic. Rhyme: 'Red touches yellow, kill a fellow. Red touches black, friend of Jack.'",
      "choices": [
        {"text": "Yes — red and yellow are directly adjacent", "species": "coral", "photo": "coral"},
        {"text": "No — red bands touch black bands, not yellow", "next": "tricolor_mimic", "photo": "scarlet_king"}
      ]
    },
    "tricolor_mimic": {
      "q": "Do the colored rings fully encircle the belly (not just the back), and is the snout red?",
      "tip": "Scarlet Kingsnake and Western Milk Snake both have complete rings. Scarlet Snake has a plain white or pale belly — the pattern does not wrap underneath — and also has a red snout.",
      "choices": [
        {"text": "Rings encircle belly too; snout red", "next": "king_milk", "photo": "scarlet_king"},
        {"text": "Belly plain white or pale; pattern only on back; red snout", "species": "scarlet_snake", "photo": "scarlet_snake"}
      ]
    },
    "pit_viper_head": {
      "q": "Is the head distinctly triangular — noticeably broader than the neck — with a small pit depression visible between the eye and nostril?",
      "tip": "Pit vipers have a heat-sensing facial pit: a small hole between the eye and nostril. Their pupils are vertical slits. Non-venomous water snakes can have somewhat broad heads but lack the pit organ. Check pupils if safely possible.",
      "choices": [
        {"text": "Broad triangular head; heat pit visible; slit pupils", "next": "pit_id", "photo": "cottonmouth"},
        {"text": "Head oval or not clearly wider than neck; round pupils", "next": "green", "photo": "banded_water"}
      ]
    },
    "pit_id": {
      "q": "Is the snake dark-bodied (olive, brown, or black) and found near swamps, marshes, or slow water?",
      "tip": "Cottonmouths are semi-aquatic and adults often become uniformly very dark. Copperheads are typically pinkish-tan with hourglass-shaped crossbands (widest on sides, pinched at the spine) and favor dry forest habitats over wetland.",
      "choices": [
        {"text": "Dark body (olive/brown/black); aquatic or wetland habitat", "species": "cottonmouth", "photo": "cottonmouth"},
        {"text": "Pinkish-tan with hourglass crossbands; dry forest habitat", "species": "copperhead", "photo": "copperhead"}
      ]
    },
    "green": {
      "q": "Is the dorsal color uniform, vivid grass green?",
      "tip": "The Rough Green Snake is the only uniformly bright green snake in Louisiana. It is very slender, arboreal, and virtually invisible in foliage. No other Louisiana snake is solid bright green.",
      "choices": [
        {"text": "Yes — solid vivid green above", "species": "green_snake", "photo": "green_snake"},
        {"text": "No — not solid bright green", "next": "red_belly", "photo": "racer"}
      ]
    },
    "red_belly": {
      "q": "Is the belly vivid red, orange-red, or bright pink — clearly contrasting with the back?",
      "tip": "Flip carefully or observe if the snake moves. A vivid red or orange belly strongly suggests Mud Snake, Rainbow Snake, Ring-necked Snake, or Red-bellied Snake. A dull yellowish or pale belly continues differently.",
      "choices": [
        {"text": "Yes — vivid red, orange-red, or bright pink belly", "next": "red_belly_size", "photo": "mud_snake"},
        {"text": "No — belly pale, yellowish, cream, or patterned but not vivid red", "next": "aquatic", "photo": "ratsnake"}
      ]
    },
    "red_belly_size": {
      "q": "Is the snake large (over 24 inches) with a glossy, dark, nearly black dorsal surface?",
      "tip": "Mud Snake is large (40–54 in), secretive, and almost entirely aquatic, with a distinctive red-and-black belly and a short spine at the tail tip. Ring-necked and Red-bellied Snakes are tiny (8–15 in) terrestrial snakes found under logs.",
      "choices": [
        {"text": "Large (over 24 in); glossy dark back; red and black belly", "species": "mud_snake", "photo": "mud_snake"},
        {"text": "Small (under 14 in); not particularly glossy", "next": "tiny_red", "photo": "ringneck"}
      ]
    },
    "tiny_red": {
      "q": "Is there a distinct yellow, cream, or orange ring around the neck just behind the head?",
      "tip": "Ring-necked Snakes have a vivid yellow-orange collar ring — unmistakable. Red-bellied Snakes (Storeria occipitomaculata) lack any neck ring but have three pale spots on the nape instead.",
      "choices": [
        {"text": "Yes — distinct bright ring behind head", "species": "ringneck", "photo": "ringneck"},
        {"text": "No neck ring; three pale nape spots possible", "species": "redbelly", "photo": "redbelly"}
      ]
    },
    "aquatic": {
      "q": "Is the snake heavy-bodied with keeled scales and found primarily in or near water (rivers, swamps, marshes, ponds, ditches)?",
      "tip": "Water snakes (Nerodia) are stout, keeled, and almost always associated with water. They are defensive and can bite, but are non-venomous. The key distinction from Cottonmouth: round pupils; oval head; eyes not slit-shaped.",
      "choices": [
        {"text": "Yes — stout; keeled; lives in or near water", "next": "water_plain", "photo": "banded_water"},
        {"text": "No — terrestrial or found away from water", "next": "snout_check", "photo": "racer"}
      ]
    },
    "water_plain": {
      "q": "Is the snake uniformly dark olive-green to greenish-brown above — more greenish than tan or brown — with no visible crossbands, diamonds, or blotches on the back?",
      "tip": "Mississippi Green Water Snake is Louisiana's only truly uniformly colored water snake — solid olive-green with no obvious dorsal pattern. Adults of the Plain-bellied Water Snake can also be dark above, but they tend toward brown or reddish-tan rather than green, and have a conspicuously plain orange-yellow belly. All other Louisiana water snakes show crossbands, diamond chains, or other dorsal markings.",
      "choices": [
        {"text": "Uniformly olive-green; no dorsal pattern; genuinely green hue", "species": "green_water", "photo": "green_water"},
        {"text": "Patterned, OR brownish/tan rather than green", "next": "water_diamond", "photo": "diamond_water"}
      ]
    },
    "water_diamond": {
      "q": "Does the dorsal pattern show a bold chain of diamond-shaped blotches running the length of the spine?",
      "tip": "Diamondback Water Snakes have a very bold diamond-chain pattern and are extremely stout — one of the largest Louisiana water snakes. They can be confused with Cottonmouth but have round pupils and oval heads.",
      "choices": [
        {"text": "Bold diamond-chain pattern along spine", "species": "diamond_water", "photo": "diamond_water"},
        {"text": "Not a diamond chain — crossbands or other pattern", "next": "water_bands", "photo": "banded_water"}
      ]
    },
    "water_bands": {
      "q": "Does the snake show wide dark crossbands on a gray or brown body?",
      "tip": "Banded Water Snake and Common Water Snake both have crossbands. Gulf Salt Marsh Snake has longitudinal stripes rather than crossbands. Plain-bellied Water Snake adults may appear nearly uniform.",
      "choices": [
        {"text": "Wide dark crossbands present", "next": "band_species", "photo": "banded_water"},
        {"text": "Striped or plain — no crossbands", "next": "water_other", "photo": "saltmarsh_water"}
      ]
    },
    "water_other": {
      "q": "Is the snake found in coastal saltmarsh or tidal brackish areas, with stripes (not bands) running the length of the body?",
      "tip": "Gulf Salt Marsh Snake is restricted to coastal brackish habitats and has longitudinal stripes. Plain-bellied Water Snake is found inland in larger rivers and swamps and has a plain, unmarked belly.",
      "choices": [
        {"text": "Coastal brackish/saltmarsh; striped pattern", "species": "saltmarsh_water", "photo": "saltmarsh_water"},
        {"text": "Inland habitat; plain olive-brown back; pale unmarked belly", "next": "small_water", "photo": "plainbelly_water"}
      ]
    },
    "small_water": {
      "q": "Is the snake small (under 20 inches) and found in swampy areas specifically associated with crayfish burrows and floating vegetation?",
      "tip": "Two small crayfish-associated snakes occur in Louisiana. Graham's Crayfish Snake has a distinct pale vertebral stripe. Glossy Crayfish Snake is uniformly olive-brown above with no stripe. Plain-bellied Water Snakes are larger (20–40 in).",
      "choices": [
        {"text": "Small (under 20 in); crayfish and swamp habitat", "next": "crayfish_id", "photo": "graham_crayfish"},
        {"text": "Larger or not specifically crayfish-associated", "species": "plainbelly_water", "photo": "plainbelly_water"}
      ]
    },
    "snout_check": {
      "q": "Does the snake have a distinctly upturned, keeled snout — almost pig-like in profile?",
      "tip": "Eastern Hog-nosed Snake's upturned snout is unmistakable. When threatened it may dramatically flatten its head and neck to mimic a viper, hiss loudly, then roll over and feign death with mouth agape and tongue lolling.",
      "choices": [
        {"text": "Yes — clearly upturned pig-like snout", "species": "hognose", "photo": "hognose"},
        {"text": "No — normal rounded snout", "next": "speck_chain", "photo": "racer"}
      ]
    },
    "speck_chain": {
      "q": "Does the snake have a striking black-and-pale pattern: either a single yellow speck on each dark scale (salt-and-pepper), OR bold white chain-link markings on a black body?",
      "tip": "Kingsnakes have unmistakably high-contrast patterns. If the snake is brown, tan, striped, or otherwise patterned without these specific designs, choose the second option.",
      "choices": [
        {"text": "Salt-and-pepper OR bold chain-link on black", "next": "kingsnake", "photo": "speckled_king"},
        {"text": "Brown, tan, striped, or different pattern", "next": "striped", "photo": "ratsnake"}
      ]
    },
    "kingsnake": {
      "q": "Does the snake have a single pale yellow or cream speck on each dark scale (salt-and-pepper appearance), rather than chain-link bands?",
      "tip": "Speckled Kingsnake: one yellow speck per scale, creating a salt-and-pepper or guinea-hen effect. Eastern Kingsnake: bold white chain-links connecting across a black body. Both are constrictors and eat other snakes.",
      "choices": [
        {"text": "One yellow/cream speck per scale — salt-and-pepper", "species": "speckled_king", "photo": "speckled_king"},
        {"text": "Bold white chain-link pattern on solid black", "species": "eastern_king", "photo": "eastern_king"}
      ]
    },
    "striped": {
      "q": "Does the snake show 3 or more distinct longitudinal stripes running the full length of the body?",
      "tip": "Ribbon snakes and garter snakes have prominent stripes. Earth snakes and brown snakes have much fainter or absent striping. Choose carefully.",
      "choices": [
        {"text": "Yes — clear, prominent longitudinal stripes", "next": "stripe_id", "photo": "ribbon_snake"},
        {"text": "No — blotched, saddled, plain, or faintly patterned", "next": "size_split", "photo": "ratsnake"}
      ]
    },
    "stripe_id": {
      "q": "Is the snake extremely slender with a tail that makes up more than 25% of total length, and a plain white belly without any dark markings?",
      "tip": "Ribbon Snakes are extraordinarily slender (much thinner than a garter snake of same length) with very long tails and plain white bellies. Garter Snakes are stockier with shorter tails and often a checkered belly. Two ribbon snake species occur in Louisiana.",
      "choices": [
        {"text": "Very slender; very long tail; plain white belly", "next": "ribbon_type", "photo": "ribbon_snake"},
        {"text": "Stockier; shorter tail; checkered belly possible", "species": "garter", "photo": "garter"}
      ]
    },
    "size_split": {
      "q": "Is the snake large (typically over 36 inches as an adult) OR moving extremely fast?",
      "tip": "Racers and Coachwhips are large and very fast. Ratsnakes and Corn Snakes are large but move more deliberately. Kingsnakes are moderate (36–48 in). Small earth snakes, brown snakes, and crowned snakes stay under 15 inches.",
      "choices": [
        {"text": "Large (36+ in) or moving very fast", "next": "large_dark", "photo": "ratsnake"},
        {"text": "Small to moderate in size; not extremely fast", "next": "blotch_check", "photo": "dekay_brown"}
      ]
    },
    "large_dark": {
      "q": "Is the dorsal surface uniformly dark — solid black, blue-black, or very dark gray — without obvious blotches or pattern?",
      "tip": "Eastern Racers and adult Ratsnakes are uniformly dark. Copperheads, Corn Snakes, and Coachwhips have visible patterns. If unsure in shade, look for any lighter areas on the sides.",
      "choices": [
        {"text": "Uniformly dark — solid black or very dark gray", "next": "dark_id", "photo": "racer"},
        {"text": "Patterned, two-toned, or visible blotches present", "next": "large_patterned", "photo": "corn_snake"}
      ]
    },
    "dark_id": {
      "q": "Is the snake extremely fast-moving with a white or cream chin and anterior belly?",
      "tip": "Eastern Racers are among North America's fastest snakes — they seem to flow effortlessly across the ground. Ratsnakes are slower, heavier-bodied, have a faint pattern visible in good light, and frequently climb trees and enter buildings.",
      "choices": [
        {"text": "Extremely fast; white or cream chin and belly toward head", "species": "racer", "photo": "racer"},
        {"text": "Slower; climbs trees; faint blotch pattern in good light", "species": "ratsnake", "photo": "ratsnake"}
      ]
    },
    "large_patterned": {
      "q": "Does the snake show orange or reddish dorsal blotches clearly outlined in black, on a pinkish-gray or grayish ground, with a checkered black-and-white belly?",
      "tip": "Corn Snake and Great Plains Rat Snake both have blotched patterns on light ground. Corn Snake blotches are vivid orange-red; Great Plains Rat Snake blotches are more brownish-orange on a grayer ground with a dark eye-to-jaw stripe.",
      "choices": [
        {"text": "Blotched pattern with black-outlined blotches on pale ground; checkered belly", "next": "corn_rat", "photo": "corn_snake"},
        {"text": "Different pattern — not orange blotches on pale pinkish ground", "next": "two_tone", "photo": "coachwhip"}
      ]
    },
    "two_tone": {
      "q": "Does the snake show a progressively lighter rear half — darker front grading into pinkish-tan toward the tail — with a very long, gracefully tapering whip-like tail?",
      "tip": "Coachwhips and Pine Snakes share a two-toned tendency. Pine Snakes are very heavy-bodied with a distinct pointed snout and hiss explosively. Coachwhips are slender with a long tapering tail. Gray Rat Snake and Prairie Kingsnake both show saddle-shaped blotches.",
      "choices": [
        {"text": "Two-toned gradient; long tapering whip tail; 4+ feet", "next": "coach_pine", "photo": "coachwhip"},
        {"text": "Brown or gray with saddle-shaped dorsal blotches", "next": "rat_king", "photo": "prairie_king"}
      ]
    },
    "coach_pine": {
      "q": "Is the snake very heavy-bodied with a large, wedge-shaped pointed snout, and does it hiss explosively when threatened? Is it found in sandy upland pine habitat?",
      "tip": "Pine Snakes are built like thick cylinders — unmistakably stout — with a pointed snout they use for burrowing. Their explosive hiss is among the loudest of any Louisiana snake. Coachwhips are slender and built for speed.",
      "choices": [
        {"text": "Very heavy; pointed snout; explosive hiss; sandy pine forest", "species": "pine_snake", "photo": "pine_snake"},
        {"text": "Slender; very long whip-like tail; fast-moving", "species": "coachwhip", "photo": "coachwhip"}
      ]
    },
    "blotch_check": {
      "q": "Is the snake tiny (under 15 inches) with smooth, glossy scales?",
      "tip": "Small smooth-scaled snakes include Worm Snake, Earth Snakes, Pine Woods Snake, Crowned Snake, and Red-bellied Snake. DeKay's Brown Snake and small Garter Snakes have keeled (rough) scales. Stroke toward the head to feel scale texture.",
      "choices": [
        {"text": "Tiny (under 15 in); scales smooth and glossy", "next": "tiny_id", "photo": "worm_snake"},
        {"text": "Larger, OR scales are keeled (rough when stroked toward head)", "next": "moderate_id", "photo": "dekay_brown"}
      ]
    },
    "tiny_id": {
      "q": "Does the snake taper to nearly identical blunt points at both head and tail, appearing worm-like with no obvious head differentiation?",
      "tip": "Two worm-like snakes occur in Louisiana. Eastern Worm Snake has a pink belly and is larger (7–11 in), found in forest. Brahminy Blind Snake is tiny (4–6 in), uniformly dark purple-brown throughout including the belly, and is an introduced species found in urban areas and gardens.",
      "choices": [
        {"text": "Both ends taper to identical blunt points — true worm-like shape", "next": "worm_id", "photo": "worm_snake"},
        {"text": "Head is distinct — more typical snake head shape", "next": "tiny_cap", "photo": "crowned_snake"}
      ]
    },
    "tiny_cap": {
      "q": "Does the snake have a contrasting dark crown or cap on the head?",
      "tip": "Pine Woods Snake has a faint dark eye-stripe on a tan/reddish body. Crowned Snake has a more obvious dark cap with a pale collar band behind it. Earth Snakes have no dark head markings — plain gray or tan throughout.",
      "choices": [
        {"text": "Yes — dark cap, crown, or eye-stripe on head", "next": "cap_id", "photo": "crowned_snake"},
        {"text": "No — plain head; uniformly tan or gray body with no markings", "next": "earth_snake", "photo": "rough_earth"}
      ]
    },
    "cap_id": {
      "q": "Is the body uniformly tan to reddish-brown with a thin dark line running through or just behind the eye, in sandy pine forest habitat?",
      "tip": "Pine Woods Snake (Rhadinaea flavilata) is restricted to sandy longleaf pine flatwoods with a subtle eye-stripe on an otherwise plain tan-reddish body. Crowned Snake has a more obvious dark cap with a distinct pale collar and is found in wider forest habitats.",
      "choices": [
        {"text": "Tan-reddish; subtle eye-stripe; sandy pine forest only", "species": "pinewood_snake", "photo": "pinewood_snake"},
        {"text": "More obvious dark cap; pale collar band; wider habitats", "species": "crowned_snake", "photo": "crowned_snake"}
      ]
    },
    "earth_snake": {
      "q": "Do the dorsal scales feel distinctly rough or keeled when you stroke toward the head?",
      "tip": "Rough Earth Snake (Virginia striatula) has keeled scales you can feel as slight ridges. Smooth Earth Snake (Virginia valeriae) has perfectly smooth scales. Both are tiny, plain gray-brown snakes often found under debris.",
      "choices": [
        {"text": "Scales feel rough or keeled", "species": "rough_earth", "photo": "rough_earth"},
        {"text": "Scales perfectly smooth", "species": "smooth_earth", "photo": "smooth_earth"}
      ]
    },
    "moderate_id": {
      "q": "Does the snake have a brown body with two parallel rows of small dark spots running down the back, and is it 9–15 inches long?",
      "tip": "DeKay's Brown Snake is one of the most common small snakes in Louisiana suburbs and gardens. Its two rows of dorsal spots, keeled scales, and plain pale belly are distinctive. Crayfish snakes are more strongly associated with water.",
      "choices": [
        {"text": "Two rows of dark spots; brown; 9–15 in; keeled scales", "species": "dekay_brown", "photo": "dekay_brown"},
        {"text": "Different pattern", "species": "pinewood_snake", "photo": "pinewood_snake"}
      ]
    },
    "band_species": {
      "q": "Are the crossbands very regular and consistent throughout the full body length, with distinct alternating half-moon blotches on the belly?",
      "tip": "Banded Water Snake (Nerodia fasciata) has wide, regular crossbands throughout its length and a distinctive belly with uniform alternating half-moon blotches on a yellowish-orange ground. Common Water Snake (Nerodia sipedon) also has crossbands but they become irregular blotches toward the rear half of the body, and the belly pattern is more checkered or spotted. N. sipedon is primarily found in northern Louisiana rivers.",
      "choices": [
        {"text": "Regular crossbands throughout; consistent half-moon belly blotches; statewide", "species": "banded_water", "photo": "banded_water"},
        {"text": "Bands at front break to irregular lateral blotches at rear; checkered belly; northern rivers", "species": "north_water", "photo": "north_water"}
      ]
    },
    "crayfish_id": {
      "q": "Does the snake have a distinct yellowish or cream vertebral stripe running the full length of the center of the back?",
      "tip": "Graham's Crayfish Snake (Regina grahamii) has a clear pale yellow stripe running down the spine, giving it a distinctly striped appearance. Glossy Crayfish Snake (Liodytes rigida) is uniformly olive-brown above with no vertebral stripe — the back is unpatterned and the shiny scales catch the light.",
      "choices": [
        {"text": "Distinct yellowish center-back stripe visible", "species": "graham_crayfish", "photo": "graham_crayfish"},
        {"text": "No stripe — uniformly olive-brown above; glossy shiny scales", "species": "glossy_crayfish", "photo": "glossy_crayfish"}
      ]
    },
    "corn_rat": {
      "q": "Are the dorsal blotches vivid orange-red with sharply defined black borders on a distinctly pinkish-tan ground, with a boldly checkered black-and-white belly?",
      "tip": "Corn Snake has unmistakably vivid orange-red blotches, sharply outlined in black, on a pinkish-gray body. The belly is boldly checkered. Great Plains Rat Snake has similar patterning but blotches are more brownish-orange (less vivid red) on a grayer ground, with a diagnostic dark stripe from eye to corner of jaw, and a less boldly patterned belly.",
      "choices": [
        {"text": "Vivid orange-red blotches; sharply black-bordered; pinkish ground; bold checkered belly", "species": "corn_snake", "photo": "corn_snake"},
        {"text": "Brownish-orange blotches on gray ground; dark stripe from eye to jaw; less vivid", "species": "gp_rat", "photo": "gp_rat"}
      ]
    },
    "rat_king": {
      "q": "Do the scales feel distinctly rough or keeled when stroked toward the head, and is the belly plain white or whitish without distinct blotching?",
      "tip": "Gray Rat Snake (Pantherophis spiloides) has keeled (rough) scales and a plain whitish belly. It is a large climber (typically 42–72 in) found in eastern Louisiana bottomland hardwood and mixed forest. Prairie Kingsnake (Lampropeltis calligaster) has smooth scales, a cream to yellowish belly with brown blotching, and is smaller (30–42 in).",
      "choices": [
        {"text": "Smooth scales; belly cream or yellowish with brown blotching; smaller 30–42 in", "species": "prairie_king", "photo": "prairie_king"},
        {"text": "Keeled (rough) scales; belly plain whitish; large climber typically 42+ in", "species": "gray_rat", "photo": "gray_rat"}
      ]
    },
    "ribbon_type": {
      "q": "Is this snake found in the eastern Florida Parishes of Louisiana — east of the Mississippi River (parishes such as St. Tammany, Washington, St. Helena, Tangipahoa, or Livingston)?",
      "tip": "Two very similar ribbon snake species occur in Louisiana. Common Ribbon Snake (Thamnophis saurita) is primarily found in the eastern Florida Parishes east of the Mississippi. Western Ribbon Snake (Thamnophis proximus) is found throughout Louisiana. Both are extremely slender with three vivid yellow stripes and plain white bellies. In zones of uncertainty, T. saurita tends to have slightly brighter lateral stripes.",
      "choices": [
        {"text": "Eastern Florida Parishes east of the Mississippi River", "species": "east_ribbon", "photo": "east_ribbon"},
        {"text": "Western or central Louisiana, or location uncertain", "species": "ribbon_snake", "photo": "ribbon_snake"}
      ]
    },
    "king_milk": {
      "q": "Are the pale bands between the red and black rings bright vivid yellow (not white or cream), and is the snake under 20 inches long?",
      "tip": "Scarlet Kingsnake (Lampropeltis elapsoides) is small (14–20 in) with vivid, bright yellow bands. Western Milk Snake (Lampropeltis gentilis) is larger (18–36 in) and has white or pale cream bands rather than vivid yellow, giving the snake a more muted tricolor pattern. Both have red touching black (not yellow).",
      "choices": [
        {"text": "Bands bright vivid yellow; small snake under 20 in", "species": "scarlet_king", "photo": "scarlet_king"},
        {"text": "Bands white or pale cream (not yellow); larger snake 18–36 in", "species": "milksnake", "photo": "milksnake"}
      ]
    },
    "worm_id": {
      "q": "Is the snake uniformly dark purplish-brown or dark gray throughout — belly the same color as the back — and under 6 inches long?",
      "tip": "Brahminy Blind Snake (Indotyphlops braminus) is uniformly dark purplish-brown or shiny gray, belly and back identical in color, with tiny indistinct eyes under the scales. Introduced from Southeast Asia; found mainly in urban gardens, mulch, and potted plants. Eastern Worm Snake (Carphophis amoenus) has a clearly pinkish belly distinct from its brown back, is slightly larger (7–11 in), and lives in forest under logs.",
      "choices": [
        {"text": "Uniformly dark purple-brown or gray; belly same color as back; under 6 in; urban", "species": "blindsnake", "photo": "blindsnake"},
        {"text": "Belly clearly pinkish; slightly larger 7–11 in; forest under logs", "species": "worm_snake", "photo": "worm_snake"}
      ]
    }
  }
};
