/* Lizards & Skinks of Louisiana: the dataset LouisianaLizardsIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaLizardsIdentificationKey",
  "pageTitle": "Louisiana Lizard & Skink Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 14 species of Louisiana lizards and skinks, with habitats, features, and iNaturalist data.",
  "title": "Lizards & Skinks of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any lizard you encounter",
  "tabLabel": "Key Out a Lizard",
  "introTitle": "Identify Your Lizard",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. Observe carefully; many lizards move quickly. Glass lizards are legless but are NOT snakes — the key accounts for them.",
  "introNote": "All Louisiana lizards are non-venomous. Two introduced gecko species (Mediterranean and Indo-Pacific) are established statewide and are included.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Native", "group": "native"},
    {"label": "Introduced", "group": "introduced"},
    {"label": "Skinks", "group": "skink"},
    {"label": "Glass Lizards", "group": "glass"},
    {"label": "Small (<6 in)", "group": "small"},
    {"label": "Rare in LA", "group": "rare"}
  ],
  "againLabel": "Key Another Lizard",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 26172, "placeId": 27},
  "resources": ["reptiledb"],
  "card": {
    "title": "Lizards & Skinks",
    "description": "Work through habitats and features to identify any of the 14 lizard and skink species native to Louisiana.",
    "cover": "green_anole"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-19",
  "monthBaseline": [28995, 35923, 80745, 156117, 96650, 69783, 73261, 64224, 62565, 67935, 46700, 34712],
  "species": {
    "green_anole": {
      "name": "Green Anole",
      "sci": "Anolis carolinensis",
      "family": "Dactyloidae",
      "length": "5–8 in",
      "features": [
        "Can change from bright green to dark brown depending on temperature and mood",
        "Males display a vivid pink-red dewlap (throat fan) during territorial disputes",
        "Slender body with a long, tapering tail; excellent climber",
        "Adhesive toe pads allow climbing on smooth surfaces",
        "Louisiana's only native anole"
      ],
      "habitats": ["Trees and shrubs", "Garden vegetation", "Forest edges", "Structural surfaces"],
      "groups": ["native"],
      "records": 8200,
      "months": [145, 366, 1224, 1872, 910, 617, 532, 506, 478, 534, 330, 217],
      "taxonId": 36514,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Anolis carolinensis",
        "url": "https://en.wikipedia.org/wiki/Anolis_carolinensis",
        "summary": "Anolis carolinensis or green anole is a tree-dwelling species of anole lizard native to the southeastern United States and introduced to islands in the Pacific and Caribbean. A small to medium-sized lizard, the green anole is a trunk-crown ecomorph and can change its color to several shades from brown to green."
      }
    },
    "brown_anole": {
      "name": "Brown Anole",
      "sci": "Anolis sagrei",
      "family": "Dactyloidae",
      "length": "5–8 in",
      "features": [
        "Typically stays brown; cannot turn bright green like the Green Anole",
        "Males have a yellow-orange dewlap with a white or pale border",
        "Females often have a pale mid-dorsal stripe or diamond pattern",
        "Invasive from Cuba; now established across south Louisiana",
        "More ground-dwelling than Green Anole; often on low surfaces and sidewalks"
      ],
      "habitats": ["Urban and suburban areas", "South Louisiana parishes", "Near structures", "Low vegetation and ground"],
      "note": "Invasive species expanding northward in Louisiana. Competes with the native Green Anole, pushing it higher into the canopy.",
      "groups": ["introduced"],
      "introduced": true,
      "records": 2100,
      "months": [68, 77, 269, 476, 443, 291, 369, 313, 315, 379, 197, 147],
      "taxonId": 116461,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Brown anole",
        "url": "https://en.wikipedia.org/wiki/Brown_anole",
        "summary": "The brown anole, also known commonly as the Bahaman anole, Cuban brown anole, and de la Sagra's anole, is a species of lizard in the family Anolidae."
      }
    },
    "fence_lizard": {
      "name": "Eastern Fence Lizard",
      "sci": "Sceloporus undulatus",
      "family": "Phrynosomatidae",
      "length": "4–7.25 in",
      "features": [
        "Gray to brown with wavy dark crossbands on the back",
        "Rough, keeled (ridged) scales — not smooth or shiny",
        "Adult males have bright blue patches on the sides of the belly",
        "Females may develop an orange-red wash near the head during breeding",
        "Does push-ups and extends the throat as a territorial display"
      ],
      "habitats": [
        "Upland pine and mixed forest",
        "Old fence posts and dead snags",
        "Sandy woodland openings",
        "Central and eastern Louisiana"
      ],
      "note": "Found in central and eastern Louisiana parishes. Nearly identical to Prairie Lizard (S. consobrinus) — range is the most reliable separator in the field.",
      "groups": ["native"],
      "records": 620,
      "months": [3, 34, 89, 150, 82, 74, 48, 60, 70, 82, 43, 5],
      "taxonId": 1690776,
      "wiki": {
        "title": "Eastern fence lizard",
        "url": "https://en.wikipedia.org/wiki/Eastern_fence_lizard",
        "summary": "The eastern fence lizard is a medium-sized species of lizard in the family Phrynosomatidae. The species is found along forest edges, rock piles, and rotting logs or stumps in the eastern United States. It is sometimes referred to as the fence swift, gray lizard, gravid lizard, northern fence lizard or pine lizard."
      }
    },
    "prairie_lizard": {
      "name": "Prairie Lizard",
      "sci": "Sceloporus consobrinus",
      "family": "Phrynosomatidae",
      "length": "4–7 in",
      "features": [
        "Gray to brown with variable dorsal pattern — often more uniform than Eastern Fence Lizard",
        "Rough, keeled (ridged) scales; stocky build",
        "Adult males have bright blue patches on the sides of the belly, sometimes extending toward the throat",
        "Females may have faint or no crossbands; often more plainly patterned",
        "Does push-ups and body-flattening territorial displays"
      ],
      "habitats": [
        "Open pine and mixed woodland",
        "Fence posts and rocky outcrops",
        "Sandy upland areas",
        "Western Louisiana parishes"
      ],
      "note": "The western counterpart to the Eastern Fence Lizard, replacing it west of the Atchafalaya Basin. Previously lumped with S. undulatus; now a recognized separate species. Nearly impossible to separate from Eastern Fence Lizard without knowing the location.",
      "groups": ["native"],
      "records": 652,
      "months": [3, 30, 80, 132, 76, 67, 46, 58, 69, 79, 42, 4],
      "taxonId": 146413,
      "status": {"louisiana": "S5"},
      "wiki": {
        "title": "Sceloporus consobrinus",
        "url": "https://en.wikipedia.org/wiki/Sceloporus_consobrinus",
        "summary": "Sceloporus consobrinus, the prairie lizard, is a species of lizard in the family Phrynosomatidae."
      }
    },
    "racerunner": {
      "name": "Six-lined Racerunner",
      "sci": "Aspidoscelis sexlineata",
      "family": "Teiidae",
      "length": "6–9.5 in",
      "features": [
        "6 (sometimes 7) narrow pale yellow stripes on a very dark olive-black body",
        "Extremely fast; runs in explosive short bursts then stops abruptly",
        "Males have a bluish tinge on the throat and belly",
        "Long tail often held in a slight upward curve while running",
        "Active only on warm sunny days; retreats to burrow when cool"
      ],
      "habitats": [
        "Open sandy or gravelly areas",
        "Road edges and disturbed sites",
        "Dry pine flatwoods",
        "River sandbars"
      ],
      "groups": ["native"],
      "records": 680,
      "months": [0, 0, 3, 19, 36, 30, 14, 13, 6, 6, 0, 0],
      "taxonId": 717858,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Six-lined racerunner",
        "url": "https://en.wikipedia.org/wiki/Six-lined_racerunner",
        "summary": "The six-lined racerunner is a species of lizard native to the United States and Mexico."
      }
    },
    "broadhead_skink": {
      "name": "Broadhead Skink",
      "sci": "Plestiodon laticeps",
      "family": "Scincidae",
      "length": "6.5–12.75 in",
      "features": [
        "Louisiana's largest skink — up to 12+ inches",
        "Adult males develop a dramatically widened, reddish-orange head (diagnostic)",
        "Juveniles: vivid blue tail with 5 bright pale stripes on dark body",
        "Smooth, glossy overlapping scales give a shiny, polished appearance",
        "Arboreal climber — often found high on tree trunks and in canopy"
      ],
      "habitats": ["Mature hardwood forest", "Tree trunks and canopy", "Forest edges", "Near water"],
      "groups": ["native", "skink"],
      "records": 480,
      "months": [2, 9, 70, 275, 104, 27, 19, 16, 11, 6, 3, 2],
      "taxonId": 73792,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Plestiodon laticeps",
        "url": "https://en.wikipedia.org/wiki/Plestiodon_laticeps",
        "summary": "The broad-headed skink or broadhead skink is species of lizard, endemic to the southeastern United States. The broadhead skink occurs in sympatry with the five-lined skink and Southeastern five-lined skink  in forest of the Southeastern United States."
      }
    },
    "fivelined_skink": {
      "name": "Five-lined Skink",
      "sci": "Plestiodon fasciatus",
      "family": "Scincidae",
      "length": "5–8.5 in",
      "features": [
        "Juveniles: vivid electric-blue tail; 5 bright pale stripes on jet-black body",
        "Adults: stripes fade to tan; head may become reddish in old males",
        "Mid-dorsal stripe extends past the neck toward the tail",
        "Smooth, glossy scales",
        "Primarily ground-dwelling; found under logs, bark, and debris"
      ],
      "habitats": ["Forest floor", "Under logs and rocks", "Rocky outcrops", "Moist mixed woodland"],
      "groups": ["native", "skink"],
      "records": 390,
      "months": [14, 39, 150, 202, 96, 47, 71, 54, 47, 35, 13, 6],
      "taxonId": 73788,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Plestiodon fasciatus",
        "url": "https://en.wikipedia.org/wiki/Plestiodon_fasciatus",
        "summary": "The (American) five-lined skink is a species of lizard in the family Scincidae. The species is endemic to North America. It is one of the most common lizards in the Eastern United States and one of the five native species of lizards in Canada."
      }
    },
    "se_fivelined_skink": {
      "name": "SE Five-lined Skink",
      "sci": "Plestiodon inexpectatus",
      "family": "Scincidae",
      "length": "5.5–8.5 in",
      "features": [
        "Very similar to Five-lined Skink — field identification is difficult",
        "Mid-dorsal stripe fades and breaks on the neck (key difference from Five-lined)",
        "All stripes fade significantly before the tail base in adults",
        "Blue tail in juveniles; fades to gray faster than Five-lined",
        "Prefers drier, more open habitats than Five-lined Skink"
      ],
      "habitats": ["Dry upland pine forest", "Sandy areas and clearings", "Under bark and logs"],
      "note": "Best distinguished from Five-lined Skink by the fading mid-dorsal stripe on the neck. Range overlaps extensively across Louisiana and field separation is challenging.",
      "groups": ["native", "skink"],
      "records": 95,
      "months": [0, 1, 3, 7, 0, 1, 2, 3, 1, 0, 0, 1],
      "taxonId": 73790,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "Plestiodon inexpectatus",
        "url": "https://en.wikipedia.org/wiki/Plestiodon_inexpectatus",
        "summary": "Plestiodon inexpectatus, the southeastern five-lined skink is a common skink in the southeastern United States."
      }
    },
    "ground_skink": {
      "name": "Little Brown Skink",
      "sci": "Scincella lateralis",
      "family": "Scincidae",
      "length": "3–5.75 in",
      "features": [
        "Louisiana's smallest lizard — body barely over an inch, tail included in total",
        "Uniformly shiny copper to golden-brown above; cream or white below",
        "A narrow dark lateral stripe runs from snout to tail",
        "Tiny legs; often moves in rapid, worm-like undulations through leaf litter",
        "Transparent lower eyelid — can see with eyes closed"
      ],
      "habitats": [
        "Leaf litter in any wooded area",
        "Gardens and suburban yards",
        "Under debris and logs",
        "Very widespread and common"
      ],
      "groups": ["native", "skink", "small"],
      "records": 720,
      "months": [53, 91, 236, 333, 123, 97, 98, 118, 105, 94, 83, 48],
      "taxonId": 60349,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Scincella lateralis",
        "url": "https://en.wikipedia.org/wiki/Scincella_lateralis",
        "summary": "Scincella lateralis, formerly Lygosoma laterale is a small species of skink found throughout much of the eastern half of the United States, and into northern Mexico. The ground skink differs from the majority of North American lizard species in that it is generally considered a forest dweller."
      }
    },
    "coal_skink": {
      "name": "Coal Skink",
      "sci": "Plestiodon anthracinus",
      "family": "Scincidae",
      "length": "5–7 in",
      "features": [
        "4 pale stripes — no mid-dorsal stripe (distinguishes from Five-lined species)",
        "Very wide dark lateral band — the wide dark stripe is diagnostic",
        "Blue tail in juveniles",
        "Smooth, glossy scales like other Plestiodon skinks",
        "Rare in Louisiana; found in moist upland forest"
      ],
      "habitats": ["Moist upland forest", "North-central Louisiana parishes", "Under logs near streams", "Hillside seeps"],
      "note": "Rare and rarely observed in Louisiana. Most records are from north-central parishes. Report any sightings via iNaturalist.",
      "groups": ["native", "skink", "rare"],
      "records": 12,
      "months": [1, 0, 6, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      "taxonId": 73781,
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Plestiodon anthracinus",
        "url": "https://en.wikipedia.org/wiki/Plestiodon_anthracinus",
        "summary": "Plestiodon anthracinus, the coal skink, is a species of lizard which is endemic to the United States."
      }
    },
    "eastern_glass": {
      "name": "Eastern Glass Lizard",
      "sci": "Ophisaurus ventralis",
      "family": "Anguidae",
      "length": "18–42.6 in",
      "features": [
        "Legless lizard — NOT a snake; has moveable eyelids and visible ear openings",
        "A flexible lateral groove (fold of skin) runs the full length of each side",
        "Green to brown above; white or yellowish crosslines and spotting below the groove",
        "Tail is extremely brittle — breaks off easily (autotomy) and writhes to distract predators",
        "Louisiana's largest legless lizard; commonly encountered in open habitats"
      ],
      "habitats": ["Open pine savanna", "Wet prairies and marshland edges", "Forest clearings", "Sandy fields"],
      "note": "Most commonly confused with snakes. Definitive field marks: moveable eyelids (snakes cannot blink), visible ear opening, and the lateral groove along each side.",
      "groups": ["native", "glass"],
      "records": 240,
      "months": [1, 2, 4, 21, 12, 5, 2, 3, 3, 2, 6, 2],
      "taxonId": 31981,
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Eastern glass lizard",
        "url": "https://en.wikipedia.org/wiki/Eastern_glass_lizard",
        "summary": "The eastern glass lizard is a species of legless lizard in the family Anguidae and the longest and heaviest species of glass lizards in the genus Ophisaurus, endemic to the Southeastern United States. The streamlined, legless species is often confused with snakes."
      }
    },
    "slender_glass": {
      "name": "Slender Glass Lizard",
      "sci": "Ophisaurus attenuatus",
      "family": "Anguidae",
      "length": "22–42 in",
      "features": [
        "More slender and longer-tailed than Eastern Glass Lizard",
        "Tan to brown with dark longitudinal stripes on back and sides",
        "Dark stripes run both above AND below the lateral groove (diagnostic)",
        "Lateral groove present; moveable eyelids; ear opening visible",
        "Prefers drier, more open upland habitats"
      ],
      "habitats": [
        "Dry upland pine flatwoods",
        "Open sandy grassland",
        "Road edges",
        "Drier habitats than Eastern Glass Lizard"
      ],
      "groups": ["native", "glass"],
      "records": 90,
      "months": [0, 1, 2, 8, 1, 0, 1, 1, 0, 2, 3, 0],
      "taxonId": 31991,
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Slender glass lizard",
        "url": "https://en.wikipedia.org/wiki/Slender_glass_lizard",
        "summary": "The slender glass lizard is a legless lizard in the glass lizard subfamily (Anguinae). The species is endemic to the United States. Two subspecies are recognized. The lizard was originally believed to be a subspecies of the eastern glass lizard."
      }
    },
    "med_gecko": {
      "name": "Mediterranean House Gecko",
      "sci": "Hemidactylus turcicus",
      "family": "Gekkonidae",
      "length": "4–5 in",
      "features": [
        "Pinkish to grayish-white body; somewhat translucent — organs visible through skin",
        "Large, prominent eyes with a vertical slit pupil; no eyelids",
        "Tail with alternating pale and dark bands",
        "Adhesive padded toes — climbs any surface including glass and ceilings",
        "Nocturnal; makes a distinctive chirping squeak"
      ],
      "habitats": [
        "Building exteriors and walls",
        "Urban and suburban areas",
        "Near outdoor lights",
        "Statewide — the most widespread introduced gecko"
      ],
      "note": "Introduced from the Mediterranean; now established statewide. Most active on warm nights around building lights where insects gather.",
      "groups": ["introduced"],
      "introduced": true,
      "records": 1900,
      "months": [24, 46, 84, 197, 143, 123, 137, 183, 188, 137, 65, 19],
      "taxonId": 34435,
      "status": {"iucn": "LC", "louisiana": "SNA"},
      "wiki": {
        "title": "Mediterranean house gecko",
        "url": "https://en.wikipedia.org/wiki/Mediterranean_house_gecko",
        "summary": "The Mediterranean house gecko is a species of house gecko native to the Mediterranean region, from which it has spread to many parts of the world including parts of East Africa, South America, the Caribbean, and the Southern and Southeastern United States."
      }
    },
    "srilanka_gecko": {
      "name": "Sri Lankan House Gecko",
      "sci": "Hemidactylus parvimaculatus",
      "family": "Gekkonidae",
      "length": "3.5–5 in",
      "features": [
        "Tan to pale brown above with small, irregular dark spots — less translucent than Mediterranean Gecko",
        "Smaller tubercles (skin bumps) than Mediterranean Gecko; overall smoother appearance",
        "Tail more uniform in color — not distinctly banded like Mediterranean Gecko",
        "Adhesive padded toes; vertical slit pupils; no eyelids",
        "Nocturnal; gathers near lights like other house geckos"
      ],
      "habitats": [
        "Building exteriors and walls",
        "Urban and suburban areas",
        "Near outdoor lights",
        "South and central Louisiana"
      ],
      "note": "A recently recognized introduced species now documented with over 1,200 iNaturalist records in Louisiana. Often found alongside Mediterranean House Gecko. The less translucent, more uniformly brown body and less prominent banding on the tail help separate the two in the field.",
      "groups": ["introduced"],
      "introduced": true,
      "records": 1214,
      "months": [55, 35, 230, 118, 64, 104, 99, 131, 99, 115, 317, 62],
      "taxonId": 34517,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Hemidactylus parvimaculatus",
        "url": "https://en.wikipedia.org/wiki/Hemidactylus_parvimaculatus",
        "summary": "Hemidactylus parvimaculatus, also known as the spotted house gecko or the Sri Lankan house gecko, is a species of gecko from South Asia and Indian Ocean."
      }
    }
  },
  "key": {
    "root": {
      "q": "Does the lizard appear completely legless — no visible legs at all?",
      "tip": "Glass lizards are legless lizards (not snakes) that can reach 18–42 inches. They differ from snakes by having moveable eyelids, external ear openings, and a distinct lateral groove (a flexible fold of skin) running the full length of each side of the body. Look carefully for these features before continuing.",
      "choices": [
        {"text": "Legless — no visible legs", "next": "legless_check", "photo": "eastern_glass"},
        {"text": "Has four visible legs", "next": "legged_check", "photo": "green_anole"}
      ]
    },
    "legless_check": {
      "q": "Look along the sides of the body — is there a distinct longitudinal groove (flexible fold of skin) running the full length of each side?",
      "tip": "All Louisiana legless lizards are glass lizards (genus Ophisaurus). The lateral groove is a flexible fold of skin running from just behind the head to near the tail, often with pale spots or crosslines below it. This groove allows the body to expand when breathing or eating. Snakes entirely lack eyelids, ear openings, and this groove.",
      "choices": [
        {"text": "Yes — lateral groove visible running full length of sides", "next": "glass_size", "photo": "eastern_glass"},
        {"text": "No obvious groove — may be a snake", "species": "eastern_glass", "photo": "slender_glass"}
      ]
    },
    "glass_size": {
      "q": "Is the lizard large and somewhat stout (typically 18–42 inches) with greenish or brownish coloration and white or yellow crosslines and spots visible below the lateral groove?",
      "tip": "Eastern Glass Lizard is Louisiana's larger, more common glass lizard — adults are often greenish or brown with white/yellow markings below the groove, found in open wet prairie and pine savanna. Slender Glass Lizard is more slender and tan to brown, with dark longitudinal stripes that run both above and below the lateral groove, and prefers drier upland areas.",
      "choices": [
        {"text": "Larger; greenish or brown; white/yellow marks below lateral groove", "species": "eastern_glass", "photo": "eastern_glass"},
        {"text": "More slender; tan/brown; dark stripes above and below groove", "species": "slender_glass", "photo": "slender_glass"}
      ]
    },
    "legged_check": {
      "q": "Do the toes have broad, flat adhesive pads — can this lizard walk on smooth vertical glass or the ceiling?",
      "tip": "Louisiana's introduced house geckos have distinctively wide, padded toe tips with microscopic hairs that allow them to adhere to any surface. They are almost exclusively found near human structures and are active at night around lights. No native Louisiana lizard has adhesive toe pads.",
      "choices": [
        {"text": "Yes — broad flat adhesive toe pads; climbs glass and walls", "next": "gecko_id", "photo": "med_gecko"},
        {"text": "No — normal pointed toes without pads", "next": "body_size", "photo": "racerunner"}
      ]
    },
    "gecko_id": {
      "q": "Is the lizard's body distinctly pinkish and somewhat translucent (organs faintly visible through skin), with a tail that has clearly alternating dark and pale bands?",
      "tip": "Mediterranean House Gecko: pinkish or grayish-white body, somewhat translucent, prominent tubercle bumps, tail with distinct alternating pale and dark bands, makes a chirping squeak. Sri Lankan House Gecko: tan to brown, less translucent, smoother appearance with smaller tubercles, tail more uniformly colored without strong banding. Both are nocturnal and gather near outdoor lights.",
      "choices": [
        {"text": "Pinkish or grayish; somewhat translucent; tail distinctly banded", "species": "med_gecko", "photo": "med_gecko"},
        {"text": "Tan or brown; less translucent; tail not distinctly banded", "species": "srilanka_gecko", "photo": "srilanka_gecko"}
      ]
    },
    "body_size": {
      "q": "Is the lizard very tiny — under 4 inches total length — with uniformly shiny copper or golden-brown coloration and no bold contrasting stripes?",
      "tip": "Ground Skink (Little Brown Skink) is Louisiana's smallest lizard — so small it can be mistaken for a large insect or earthworm. It has uniformly glossy copper-brown coloring with a dark lateral stripe, tiny legs, and moves in rapid worm-like undulations through leaf litter. It is extremely common but easily overlooked due to its tiny size.",
      "choices": [
        {"text": "Tiny (under 4 in total length); uniformly shiny copper-brown", "species": "ground_skink", "photo": "ground_skink"},
        {"text": "Larger than 4 inches, or with bold contrasting stripes", "next": "color_pattern", "photo": "broadhead_skink"}
      ]
    },
    "color_pattern": {
      "q": "Does the lizard have 6 or more narrow pale stripes running the full length of a very dark olive-black body, moving in explosive short bursts?",
      "tip": "Six-lined Racerunner has 6–7 bright yellow or white stripes on a jet-black to dark olive body, moves incredibly fast in short bursts then freezes, and holds its tail in a slight upward curve. It basks in full sun in open sandy areas. No other Louisiana lizard has 6 or more complete pale stripes.",
      "choices": [
        {"text": "6+ narrow pale stripes on very dark body; extremely fast; open sandy habitat", "species": "racerunner", "photo": "racerunner"},
        {"text": "Fewer stripes, different pattern, or different habitat", "next": "scale_texture", "photo": "green_anole"}
      ]
    },
    "scale_texture": {
      "q": "Do the dorsal (back) scales appear smooth and very shiny — like polished glass or lacquered wood — rather than rough or ridged?",
      "tip": "Skinks (family Scincidae) have smooth, cycloid scales with a distinctive glossy, polished appearance. Anoles and fence lizards have rough, keeled (ridged) scales that look like coarse sandpaper. Look at the back in good light: smooth and shiny vs. rough and dull.",
      "choices": [
        {"text": "Smooth, glossy, polished-looking scales — skink appearance", "next": "skink_size", "photo": "broadhead_skink"},
        {"text": "Rough, dull, or clearly ridged (keeled) scales", "next": "rough_scale", "photo": "fence_lizard"}
      ]
    },
    "rough_scale": {
      "q": "Is the lizard slender and agile in trees and shrubs, and can it extend a colorful fan of skin from its throat (a dewlap)?",
      "tip": "Anoles are slender, agile lizards that climb well and have a dewlap (throat fan) used in territorial displays. Fence and Prairie Lizards are stockier, shorter-legged, rougher-scaled, and more ground-to-bark climbers. Males have bright blue belly patches and do push-up displays but have no dewlap.",
      "choices": [
        {"text": "Slender; agile climber; can extend a throat fan (dewlap)", "next": "anole_id", "photo": "green_anole"},
        {"text": "Stocky; rough spiny scales; blue belly patches on males; no dewlap", "next": "fence_id", "photo": "fence_lizard"}
      ]
    },
    "fence_id": {
      "q": "Is the lizard in a western Louisiana parish — west of the Atchafalaya Basin (e.g., Sabine, De Soto, Natchitoches, Vernon, Rapides)?",
      "tip": "Prairie Lizard (S. consobrinus) replaces Eastern Fence Lizard west of the Atchafalaya Basin. Both species are nearly identical in the field — the males have blue belly patches and do push-up displays — and range is the most reliable way to separate them. In the western hill-country parishes, Prairie Lizard is the expected species.",
      "choices": [
        {"text": "Western Louisiana parish — west of Atchafalaya Basin", "species": "prairie_lizard", "photo": "prairie_lizard"},
        {"text": "Central or eastern Louisiana parish", "species": "fence_lizard", "photo": "fence_lizard"}
      ]
    },
    "anole_id": {
      "q": "Can the lizard turn bright green, and does the male's dewlap (throat fan) appear pink to red?",
      "tip": "Green Anole (native): can turn vivid green; male dewlap is pink to red; body more slender; tends to use taller vegetation. Brown Anole (invasive): body stays brown and cannot turn bright green; male dewlap is yellow-orange with a pale border; more ground-dwelling; found mainly in south Louisiana.",
      "choices": [
        {"text": "Can turn bright green; male dewlap pink to red; native species", "species": "green_anole", "photo": "green_anole"},
        {"text": "Stays brown; male dewlap yellow-orange; south Louisiana", "species": "brown_anole", "photo": "brown_anole"}
      ]
    },
    "skink_size": {
      "q": "Is the lizard large (8+ inches) and/or does the adult male have a dramatically widened, reddish-orange head?",
      "tip": "Broadhead Skink is Louisiana's largest skink — up to 12+ inches — and the adult male's head is so wide and orange it is nearly unmistakable. It is an excellent tree climber. Juveniles of all Plestiodon skinks look similar with blue tails and stripes — focus on total size and tree-climbing behavior.",
      "choices": [
        {"text": "Large (8+ in); adult male has notably wide orange-red head; climbs trees", "species": "broadhead_skink", "photo": "broadhead_skink"},
        {"text": "Smaller (under 8 in); no enlarged or distinctly orange head", "next": "skink_stripes", "photo": "fivelined_skink"}
      ]
    },
    "skink_stripes": {
      "q": "Does the lizard have exactly 4 pale stripes with no stripe running along the midline of the spine, and a noticeably wide dark lateral band on each side?",
      "tip": "Coal Skink has 4 pale stripes with no mid-dorsal stripe, and the dark lateral band between the upper and lower stripes is noticeably wide. Five-lined and SE Five-lined Skinks both have 5 stripes including one running along the spine. Coal Skink is rare in Louisiana, found in moist upland forest in north-central parishes.",
      "choices": [
        {"text": "4 pale stripes; no mid-dorsal stripe; wide dark lateral band", "species": "coal_skink", "photo": "coal_skink"},
        {"text": "5 stripes including one along the spine, or stripes fading with age", "next": "five_striper", "photo": "fivelined_skink"}
      ]
    },
    "five_striper": {
      "q": "In adults: does the mid-dorsal (spine) stripe fade and disappear on the neck before reaching the body, and do all stripes fade significantly before the base of the tail?",
      "tip": "SE Five-lined Skink: mid-dorsal stripe breaks and fades on the neck; all stripes fade before the tail base; prefers drier upland habitats. Five-lined Skink: mid-dorsal stripe continues past the neck; stripes more complete toward the tail. Both species have vivid blue tails as juveniles. These two are notoriously difficult to separate and often require scale counts for certainty.",
      "choices": [
        {"text": "Mid-dorsal stripe fades on neck; all stripes fade before tail base", "species": "se_fivelined_skink", "photo": "se_fivelined_skink"},
        {"text": "Mid-dorsal stripe extends past neck; stripes more complete", "species": "fivelined_skink", "photo": "fivelined_skink"}
      ]
    }
  }
};
