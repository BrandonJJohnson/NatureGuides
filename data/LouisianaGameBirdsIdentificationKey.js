/* Game Birds of Louisiana: the dataset LouisianaGameBirdsIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaGameBirdsIdentificationKey",
  "pageTitle": "Louisiana Game Birds Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 7 species of Louisiana quail, turkey, and doves, with seasonal occurrence, habitats, features, and iNaturalist data.",
  "title": "Game Birds of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any quail, turkey, or dove you encounter",
  "tabLabel": "Key Out a Bird",
  "introTitle": "Identify Your Bird",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 7 Louisiana quail, turkey, and doves — from common species to less-frequent migrants, winter visitors, and specialty species. Each species lists its typical Louisiana season alongside habitat, silhouette, bill shape, and behavior.",
  "introNote": "One introduced species is included (Eurasian Collared-Dove), now common and increasing throughout Louisiana.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Upland Game Birds", "group": "upland"},
    {"label": "Doves", "group": "dove"},
    {"label": "Introduced", "group": "introduced"}
  ],
  "againLabel": "Key Another Bird",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Call",
  "inaturalist": {"ancestor": 3, "placeId": 27},
  "resources": ["ebird", "ebirdmap", "allaboutbirds", "macaulay"],
  "card": {
    "title": "Game Birds",
    "description": "Quail, turkey, and doves — identify all 7 Louisiana game bird species, including the introduced Eurasian Collared-Dove.",
    "cover": "wild_turkey"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "northern_bobwhite": {
      "name": "Northern Bobwhite",
      "sci": "Colinus virginianus",
      "family": "Odontophoridae",
      "length": "8.5–10.5 in",
      "features": [
        "Small, plump, chicken-like quail with a short dark tail",
        "Males have a bold white throat and eyebrow stripe bordered in black; females have buffy versions of the same pattern",
        "Mottled reddish-brown, black, and white body plumage overall",
        "Short, stout, curved gray-black bill",
        "Whistled, rising 'bob-WHITE!' song, often given from a fence post or low perch"
      ],
      "habitats": [
        "Overgrown fields, brushy pastures, and field edges",
        "Open pine woodlands with a grassy understory",
        "Fencerows and weedy agricultural margins"
      ],
      "note": "Populations have declined sharply across Louisiana due to loss of early-successional habitat and fire suppression, making this a genuinely uncommon find in many areas today.",
      "groups": ["upland", "rare"],
      "season": "Year-round resident",
      "records": 56,
      "months": [0, 2, 0, 7, 15, 15, 9, 6, 2, 2, 1, 1],
      "taxonId": 1280,
      "ebird": "norbob",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Northern bobwhite",
        "url": "https://en.wikipedia.org/wiki/Northern_bobwhite",
        "summary": "The northern bobwhite, also known as the Virginia quail or bobwhite quail, is a ground-dwelling bird native to Canada, the United States, Mexico, and Cuba, with introduced populations elsewhere in the Caribbean, Europe, and Asia. It is a member of the group of species known as New World quail (Odontophoridae)."
      }
    },
    "wild_turkey": {
      "name": "Wild Turkey",
      "sci": "Meleagris gallopavo",
      "family": "Phasianidae",
      "length": "37–46 in (males larger)",
      "features": [
        "Very large, unmistakable ground bird with a long body and small bare head",
        "Bare, wattled head and neck in blue, red, and white tones",
        "Iridescent bronze-green body plumage that flashes copper in sunlight",
        "Males ('toms') display with a fanned tail and dragging wingtips; have a beard of modified feathers on the chest",
        "Strong flier for short distances but usually seen walking in fields or open woods"
      ],
      "habitats": [
        "Mature bottomland hardwood and mixed pine-hardwood forests",
        "Forest edges adjacent to open fields and clearings",
        "Agricultural fields, especially early morning and evening"
      ],
      "groups": ["upland"],
      "season": "Year-round resident",
      "records": 246,
      "months": [9, 11, 31, 45, 32, 16, 19, 20, 21, 29, 22, 9],
      "taxonId": 906,
      "ebird": "wiltur",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Wild turkey",
        "url": "https://en.wikipedia.org/wiki/Wild_turkey",
        "summary": "The wild turkey is an upland game bird native to North America, one of two extant species of turkey and the heaviest member of the order Galliformes. It is the ancestor to the domestic turkey, which was originally derived from a southern Mexican subspecies of wild turkey."
      }
    },
    "mourning_dove": {
      "name": "Mourning Dove",
      "sci": "Zenaida macroura",
      "family": "Columbidae",
      "length": "9–13 in",
      "features": [
        "Slender, small-headed dove with a long, pointed, wedge-shaped tail",
        "Outer tail feathers tipped with white spots, visible when tail is fanned in flight",
        "Soft grayish-brown body with a few black spots on the folded wing",
        "Black spot below and behind the eye",
        "Mournful, wavering 'coo-OO-oo-oo-oo' song; wings make a sharp whistling flutter on takeoff"
      ],
      "habitats": [
        "Open woodlands, farmland, and suburban yards",
        "Bird feeders and bare ground where seed is available",
        "Utility wires and fence lines"
      ],
      "note": "Told from the introduced Eurasian Collared-Dove by its pointed (not squared) tail, white-spotted outer tail feathers, lack of a nape collar, and single mournful coo rather than a three-syllable call.",
      "groups": ["dove"],
      "season": "Year-round resident",
      "records": 1756,
      "months": [127, 135, 207, 484, 245, 112, 107, 104, 108, 68, 71, 83],
      "taxonId": 3454,
      "ebird": "moudov",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Mourning dove",
        "url": "https://en.wikipedia.org/wiki/Mourning_dove",
        "summary": "The mourning dove is a member of the dove family, Columbidae. The bird is also known as the American mourning dove, the rain dove, and colloquially as the turtle dove, and it was once known as the Carolina pigeon and Carolina turtledove."
      }
    },
    "eurasian_collared_dove": {
      "name": "Eurasian Collared-Dove",
      "sci": "Streptopelia decaocto",
      "family": "Columbidae",
      "length": "12–13 in",
      "features": [
        "Larger and stockier than Mourning Dove, with pale gray-buff overall plumage",
        "Distinct black half-collar edged in white across the back of the neck",
        "Squared-off tail with a broad white terminal band visible from below",
        "Stouter build and shorter, more rounded tail shape than Mourning Dove",
        "Gives a rhythmic three-syllable 'coo-COO-cup' call, unlike the mourning dove's single wavering coo"
      ],
      "habitats": [
        "Suburban and urban neighborhoods, farmyards, and grain facilities",
        "Open agricultural land near towns",
        "Utility wires, rooftops, and bird feeders"
      ],
      "note": "An introduced Old World species that spread explosively across North America after its 1980s Florida introduction; now common and increasing throughout Louisiana. Separate from Mourning Dove by its larger size, pale color, nape collar, squared white-banded tail, and different call.",
      "groups": ["dove", "introduced"],
      "introduced": true,
      "season": "Year-round resident",
      "records": 286,
      "months": [24, 29, 31, 56, 25, 23, 20, 23, 18, 16, 12, 26],
      "taxonId": 2969,
      "ebird": "eucdov",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eurasian collared dove",
        "url": "https://en.wikipedia.org/wiki/Eurasian_collared_dove",
        "summary": "The Eurasian collared dove, often called the collared dove, is a dove species from the genus Streptopelia. It is grey-buff to pinkish-grey, and has a black half-collar edged with white on its nape, alluding to the name. It is native to Europe, Asia, and North Africa."
      }
    },
    "common_ground_dove": {
      "name": "Common Ground Dove",
      "sci": "Columbina passerina",
      "family": "Columbidae",
      "length": "6–7 in",
      "features": [
        "Very small and chunky with a short, dark tail",
        "Scaly-looking pattern on breast and upperparts",
        "Chestnut/rufous flash in the primaries visible in flight",
        "Pinkish base to a short bill"
      ],
      "habitats": ["Open scrubby fields", "Dry pine woodland edges", "Roadsides and agricultural land"],
      "note": "Smaller and chunkier than Inca Dove with a shorter tail and stronger rufous wing flash; both are much smaller than Mourning Dove.",
      "groups": ["dove"],
      "season": "Year-round resident",
      "records": 18,
      "months": [2, 0, 0, 0, 1, 2, 3, 1, 0, 5, 2, 2],
      "taxonId": 3545,
      "ebird": "cogdov",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common ground dove",
        "url": "https://en.wikipedia.org/wiki/Common_ground_dove",
        "summary": "The common ground dove is a small bird that inhabits the southern United States, parts of Central America, the Caribbean and northern South America. It is considered to be the smallest dove that inhabits the United States. As its name suggests, the bird spends the majority of its time on the ground, but can still fly."
      }
    },
    "inca_dove": {
      "name": "Inca Dove",
      "sci": "Columbina inca",
      "family": "Columbidae",
      "length": "7–8 in",
      "features": [
        "Slender build with scaly pattern over entire body",
        "Long tail edged in white, often held cocked",
        "Rufous wing patch duller than Common Ground Dove",
        "Soft, monotonous two-note coo"
      ],
      "habitats": ["Urban and suburban yards", "Feeders and bare ground near buildings", "Open dry habitats"],
      "note": "Slimmer and longer-tailed than Common Ground Dove, with scaling covering the whole body rather than just the breast and back.",
      "groups": ["dove"],
      "season": "Year-round resident",
      "records": 317,
      "months": [24, 15, 24, 58, 37, 15, 21, 32, 38, 34, 21, 31],
      "taxonId": 3544,
      "ebird": "incdov",
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Inca dove",
        "url": "https://en.wikipedia.org/wiki/Inca_dove",
        "summary": "The Inca dove or Mexican dove is a small New World dove. The species was first described by French surgeon and naturalist René Lesson in 1847. It reaches a length of 16.5–23 cm (6.5–9.1 in) and weighs 30–58 g (1.1–2.0 oz). The Inca dove has an average wingspan of 28.5 cm and a max wingspan of 32 cm."
      }
    },
    "white_winged_dove": {
      "name": "White-winged Dove",
      "sci": "Zenaida asiatica",
      "family": "Columbidae",
      "length": "11–12 in",
      "features": [
        "Bold white stripe along the folded wing",
        "Squared tail with broad white corners",
        "Bright red-orange eye with blue eye-ring",
        "Grayish-brown overall with black cheek mark"
      ],
      "habitats": ["Urban and suburban neighborhoods", "Woodland edges", "Feeders and fruiting trees"],
      "note": "The white wing patch, visible both perched and in flight, readily separates it from Mourning Dove, which lacks white wing markings and has a longer pointed tail.",
      "groups": ["dove"],
      "season": "Year-round resident",
      "records": 426,
      "months": [41, 33, 32, 122, 51, 23, 25, 21, 10, 27, 31, 30],
      "taxonId": 3460,
      "ebird": "whwdov",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "White-winged dove",
        "url": "https://en.wikipedia.org/wiki/White-winged_dove",
        "summary": "The white-winged dove is a dove whose native range extends from the Southwestern United States through Mexico, Central America, and the Caribbean. They are large for doves, and can be distinguished from similar doves by the distinctive white edge on their wings. They have a blue eyering and red eyes."
      }
    }
  },
  "key": {
    "root": {
      "q": "Is this bird a large, chicken- or turkey-like ground bird (quail or turkey), or a slender-bodied dove?",
      "tip": "Game birds have plump or huge bodies and short/fan tails; doves are smaller and slender with small heads.",
      "choices": [
        {"text": "Plump, chicken-like or very large turkey-like ground bird", "next": "gamebird_split", "photo": "wild_turkey"},
        {"text": "Slender, small-headed dove", "next": "dove_split", "photo": "mourning_dove"}
      ]
    },
    "gamebird_split": {
      "q": "Is the bird very large (37-46 in) with a bare, wattled head, or small (8.5-10.5 in) and plump with a short dark tail?",
      "tip": "Wild Turkey is unmistakably huge with a bare wattled head; Northern Bobwhite is small and chunky with a bold white throat/eyebrow stripe.",
      "choices": [
        {"text": "Very large, bare wattled blue-red-white head, iridescent bronze-green body", "species": "wild_turkey", "photo": "wild_turkey"},
        {"text": "Small, plump, short dark tail, bold white throat and eyebrow stripe bordered in black", "species": "northern_bobwhite", "photo": "northern_bobwhite"}
      ]
    },
    "dove_split": {
      "q": "Is the bird large (9-13 in) with a long body, or small (6-8 in) and chunky?",
      "tip": "Mourning Dove, Eurasian Collared-Dove, and White-winged Dove are all 9+ inches; Common Ground Dove and Inca Dove are under 8 inches and noticeably chunkier or scalier.",
      "choices": [
        {"text": "Larger dove, 9-13 inches in length", "next": "large_dove_split", "photo": "mourning_dove"},
        {"text": "Small dove, 6-8 inches, scaly-patterned plumage", "next": "small_dove_split", "photo": "common_ground_dove"}
      ]
    },
    "large_dove_split": {
      "q": "Does the tail come to a long pointed wedge shape, or is it squared off?",
      "tip": "Mourning Dove has a long, pointed, wedge-shaped tail with white-tipped outer feathers; Eurasian Collared-Dove and White-winged Dove both have squared tails.",
      "choices": [
        {"text": "Long, pointed, wedge-shaped tail with white-spotted outer tail feathers; no white on the wing", "species": "mourning_dove", "photo": "mourning_dove"},
        {"text": "Squared-off tail", "next": "squared_tail_large_dove", "photo": "eurasian_collared_dove"}
      ]
    },
    "squared_tail_large_dove": {
      "q": "Does the bird show a bold white stripe along the folded wing, or a black half-collar on the back of the neck with a white-banded tail?",
      "tip": "White-winged Dove has a bold white wing stripe and red-orange eye; Eurasian Collared-Dove has a black-and-white nape collar and a pale, stocky build with a broad white tail band.",
      "choices": [
        {"text": "Bold white wing stripe, red-orange eye with blue eye-ring, black cheek mark", "species": "white_winged_dove", "photo": "white_winged_dove"},
        {"text": "Black half-collar edged in white on nape, pale gray-buff and stocky, broad white terminal tail band", "species": "eurasian_collared_dove", "photo": "eurasian_collared_dove"}
      ]
    },
    "small_dove_split": {
      "q": "Is scaling limited to the breast and upperparts with a short tail and strong rufous wing flash, or does scaling cover the entire body with a long, white-edged, often cocked tail?",
      "tip": "Common Ground Dove is smaller and chunkier with a short dark tail and strong chestnut wing flash; Inca Dove is slimmer with scaling over the whole body and a long white-edged tail often held cocked.",
      "choices": [
        {"text": "Very small and chunky, short dark tail, scaly breast/upperparts, strong chestnut/rufous wing flash, pinkish bill base", "species": "common_ground_dove", "photo": "common_ground_dove"},
        {"text": "Slender, scaly pattern over the entire body, long tail edged in white and often cocked, duller rufous wing patch", "species": "inca_dove", "photo": "inca_dove"}
      ]
    }
  }
};
