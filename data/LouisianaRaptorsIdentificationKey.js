/* Raptors of Louisiana: the dataset LouisianaRaptorsIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaRaptorsIdentificationKey",
  "pageTitle": "Louisiana Raptors (Birds of Prey) Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 22 species of Louisiana hawks, eagles, falcons, kites, vultures, and owls, with seasonal occurrence, habitats, features, and iNaturalist data.",
  "title": "Raptors of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any hawk, eagle, falcon, or owl you encounter",
  "tabLabel": "Key Out a Bird",
  "introTitle": "Identify Your Bird",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 22 Louisiana vultures, eagles, hawks, kites, falcons, and owls — from common species to less-frequent migrants, winter visitors, and specialty species. Each species lists its typical Louisiana season alongside habitat, silhouette, bill shape, and behavior.",
  "introNote": "All native hawks, eagles, falcons, and owls in this guide are federally protected under the Migratory Bird Treaty Act — never collect, harm, or possess them or their feathers/nests.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Hawks, Eagles & Falcons", "group": "raptor"},
    {"label": "Owls", "group": "owl"},
    {"label": "Rare / Notable", "group": "rare"}
  ],
  "againLabel": "Key Another Bird",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Call",
  "inaturalist": {"ancestor": 3, "placeId": 27},
  "resources": ["ebird", "ebirdmap", "allaboutbirds", "macaulay"],
  "card": {
    "title": "Raptors (Birds of Prey)",
    "description": "Hawks, eagles, falcons, kites, vultures, and owls — identify all 22 regularly occurring birds of prey found across Louisiana.",
    "cover": "red_tailed_hawk"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "turkey_vulture": {
      "name": "Turkey Vulture",
      "sci": "Cathartes aura",
      "family": "Cathartidae",
      "length": "25–32 in",
      "features": [
        "Small naked red head (gray in juveniles)",
        "Soars in a shallow V-shaped dihedral and rocks/teeters unsteadily",
        "Silvery-gray flight feathers contrast sharply with black wing linings, visible from below",
        "Long tail extends past the feet in flight",
        "Rarely flaps; covers ground gliding low over fields and roads"
      ],
      "habitats": [
        "Open country, farmland, roadsides, and forest edges",
        "Soars on thermals, often solo or in loose groups",
        "Roosts communally in dead trees"
      ],
      "groups": ["raptor"],
      "season": "Year-round resident",
      "records": 1033,
      "months": [155, 116, 125, 151, 71, 46, 46, 33, 49, 80, 106, 136],
      "taxonId": 4756,
      "ebird": "turvul",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Turkey vulture",
        "url": "https://en.wikipedia.org/wiki/Turkey_vulture",
        "summary": "The turkey vulture is the most widespread of the New World vultures. One of three species in the genus Cathartes of the family Cathartidae, the turkey vulture ranges from southern Canada to the southernmost tip of South America."
      }
    },
    "black_vulture": {
      "name": "Black Vulture",
      "sci": "Coragyps atratus",
      "family": "Cathartidae",
      "length": "23–27 in",
      "features": [
        "Naked gray-black head, shorter and more hooded-looking than Turkey Vulture's",
        "Holds wings flatter (little to no dihedral) and flaps in quick frequent bursts between short glides",
        "Shows whitish patches only at the wingtips, not full silvery flight feathers",
        "Shorter, more square tail that barely extends past the feet",
        "Often seen in larger, more aggressive groups than Turkey Vulture"
      ],
      "habitats": [
        "Open country, farmland, landfills, roadkill, and urban edges",
        "Frequently roosts and forages in groups"
      ],
      "groups": ["raptor"],
      "season": "Year-round resident",
      "records": 796,
      "months": [71, 54, 70, 157, 102, 63, 57, 47, 34, 77, 67, 65],
      "taxonId": 4765,
      "ebird": "blkvul",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Black vulture",
        "url": "https://en.wikipedia.org/wiki/Black_vulture",
        "summary": "The black vulture, also known as the American black vulture, Mexican vulture, zopilote, urubu, or gallinazo, is a bird in the New World vulture family whose range extends from the northeastern United States to Peru, Central Chile and Uruguay in South America, and common throughout Brazil where it can be seen in large scavenging groups."
      }
    },
    "bald_eagle": {
      "name": "Bald Eagle",
      "sci": "Haliaeetus leucocephalus",
      "family": "Accipitridae",
      "length": "28–38 in",
      "features": [
        "Adult has a solid white head and white tail contrasting with a dark brown body",
        "Immatures (up to ~5 years) are large and mottled brown and white, often confused with Golden Eagle or Osprey",
        "Massive yellow bill and feet",
        "Soars on long, broad, plank-like flat wings",
        "Huge size dwarfs other Louisiana raptors"
      ],
      "habitats": [
        "Large lakes, rivers, reservoirs, and coastal areas",
        "Nests in tall trees near water; increasingly common along LA waterways year-round"
      ],
      "note": "Federally protected under both the Migratory Bird Treaty Act and the Bald and Golden Eagle Protection Act.",
      "groups": ["raptor"],
      "season": "Year-round resident",
      "records": 1183,
      "months": [176, 143, 164, 164, 48, 7, 9, 16, 55, 143, 201, 146],
      "taxonId": 5305,
      "ebird": "baleag",
      "status": {"louisiana": "S4", "iucn": "LC"},
      "wiki": {
        "title": "Bald eagle",
        "url": "https://en.wikipedia.org/wiki/Bald_eagle",
        "summary": "The bald eagle is a bird of prey found in North America. A sea eagle, it has two known subspecies and forms a species pair with the white-tailed eagle, which occupies the same niche as the bald eagle in the Palearctic."
      }
    },
    "osprey": {
      "name": "Osprey",
      "sci": "Pandion haliaetus",
      "family": "Pandionidae",
      "length": "21–24 in",
      "features": [
        "White head with a bold dark eye-stripe",
        "White underparts with distinct dark carpal (wrist) patches on the underwing",
        "Wings characteristically bent into an \"M\" or gull-like crook in flight",
        "Hovers over water before plunging feet-first to catch fish",
        "Often seen carrying fish aligned head-forward in its talons"
      ],
      "habitats": [
        "Rivers, lakes, coastal marshes, and reservoirs with fish",
        "Nests on platforms, channel markers, and dead snags near water"
      ],
      "groups": ["raptor"],
      "season": "Summer resident, some winter",
      "records": 943,
      "months": [83, 63, 135, 173, 56, 28, 71, 63, 71, 134, 94, 106],
      "taxonId": 116999,
      "ebird": "osprey",
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Osprey",
        "url": "https://en.wikipedia.org/wiki/Osprey",
        "summary": "The osprey —historically known as the water hawk, sea hawk, river hawk, and fish hawk—is a diurnal, fish-eating bird of prey with a cosmopolitan range. It is a large raptor, reaching more than 60 cm (24 in) in length and a wingspan of 180 cm (71 in)."
      }
    },
    "red_tailed_hawk": {
      "name": "Red-tailed Hawk",
      "sci": "Buteo jamaicensis",
      "family": "Accipitridae",
      "length": "18–26 in",
      "features": [
        "Adult shows a brick-red tail from above and pinkish-red from below in good light",
        "Dark \"patagial\" bar along the leading edge of the underwing, visible at a distance",
        "Belly band of dark streaks across an otherwise pale belly",
        "Broad, rounded wings; soars in wide circles on thermals",
        "Immatures lack the red tail but retain the patagial bar and belly band"
      ],
      "habitats": [
        "Open country, agricultural fields, highway edges, and woodland edges",
        "Frequently perched on utility poles and dead snags scanning for prey"
      ],
      "groups": ["raptor"],
      "season": "Year-round resident",
      "records": 1318,
      "months": [232, 175, 115, 102, 58, 43, 54, 45, 43, 121, 204, 234],
      "taxonId": 5212,
      "ebird": "rethaw",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red-tailed hawk",
        "url": "https://en.wikipedia.org/wiki/Red-tailed_hawk",
        "summary": "The red-tailed hawk is a bird of prey and one of the most common hawks in North America. In the United States, it is one of three species colloquially known as the \"chickenhawk\"."
      }
    },
    "red_shouldered_hawk": {
      "name": "Red-shouldered Hawk",
      "sci": "Buteo lineatus",
      "family": "Accipitridae",
      "length": "15–19 in",
      "features": [
        "Translucent pale crescent (\"window\") near the wingtips, visible from below in flight at any age",
        "Reddish-orange barred underparts on adults",
        "Reddish shoulder patches visible on a perched adult",
        "Boldly checkered black-and-white flight feathers above",
        "Loud, distinctive \"kee-yer\" call, often repeated"
      ],
      "habitats": [
        "Bottomland hardwood forest, swamps, and wooded areas near water",
        "More closely tied to forest than the open-country Red-tailed Hawk"
      ],
      "groups": ["raptor"],
      "season": "Year-round resident",
      "records": 1120,
      "months": [161, 158, 83, 128, 96, 51, 46, 52, 68, 123, 140, 152],
      "taxonId": 5206,
      "ebird": "reshaw",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red-shouldered hawk",
        "url": "https://en.wikipedia.org/wiki/Red-shouldered_hawk",
        "summary": "The red-shouldered hawk is a medium-sized buteo. Its breeding range spans eastern North America, along the coast of California and northern to northeastern-central Mexico. It is a permanent resident throughout most of its range, though northern birds do migrate, mostly to central Mexico."
      }
    },
    "coopers_hawk": {
      "name": "Cooper's Hawk",
      "sci": "Accipiter cooperii",
      "family": "Accipitridae",
      "length": "14–20 in",
      "features": [
        "Proportionally large head that projects noticeably past the wrists in flight",
        "Long, rounded tail with a thick white terminal band",
        "Slower, more deliberate flap-flap-glide flight rhythm",
        "Broad-chested, barrel-shaped body relative to Sharp-shinned Hawk",
        "Adults have fine reddish barring below and a blue-gray back; immatures are brown with coarse streaking"
      ],
      "habitats": [
        "Woodlands, forest edges, and increasingly suburban yards with bird feeders",
        "Ambushes birds and small mammals from cover"
      ],
      "note": "Extremely difficult to separate from Sharp-shinned Hawk — one of the toughest ID pairs in North America. Size alone is unreliable because a large female Sharp-shinned overlaps a small male Cooper's; instead compare head projection, tail shape/band thickness, and flight rhythm together.",
      "groups": ["raptor"],
      "season": "Year-round resident (more in winter)",
      "records": 633,
      "months": [69, 71, 57, 52, 46, 38, 62, 58, 59, 71, 68, 74],
      "taxonId": 1579017,
      "ebird": "coohaw",
      "wiki": {
        "title": "Cooper's hawk",
        "url": "https://en.wikipedia.org/wiki/Cooper's_hawk",
        "summary": "Cooper's hawk is a medium-sized hawk native to the North American continent and found from southern Canada to Mexico. This species was formerly placed in the genus Accipiter."
      }
    },
    "sharp_shinned_hawk": {
      "name": "Sharp-shinned Hawk",
      "sci": "Accipiter striatus",
      "family": "Accipitridae",
      "length": "9–13 in",
      "features": [
        "Small head that barely projects past the wrists in flight",
        "Squared-off or notched tail tip with only a thin white terminal band",
        "Quicker, jerkier flap-flap-glide flight rhythm than Cooper's Hawk",
        "Slimmer, smaller-chested build overall",
        "Adults have fine reddish barring below and a blue-gray back, very similar to Cooper's Hawk"
      ],
      "habitats": [
        "Forest and woodland edges; a common winter visitor to Louisiana, especially near feeders",
        "Breeds farther north, present in LA mainly fall through spring"
      ],
      "note": "Extremely difficult to separate from Cooper's Hawk — one of the toughest ID pairs in North America; compare head projection, tail shape/band thickness, and flight rhythm rather than relying on size alone.",
      "groups": ["raptor"],
      "season": "Winter resident",
      "records": 77,
      "months": [21, 11, 6, 1, 0, 0, 0, 1, 2, 11, 19, 10],
      "taxonId": 5097,
      "ebird": "shshaw",
      "status": {"iucn": "LC", "louisiana": "S1S2B,S4N"},
      "wiki": {
        "title": "Sharp-shinned hawk",
        "url": "https://en.wikipedia.org/wiki/Sharp-shinned_hawk",
        "summary": "The sharp-shinned hawk or northern sharp-shinned hawk, colloquially often nicknamed sharpie, is a small hawk, with males being the smallest hawks in the United States and Canada, but with the species averaging larger than some Neotropical species, such as the tiny hawk."
      }
    },
    "mississippi_kite": {
      "name": "Mississippi Kite",
      "sci": "Ictinia mississippiensis",
      "family": "Accipitridae",
      "length": "12–15 in",
      "features": [
        "Uniform smoky gray body with a paler, whitish head",
        "Solid black tail with no fork",
        "Long, pointed, falcon-like wings",
        "Buoyant, graceful, tern-like flight, often catching insects on the wing",
        "Frequently seen in loose social groups in summer"
      ],
      "habitats": [
        "Open woodlands, riparian corridors, and rural towns with tall trees",
        "Summer breeder in Louisiana, departs for South America in winter"
      ],
      "groups": ["raptor"],
      "season": "Summer resident",
      "records": 1280,
      "months": [0, 0, 4, 296, 348, 273, 308, 279, 18, 2, 2, 0],
      "taxonId": 5416,
      "ebird": "miskit",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Mississippi kite",
        "url": "https://en.wikipedia.org/wiki/Mississippi_kite",
        "summary": "The Mississippi kite is a small bird of prey in the family Accipitridae. Mississippi kites have narrow, pointed wings and are graceful in flight, often appearing to float in the air. It is common to see several circling in the same area."
      }
    },
    "swallow_tailed_kite": {
      "name": "Swallow-tailed Kite",
      "sci": "Elanoides forficatus",
      "family": "Accipitridae",
      "length": "20–26 in (incl. tail)",
      "features": [
        "Bold white head, body, and underwing linings contrasting with black flight feathers",
        "Deeply forked, scissor-like black tail, unlike any other Louisiana raptor",
        "Long, slim, pointed wings",
        "Extremely graceful, buoyant flight with frequent tail-twisting turns",
        "Unmistakable silhouette even at great distance"
      ],
      "habitats": [
        "Forested wetlands, bottomland hardwoods, and river swamps in southern and central Louisiana",
        "Summer breeder with a limited, local range in the state; departs for South America in fall"
      ],
      "note": "Louisiana's breeding range is limited and local, and the species has experienced historical declines, so consider it a genuinely uncommon/local find compared to most other species in this guide.",
      "groups": ["raptor", "rare"],
      "season": "Summer resident",
      "records": 259,
      "months": [0, 1, 47, 75, 54, 29, 45, 21, 0, 0, 0, 0],
      "taxonId": 5301,
      "ebird": "swtkit",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Swallow-tailed kite",
        "url": "https://en.wikipedia.org/wiki/Swallow-tailed_kite",
        "summary": "The swallow-tailed kite is a pernine raptor which breeds from the southeastern United States to eastern Peru and northern Argentina. It is the only species in the genus Elanoides. Most North and Central American breeders winter in South America where the species is resident year round."
      }
    },
    "northern_harrier": {
      "name": "Northern Harrier",
      "sci": "Circus hudsonius",
      "family": "Accipitridae",
      "length": "18–20 in",
      "features": [
        "Owl-like facial disk that helps it hear prey in grass",
        "Long wings and long tail; flies low, coursing back and forth over open ground",
        "Distinctive white rump patch, visible at a distance in flight",
        "Flies with wings held in a shallow V, tilting and wobbling like a Turkey Vulture but far smaller and slimmer",
        "Adult males are pale gray (\"gray ghost\"); females and immatures are brown with the same white rump"
      ],
      "habitats": [
        "Open marshes, prairies, and agricultural fields",
        "Winter resident in Louisiana; hunts by coursing low over open habitat rather than soaring high"
      ],
      "groups": ["raptor"],
      "season": "Winter resident",
      "records": 321,
      "months": [59, 32, 32, 7, 0, 0, 0, 0, 3, 54, 75, 79],
      "taxonId": 558446,
      "ebird": "norhar2",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern harrier",
        "url": "https://en.wikipedia.org/wiki/Northern_harrier",
        "summary": "The northern harrier, also known as the marsh hawk or ring-tailed hawk, is a bird of prey. It breeds throughout the northern parts of the Northern Hemisphere in Canada and the northernmost United States."
      }
    },
    "american_kestrel": {
      "name": "American Kestrel",
      "sci": "Falco sparverius",
      "family": "Falconidae",
      "length": "9–12 in",
      "features": [
        "Smallest falcon in North America, roughly jay-sized",
        "Rufous (reddish-brown) back and tail on both sexes",
        "Long, pointed wings typical of falcons",
        "Frequently hovers in place on rapidly beating wings while scanning for prey",
        "Two vertical black facial stripes (\"mustache\" marks) on a pale face"
      ],
      "habitats": [
        "Open fields, pastures, and roadsides with scattered perches",
        "Commonly seen perched on wires and hovering over highway medians; more numerous in winter"
      ],
      "groups": ["raptor"],
      "season": "Winter resident",
      "records": 517,
      "months": [109, 48, 37, 6, 2, 1, 2, 5, 3, 119, 135, 123],
      "taxonId": 4665,
      "ebird": "amekes",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American kestrel",
        "url": "https://en.wikipedia.org/wiki/American_kestrel",
        "summary": "The American kestrel is the smallest and most common falcon in the Americas."
      }
    },
    "great_horned_owl": {
      "name": "Great Horned Owl",
      "sci": "Bubo virginianus",
      "family": "Strigidae",
      "length": "18–25 in",
      "features": [
        "Large, bulky owl with prominent, widely spaced ear tufts (\"horns\")",
        "Large yellow eyes",
        "Deep, resonant hooting call: \"hoo-h'HOO-hoo-hoo\"",
        "Mottled gray-brown plumage with a whitish throat patch",
        "Powerful build, one of the largest and most powerful owls in Louisiana"
      ],
      "habitats": [
        "Forests, swamps, woodland edges, and even suburban areas with large trees",
        "Highly adaptable; hunts at night from perches"
      ],
      "note": "Native owls, hawks, eagles, and falcons in this guide are all federally protected under the Migratory Bird Treaty Act — it is illegal to harm, kill, or possess them (or their feathers/nests) without a permit.",
      "groups": ["owl"],
      "season": "Year-round resident",
      "records": 386,
      "months": [43, 33, 46, 41, 44, 26, 19, 34, 28, 36, 25, 35],
      "taxonId": 20044,
      "ebird": "grhowl",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Great horned owl",
        "url": "https://en.wikipedia.org/wiki/Great_horned_owl",
        "summary": "The great horned owl, also known as the tiger owl or the hoot owl, is a large owl native to North America. It is an extremely adaptable bird with a vast range and is the most widely distributed true owl in North America."
      }
    },
    "barred_owl": {
      "name": "Barred Owl",
      "sci": "Strix varia",
      "family": "Strigidae",
      "length": "17–20 in",
      "features": [
        "No ear tufts; smoothly rounded head",
        "Dark brown (not yellow) eyes, distinguishing it from other large Louisiana owls",
        "Horizontal barring across the chest transitioning to vertical streaks on the belly",
        "Classic \"who cooks for you, who cooks for you-all\" call",
        "Found in mature forest, often near water"
      ],
      "habitats": [
        "Bottomland hardwood forest, swamps, and mature woodlands near water",
        "Common and vocal, often heard year-round, day or night"
      ],
      "groups": ["owl"],
      "season": "Year-round resident",
      "records": 1051,
      "months": [62, 69, 143, 214, 154, 71, 57, 67, 69, 66, 67, 76],
      "taxonId": 19893,
      "ebird": "brdowl",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Barred owl",
        "url": "https://en.wikipedia.org/wiki/Barred_owl",
        "summary": "The barred owl, also known as the northern barred owl, striped owl, or more informally, hoot owl or eight hooter, is a North American large species of owl. A member of the true owl family, Strigidae, they belong to the genus Strix, which is also the origin of the family's name under Linnaean taxonomy."
      }
    },
    "eastern_screech_owl": {
      "name": "Eastern Screech-Owl",
      "sci": "Megascops asio",
      "family": "Strigidae",
      "length": "6–10 in",
      "features": [
        "Tiny, compact owl with small ear tufts",
        "Occurs in two color morphs: reddish-rufous or gray, both with fine cross-barring",
        "Yellow eyes",
        "Call is a descending whinny or a soft, even-pitched trill, not a screech despite the name",
        "Roosts in tree cavities, sometimes visible peeking out of a hole by day"
      ],
      "habitats": [
        "Woodlands, parks, and suburban yards with mature trees and cavities",
        "Common but easily overlooked due to small size and camouflage"
      ],
      "groups": ["owl"],
      "season": "Year-round resident",
      "records": 176,
      "months": [7, 12, 29, 39, 24, 21, 6, 12, 9, 6, 7, 12],
      "taxonId": 19765,
      "ebird": "easowl1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern screech owl",
        "url": "https://en.wikipedia.org/wiki/Eastern_screech_owl",
        "summary": "The eastern screech owl or eastern screech-owl is a stocky, short-tailed owl that is relatively common in Eastern North America, from Mexico to Canada."
      }
    },
    "barn_owl": {
      "name": "Barn Owl",
      "sci": "Tyto furcata",
      "family": "Tytonidae",
      "length": "14–20 in",
      "features": [
        "Distinctive pale, heart-shaped white facial disk unique among Louisiana owls",
        "No ear tufts",
        "Pale golden-buff upperparts and white to buffy underparts, looks ghostly pale in flight",
        "Dark eyes set within the facial disk",
        "Call is an eerie raspy hiss/screech rather than a hoot"
      ],
      "habitats": [
        "Open fields, farmland, marshes, and often nests in barns, silos, or nest boxes",
        "Hunts low over open ground at night, largely absent from dense forest"
      ],
      "groups": ["owl"],
      "season": "Year-round resident",
      "records": 60,
      "months": [8, 6, 4, 6, 0, 1, 2, 1, 2, 7, 11, 12],
      "taxonId": 1578502,
      "ebird": "brnowl",
      "wiki": {
        "title": "American barn owl",
        "url": "https://en.wikipedia.org/wiki/American_barn_owl",
        "summary": "The American barn owl is usually considered a subspecies group and together with the western barn owl group, the eastern barn owl group, and sometimes the Andaman masked owl, make up the barn owl, cosmopolitan in range. The barn owl is recognized by most taxonomic authorities."
      }
    },
    "white_tailed_kite": {
      "name": "White-tailed Kite",
      "sci": "Elanus leucurus",
      "family": "Accipitridae",
      "length": "15–17 in",
      "features": [
        "Pale gray-and-white plumage overall",
        "Black patches on the shoulders (leading edge of wing)",
        "Red eyes",
        "White, unforked tail",
        "Distinctive hovering \"kiting\" flight with wings held up in a V"
      ],
      "habitats": ["Open grasslands and prairies", "Agricultural fields", "Marsh edges with scattered perches"],
      "note": "Increasing but still uncommon and local in Louisiana; the hovering hunting style over open fields is a key giveaway.",
      "groups": ["raptor", "rare"],
      "season": "Year-round resident, rare/local",
      "records": 52,
      "months": [8, 9, 1, 1, 0, 0, 2, 1, 3, 5, 16, 11],
      "taxonId": 5277,
      "ebird": "whtkit",
      "status": {"louisiana": "S1B, S1S2N", "iucn": "LC"},
      "wiki": {
        "title": "White-tailed kite",
        "url": "https://en.wikipedia.org/wiki/White-tailed_kite",
        "summary": "The white-tailed kite is a small raptor found in South America and parts of western North America. It replaces the related Old World black-winged kite in its native range."
      }
    },
    "crested_caracara": {
      "name": "Crested Caracara",
      "sci": "Caracara plancus",
      "family": "Falconidae",
      "length": "19–23 in",
      "features": [
        "Large, long-legged, long-necked raptor",
        "Black cap with shaggy crest",
        "Bare orange-red facial skin",
        "Pale neck and chest contrasting with dark body",
        "White tail with a broad black terminal band",
        "Often seen walking on the ground"
      ],
      "habitats": [
        "Open prairies and pastures",
        "Agricultural fields in southwest Louisiana",
        "Roadsides, often near carrion"
      ],
      "note": "A specialty of the southwest Louisiana prairies; frequently seen walking on the ground and associating with vultures at carcasses, unlike typical perching raptors.",
      "groups": ["raptor", "rare"],
      "season": "Year-round resident, rare/local",
      "records": 290,
      "months": [23, 16, 13, 38, 29, 12, 11, 12, 12, 48, 49, 52],
      "taxonId": 4715,
      "ebird": "y00678",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Crested caracara",
        "url": "https://en.wikipedia.org/wiki/Crested_caracara",
        "summary": "The crested caracara is a bird of prey (raptor) in the falcon family, Falconidae. It was formerly placed in the genus Polyborus before being given in its own genus, Caracara."
      }
    },
    "merlin": {
      "name": "Merlin",
      "sci": "Falco columbarius",
      "family": "Falconidae",
      "length": "9.4–11.8 in",
      "features": [
        "Small, fast, dark falcon",
        "Slightly larger and stockier than American Kestrel",
        "Lacks kestrel's rufous back and strong facial mustache marks",
        "Direct, powerful flight",
        "Aggressive bird-hunter"
      ],
      "habitats": ["Coastal marshes and beaches", "Open fields and agricultural areas", "Wooded edges near open country"],
      "note": "Often confused with American Kestrel, but Merlin is darker overall, lacks the kestrel's rufous back/tail and bold mustache stripe, and flies with faster, more powerful wingbeats.",
      "groups": ["raptor"],
      "season": "Winter resident",
      "records": 167,
      "months": [15, 12, 19, 22, 4, 0, 0, 1, 4, 34, 39, 32],
      "taxonId": 4672,
      "ebird": "merlin",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Merlin (bird)",
        "url": "https://en.wikipedia.org/wiki/Merlin_(bird)",
        "summary": "The merlin is a small species of falcon from the Northern Hemisphere, with numerous subspecies throughout North America and Eurasia. A bird of prey, the merlin breeds in the northern Holarctic; some migrate to subtropical and northern tropical regions in winter."
      }
    },
    "peregrine_falcon": {
      "name": "Peregrine Falcon",
      "sci": "Falco peregrinus",
      "family": "Falconidae",
      "length": "14.2–19.3 in",
      "features": [
        "Large, powerful falcon",
        "Bold black \"helmet\" and mustache mark on a pale face",
        "Blue-gray back",
        "Barred underparts",
        "Long, pointed wings; capable of extremely fast diving stoops"
      ],
      "habitats": [
        "Coastal marshes and beaches",
        "Barrier islands and mudflats",
        "Urban areas with tall structures during migration/winter"
      ],
      "note": "Famous for high-speed hunting stoops on other birds, especially shorebirds along the coast; most numerous during migration, with a few wintering.",
      "groups": ["raptor"],
      "season": "Migrant (spring & fall), some winter",
      "records": 97,
      "months": [13, 8, 5, 11, 9, 0, 1, 1, 6, 20, 15, 14],
      "taxonId": 4647,
      "ebird": "perfal",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Peregrine falcon",
        "url": "https://en.wikipedia.org/wiki/Peregrine_falcon",
        "summary": "The peregrine falcon, sometimes referred to simply as the peregrine, is a bird of prey (raptor) in the family Falconidae known for its speed. A large, crow-sized falcon, it has a blue-grey back, barred white underparts and a black head."
      }
    },
    "broad_winged_hawk": {
      "name": "Broad-winged Hawk",
      "sci": "Buteo platypterus",
      "family": "Accipitridae",
      "length": "13.4–17.3 in",
      "features": [
        "Small, compact buteo, roughly crow-sized",
        "Broad black-and-white banded tail (adult)",
        "Mostly plain pale underside with a dark border to the wing",
        "Stocky build with relatively short, broad wings",
        "Often quiet and inconspicuous when perched"
      ],
      "habitats": [
        "Forested areas and woodland edges",
        "Ridge lines and coastal corridors during migration",
        "Open skies in enormous kettles during peak migration"
      ],
      "note": "Famous for migrating through Louisiana in enormous swirling flocks called \"kettles,\" sometimes numbering in the thousands, especially in fall.",
      "groups": ["raptor"],
      "season": "Migrant (spring & fall)",
      "records": 309,
      "months": [9, 8, 21, 126, 32, 17, 21, 29, 32, 19, 15, 3],
      "taxonId": 5227,
      "ebird": "brwhaw",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Broad-winged hawk",
        "url": "https://en.wikipedia.org/wiki/Broad-winged_hawk",
        "summary": "The broad-winged hawk is a medium-sized hawk of the genus Buteo. During the summer, some subspecies are distributed over eastern North America, as far west as British Columbia and Texas; they then migrate south to winter in the Neotropics from Mexico south to southern Brazil."
      }
    },
    "short_eared_owl": {
      "name": "Short-eared Owl",
      "sci": "Asio flammeus",
      "family": "Strigidae",
      "length": "13.4–16.9 in",
      "features": [
        "Medium owl of open fields and marshes",
        "Buffy-brown, heavily streaked plumage",
        "Very short, often inconspicuous ear tufts",
        "Pale face with dark eye patches",
        "Buoyant, moth-like wingbeats while hunting"
      ],
      "habitats": ["Open fields and prairies", "Coastal marshes", "Airports and large grasslands"],
      "note": "Unusual among owls for hunting by coursing low over open ground in daylight or at dusk (crepuscular/diurnal), rather than being strictly nocturnal.",
      "groups": ["raptor", "rare"],
      "season": "Winter resident, rare/local",
      "records": 14,
      "months": [4, 5, 0, 0, 0, 0, 0, 0, 0, 0, 3, 4],
      "taxonId": 20315,
      "ebird": "sheowl",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Short-eared owl",
        "url": "https://en.wikipedia.org/wiki/Short-eared_owl",
        "summary": "The short-eared owl is a widespread grassland species in the family Strigidae. Owls belonging to genus Asio are known as the eared owls, as they have tufts of feathers resembling mammalian ears. These \"ear\" tufts may or may not be visible."
      }
    }
  },
  "key": {
    "root": {
      "q": "Is the bird a vulture, eagle, osprey, kite, buteo, or accipiter (a daytime soaring or ambushing hawk), or is it a falcon, harrier, caracara, or owl?",
      "tip": "This splits the vultures, eagles, and hawk-type raptors from the falcons, harrier, caracara, and owls.",
      "choices": [
        {"text": "Vulture, eagle, osprey, kite, buteo, or accipiter (daytime soaring or ambushing hawk)", "next": "rp1_root", "photo": "turkey_vulture"},
        {"text": "Falcon, harrier, caracara, or owl", "next": "rp2_root", "photo": "barn_owl"}
      ]
    },
    "rp1_root": {
      "q": "Is the bird a vulture (naked head, no feathers) soaring with wings held in a dihedral or flat, often seen scavenging or in groups?",
      "tip": "Vultures show unfeathered heads and rarely flap, unlike all other raptors in this key.",
      "choices": [
        {"text": "Naked-headed vulture, teetering or flapping in short bursts over open country/roadkill", "next": "rp1_vulture", "photo": "turkey_vulture"},
        {"text": "Feathered head; hawk, eagle, osprey, or kite", "next": "rp1_feathered", "photo": "bald_eagle"}
      ]
    },
    "rp1_vulture": {
      "q": "Does it soar in a shallow V (dihedral) and teeter unsteadily, showing silvery-gray flight feathers below?",
      "tip": "Turkey Vulture rocks in a V with two-tone silvery wings; Black Vulture is flatter-winged with only whitish wingtip patches.",
      "choices": [
        {"text": "Shallow V dihedral, teetering flight, silvery flight feathers contrast with black wing linings", "species": "turkey_vulture", "photo": "turkey_vulture"},
        {"text": "Flatter wings, quick flapping bursts, only whitish patches at wingtips, shorter squared tail", "species": "black_vulture", "photo": "black_vulture"}
      ]
    },
    "rp1_feathered": {
      "q": "Is the bird huge (28-38 in) with massive plank-like flat wings, or a fish-eating bird with a bent \"M\"-shaped wing profile that hovers and dives feet-first?",
      "tip": "Bald Eagle and Osprey are the two water-associated giants with white heads; the rest are hawks/kites.",
      "choices": [
        {"text": "Huge eagle or osprey associated with large water bodies, catching/eating fish", "next": "rp1_fisheaters", "photo": "bald_eagle"},
        {"text": "Buteo, accipiter, or kite — not primarily a fish specialist", "next": "rp1_hawkskites", "photo": "red_tailed_hawk"}
      ]
    },
    "rp1_fisheaters": {
      "q": "Does it have a solid white head and white tail (adult) or huge mottled brown-and-white body (immature), with massive yellow bill/feet and flat plank-like wings?",
      "tip": "Bald Eagle dwarfs Osprey and lacks the bent-wing \"M\" flight silhouette and dark wrist patches.",
      "choices": [
        {"text": "Massive size, plank-like flat wings, white head/tail (adult) or huge mottled brown-white (immature)", "species": "bald_eagle", "photo": "bald_eagle"},
        {"text": "Smaller, white head with dark eye-stripe, wings bent into \"M\" shape, dark carpal patches, hovers and dives for fish", "species": "osprey", "photo": "osprey"}
      ]
    },
    "rp1_hawkskites": {
      "q": "Is it a kite — slim, pointed-winged, buoyant flier — or a broader-winged buteo/accipiter?",
      "tip": "Kites have long pointed falcon-like wings and graceful, buoyant flight, unlike the broader wings of buteos and accipiters.",
      "choices": [
        {"text": "Slim, pointed-winged, buoyant/graceful flier, often catching insects or twisting its tail in flight", "next": "rp1_kites", "photo": "swallow_tailed_kite"},
        {"text": "Broader-winged buteo or accipiter, soaring in circles or flap-flap-glide through woods", "next": "rp1_buteoaccip", "photo": "red_tailed_hawk"}
      ]
    },
    "rp1_kites": {
      "q": "Does it have a deeply forked, scissor-like black tail with bold white head/body, or a solid black unforked tail with uniform smoky gray body?",
      "tip": "Swallow-tailed Kite's forked tail is unmistakable; Mississippi Kite has a solid black tail and gray body.",
      "choices": [
        {"text": "Deeply forked black tail, bold white head/body/underwing linings contrasting with black flight feathers", "species": "swallow_tailed_kite", "photo": "swallow_tailed_kite"},
        {"text": "Solid black unforked tail, uniform smoky gray body with paler whitish head, falcon-like pointed wings", "species": "mississippi_kite", "photo": "mississippi_kite"}
      ]
    },
    "rp1_buteoaccip": {
      "q": "Does it have broad, rounded soaring wings typical of a buteo (open-country or woodland soarer), or a long rounded/squared tail with shorter rounded wings typical of a woodland-ambushing accipiter?",
      "tip": "Buteos soar in wide circles on broad wings; accipiters are woodland hunters with proportionally longer tails and shorter, more rounded wings, flying flap-flap-glide.",
      "choices": [
        {"text": "Broad, rounded wings, soars in wide circles on thermals over open country or forest edge", "next": "rp1_buteos", "photo": "red_tailed_hawk"},
        {"text": "Long tail, shorter rounded wings, ambushes prey with flap-flap-glide flight through woods/suburbs", "next": "rp1_accipiters", "photo": "coopers_hawk"}
      ]
    },
    "rp1_buteos": {
      "q": "Is it a small, compact, crow-sized migrant buteo with a broad black-and-white banded tail, often seen in huge kettles?",
      "tip": "Broad-winged Hawk is notably smaller and more compact than Red-tailed or Red-shouldered, and famous for migrating in enormous kettles.",
      "choices": [
        {"text": "Small, compact, crow-sized, broad black-and-white banded tail, migrates in huge kettles", "species": "broad_winged_hawk", "photo": "broad_winged_hawk"},
        {"text": "Larger buteo, not a kettle-migrant specialty", "next": "rp1_largebuteos", "photo": "red_tailed_hawk"}
      ]
    },
    "rp1_largebuteos": {
      "q": "Does it show a brick-red tail (adult) with a dark patagial bar and belly band, favoring open country, or a translucent pale wingtip \"window\" with reddish-orange barred underparts, favoring bottomland forest/swamps?",
      "tip": "Red-tailed Hawk is the open-country soarer with the patagial bar and belly band; Red-shouldered Hawk is the forest/swamp buteo with the pale wing \"window\" and reddish shoulders.",
      "choices": [
        {"text": "Brick-red tail (adult), dark patagial bar, belly band of streaks, open fields/highway edges", "species": "red_tailed_hawk", "photo": "red_tailed_hawk"},
        {"text": "Pale translucent wingtip \"window,\" reddish-orange barred underparts, reddish shoulders, loud \"kee-yer\" call, bottomland/swamp forest", "species": "red_shouldered_hawk", "photo": "red_shouldered_hawk"}
      ]
    },
    "rp1_accipiters": {
      "q": "Does the head project noticeably past the wrists with a thick white tail band and slower, more deliberate flap-flap-glide, or does the head barely project past the wrists with only a thin white tail band and quicker, jerkier flap-flap-glide?",
      "tip": "Cooper's Hawk: larger head projection, thick tail band, deliberate flight rhythm. Sharp-shinned Hawk: minimal head projection, thin tail band, jerky flight rhythm.",
      "choices": [
        {"text": "Head projects well past wrists, long rounded tail with thick white terminal band, slower deliberate flap-flap-glide, broad-chested", "species": "coopers_hawk", "photo": "coopers_hawk"},
        {"text": "Small head barely projecting past wrists, squared/notched tail with only a thin white terminal band, quicker jerkier flap-flap-glide, slimmer build", "species": "sharp_shinned_hawk", "photo": "sharp_shinned_hawk"}
      ]
    },
    "rp2_root": {
      "q": "Is the bird active mainly at night (or dusk/dawn) with a rounded head and no strong facial mustache marks, i.e. an owl?",
      "tip": "Owls have large forward-facing eyes and soft rounded heads; falcons/kites/harrier/caracara are active by day with pointed wings or bare facial skin.",
      "choices": [
        {"text": "Yes — nocturnal/crepuscular owl with rounded head, no mustache marks", "next": "rp2_owls", "photo": "barn_owl"},
        {"text": "No — diurnal raptor (falcon, kite, harrier, or caracara)", "next": "rp2_diurnal", "photo": "peregrine_falcon"}
      ]
    },
    "rp2_diurnal": {
      "q": "Does the bird have long, powerful legs and often walk on the ground, or hunt by soaring low with wings in a shallow V and a facial disk?",
      "tip": "Caracara and harrier are both ground-oriented/low-flying compared to the falcons and kite.",
      "choices": [
        {"text": "Yes — long-legged ground walker or low-coursing harrier with owl-like face", "next": "rp2_caracaraHarrier", "photo": "northern_harrier"},
        {"text": "No — falcon-shaped bird with pointed wings, or a pale hovering kite", "next": "rp2_falconsKite", "photo": "american_kestrel"}
      ]
    },
    "rp2_caracaraHarrier": {
      "q": "Does it have an owl-like facial disk, long wings/tail held in a shallow V while coursing low over marshes, with a white rump patch?",
      "tip": "Northern Harrier hunts low over open marsh; Caracara is a large ground-walking scavenger with a shaggy crest.",
      "choices": [
        {"text": "Yes — owl-like face, white rump, low coursing flight over marsh/fields", "species": "northern_harrier", "photo": "northern_harrier"},
        {"text": "No — large long-necked ground bird with black shaggy crest, orange-red facial skin, and white tail with broad black band", "species": "crested_caracara", "photo": "crested_caracara"}
      ]
    },
    "rp2_falconsKite": {
      "q": "Is the plumage pale gray-and-white with a white unforked tail, red eyes, and a hovering \"kiting\" flight with wings held up in a V?",
      "tip": "White-tailed Kite is the only pale hovering kite left among these species (Mississippi and Swallow-tailed Kites are covered elsewhere).",
      "choices": [
        {"text": "Yes — pale gray/white, black shoulder patches, red eyes, hovers with wings in a V", "species": "white_tailed_kite", "photo": "white_tailed_kite"},
        {"text": "No — true falcon with long pointed wings and dark mustache/helmet markings", "next": "rp2_falcons", "photo": "peregrine_falcon"}
      ]
    },
    "rp2_falcons": {
      "q": "Is this a large, powerful falcon (14+ in) with a bold black helmet and mustache on a pale face and a blue-gray barred back, known for high-speed diving stoops?",
      "tip": "Peregrine Falcon is much larger and bolder-faced than the small falcons (Kestrel, Merlin).",
      "choices": [
        {"text": "Yes — large falcon, bold black helmet/mustache, blue-gray back, high-speed stoops", "species": "peregrine_falcon", "photo": "peregrine_falcon"},
        {"text": "No — small falcon (under 12 in), Kestrel or Merlin", "next": "rp2_smallFalcons", "photo": "american_kestrel"}
      ]
    },
    "rp2_smallFalcons": {
      "q": "Does it have a rufous (reddish-brown) back and tail with two bold vertical black facial \"mustache\" stripes, and does it frequently hover while hunting?",
      "tip": "American Kestrel is rufous-backed and hovers; Merlin is darker overall, lacks the rufous back and bold mustache, and flies with fast powerful direct wingbeats instead of hovering.",
      "choices": [
        {"text": "Yes — rufous back/tail, bold facial mustache marks, hovers over fields", "species": "american_kestrel", "photo": "american_kestrel"},
        {"text": "No — darker overall, lacks rufous back and strong mustache, fast direct powerful flight", "species": "merlin", "photo": "merlin"}
      ]
    },
    "rp2_owls": {
      "q": "Does the owl have a distinctive pale, heart-shaped white facial disk unique among Louisiana owls, with dark eyes and no ear tufts?",
      "tip": "Barn Owl's heart-shaped white face is unmistakable and unlike the round faces of the other owls.",
      "choices": [
        {"text": "Yes — heart-shaped white facial disk, dark eyes, pale ghostly plumage, no ear tufts", "species": "barn_owl", "photo": "barn_owl"},
        {"text": "No — round facial disk, not heart-shaped", "next": "rp2_roundFaceOwls", "photo": "great_horned_owl"}
      ]
    },
    "rp2_roundFaceOwls": {
      "q": "Does the owl have prominent ear tufts?",
      "tip": "Great Horned Owl has large widely-spaced ear tufts; Eastern Screech-Owl has small ear tufts; Barred and Short-eared Owls differ in tuft prominence and habitat.",
      "choices": [
        {"text": "Yes — ear tufts present (large or small)", "next": "rp2_earTuftedOwls", "photo": "great_horned_owl"},
        {"text": "No — smoothly rounded head with no ear tufts, dark brown eyes, found in mature forest near water", "species": "barred_owl", "photo": "barred_owl"}
      ]
    },
    "rp2_earTuftedOwls": {
      "q": "Is this a tiny (6–10 in), compact owl with small ear tufts, yellow eyes, and fine cross-barring, roosting in tree cavities?",
      "tip": "Eastern Screech-Owl is much smaller than Great Horned Owl and roosts in cavities rather than hunting open fields.",
      "choices": [
        {"text": "Yes — tiny, compact, small ear tufts, roosts in tree cavities", "species": "eastern_screech_owl", "photo": "eastern_screech_owl"},
        {"text": "No — larger owl with either prominent widely-spaced ear tufts and yellow eyes in forest/suburban habitat, or very short inconspicuous tufts hunting open fields by day", "next": "rp2_largeOwls", "photo": "great_horned_owl"}
      ]
    },
    "rp2_largeOwls": {
      "q": "Is this a large, bulky owl (18–25 in) with prominent widely-spaced ear tufts and large yellow eyes, hunting at night from forest perches?",
      "tip": "Great Horned Owl is large and forest/suburban-based with big yellow eyes; Short-eared Owl is a medium open-country owl with barely visible tufts that hunts over fields even in daylight.",
      "choices": [
        {"text": "Yes — large bulky owl, prominent ear tufts, yellow eyes, forests/suburbs at night", "species": "great_horned_owl", "photo": "great_horned_owl"},
        {"text": "No — medium owl of open fields/marshes, buffy streaked plumage, very short inconspicuous ear tufts, buoyant moth-like flight hunting in daylight/dusk", "species": "short_eared_owl", "photo": "short_eared_owl"}
      ]
    }
  }
};
