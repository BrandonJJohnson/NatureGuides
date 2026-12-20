/* Shorebirds & Waders of Louisiana: the dataset LouisianaShorebirdsWadersIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaShorebirdsWadersIdentificationKey",
  "pageTitle": "Louisiana Shorebirds & Waders Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 52 species of Louisiana herons, egrets, ibis, rails, and shorebirds, with seasonal occurrence, habitats, features, and iNaturalist data.",
  "title": "Shorebirds & Waders of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any heron, egret, rail, or shorebird you encounter",
  "tabLabel": "Key Out a Bird",
  "introTitle": "Identify Your Bird",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 52 Louisiana herons, egrets, ibis, spoonbill, stork, crane, rails, gallinules, coot, and shorebirds — from common species to less-frequent migrants, winter visitors, and specialty species. Each species lists its typical Louisiana season alongside habitat, silhouette, bill shape, and behavior.",
  "introNote": "Many shorebirds — the small 'peeps', yellowlegs, and dowitchers especially — are notoriously difficult to separate; leg color, bill shape/length, and voice are often more reliable than overall plumage.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Herons, Egrets & Allies", "group": "wading"},
    {"label": "Rails & Gallinules", "group": "marsh"},
    {"label": "Shorebirds", "group": "shorebird"},
    {"label": "Rare / Notable", "group": "rare"}
  ],
  "againLabel": "Key Another Bird",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Call",
  "inaturalist": {"ancestor": 3, "placeId": 27},
  "resources": ["ebird", "ebirdmap", "allaboutbirds", "macaulay"],
  "card": {
    "title": "Shorebirds & Waders",
    "description": "Herons, egrets, ibis, rails, and shorebirds — identify 52 Louisiana wading and shorebird species across marshes, mudflats, and coastline.",
    "cover": "roseate_spoonbill"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "great_blue_heron": {
      "name": "Great Blue Heron",
      "sci": "Ardea herodias",
      "family": "Ardeidae",
      "length": "38–54 in",
      "features": [
        "Very large, blue-gray overall with a shaggy plume on the neck",
        "Heavy, dagger-like yellow-orange bill",
        "Black stripe over the eye extending into plumes off the back of the head",
        "Long yellowish-brown legs",
        "In flight, neck folded into an S-shape and wings deeply bowed"
      ],
      "habitats": [
        "Marshes, swamps, lake and river shorelines",
        "Coastal estuaries and mudflats",
        "Wet fields and ditches"
      ],
      "groups": ["wading"],
      "season": "Year-round resident",
      "records": 2444,
      "months": [267, 169, 232, 318, 204, 133, 168, 127, 164, 319, 277, 290],
      "taxonId": 4956,
      "ebird": "grbher3",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Great blue heron",
        "url": "https://en.wikipedia.org/wiki/Great_blue_heron",
        "summary": "The great blue heron is a large wading bird in the heron family (Ardeidae), common near shores of open water and wetlands over most of North and Central America, as well as Northwestern South America, the Caribbean, and the Galápagos Islands. It is occasionally found in the Azores and is a rare vagrant to Europe."
      }
    },
    "great_egret": {
      "name": "Great Egret",
      "sci": "Ardea alba",
      "family": "Ardeidae",
      "length": "37–41 in",
      "features": [
        "Large, entirely white plumage",
        "Long, straight yellow-orange bill",
        "Black legs and feet",
        "Long slender neck often held in a kink",
        "Long white plumes (aigrettes) trailing off the back in breeding season"
      ],
      "habitats": ["Freshwater and brackish marshes", "Swamps and bayous", "Ponds, ditches, and flooded fields"],
      "groups": ["wading"],
      "season": "Year-round resident",
      "records": 4292,
      "months": [432, 341, 398, 573, 300, 243, 289, 254, 354, 526, 516, 469],
      "taxonId": 144455,
      "ebird": "greegr",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Great egret",
        "url": "https://en.wikipedia.org/wiki/Great_egret",
        "summary": "The great egret, also known as the common egret, large egret, great white egret, or great white heron, is a large, widely distributed egret. The four subspecies occur in Asia, Africa, the Americas, and Europe."
      }
    },
    "snowy_egret": {
      "name": "Snowy Egret",
      "sci": "Egretta thula",
      "family": "Ardeidae",
      "length": "20–27 in",
      "features": [
        "Small, slender white egret",
        "Slim black bill with a patch of yellow skin in front of the eye (lores)",
        "Black legs with bright yellow feet (\"golden slippers\")",
        "Wispy recurved plumes on head, neck, and back when breeding",
        "Active, often stirs water with its feet while foraging"
      ],
      "habitats": ["Marshes, ponds, and mudflats", "Coastal lagoons and tidal creeks", "Flooded fields"],
      "note": "Told from great egret by small size and black bill; told from juvenile little blue heron by solid black (not bicolored) bill and yellow (not dull greenish) feet.",
      "groups": ["wading"],
      "season": "Year-round resident (more numerous in summer)",
      "records": 1573,
      "months": [137, 126, 179, 233, 130, 89, 85, 84, 106, 180, 150, 197],
      "taxonId": 4940,
      "ebird": "snoegr",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Snowy egret",
        "url": "https://en.wikipedia.org/wiki/Snowy_egret",
        "summary": "The snowy egret is a small white heron. The genus name comes from Provençal French for the little egret, aigrette, which is a diminutive of aigron, 'heron'. The species name thula is the Mapudungun term for the black-necked swan, applied to this species in error by Chilean naturalist Juan Ignacio Molina in 1782."
      }
    },
    "little_blue_heron": {
      "name": "Little Blue Heron",
      "sci": "Egretta caerulea",
      "family": "Ardeidae",
      "length": "24–29 in",
      "features": [
        "Adult entirely slate-blue with a maroon-purple head and neck",
        "Juvenile entirely white with dull greenish-yellow legs",
        "Bill bicolored: pale gray-blue base with a black tip, in both juvenile and adult",
        "Slimmer build and neck than cattle egret",
        "Often forages slowly and deliberately in shallow water"
      ],
      "habitats": ["Freshwater marshes and swamps", "Rice fields and flooded pastures", "Pond and ditch edges"],
      "note": "Juveniles are all white and are the classic look-alike for snowy egret and great egret — but juvenile little blue heron always shows dull greenish (not black) legs and a gray-and-black bicolored (not solid black or solid yellow) bill. Molting immatures often show a patchy white-and-blue \"calico\" plumage.",
      "groups": ["wading"],
      "season": "Year-round resident",
      "records": 1706,
      "months": [96, 105, 167, 234, 153, 110, 189, 191, 158, 197, 135, 136],
      "taxonId": 4937,
      "ebird": "libher",
      "status": {"iucn": "LC", "louisiana": "S3N,S5B"},
      "wiki": {
        "title": "Little blue heron",
        "url": "https://en.wikipedia.org/wiki/Little_blue_heron",
        "summary": "The little blue heron is a small heron of the genus Egretta. It is a small, darkly colored heron with a two-toned bill. Juveniles are entirely white, bearing resemblance to the snowy egret. During the breeding season, adults develop different coloration on the head, legs, and feet."
      }
    },
    "tricolored_heron": {
      "name": "Tricolored Heron",
      "sci": "Egretta tricolor",
      "family": "Ardeidae",
      "length": "24–26 in",
      "features": [
        "Dark slate-blue head, neck, and back",
        "Sharply contrasting white belly and white line down the front of the neck",
        "White rump visible in flight",
        "Long thin bill, yellowish with a dark tip",
        "Slim build, actively chases prey in shallow water"
      ],
      "habitats": ["Coastal and brackish marshes", "Mangrove edges and tidal creeks", "Shallow bayous and impoundments"],
      "groups": ["wading"],
      "season": "Year-round resident",
      "records": 886,
      "months": [63, 47, 75, 160, 68, 58, 69, 81, 90, 125, 75, 75],
      "taxonId": 4938,
      "ebird": "triher",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Tricolored heron",
        "url": "https://en.wikipedia.org/wiki/Tricolored_heron",
        "summary": "The tricolored heron, formerly known as the Louisiana heron, is a small species of heron native to coastal parts of the Americas. The species is more solitary than other species of heron in the Americas and eats a diet consisting mostly of small fish."
      }
    },
    "cattle_egret": {
      "name": "Cattle Egret",
      "sci": "Bubulcus ibis",
      "family": "Ardeidae",
      "length": "18–22 in",
      "features": [
        "Small, stocky white egret with a short, thick neck",
        "Short, thick yellow-orange bill (heavier and shorter than other white egrets)",
        "Yellowish-olive legs (can flush pinkish-red briefly in breeding)",
        "Buff-orange plumes on crown, breast, and back during breeding season",
        "Often forages in dry fields and pastures far from water, associating with livestock/machinery"
      ],
      "habitats": ["Pastures, hayfields, and agricultural land", "Roadsides and lawns", "Also marshes and pond edges"],
      "note": "Unlike the other white egrets/herons, regularly feeds in dry upland fields rather than standing water; short thick bill and stocky shape separate it from juvenile little blue heron.",
      "groups": ["wading"],
      "season": "Summer resident",
      "records": 910,
      "months": [40, 43, 68, 213, 142, 101, 117, 76, 64, 64, 53, 51],
      "taxonId": 411086,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Cattle egret",
        "url": "https://en.wikipedia.org/wiki/Cattle_egret",
        "summary": "The cattle egrets are a cosmopolitan clade of herons in the genus Ardea found in the tropics, subtropics, warm temperate, and increasingly in cooler temperate zones."
      }
    },
    "green_heron": {
      "name": "Green Heron",
      "sci": "Butorides virescens",
      "family": "Ardeidae",
      "length": "16–18 in",
      "features": [
        "Small, stocky, short-necked heron",
        "Dark glossy greenish-black cap and back",
        "Rich chestnut-rufous neck and breast",
        "Bright orange-yellow legs (brighter in breeding males)",
        "Often crouches low with neck retracted at the water's edge; gives a sharp \"skeow\" call when flushed"
      ],
      "habitats": [
        "Wooded pond and stream edges",
        "Swamps and bayous with overhanging cover",
        "Roadside ditches and canals"
      ],
      "groups": ["wading"],
      "season": "Summer resident",
      "records": 1375,
      "months": [20, 22, 61, 325, 221, 201, 233, 183, 127, 42, 24, 26],
      "taxonId": 5020,
      "ebird": "grnher",
      "wiki": {
        "title": "Green heron",
        "url": "https://en.wikipedia.org/wiki/Green_heron",
        "summary": "The green heron is a small heron of North and Central America. Butorides is from Middle English butor \"bittern\" and Ancient Greek -oides, \"resembling\", and virescens is Latin for \"greenish\"."
      }
    },
    "black_crowned_night_heron": {
      "name": "Black-crowned Night-Heron",
      "sci": "Nycticorax nycticorax",
      "family": "Ardeidae",
      "length": "23–26 in",
      "features": [
        "Stocky build with a thick neck and short legs",
        "Solid black crown and back contrasting with pale gray wings",
        "White to pale gray underparts",
        "Bright red eyes",
        "Two long white plumes off the back of the head in breeding adults"
      ],
      "habitats": [
        "Marshes, swamps, and wooded pond edges",
        "Roosts communally in trees near water by day",
        "Feeds mainly at dusk and night"
      ],
      "groups": ["wading"],
      "season": "Year-round resident",
      "records": 2264,
      "months": [48, 43, 128, 486, 393, 342, 341, 234, 179, 138, 62, 64],
      "taxonId": 4981,
      "ebird": "bcnher",
      "status": {"iucn": "LC", "louisiana": "S3N,S5B"},
      "wiki": {
        "title": "Black-crowned night heron",
        "url": "https://en.wikipedia.org/wiki/Black-crowned_night_heron",
        "summary": "The black-crowned night heron or black-capped night heron, commonly shortened to just night heron in Eurasia, is a medium-sized heron found throughout a large part of the world, including parts of Africa, Asia, Europe, and North and South America."
      }
    },
    "yellow_crowned_night_heron": {
      "name": "Yellow-crowned Night-Heron",
      "sci": "Nyctanassa violacea",
      "family": "Ardeidae",
      "length": "22–28 in",
      "features": [
        "Stocky, gray-bodied heron with a thick black bill",
        "Black face with a bold white cheek patch and pale yellowish crown stripe",
        "Red eyes",
        "Longer legs than black-crowned night-heron, extending well past the tail in flight",
        "Feeds heavily on crayfish and crabs, often at night but also by day"
      ],
      "habitats": [
        "Wooded swamps and bottomland forest",
        "Freshwater and tidal marshes",
        "Suburban ponds and drainage canals"
      ],
      "groups": ["wading"],
      "season": "Summer resident",
      "records": 1606,
      "months": [2, 2, 76, 383, 307, 283, 278, 196, 127, 65, 18, 9],
      "taxonId": 4999,
      "ebird": "ycnher",
      "status": {"iucn": "LC", "louisiana": "S2N,S5B"},
      "wiki": {
        "title": "Yellow-crowned night heron",
        "url": "https://en.wikipedia.org/wiki/Yellow-crowned_night_heron",
        "summary": "The yellow-crowned night heron is one of two species of night heron in the genus Nyctanassa. Unlike the black-crowned night heron, which has a worldwide distribution, the yellow-crowned is restricted to the Americas."
      }
    },
    "white_ibis": {
      "name": "White Ibis",
      "sci": "Eudocimus albus",
      "family": "Threskiornithidae",
      "length": "22–27 in",
      "features": [
        "All-white body plumage with black wingtips visible in flight",
        "Long, evenly down-curved reddish-pink bill",
        "Reddish-pink face and legs (brightest in breeding adults)",
        "Juveniles are brown above with a white belly and rump, gradually molting to white",
        "Often forages in noisy flocks, probing mud with the bill"
      ],
      "habitats": ["Freshwater and brackish marshes", "Flooded fields and roadside ditches", "Coastal mudflats and lawns"],
      "groups": ["wading"],
      "season": "Year-round resident",
      "records": 3160,
      "months": [231, 290, 309, 308, 190, 176, 243, 267, 323, 473, 388, 317],
      "taxonId": 3751,
      "ebird": "whiibi",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American white ibis",
        "url": "https://en.wikipedia.org/wiki/American_white_ibis",
        "summary": "The American white ibis is a species of bird in the ibis family, Threskiornithidae. It is found from the southern half of the US East Coast, along the Gulf Coast states and south through most of the Caribbean coastal regions of Central America."
      }
    },
    "glossy_ibis": {
      "name": "Glossy Ibis",
      "sci": "Plegadis falcinellus",
      "family": "Threskiornithidae",
      "length": "19–26 in",
      "features": [
        "Overall dark maroon-chestnut body with an iridescent bronze-green sheen on wings and back",
        "Long, evenly down-curved dark bill",
        "Dark legs",
        "Thin pale blue-gray line bordering the bare facial skin in breeding adults",
        "Often seen in mixed flocks with white ibis"
      ],
      "habitats": ["Freshwater marshes and impoundments", "Flooded rice fields and wet pastures", "Coastal marsh edges"],
      "groups": ["wading"],
      "season": "Summer resident, some winter",
      "records": 111,
      "months": [6, 10, 8, 37, 9, 6, 15, 4, 3, 2, 5, 8],
      "taxonId": 3756,
      "ebird": "gloibi",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Glossy ibis",
        "url": "https://en.wikipedia.org/wiki/Glossy_ibis",
        "summary": "The glossy ibis is a water bird in the order Pelecaniformes and the ibis and spoonbill family Threskiornithidae. The scientific name derives from Ancient Greek plegados and Latin, falcis, both meaning \"sickle\" and referring to the distinctive shape of the bill."
      }
    },
    "roseate_spoonbill": {
      "name": "Roseate Spoonbill",
      "sci": "Platalea ajaja",
      "family": "Threskiornithidae",
      "length": "28–34 in",
      "features": [
        "Distinctive flattened, spoon-shaped bill",
        "Bright pink body plumage, deepest pink on the wing coverts, with a red shoulder patch in breeding adults",
        "Bare greenish-gray head in adults",
        "Long pinkish-red legs",
        "Feeds by swinging its bill side to side through shallow water"
      ],
      "habitats": [
        "Coastal lagoons and brackish marshes",
        "Mangrove edges and tidal ponds",
        "Shallow bays and impoundments"
      ],
      "groups": ["wading"],
      "season": "Year-round resident",
      "records": 929,
      "months": [48, 43, 105, 147, 59, 65, 87, 82, 87, 114, 111, 56],
      "taxonId": 62529,
      "ebird": "rosspo1",
      "status": {"iucn": "LC", "louisiana": "S3"},
      "wiki": {
        "title": "Roseate spoonbill",
        "url": "https://en.wikipedia.org/wiki/Roseate_spoonbill",
        "summary": "The roseate spoonbill is a social wading bird of the ibis and spoonbill family, Threskiornithidae. It is a resident breeder in both South and North America. The roseate spoonbill's pink color is diet-derived, consisting of the carotenoid pigment canthaxanthin, like the American flamingo."
      }
    },
    "wood_stork": {
      "name": "Wood Stork",
      "sci": "Mycteria americana",
      "family": "Ciconiidae",
      "length": "33–45 in",
      "features": [
        "Large, heavy-bodied wading bird with a bare, dark gray-black head and neck",
        "Thick, long, downcurved-tipped blackish bill",
        "White body plumage with black flight feathers and tail, striking in flight",
        "Black legs with pale pink toes",
        "Soars on thermals with neck and legs outstretched, unlike herons"
      ],
      "habitats": [
        "Cypress swamps and forested wetlands",
        "Freshwater marshes and shallow impoundments",
        "Coastal marshes, especially late summer"
      ],
      "note": "Federally listed as threatened; found in Louisiana mainly as a post-breeding wanderer, especially in late summer.",
      "groups": ["wading", "rare"],
      "season": "Summer & fall visitor (post-breeding)",
      "records": 212,
      "months": [0, 5, 0, 5, 5, 13, 76, 59, 48, 17, 2, 0],
      "taxonId": 4742,
      "ebird": "woosto",
      "status": {"iucn": "LC", "louisiana": "S3N", "us": "Threatened"},
      "wiki": {
        "title": "Wood stork",
        "url": "https://en.wikipedia.org/wiki/Wood_stork",
        "summary": "The wood stork is a large wading bird in the family Ciconiidae (storks). Originally described in 1758 by Carl Linnaeus, this stork is native to the subtropics and tropics of the Americas, where it persists in habitats with fluctuating water levels. It is the only stork species that breeds in North America."
      }
    },
    "sandhill_crane": {
      "name": "Sandhill Crane",
      "sci": "Antigone canadensis",
      "family": "Gruidae",
      "length": "41–46 in",
      "features": [
        "Tall, uniformly gray body (can look rusty-stained from preening with iron-rich mud)",
        "Bare red skin patch on the crown",
        "Straight, relatively short dark bill",
        "Long black legs",
        "Flies with neck fully extended (unlike herons), often in flocks giving a loud rattling bugle call"
      ],
      "habitats": [
        "Open prairies, pastures, and agricultural fields",
        "Marsh edges near open fields",
        "Winters locally in southwest Louisiana"
      ],
      "note": "In Louisiana, restricted mainly to the Jean Lafitte area's nonmigratory resident population and scattered wintering birds in the southwest — a state species of conservation concern.",
      "groups": ["wading", "rare"],
      "season": "Year-round resident (local), also winter visitor",
      "records": 115,
      "months": [45, 18, 5, 4, 1, 0, 0, 0, 0, 2, 12, 30],
      "taxonId": 508048,
      "ebird": "sancra",
      "status": {"louisiana": "S2N", "iucn": "LC"},
      "wiki": {
        "title": "Sandhill crane",
        "url": "https://en.wikipedia.org/wiki/Sandhill_crane",
        "summary": "The sandhill crane is a species of large crane of North America and extreme northeastern Siberia. The common name of this bird refers to its habitat, such as the Platte River, on the edge of Nebraska's Sandhills on the American Great Plains. Sandhill cranes are known to frequent the edges of bodies of water."
      }
    },
    "king_rail": {
      "name": "King Rail",
      "sci": "Rallus elegans",
      "family": "Rallidae",
      "length": "14.5–19 in",
      "features": [
        "Large rail with a long, slightly downcurved orange-based bill",
        "Rich rufous-cinnamon breast and neck",
        "Bold black-and-white barring on the flanks",
        "Brighter, more richly colored than clapper rail",
        "Skulks in dense marsh vegetation, more often heard (a loud \"kek-kek-kek\") than seen"
      ],
      "habitats": ["Freshwater and brackish marshes", "Rice fields and wet prairies", "Densely vegetated marsh edges"],
      "note": "Best separated from clapper rail by habitat (fresher water) and brighter, more contrasting plumage; populations have declined significantly and the two species can hybridize where fresh and brackish marsh meet.",
      "groups": ["marsh", "rare"],
      "season": "Year-round resident",
      "records": 172,
      "months": [4, 12, 17, 46, 20, 23, 20, 3, 0, 17, 14, 7],
      "taxonId": 367715,
      "ebird": "kinrai4",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "King rail",
        "url": "https://en.wikipedia.org/wiki/King_rail",
        "summary": "The king rail is a large, mostly brown rail native to North America, where it breeds in marshes."
      }
    },
    "clapper_rail": {
      "name": "Clapper Rail",
      "sci": "Rallus crepitans",
      "family": "Rallidae",
      "length": "14–16 in",
      "features": [
        "Large rail with a long, slightly downcurved bill",
        "Duller gray-brown to buffy-olive breast (much less rufous than king rail)",
        "Less contrasting, grayer flank barring",
        "Long pale legs",
        "Common but secretive in coastal salt marsh; gives a harsh clattering call"
      ],
      "habitats": [
        "Salt and brackish coastal marshes",
        "Tidal creeks lined with cordgrass (Spartina)",
        "Rarely found far from saline or brackish water"
      ],
      "note": "Distinguished from king rail chiefly by habitat (salt/brackish vs. fresh marsh) and duller, grayer coloration; the two are very similar and can hybridize in overlap zones.",
      "groups": ["marsh"],
      "season": "Year-round resident",
      "records": 236,
      "months": [15, 7, 16, 66, 24, 26, 21, 16, 3, 34, 16, 7],
      "taxonId": 367477,
      "ebird": "clarai11",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Clapper rail",
        "url": "https://en.wikipedia.org/wiki/Clapper_rail",
        "summary": "The clapper rail is a member of the rail family, Rallidae. The taxonomy for this species is confusing and still being determined. It is a large brown rail that is resident in wetlands along the Atlantic coasts of the eastern United States, eastern Mexico and some Caribbean islands."
      }
    },
    "sora": {
      "name": "Sora",
      "sci": "Porzana carolina",
      "family": "Rallidae",
      "length": "7.5–9.5 in",
      "features": [
        "Small, chunky rail",
        "Short, thick, chicken-like yellow bill",
        "Gray face and breast with a black mask around the base of the bill and throat",
        "Brown, streaked back and flanks with fine white barring on the sides",
        "Secretive, but gives a distinctive descending whinny call"
      ],
      "habitats": [
        "Freshwater marshes with dense emergent vegetation",
        "Wet meadows and flooded fields, especially on migration",
        "Rice fields"
      ],
      "groups": ["marsh"],
      "season": "Winter resident & migrant",
      "records": 230,
      "months": [17, 18, 17, 106, 15, 0, 0, 1, 11, 31, 19, 12],
      "taxonId": 162,
      "ebird": "sora",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Sora (bird)",
        "url": "https://en.wikipedia.org/wiki/Sora_(bird)",
        "summary": "The sora, sora rail or Carolina crake is a small waterbird of the rail family Rallidae, sometimes also referred to as the sora rail or sora crake, that occurs throughout much of North America. The genus name Porzana is derived from Venetian terms for small rails, and the specific carolina refers to the Carolina Colony."
      }
    },
    "purple_gallinule": {
      "name": "Purple Gallinule",
      "sci": "Porphyrio martinicus",
      "family": "Rallidae",
      "length": "11–14 in",
      "features": [
        "Deep purple-blue head, neck, and underparts with an iridescent green back",
        "Pale powder-blue frontal shield",
        "Red-and-yellow-tipped bill",
        "Long bright yellow legs and very long toes for walking on floating vegetation",
        "Often seen clambering over lily pads rather than swimming"
      ],
      "habitats": [
        "Freshwater marshes with floating vegetation (lily pads, water hyacinth)",
        "Swamps and vegetated pond edges",
        "Rice fields"
      ],
      "groups": ["marsh"],
      "season": "Summer resident",
      "records": 364,
      "months": [4, 2, 7, 134, 64, 29, 60, 45, 12, 28, 9, 9],
      "taxonId": 519,
      "ebird": "purgal2",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American purple gallinule",
        "url": "https://en.wikipedia.org/wiki/American_purple_gallinule",
        "summary": "The purple gallinule is a species of swamphen found in the Americas. It is in the order Gruiformes, meaning \"crane-like\", an order which also contains cranes, rails, and crakes. The purple gallinule is a rail species, placing it into the family Rallidae. It is also known locally as the yellow-legged gallinule."
      }
    },
    "common_gallinule": {
      "name": "Common Gallinule",
      "sci": "Gallinula galeata",
      "family": "Rallidae",
      "length": "13–15 in",
      "features": [
        "Slate-gray to blackish body overall",
        "Red frontal shield and red bill with a yellow tip",
        "White stripe along the flanks",
        "Greenish-yellow legs with a red garter at the top of the leg",
        "Swims with a chicken-like head-bobbing motion, often pumping its tail"
      ],
      "habitats": [
        "Freshwater marshes and vegetated ponds",
        "Bayous and roadside canals",
        "Wetlands with emergent reeds or cattails"
      ],
      "groups": ["marsh"],
      "season": "Year-round resident",
      "records": 1121,
      "months": [101, 88, 108, 156, 85, 80, 108, 97, 64, 134, 106, 96],
      "taxonId": 144479,
      "ebird": "comgal1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common gallinule",
        "url": "https://en.wikipedia.org/wiki/Common_gallinule",
        "summary": "The common gallinule is a bird in the family Rallidae. It was split from the common moorhen by the American Ornithologists' Union in July 2011. It lives around well-vegetated marshes, ponds, canals, and other wetlands in the Americas."
      }
    },
    "american_coot": {
      "name": "American Coot",
      "sci": "Fulica americana",
      "family": "Rallidae",
      "length": "13.5–16 in",
      "features": [
        "All blackish-gray body with a darker head and neck",
        "Distinctive white, chicken-like bill with a dark subterminal band near the tip",
        "Red eyes",
        "Lobed (not webbed) toes on greenish-yellow legs, unique among these swimming marsh birds",
        "Dives and dabbles in open water, often in large rafts"
      ],
      "habitats": [
        "Ponds, lakes, and marshes with open water",
        "Bayous, borrow pits, and flooded fields",
        "Winters in large numbers on open water statewide"
      ],
      "groups": ["marsh"],
      "season": "Winter resident",
      "records": 979,
      "months": [144, 150, 182, 73, 13, 3, 7, 5, 6, 110, 182, 201],
      "taxonId": 473,
      "ebird": "y00475",
      "status": {"louisiana": "S3S4B,S5N", "iucn": "LC"},
      "wiki": {
        "title": "American coot",
        "url": "https://en.wikipedia.org/wiki/American_coot",
        "summary": "The American coot, also known as a mud hen or pouldeau, is a bird of the family Rallidae. Though commonly mistaken for ducks, American coots are only distantly related to ducks, belonging to a separate order."
      }
    },
    "killdeer": {
      "name": "Killdeer",
      "sci": "Charadrius vociferus",
      "family": "Charadriidae",
      "length": "7.9–11 in",
      "features": [
        "Two bold black breast bands on white underparts (unique among LA shorebirds)",
        "Bright orange-buff rump and tail base, conspicuous in flight",
        "Brown-gray back, white belly, dark face mask with white forehead",
        "Loud, piercing 'kill-deer' call, often given in flight",
        "Long-legged but shorter-legged than stilts/avocets"
      ],
      "habitats": [
        "Lawns, athletic fields, gravel lots, and parking areas",
        "Mudflats, pond edges, and agricultural fields",
        "Rarely far from some open, often unvegetated ground"
      ],
      "groups": ["shorebird"],
      "season": "Year-round resident",
      "records": 0,
      "months": [130, 95, 115, 237, 137, 100, 58, 74, 69, 85, 99, 103],
      "taxonId": 4793,
      "ebird": "killde",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Killdeer",
        "url": "https://en.wikipedia.org/wiki/Killdeer",
        "summary": "The killdeer is a large plover found in the Americas. Its shrill, two-syllable call is often heard, sounding like \"kill deer\". It was described and given its current scientific name in 1758 by Carl Linnaeus in the 10th edition of his Systema Naturae. Three subspecies are described."
      }
    },
    "black_necked_stilt": {
      "name": "Black-necked Stilt",
      "sci": "Himantopus mexicanus",
      "family": "Recurvirostridae",
      "length": "13.4–15.3 in",
      "features": [
        "Extremely long, bright pink legs — longest leg-to-body ratio of any LA shorebird",
        "Needle-thin, straight black bill",
        "Bold black upperparts/hindneck contrasting with white underparts and face",
        "Slender, elegant build; often waded belly-deep",
        "Noisy, sharp yipping alarm calls near nests"
      ],
      "habitats": [
        "Shallow freshwater and brackish marshes, impoundments, and flooded fields",
        "Coastal ponds and salt pans",
        "Nests on levees and mudflats near shallow water"
      ],
      "groups": ["shorebird"],
      "season": "Summer resident",
      "records": 717,
      "months": [31, 17, 83, 204, 102, 45, 69, 56, 49, 51, 31, 29],
      "taxonId": 4836,
      "ebird": "bknsti",
      "status": {"louisiana": "S3N, S5B"},
      "wiki": {
        "title": "Black-necked stilt",
        "url": "https://en.wikipedia.org/wiki/Black-necked_stilt",
        "summary": "The black-necked stilt, also called the pied stilt, is a locally abundant shorebird of North and South American wetlands and coastlines."
      }
    },
    "american_avocet": {
      "name": "American Avocet",
      "sci": "Recurvirostra americana",
      "family": "Recurvirostridae",
      "length": "17–18.5 in",
      "features": [
        "Long, thin bill that curves distinctly upward (recurved), unique shape among LA shorebirds",
        "Blue-gray legs, very long but stouter than stilt's",
        "Head and neck washed cinnamon-buff in breeding plumage, pale gray-white in winter",
        "Bold black-and-white striped pattern on back and wings",
        "Sweeps upturned bill side to side through shallow water while feeding"
      ],
      "habitats": [
        "Shallow coastal lagoons, salt pans, and mudflats",
        "Shallow impoundments and lake margins in winter",
        "Often in loose flocks, sometimes with stilts"
      ],
      "groups": ["shorebird"],
      "season": "Winter resident & migrant",
      "records": 290,
      "months": [10, 10, 25, 105, 30, 10, 6, 12, 12, 33, 43, 20],
      "taxonId": 4885,
      "ebird": "ameavo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American avocet",
        "url": "https://en.wikipedia.org/wiki/American_avocet",
        "summary": "The American avocet is a large wader in the avocet and stilt family, Recurvirostridae, found in North America. It spends much of its time foraging in shallow water or on mud flats, often sweeping its bill from side to side in water as it seeks crustacean and insect prey."
      }
    },
    "greater_yellowlegs": {
      "name": "Greater Yellowlegs",
      "sci": "Tringa melanoleuca",
      "family": "Scolopacidae",
      "length": "11–14 in",
      "features": [
        "Bright yellow legs, noticeably larger and more robust than Lesser Yellowlegs",
        "Long, heavy bill, slightly upturned, clearly longer than the head",
        "Gray-brown, spotted upperparts and streaked neck/breast",
        "Loud, ringing 3-4 note call ('tew-tew-tew') when flushed",
        "Active, sometimes aggressive feeder, dashing after small fish"
      ],
      "habitats": [
        "Mudflats, marsh edges, flooded fields, and shallow ponds",
        "Coastal and inland wetlands during migration and winter"
      ],
      "note": "Best separated from Lesser Yellowlegs by larger size, longer/heavier bill with a slight upward bend, and the louder 3-4 note call versus Lesser's softer 1-2 notes.",
      "groups": ["shorebird"],
      "season": "Migrant & winter resident",
      "records": 320,
      "months": [43, 28, 58, 75, 6, 1, 8, 8, 12, 45, 40, 22],
      "taxonId": 3892,
      "ebird": "greyel",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Greater yellowlegs",
        "url": "https://en.wikipedia.org/wiki/Greater_yellowlegs",
        "summary": "The greater yellowlegs is a large shorebird in the family Scolopacidae. It breeds in central Canada and southern Alaska and winters in southern North America, Central America, the West Indies and South America."
      }
    },
    "lesser_yellowlegs": {
      "name": "Lesser Yellowlegs",
      "sci": "Tringa flavipes",
      "family": "Scolopacidae",
      "length": "9.3–11 in",
      "features": [
        "Bright yellow legs, slimmer and daintier than Greater Yellowlegs",
        "Short, straight, needle-like bill about equal in length to the head",
        "Gray-brown spotted upperparts, similar pattern to Greater Yellowlegs",
        "Softer 1-2 note call ('tu' or 'tu-tu'), less strident than Greater's",
        "Feeds with more delicate, deliberate picking motions"
      ],
      "habitats": [
        "Mudflats, shallow marsh pools, flooded fields, and pond edges",
        "Often in small flocks, sometimes mixed with Greater Yellowlegs"
      ],
      "note": "Distinguished from Greater Yellowlegs mainly by smaller size, shorter straight bill (not upturned, about equal to head length), and quieter 1-2 note call.",
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall), some winter",
      "records": 272,
      "months": [3, 4, 28, 162, 20, 2, 25, 15, 8, 17, 2, 6],
      "taxonId": 3893,
      "ebird": "lesyel",
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Lesser yellowlegs",
        "url": "https://en.wikipedia.org/wiki/Lesser_yellowlegs",
        "summary": "The lesser yellowlegs is a medium-sized shorebird. It breeds in the boreal forest region of North America, and winters from the south of North America, to the far south of South America."
      }
    },
    "spotted_sandpiper": {
      "name": "Spotted Sandpiper",
      "sci": "Actitis macularius",
      "family": "Scolopacidae",
      "length": "7.1–7.9 in",
      "features": [
        "Constant teetering/bobbing of the rear body while walking or standing, diagnostic behavior",
        "Bold round dark spots on white underparts in breeding plumage (plain white in winter)",
        "Stiff, shallow, fluttery wingbeats low over water in flight",
        "Short yellowish-pink legs and a medium orange-based bill",
        "Solitary habits, usually seen alone along water's edge"
      ],
      "habitats": [
        "Shorelines of ponds, lakes, rivers, and streams",
        "Mudflats and rocky or vegetated banks, both coastal and inland"
      ],
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall), some winter",
      "records": 360,
      "months": [26, 21, 10, 72, 55, 0, 29, 46, 42, 28, 32, 46],
      "taxonId": 72458,
      "ebird": "sposan",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Spotted sandpiper",
        "url": "https://en.wikipedia.org/wiki/Spotted_sandpiper",
        "summary": "The spotted sandpiper is a small shorebird. Together with its sister species the common sandpiper, it makes up the genus Actitis. They replace each other geographically; stray birds may settle down with breeders of the other species and hybridize."
      }
    },
    "american_woodcock": {
      "name": "American Woodcock",
      "sci": "Scolopax minor",
      "family": "Scolopacidae",
      "length": "10.2–11.8 in",
      "features": [
        "Plump, stocky body with intricately mottled brown, black, and buff camouflage plumage",
        "Very long, straight bill used for probing soft soil",
        "Large, high-set dark eyes adapted for low-light vision",
        "Short legs and a well-camouflaged, leaf-litter-matching pattern",
        "Distinctive twittering wings and buzzy 'peent' call during courtship flights"
      ],
      "habitats": [
        "Damp deciduous woodlands, brushy thickets, and moist forest edges",
        "Old fields and wet bottomland forest, not open mudflats",
        "Performs aerial 'sky dance' displays over clearings at dusk"
      ],
      "note": "Unlike other shorebirds in this group, Woodcock is a woodland species rarely seen on open shorelines; its cryptic plumage and forest habitat make it easy to overlook.",
      "groups": ["shorebird"],
      "season": "Winter resident, local breeder",
      "records": 91,
      "months": [15, 12, 1, 1, 0, 1, 0, 1, 0, 4, 52, 32],
      "taxonId": 3936,
      "ebird": "amewoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American woodcock",
        "url": "https://en.wikipedia.org/wiki/American_woodcock",
        "summary": "The American woodcock, sometimes colloquially referred to as the timberdoodle, mudbat, becasse, bogsucker, brush snipe, night partridge, or Labrador twister is a small shorebird species found primarily in the eastern half of North America."
      }
    },
    "least_bittern": {
      "name": "Least Bittern",
      "sci": "Ixobrychus exilis",
      "family": "Ardeidae",
      "length": "11–14 in",
      "features": [
        "Tiny, secretive marsh heron — smallest heron in North America",
        "Buffy-brown overall with a solid black cap and black back",
        "Pale buffy wing patches visible in flight or when reaching",
        "Freezes in 'bittern stance' with bill pointed straight up when alarmed",
        "Rarely seen in the open, clings to reed stems over water"
      ],
      "habitats": [
        "Dense freshwater and brackish marsh",
        "Cattail and bulrush stands",
        "Marsh edges with tall emergent vegetation"
      ],
      "groups": ["wading", "marsh"],
      "season": "Summer resident (some winter in south Louisiana)",
      "records": 157,
      "months": [2, 2, 0, 54, 41, 18, 30, 11, 2, 4, 1, 0],
      "taxonId": 1578960,
      "ebird": "leabit",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Least bittern",
        "url": "https://en.wikipedia.org/wiki/Least_bittern",
        "summary": "The least bittern is a small heron, the smallest member of the family Ardeidae found in the Americas. This species was formerly placed in the genus Ixobrychus."
      }
    },
    "american_bittern": {
      "name": "American Bittern",
      "sci": "Botaurus lentiginosus",
      "family": "Ardeidae",
      "length": "23–33 in",
      "features": [
        "Large, stocky, heron-shaped bird heavily streaked brown for camouflage",
        "Bold black stripe running down the side of the neck",
        "Freezes bill-up in reeds, swaying with the wind to blend in",
        "Gives a deep, resonant, pumping 'oonk-a-lunk' call",
        "Short greenish legs, thick neck, hunched posture"
      ],
      "habitats": [
        "Freshwater marsh with dense reeds and cattails",
        "Wet meadows and marsh edges",
        "Occasionally brackish marsh in winter"
      ],
      "groups": ["wading", "marsh"],
      "season": "Winter resident",
      "records": 90,
      "months": [11, 7, 18, 19, 5, 0, 0, 0, 4, 14, 10, 9],
      "taxonId": 5034,
      "ebird": "amebit",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American bittern",
        "url": "https://en.wikipedia.org/wiki/American_bittern",
        "summary": "The American bittern is a species of wading bird in the heron family. It has a Nearctic distribution, breeding in Canada and the northern and central parts of the United States, and wintering in the U.S. Gulf Coast states, all of Florida into the Everglades, the Caribbean islands and parts of Central America."
      }
    },
    "reddish_egret": {
      "name": "Reddish Egret",
      "sci": "Egretta rufescens",
      "family": "Ardeidae",
      "length": "27–32 in",
      "features": [
        "Dark morph: shaggy rusty-rufous head and neck with slate-gray body",
        "Rare white morph also occurs, entirely white",
        "Distinctive bicolored bill — pink at the base, black at the tip",
        "Frantic, staggering, wing-flicking feeding dance while chasing fish",
        "Medium-sized, active, animated heron of the coast"
      ],
      "habitats": [
        "Coastal salt flats and shallow lagoons",
        "Barrier island shorelines",
        "Tidal ponds along the immediate coast"
      ],
      "note": "Louisiana's coast holds one of the few U.S. breeding populations outside Texas/Florida; always check bill color and feeding behavior, since the white morph can be confused with other white herons/egrets.",
      "groups": ["wading", "rare"],
      "season": "Summer resident (some winter in south)",
      "records": 189,
      "months": [5, 1, 11, 42, 22, 27, 16, 22, 21, 22, 12, 2],
      "taxonId": 4948,
      "ebird": "redegr",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Reddish egret",
        "url": "https://en.wikipedia.org/wiki/Reddish_egret",
        "summary": "The reddish egret is a medium-sized heron that is a resident breeder in Central America, the Bahamas, the Caribbean, the Gulf Coast of the United States, and Mexico. The egret is known for its unusual foraging behavior compared to other herons as well as its association with mud flats, its habitat of choice."
      }
    },
    "limpkin": {
      "name": "Limpkin",
      "sci": "Aramus guarauna",
      "family": "Aramidae",
      "length": "25–29 in",
      "features": [
        "Large, long-legged brown wading bird heavily marked with white spots and streaks",
        "Long, slightly downcurved bill specialized for extracting apple snails",
        "Slow, deliberate walk while foraging along shorelines",
        "Gives an eerie, far-carrying wailing scream, especially at dawn/dusk/night",
        "Superficially ibis-like in shape but browner and more spotted"
      ],
      "habitats": [
        "Freshwater marshes, swamps, and slow-moving streams with apple snails",
        "Vegetated pond and bayou edges",
        "Spillways and wetland impoundments"
      ],
      "note": "A species rapidly expanding into Louisiana in recent years following the spread of invasive apple snails; still a notable and locally rare find, so report sightings to eBird.",
      "groups": ["wading", "rare"],
      "season": "Year-round resident, rare/local",
      "records": 857,
      "months": [102, 90, 126, 111, 37, 27, 37, 40, 65, 98, 124, 118],
      "taxonId": 7,
      "ebird": "limpki",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Limpkin",
        "url": "https://en.wikipedia.org/wiki/Limpkin",
        "summary": "The limpkin is a large wading bird related to rails and cranes, and the only extant species in the family Aramidae. It is found mostly in wetlands in warm parts of the Americas, from Florida to northern Argentina, but individuals have been reported as far north as Wisconsin, and Southern Ontario."
      }
    },
    "virginia_rail": {
      "name": "Virginia Rail",
      "sci": "Rallus limicola",
      "family": "Rallidae",
      "length": "7.5–10.5 in",
      "features": [
        "Small rail shaped like a miniature King Rail",
        "Long, slightly downcurved reddish-orange bill",
        "Rusty-cinnamon breast and gray face",
        "Gray cheek contrasting with brown crown and back",
        "Laterally compressed body ('thin as a rail') for slipping through dense marsh grass"
      ],
      "habitats": [
        "Freshwater and brackish marsh with dense emergent vegetation",
        "Marsh edges with muddy substrate for probing",
        "Wet ditches and impoundments in winter"
      ],
      "groups": ["marsh"],
      "season": "Winter resident",
      "records": 78,
      "months": [4, 3, 1, 5, 1, 0, 0, 1, 11, 39, 17, 7],
      "taxonId": 243,
      "ebird": "virrai",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Virginia rail",
        "url": "https://en.wikipedia.org/wiki/Virginia_rail",
        "summary": "The Virginia rail is a small waterbird, of the family Rallidae. These birds remain fairly common despite continuing loss of habitat, but are secretive by nature and more often heard than seen. They are also considered a game species in some provinces and states, though rarely hunted."
      }
    },
    "black_rail": {
      "name": "Black Rail",
      "sci": "Laterallus jamaicensis",
      "family": "Rallidae",
      "length": "4.5–6 in",
      "features": [
        "Louisiana's smallest and most secretive rail, about sparrow-sized",
        "Blackish-slate overall with a chestnut nape",
        "Fine white speckling on the back and wings",
        "Almost never seen in the open, extremely skulking",
        "Detected mainly by its distinctive nocturnal 'kick-ee-doo' (or 'kickee-doo') call"
      ],
      "habitats": [
        "Salt and brackish coastal marsh with dense low vegetation",
        "High marsh zones rarely flooded",
        "Wet prairie in very limited inland locations"
      ],
      "note": "One of the most genuinely difficult birds to observe in North America; virtually all detections are auditory, at night, during targeted surveys — do not expect a visual encounter.",
      "groups": ["marsh", "rare"],
      "season": "Rare year-round resident, local",
      "records": 6,
      "months": [0, 2, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0],
      "taxonId": 316,
      "ebird": "blkrai",
      "status": {"iucn": "EN"},
      "wiki": {
        "title": "Black rail",
        "url": "https://en.wikipedia.org/wiki/Black_rail",
        "summary": "The Black rail is a mouse-sized member of the rail family Rallidae, commonly found in marshes and wetlands over both North and South America. They typically range from 4.7 to 5.9 inches long, with a wingspan of 8.7-10.2 inches."
      }
    },
    "wilsons_phalarope": {
      "name": "Wilson's Phalarope",
      "sci": "Phalaropus tricolor",
      "family": "Scolopacidae",
      "length": "8.5–9.5 in",
      "features": [
        "Slender shorebird that swims and spins in tight circles to stir up prey",
        "Needle-thin, straight black bill",
        "Breeding female is more colorful (chestnut/gray stripes on neck) than the male — reversed sex roles",
        "Nonbreeding and juvenile birds are plain gray above, white below",
        "Long thin neck and small head give a distinctive silhouette on the water"
      ],
      "habitats": [
        "Shallow ponds, flooded fields, and impoundments",
        "Coastal marsh pools during migration",
        "Mudflats with adjacent open water"
      ],
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall)",
      "records": 64,
      "months": [0, 0, 0, 29, 27, 0, 0, 12, 3, 1, 1, 0],
      "taxonId": 144497,
      "ebird": "wilpha",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Wilson's phalarope",
        "url": "https://en.wikipedia.org/wiki/Wilson's_phalarope",
        "summary": "Wilson's phalarope is a small wader. This bird, the largest of the phalaropes, breeds in the prairies of North America in western Canada and the western United States. It is migratory, wintering in inland salt lakes near the Andes in Argentina."
      }
    },
    "semipalmated_plover": {
      "name": "Semipalmated Plover",
      "sci": "Charadrius semipalmatus",
      "family": "Charadriidae",
      "length": "6.3–7.5 in",
      "features": [
        "Small plover resembling a miniature Killdeer",
        "Single black breast band (Killdeer has two)",
        "Orange-and-black bill, orange-yellow legs",
        "Brown back, white underparts, stop-and-go foraging gait",
        "Black mask through the eye bordered by white forehead"
      ],
      "habitats": [
        "Mudflats and sandy beaches",
        "Shoreline of ponds and impoundments",
        "Coastal tidal flats during migration"
      ],
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall)",
      "records": 267,
      "months": [9, 6, 12, 82, 31, 15, 13, 42, 20, 29, 21, 12],
      "taxonId": 4817,
      "ebird": "semplo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Semipalmated plover",
        "url": "https://en.wikipedia.org/wiki/Semipalmated_plover",
        "summary": "The semipalmated plover is a small plover. Charadrius is a Late Latin word for a yellowish bird mentioned in the fourth-century Vulgate. It derives from Ancient Greek kharadrios a bird found in ravines and river valleys. The specific semipalmatus is Latin and comes from semi, \"half\" and palma, \"palm\"."
      }
    },
    "semipalmated_sandpiper": {
      "name": "Semipalmated Sandpiper",
      "sci": "Calidris pusilla",
      "family": "Scolopacidae",
      "length": "5.5–6.7 in",
      "features": [
        "Classic tiny 'peep' sandpiper, grayish-brown above, white below",
        "Short, straight, blunt-tipped bill",
        "Blackish legs",
        "Partial webbing between toes (hence 'semipalmated'), visible only at very close range",
        "Forms large mixed flocks with other peeps on mudflats"
      ],
      "habitats": [
        "Coastal mudflats and beaches",
        "Shallow impoundments and salt pans",
        "Margins of ponds during migration"
      ],
      "note": "Separating the three 'peeps' — Semipalmated, Western, and Least Sandpipers — is one of the classic hard problems in birding. Leg color is the fastest sort: Least has yellowish-green legs, while Semipalmated and Western both have black legs. Between the two black-legged peeps, bill shape is key: Semipalmated has a shorter, straight, blunt-tipped bill, while Western tends to have a slightly longer bill with a subtle downward droop near the tip (most pronounced in females); overall size, subtle plumage tone, and structure can help but overlap heavily, so bill and leg checks together give the most reliable call.",
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall)",
      "records": 186,
      "months": [0, 0, 1, 34, 108, 16, 13, 32, 4, 4, 0, 0],
      "taxonId": 3862,
      "ebird": "semsan",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Semipalmated sandpiper",
        "url": "https://en.wikipedia.org/wiki/Semipalmated_sandpiper",
        "summary": "The semipalmated sandpiper is a very small shorebird. The genus name is from Ancient Greek kalidris or skalidris, a term used by Aristotle for some grey-coloured waterside birds. The specific pusilla is Latin for \"very small\"."
      }
    },
    "western_sandpiper": {
      "name": "Western Sandpiper",
      "sci": "Calidris mauri",
      "family": "Scolopacidae",
      "length": "5.9–6.7 in",
      "features": [
        "Tiny 'peep' sandpiper very similar to Semipalmated Sandpiper",
        "Bill slightly longer than Semipalmated's, with a subtle downward droop at the tip (more pronounced in females)",
        "Blackish legs",
        "Breeding birds show rusty scapulars and cap; nonbreeding is plain gray-brown",
        "Slightly larger-billed and often slightly more front-heavy in profile than Semipalmated"
      ],
      "habitats": [
        "Coastal mudflats and beaches",
        "Salt pans and shallow impoundments",
        "Shoreline margins during migration and winter"
      ],
      "note": "See Semipalmated Sandpiper's note for the full three-way peep separation; bill droop and length are the most reliable marks versus Semipalmated, while black legs rule out Least Sandpiper.",
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall), winters commonly along the coast",
      "records": 103,
      "months": [5, 2, 4, 18, 7, 0, 11, 33, 17, 17, 5, 3],
      "taxonId": 3855,
      "ebird": "wessan",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Western sandpiper",
        "url": "https://en.wikipedia.org/wiki/Western_sandpiper",
        "summary": "The western sandpiper is a small migratory shorebird. The genus name is from Ancient Greek kalidris or skalidris, a term used by Aristotle for some grey-coloured waterside birds. The specific mauri commemorates Italian botanist Ernesto Mauri (1791–1836)."
      }
    },
    "least_sandpiper": {
      "name": "Least Sandpiper",
      "sci": "Calidris minutilla",
      "family": "Scolopacidae",
      "length": "5–6.3 in",
      "features": [
        "Smallest of the three 'peep' sandpipers",
        "Distinctly yellowish-green legs — the single best mark separating it from Semipalmated and Western",
        "Thin, short, slightly downcurved bill",
        "Browner, warmer-toned plumage overall than the other peeps",
        "Often forages at the muddy, vegetated edges rather than open flats"
      ],
      "habitats": [
        "Muddy margins of ponds and impoundments",
        "Coastal marsh edges and wet fields",
        "Mudflats, often slightly higher/drier than where other peeps feed"
      ],
      "note": "Yellowish-green legs immediately separate this species from the black-legged Semipalmated and Western Sandpipers — check leg color before worrying about bill shape.",
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall), winters commonly",
      "records": 544,
      "months": [33, 25, 26, 118, 37, 2, 53, 92, 83, 98, 37, 29],
      "taxonId": 3864,
      "ebird": "leasan",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Least sandpiper",
        "url": "https://en.wikipedia.org/wiki/Least_sandpiper",
        "summary": "The least sandpiper is the smallest shorebird. The genus name is from Ancient Greek kalidris or skalidris, a term used by Aristotle for some grey-coloured waterside birds. The specific minutilla is Medieval Latin for \"very small\"."
      }
    },
    "dunlin": {
      "name": "Dunlin",
      "sci": "Calidris alpina",
      "family": "Scolopacidae",
      "length": "7.9–8.7 in",
      "features": [
        "Stockier, larger sandpiper than the peeps",
        "Long bill with a notable downward droop at the tip",
        "Black legs",
        "Breeding plumage shows a bold black belly patch and rusty back",
        "Common, gregarious winter shorebird, often in large flocks on mudflats"
      ],
      "habitats": ["Coastal mudflats and tidal flats", "Beaches and shallow impoundments", "Marsh edges in winter"],
      "groups": ["shorebird"],
      "season": "Winter resident (also a migrant)",
      "records": 253,
      "months": [19, 14, 14, 94, 43, 1, 0, 2, 0, 19, 32, 22],
      "taxonId": 3857,
      "ebird": "dunlin",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Dunlin",
        "url": "https://en.wikipedia.org/wiki/Dunlin",
        "summary": "The dunlin is a small wader in the genus Calidris. The English name is a dialect form of \"dunling\", first recorded in 1531–1532. It derives from dun, \"dull brown\", with the suffix -ling, meaning a person or thing with the given quality."
      }
    },
    "short_billed_dowitcher": {
      "name": "Short-billed Dowitcher",
      "sci": "Limnodromus griseus",
      "family": "Scolopacidae",
      "length": "10.5–11.8 in",
      "features": [
        "Chunky, plump-bodied shorebird with a long, straight bill",
        "Feeds with a rapid, mechanical up-and-down 'sewing machine' probing motion",
        "Appears noticeably large-billed compared to peeps and plovers",
        "Greenish-gray legs, barred tail visible in flight",
        "Dense flocks often feed shoulder-to-shoulder on exposed mud"
      ],
      "habitats": [
        "Coastal mudflats and tidal pools",
        "Shallow impoundments and salt marsh pannes",
        "Flooded agricultural fields during migration"
      ],
      "note": "Despite the name, bill length alone does not reliably separate this species from the very similar Long-billed Dowitcher; the rapid vertical 'sewing machine' feeding action and overall plump shape are more useful in the field, and voice is the most definitive distinction.",
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall), some winter",
      "records": 93,
      "months": [2, 0, 1, 64, 7, 3, 12, 2, 1, 1, 2, 0],
      "taxonId": 3869,
      "ebird": "shbdow",
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Short-billed dowitcher",
        "url": "https://en.wikipedia.org/wiki/Short-billed_dowitcher",
        "summary": "The short-billed dowitcher, like its congener, the long-billed dowitcher, is a medium-sized, stocky, long-billed shorebird in the family Scolopacidae."
      }
    },
    "willet": {
      "name": "Willet",
      "sci": "Tringa semipalmata",
      "family": "Scolopacidae",
      "length": "13–16 in",
      "features": [
        "Large, plain gray-brown shorebird, unremarkable at rest",
        "Reveals a bold, bright black-and-white wing stripe pattern in flight",
        "Thick, straight, blue-gray bill",
        "Long blue-gray legs",
        "Very vocal, with a loud, ringing 'pill-will-willet' call, especially near nest sites"
      ],
      "habitats": [
        "Coastal beaches, mudflats, and salt marsh",
        "Tidal flats and jetties",
        "Wet prairie and marsh edges during migration"
      ],
      "groups": ["shorebird"],
      "season": "Year-round resident (breeds locally on the coast, more numerous as migrant/winter)",
      "records": 677,
      "months": [12, 7, 53, 294, 86, 62, 24, 35, 27, 88, 31, 17],
      "taxonId": 144491,
      "ebird": "willet2",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Willet",
        "url": "https://en.wikipedia.org/wiki/Willet",
        "summary": "The saltmarsh willet or willet is a large shorebird in the family Scolopacidae. It is a relatively large and robust sandpiper and is the largest of the species called \"shanks\" in the genus Tringa."
      }
    },
    "black_bellied_plover": {
      "name": "Black-bellied Plover",
      "sci": "Pluvialis squatarola",
      "family": "Charadriidae",
      "length": "11–12.5 in",
      "features": [
        "Large, stocky, big-headed plover",
        "Breeding: solid black face, breast, and belly with spangled black-and-white back",
        "Nonbreeding: plain gray above, whitish below",
        "Black axillaries (wingpits) visible in flight, diagnostic year-round",
        "Bold white wing stripe and white rump in flight",
        "Short, stout black bill"
      ],
      "habitats": [
        "Coastal mudflats and beaches",
        "Tidal flats and marsh edges",
        "Occasionally short-grass fields near coast"
      ],
      "note": "Distinguished from American Golden-Plover year-round by black (not grayish) axillaries in flight and a bold white wing stripe, which the golden-plover lacks.",
      "groups": ["shorebird"],
      "season": "Winter resident",
      "records": 381,
      "months": [24, 11, 16, 122, 45, 9, 5, 32, 23, 67, 35, 16],
      "taxonId": 4892,
      "ebird": "bkbplo",
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Grey plover",
        "url": "https://en.wikipedia.org/wiki/Grey_plover",
        "summary": "The grey plover or black-bellied plover is a large plover breeding in Arctic regions. It is a long-distance migrant, with a nearly worldwide coastal distribution when not breeding."
      }
    },
    "american_golden_plover": {
      "name": "American Golden-Plover",
      "sci": "Pluvialis dominica",
      "family": "Charadriidae",
      "length": "9.5–11 in",
      "features": [
        "Smaller and more slender than Black-bellied Plover",
        "Overall darker, more golden-spangled upperparts",
        "Grayish (not black) axillaries in flight",
        "No bold white wing stripe in flight",
        "Breeding: black face and underparts bordered by white stripe down neck"
      ],
      "habitats": [
        "Short-grass fields and pastures",
        "Plowed agricultural fields",
        "Occasionally coastal flats during migration"
      ],
      "note": "Best separated from Black-bellied Plover in flight by grayish axillaries and lack of a white wing stripe; upperparts appear darker and more golden-spangled overall.",
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall)",
      "records": 115,
      "months": [0, 1, 69, 28, 7, 0, 0, 1, 8, 5, 1, 0],
      "taxonId": 4893,
      "ebird": "amgplo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American golden plover",
        "url": "https://en.wikipedia.org/wiki/American_golden_plover",
        "summary": "The American golden plover is a medium-sized plover. The genus name is Latin and means relating to rain, from pluvia, \"rain\". It was believed that golden plovers flocked when rain was imminent. The species name dominica refers to Santo Domingo, now Hispaniola, in the West Indies."
      }
    },
    "whimbrel": {
      "name": "Whimbrel",
      "sci": "Numenius phaeopus",
      "family": "Scolopacidae",
      "length": "15–18 in",
      "features": [
        "Large shorebird with a very long, strongly downcurved bill",
        "Bold dark stripes on crown separated by pale central stripe",
        "Grayish-brown, mottled overall plumage",
        "Probes crab burrows on mudflats and marsh"
      ],
      "habitats": ["Coastal mudflats and marshes", "Beaches and tidal flats", "Marsh edges during migration"],
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall)",
      "records": 106,
      "months": [0, 1, 1, 63, 33, 0, 1, 3, 2, 3, 1, 1],
      "taxonId": 3901,
      "ebird": "whimbr5",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eurasian whimbrel",
        "url": "https://en.wikipedia.org/wiki/Eurasian_whimbrel",
        "summary": "The Eurasian whimbrel, historically known as the white-rumped whimbrel in North America, is a wader in the large family Scolopacidae. It is one of the most widespread of the curlews, breeding across much of subarctic Palearctic region and Europe as far south as Scotland."
      }
    },
    "marbled_godwit": {
      "name": "Marbled Godwit",
      "sci": "Limosa fedoa",
      "family": "Scolopacidae",
      "length": "16.5–20 in",
      "features": [
        "Large shorebird with a very long, slightly upturned bill",
        "Bill bicolored: pink at base, dark at tip",
        "Warm cinnamon-buff overall plumage",
        "Long legs, probes deeply in mud"
      ],
      "habitats": ["Coastal mudflats and tidal flats", "Beaches and shallow bays", "Salt marsh edges"],
      "groups": ["shorebird", "rare"],
      "season": "Migrant (spring & fall)",
      "records": 55,
      "months": [2, 1, 2, 16, 4, 1, 4, 7, 6, 11, 2, 2],
      "taxonId": 3954,
      "ebird": "margod",
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Marbled godwit",
        "url": "https://en.wikipedia.org/wiki/Marbled_godwit",
        "summary": "The marbled godwit is a large migratory shorebird in the family Scolopacidae. On average, it is the largest of the four species of godwit."
      }
    },
    "ruddy_turnstone": {
      "name": "Ruddy Turnstone",
      "sci": "Arenaria interpres",
      "family": "Scolopacidae",
      "length": "8–10 in",
      "features": [
        "Stocky, short-legged shorebird",
        "Bold calico pattern of black, white, and rufous-chestnut",
        "Bright orange legs",
        "Short, stout, wedge-shaped bill used to flip stones and debris"
      ],
      "habitats": ["Rocky jetties and breakwaters", "Sandy and shell beaches", "Coastal mudflats"],
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall)",
      "records": 313,
      "months": [10, 5, 18, 123, 60, 16, 1, 25, 18, 38, 18, 9],
      "taxonId": 3938,
      "ebird": "rudtur",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Ruddy turnstone",
        "url": "https://en.wikipedia.org/wiki/Ruddy_turnstone",
        "summary": "The ruddy turnstone is a small cosmopolitan wading bird, one of two species of turnstone in the genus Arenaria."
      }
    },
    "sanderling": {
      "name": "Sanderling",
      "sci": "Calidris alba",
      "family": "Scolopacidae",
      "length": "7–8.5 in",
      "features": [
        "Small, pale, very active sandpiper",
        "Runs back and forth chasing the surf edge",
        "Palest of the small shorebirds",
        "Black legs and black bill",
        "Plain pale gray winter plumage"
      ],
      "habitats": ["Sandy ocean beaches", "Wave-washed shorelines", "Occasionally tidal flats"],
      "groups": ["shorebird"],
      "season": "Winter resident",
      "records": 650,
      "months": [21, 7, 29, 257, 93, 25, 12, 39, 37, 102, 50, 27],
      "taxonId": 3849,
      "ebird": "sander",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Sanderling",
        "url": "https://en.wikipedia.org/wiki/Sanderling",
        "summary": "The sanderling is a small wading bird. It is a circumpolar Arctic breeder, being among the most extreme northern breeding birds in the world, nesting only on the coldest tundra, north of the 5°C July isotherm; in Europe, its southernmost breeding locality is Svalbard, where only a handful (5–15) pairs breed."
      }
    },
    "stilt_sandpiper": {
      "name": "Stilt Sandpiper",
      "sci": "Calidris himantopus",
      "family": "Scolopacidae",
      "length": "7.5–9 in",
      "features": [
        "Medium sandpiper with long yellowish-green legs",
        "Long, slender, slightly downcurved bill",
        "Slender neck, more upright posture than dowitchers",
        "Feeds with deep, methodical up-and-down probing motion"
      ],
      "habitats": ["Freshwater mudflats and shallow impoundments", "Flooded fields", "Marsh edges"],
      "note": "Feeding action resembles a dowitcher's 'sewing machine' probing, but Stilt Sandpiper is more slender-necked and longer-legged with yellowish-green (not dull olive) legs.",
      "groups": ["shorebird"],
      "season": "Winter resident",
      "records": 137,
      "months": [1, 0, 1, 55, 38, 0, 14, 19, 2, 16, 5, 5],
      "taxonId": 3850,
      "ebird": "stisan",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Stilt sandpiper",
        "url": "https://en.wikipedia.org/wiki/Stilt_sandpiper",
        "summary": "The stilt sandpiper is a small shorebird. The scientific name is from Ancient Greek; the genus name kalidris or skalidris is a term used by Aristotle for a gray-colored waterside bird. The specific himantopus means \"strap foot\" or \"thong foot\", and also refers to the stilt."
      }
    },
    "pectoral_sandpiper": {
      "name": "Pectoral Sandpiper",
      "sci": "Calidris melanotos",
      "family": "Scolopacidae",
      "length": "7.5–9.5 in",
      "features": [
        "Dense brown streaking across breast ends abruptly at clean white belly",
        "Sharply demarcated breast-belly border is diagnostic",
        "Yellowish legs",
        "Brown-streaked back and crown"
      ],
      "habitats": ["Wet grassy fields and flooded pastures", "Marsh edges", "Less often open mudflats"],
      "groups": ["shorebird"],
      "season": "Migrant (spring & fall)",
      "records": 266,
      "months": [0, 8, 50, 76, 36, 0, 15, 69, 47, 6, 0, 1],
      "taxonId": 3865,
      "ebird": "pecsan",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Pectoral sandpiper",
        "url": "https://en.wikipedia.org/wiki/Pectoral_sandpiper",
        "summary": "The pectoral sandpiper, often abbreviated pec, is a small, migratory wader that breeds in arctic regions of North America and Asia, wintering in South America and Oceania. It eats small invertebrates."
      }
    },
    "upland_sandpiper": {
      "name": "Upland Sandpiper",
      "sci": "Bartramia longicauda",
      "family": "Scolopacidae",
      "length": "11–12.5 in",
      "features": [
        "Shorebird of dry grasslands, not mudflats",
        "Small head on a long, thin neck",
        "Large dark eyes, short bill relative to body",
        "Holds wings up briefly after landing",
        "Often perches on fence posts"
      ],
      "habitats": ["Dry grasslands and pastures", "Airport fields and prairies", "Agricultural fields during migration"],
      "groups": ["shorebird", "rare"],
      "season": "Migrant (spring & fall)",
      "records": 71,
      "months": [0, 0, 3, 48, 8, 0, 1, 17, 11, 2, 0, 0],
      "taxonId": 3962,
      "ebird": "uplsan",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Upland sandpiper",
        "url": "https://en.wikipedia.org/wiki/Upland_sandpiper",
        "summary": "The upland sandpiper is a large sandpiper, closely related to the curlews. Older names are the upland plover and Bartram's sandpiper. In Louisiana, it is also colloquially known as the papabotte. It is the sole extant member of the genus Bartramia."
      }
    },
    "long_billed_dowitcher": {
      "name": "Long-billed Dowitcher",
      "sci": "Limnodromus scolopaceus",
      "family": "Scolopacidae",
      "length": "11–12.5 in",
      "features": [
        "Long, straight bill, proportionally longer than Short-billed Dowitcher on average",
        "Plump body, probes rapidly up-and-down like a sewing machine",
        "Tail barred solidly (not spotted)",
        "Gives a sharp, single 'keek' call note"
      ],
      "habitats": ["Freshwater mudflats and shallow ponds", "Flooded fields", "Marsh edges"],
      "note": "Nearly identical to Short-billed Dowitcher; voice is most reliable — Long-billed gives a sharp single 'keek' versus Short-billed's mellower multi-note 'tu-tu-tu'. Long-billed also shows a more solidly barred tail and favors fresher water.",
      "groups": ["shorebird"],
      "season": "Winter resident",
      "records": 138,
      "months": [5, 14, 14, 51, 10, 0, 6, 4, 1, 16, 12, 19],
      "taxonId": 3873,
      "ebird": "lobdow",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Long-billed dowitcher",
        "url": "https://en.wikipedia.org/wiki/Long-billed_dowitcher",
        "summary": "The long-billed dowitcher is a medium-sized shorebird with a relatively long bill belonging to the sandpiper family, Scolopacidae. In breeding plumage, adults are characterized by a rufous head and underparts with a darker mottled back and a large white upper rump only seen in flight."
      }
    },
    "wilsons_snipe": {
      "name": "Wilson's Snipe",
      "sci": "Gallinago delicata",
      "family": "Scolopacidae",
      "length": "10.5–11.5 in",
      "features": [
        "Stocky, cryptically patterned shorebird",
        "Extremely bold buffy-and-dark stripes down the back",
        "Very long, straight bill",
        "Short legs",
        "Flushes explosively in a zigzag pattern giving a raspy call"
      ],
      "habitats": ["Wet grassy marshes and muddy ditches", "Flooded pastures and wet fields", "Marsh edges"],
      "note": "Distinguished from the similarly cryptic American Woodcock by its striped (not barred) head pattern and preference for open wet marshy ground rather than wooded thickets.",
      "groups": ["shorebird"],
      "season": "Winter resident",
      "records": 275,
      "months": [67, 43, 26, 17, 0, 0, 0, 3, 4, 40, 52, 51],
      "taxonId": 144496,
      "ebird": "wilsni1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Wilson's snipe",
        "url": "https://en.wikipedia.org/wiki/Wilson's_snipe",
        "summary": "Wilson's snipe is a small, stocky shorebird. The generic name Gallinago is Neo-Latin for a woodcock or snipe from Latin gallina, \"hen\" and the suffix -ago, \"resembling\". The specific name delicata is Latin for \"dainty\"."
      }
    }
  },
  "key": {
    "root": {
      "q": "Is the bird a heron or egret, or is it a bittern, ibis, rail, or shorebird covered later in this key?",
      "tip": "This splits the herons and egrets from the bitterns, ibis, rails, and shorebirds covered in the rest of this key.",
      "choices": [
        {"text": "Heron or egret", "next": "wd1_root", "photo": "great_egret"},
        {"text": "Bittern, ibis, rail, or shorebird", "next": "conn_1", "photo": "great_egret"}
      ]
    },
    "wd1_root": {
      "q": "Is the bird entirely or mostly white/pale, or does it show dark slate-blue, blue-gray, chestnut, or brown plumage?",
      "tip": "Split the group by overall color first — separates the all-white/pale egrets from the dark-plumaged herons.",
      "choices": [
        {"text": "Entirely or mostly white/pale plumage", "next": "wd1_white1", "photo": "great_egret"},
        {"text": "Dark slate-blue, blue-gray, chestnut, brown, or bicolored plumage", "next": "wd1_dark1", "photo": "great_blue_heron"}
      ]
    },
    "wd1_white1": {
      "q": "Is it a very large white heron (37-41 in) with a long slender neck, or smaller (under 30 in)?",
      "tip": "Great Egret towers over the other white egrets/herons.",
      "choices": [
        {"text": "Very large (37-41 in), long slender neck, long yellow-orange bill, black legs", "species": "great_egret", "photo": "great_egret"},
        {"text": "Smaller (under 30 in)", "next": "wd1_white2", "photo": "snowy_egret"}
      ]
    },
    "wd1_white2": {
      "q": "Does it regularly feed in dry upland fields/pastures with livestock, with a short thick neck and short thick bill?",
      "tip": "Cattle Egret is the only white egret that forages far from water in dry fields.",
      "choices": [
        {"text": "Small, stocky, short thick neck, short thick yellow-orange bill, yellowish-olive legs, feeds in dry pastures", "species": "cattle_egret", "photo": "cattle_egret"},
        {"text": "Slender build, forages in shallow water/mudflats, not dry fields", "next": "wd1_white3", "photo": "snowy_egret"}
      ]
    },
    "wd1_white3": {
      "q": "Is the bill solid black, or is it bicolored (pale gray-blue base with black tip)?",
      "tip": "Bill pattern separates Snowy Egret from white (juvenile) Little Blue Heron.",
      "choices": [
        {"text": "Slim bill solid black with yellow lores, legs black with bright yellow feet", "species": "snowy_egret", "photo": "snowy_egret"},
        {"text": "Bill bicolored gray-blue base with black tip, legs dull greenish-yellow", "species": "little_blue_heron", "photo": "little_blue_heron"}
      ]
    },
    "wd1_dark1": {
      "q": "Is the bird tiny (11-14 in), buffy-brown with a black cap, and secretive in dense marsh vegetation?",
      "tip": "Least Bittern is by far the smallest and only buffy-brown species in this group.",
      "choices": [
        {"text": "Tiny, buffy-brown overall, solid black cap and back, buffy wing patches, clings to reed stems", "species": "least_bittern", "photo": "least_bittern"},
        {"text": "Larger, not buffy-brown patterned this way", "next": "wd1_dark2", "photo": "great_blue_heron"}
      ]
    },
    "wd1_dark2": {
      "q": "Is the bird very large (38-54 in), blue-gray overall with a shaggy neck plume and heavy yellow-orange bill?",
      "tip": "Great Blue Heron dwarfs the other dark herons.",
      "choices": [
        {"text": "Very large (38-54 in), blue-gray, heavy dagger-like yellow-orange bill, long yellowish-brown legs", "species": "great_blue_heron", "photo": "great_blue_heron"},
        {"text": "Smaller (under 30 in)", "next": "wd1_dark3", "photo": "black_crowned_night_heron"}
      ]
    },
    "wd1_dark3": {
      "q": "Is the bird stocky and short-legged with a solid black or black-and-gray crown/face and bright red eyes, active mainly at dusk/night?",
      "tip": "Splits the two night-herons from the slimmer, longer-legged day-foraging dark herons.",
      "choices": [
        {"text": "Stocky, short-legged night-heron with red eyes", "next": "wd1_night1", "photo": "black_crowned_night_heron"},
        {"text": "Slimmer build, active by day, not a night-heron", "next": "wd1_dark4", "photo": "reddish_egret"}
      ]
    },
    "wd1_night1": {
      "q": "Is the crown and back solid black contrasting with pale gray wings and shorter legs, or a black face with a bold white cheek patch and longer legs extending past the tail in flight?",
      "tip": "Leg length and head pattern separate the two night-herons.",
      "choices": [
        {"text": "Solid black crown/back, pale gray wings, white-pale gray underparts, shorter legs", "species": "black_crowned_night_heron", "photo": "black_crowned_night_heron"},
        {"text": "Black face with bold white cheek patch and pale yellow crown stripe, longer legs extending past tail in flight", "species": "yellow_crowned_night_heron", "photo": "yellow_crowned_night_heron"}
      ]
    },
    "wd1_dark4": {
      "q": "Does the bill show two colors — pink at the base and black at the tip — with a frantic staggering feeding dance, or is it a small stocky heron with a chestnut neck and orange legs?",
      "tip": "Reddish Egret's bicolored pink/black bill and manic feeding dance are diagnostic among the coastal dark herons.",
      "choices": [
        {"text": "Bicolored pink-and-black bill, shaggy rusty head/neck with slate-gray body, frantic wing-flicking feeding dance on coastal flats", "species": "reddish_egret", "photo": "reddish_egret"},
        {"text": "Not bicolored pink/black bill", "next": "wd1_dark5", "photo": "green_heron"}
      ]
    },
    "wd1_dark5": {
      "q": "Is it small and stocky (16-18 in) with a glossy greenish-black cap, chestnut-rufous neck, and bright orange-yellow legs, or slimmer with a dark blue-gray head/back sharply contrasting with a white belly and white neck stripe?",
      "tip": "Green Heron's chestnut neck/orange legs versus Tricolored Heron's white belly contrast.",
      "choices": [
        {"text": "Small, stocky, greenish-black cap and back, chestnut-rufous neck/breast, orange-yellow legs, crouches low at water's edge", "species": "green_heron", "photo": "green_heron"},
        {"text": "Dark slate-blue head/neck/back sharply contrasting with white belly and white neck stripe, white rump in flight, yellowish bill with dark tip", "species": "tricolored_heron", "photo": "tricolored_heron"}
      ]
    },
    "wd2_root": {
      "q": "Is the bird a heron-shaped, all-brown/streaky bird that freezes bill-up in reeds, or is it a colorful/pale bird, stork, crane, or rail-type marsh bird?",
      "tip": "Bitterns are camouflaged and secretive; everything else here is either brightly colored, very large, or a smaller rail-type bird.",
      "choices": [
        {"text": "Heavily streaked brown, freezes bill-up in reeds, gives a deep pumping 'oonk-a-lunk' call", "species": "american_bittern", "photo": "american_bittern"},
        {"text": "Not a bittern — proceed to other wading birds and rails", "next": "wd2_size1", "photo": "white_ibis"}
      ]
    },
    "wd2_size1": {
      "q": "Is the bird very large (28+ in) with a distinctive bill shape (spoon-shaped, thick downcurved, or straight) and largely white/pink plumage, or a tall gray crane, or a smaller marsh/rail-type bird?",
      "tip": "The large white/pink/dark wading specialists (ibises, spoonbill, stork) and the crane all exceed two feet in length; limpkin and the rails are all under 29 inches but browner and more skulking.",
      "choices": [
        {"text": "Large wading specialist: white/dark ibis, pink spoonbill, or white-and-black stork", "next": "wd2_ibisGroup", "photo": "roseate_spoonbill"},
        {"text": "Tall gray crane, or a brown/spotted limpkin, or a smaller skulking rail", "next": "wd2_craneGroup", "photo": "sandhill_crane"}
      ]
    },
    "wd2_ibisGroup": {
      "q": "Does the bird have a flat, spoon-shaped bill and bright pink plumage, or a long evenly downcurved bill?",
      "tip": "Roseate Spoonbill's spatulate bill and pink body are unmistakable among these wading specialists.",
      "choices": [
        {"text": "Spoon-shaped bill, bright pink body, bare greenish-gray head", "species": "roseate_spoonbill", "photo": "roseate_spoonbill"},
        {"text": "Long, evenly downcurved bill (ibis-shaped) or thick blackish downcurved-tipped bill (stork)", "next": "wd2_ibisOrStork", "photo": "white_ibis"}
      ]
    },
    "wd2_ibisOrStork": {
      "q": "Is the head and neck bare/featherless dark gray-black on a huge white-bodied bird with black flight feathers, or is the bird smaller with a fully feathered head?",
      "tip": "Wood Stork is much larger with a naked blackish head/neck and black-and-white flight pattern; both ibis species have fully feathered heads.",
      "choices": [
        {"text": "Large (33-45 in), bare dark gray-black head/neck, white body with black flight feathers and tail", "species": "wood_stork", "photo": "wood_stork"},
        {"text": "Smaller (19-27 in), fully feathered head, long downcurved bill", "next": "wd2_ibisColor", "photo": "white_ibis"}
      ]
    },
    "wd2_ibisColor": {
      "q": "Is the bird all-white with black wingtips and a reddish-pink bill and face, or dark maroon-chestnut with an iridescent bronze-green sheen and dark bill?",
      "tip": "White Ibis is bright white with a reddish-pink bill; Glossy Ibis is uniformly dark with a dark bill and only a thin pale line around the face in breeding birds.",
      "choices": [
        {"text": "All-white body, black wingtips in flight, reddish-pink downcurved bill and face", "species": "white_ibis", "photo": "white_ibis"},
        {"text": "Dark maroon-chestnut overall with bronze-green iridescent sheen, dark bill and legs", "species": "glossy_ibis", "photo": "glossy_ibis"}
      ]
    },
    "wd2_craneGroup": {
      "q": "Is the bird tall (41-46 in) and uniformly gray with a bare red crown patch, flying with neck fully extended, or is it smaller and either brown/spotted or a skulking marsh rail?",
      "tip": "Sandhill Crane is much taller and grayer than any rail or limpkin, with a naked red forehead patch and a loud bugling call.",
      "choices": [
        {"text": "Tall uniform gray body, bare red skin patch on crown, straight dark bill, flies with neck extended", "species": "sandhill_crane", "photo": "sandhill_crane"},
        {"text": "Smaller brown/spotted bird (limpkin) or a skulking marsh rail", "next": "wd2_limpkinOrRail", "photo": "limpkin"}
      ]
    },
    "wd2_limpkinOrRail": {
      "q": "Is the bird large (25-29 in), brown and heavily marked with white spots/streaks, with an ibis-like downcurved bill used for eating apple snails, or is it a smaller rail (under 19 in) that skulks in dense marsh grass?",
      "tip": "Limpkin is much larger and more heavily white-spotted than any rail, with an eerie wailing scream, and forages for apple snails.",
      "choices": [
        {"text": "Large brown wading bird with white spots/streaks, downcurved bill, eerie wailing call", "species": "limpkin", "photo": "limpkin"},
        {"text": "Smaller skulking marsh rail (14.5 in or under)", "next": "wd2_railSize", "photo": "sora"}
      ]
    },
    "wd2_railSize": {
      "q": "Is the bird small and chunky (7.5-9.5 in) with a short thick chicken-like yellow bill and a black facial mask, or is it a larger rail (14-19 in) with a long downcurved bill?",
      "tip": "Sora is much smaller with a short stubby yellow bill and black face mask, unlike the long-billed King and Clapper Rails.",
      "choices": [
        {"text": "Small chunky rail, short thick yellow bill, gray face/breast with black mask, whinny call", "species": "sora", "photo": "sora"},
        {"text": "Larger rail (14-19 in) with a long, slightly downcurved orange-based bill", "next": "wd2_kingVsClapper", "photo": "king_rail"}
      ]
    },
    "wd2_kingVsClapper": {
      "q": "Is the bird found in freshwater/brackish marsh and rice fields with a rich rufous-cinnamon breast and bold black-and-white flank barring, or in salt/brackish coastal marsh with a duller gray-brown to buffy-olive breast and grayer, less contrasting flank barring?",
      "tip": "Habitat is the best clue: King Rail favors fresher water with brighter, more richly colored plumage; Clapper Rail sticks to salt/brackish marsh with duller, grayer coloration.",
      "choices": [
        {"text": "Freshwater/brackish marsh, rice fields; rich rufous-cinnamon breast, bold black-and-white flank barring", "species": "king_rail", "photo": "king_rail"},
        {"text": "Salt/brackish coastal marsh, tidal creeks with cordgrass; duller gray-brown/buffy-olive breast, grayer flank barring", "species": "clapper_rail", "photo": "clapper_rail"}
      ]
    },
    "wd3_root": {
      "q": "Does the bird have extremely long, thin legs (pink or blue-gray) that are far longer relative to its body than any other bird in this group?",
      "tip": "Stilts and avocets have a leg-to-body ratio unmatched by any other marsh/shorebird here.",
      "choices": [
        {"text": "Yes — extremely long, thin, stilt-like pink or blue-gray legs", "next": "wd3_n2", "photo": "black_necked_stilt"},
        {"text": "No — legs are shorter or proportionate to a marsh bird or plover", "next": "wd3_n3", "photo": "american_coot"}
      ]
    },
    "wd3_n2": {
      "q": "Does the bill curve distinctly upward (recurved)?",
      "tip": "American Avocet's bill sweeps upward; stilt's bill is perfectly straight and needle-thin.",
      "choices": [
        {"text": "Bill curves distinctly upward, blue-gray legs", "species": "american_avocet", "photo": "american_avocet"},
        {"text": "Bill straight and needle-thin, extremely long bright pink legs", "species": "black_necked_stilt", "photo": "black_necked_stilt"}
      ]
    },
    "wd3_n3": {
      "q": "Is the bird a swimming marsh bird typically seen on open water or floating vegetation (not walking on bare mud/ground)?",
      "tip": "Gallinules and coots swim; plovers and small rails do not swim, they walk on mud, ground, or skulk in dense grass.",
      "choices": [
        {"text": "Yes — swims on open water or clambers over floating vegetation", "next": "wd3_n4", "photo": "american_coot"},
        {"text": "No — walks on open ground/mudflats or skulks in dense marsh grass", "next": "wd3_n5", "photo": "killdeer"}
      ]
    },
    "wd3_n4": {
      "q": "Is the bill white with a dark subterminal band, paired with lobed (not webbed) toes?",
      "tip": "American Coot is the only one of these swimmers with a whitish bill and lobed toes; gallinules have a red-based bill and a colored frontal shield.",
      "choices": [
        {"text": "White bill with dark band near tip, lobed toes, all blackish-gray body", "species": "american_coot", "photo": "american_coot"},
        {"text": "Red-based bill with a colored frontal shield, long yellow legs and toes", "next": "wd3_n6", "photo": "purple_gallinule"}
      ]
    },
    "wd3_n6": {
      "q": "Is the body deep purple-blue with an iridescent green back and a pale powder-blue frontal shield?",
      "tip": "Purple Gallinule is unmistakably purple-blue and green; Common Gallinule is slate-gray with a red (not pale blue) shield.",
      "choices": [
        {"text": "Deep purple-blue head/underparts, green back, pale blue shield, red-and-yellow bill", "species": "purple_gallinule", "photo": "purple_gallinule"},
        {"text": "Slate-gray to blackish body, red frontal shield, red bill with yellow tip, white flank stripe", "species": "common_gallinule", "photo": "common_gallinule"}
      ]
    },
    "wd3_n5": {
      "q": "Is this a tiny, extremely secretive rail rarely if ever seen in the open (detected mainly by voice)?",
      "tip": "Virginia Rail and Black Rail are both skulking marsh rails, but differ sharply in size and how likely you are to actually see one.",
      "choices": [
        {"text": "Yes — tiny (sparrow-sized, 4.5–6 in), blackish-slate with chestnut nape, almost never seen visually", "next": "wd3_n7", "photo": "black_rail"},
        {"text": "No — this is a plover walking in the open on mud, sand, or short grass", "next": "wd3_n8", "photo": "killdeer"}
      ]
    },
    "wd3_n7": {
      "q": "Is the bird sparrow-sized (about 4.5–6 in) with fine white speckling on the back, virtually never observed visually?",
      "tip": "Black Rail is Louisiana's smallest, most secretive rail, detected almost only by its nocturnal call; Virginia Rail is larger with a longer downcurved bill and rusty breast.",
      "choices": [
        {"text": "Sparrow-sized, blackish-slate, chestnut nape, fine white speckling, near-mythical to actually see", "species": "black_rail", "photo": "black_rail"},
        {"text": "Larger (7.5–10.5 in), long slightly downcurved reddish-orange bill, rusty-cinnamon breast, gray cheek", "species": "virginia_rail", "photo": "virginia_rail"}
      ]
    },
    "wd3_n8": {
      "q": "Is the bird large and stocky (11–12.5 in) with black axillaries (wingpits) visible in flight?",
      "tip": "Black-bellied Plover is our largest, heaviest-bodied plover with a short stout bill and black wingpits; the others are smaller plovers with a black breast band or bands.",
      "choices": [
        {"text": "Large, stocky, big-headed, black axillaries in flight, short stout black bill", "species": "black_bellied_plover", "photo": "black_bellied_plover"},
        {"text": "Smaller plover with one or two black breast bands on white underparts", "next": "wd3_n9", "photo": "killdeer"}
      ]
    },
    "wd3_n9": {
      "q": "Does the bird show two black breast bands (rather than just one)?",
      "tip": "Killdeer is the only shorebird here with a double breast band and bright orange-buff rump; Semipalmated Plover has a single band and a shorter orange-and-black bill.",
      "choices": [
        {"text": "Two bold black breast bands, orange-buff rump visible in flight, loud 'kill-deer' call", "species": "killdeer", "photo": "killdeer"},
        {"text": "Single black breast band, orange-and-black bill, orange-yellow legs, black eye mask", "species": "semipalmated_plover", "photo": "semipalmated_plover"}
      ]
    },
    "wd4_root": {
      "q": "Is the bird typically found in an open shoreline/wetland habitat (mudflat, marsh, pond edge, beach)?",
      "tip": "Two of these species prefer dry, upland habitats instead of open mud or water.",
      "choices": [
        {"text": "Prefers dry upland habitat — damp woodland thickets or dry grassland/pasture, not mudflats", "next": "wd4_upland1", "photo": "american_woodcock"},
        {"text": "Typically forages on mudflats, marsh edges, beaches, or shallow water", "next": "wd4_wet1", "photo": "willet"}
      ]
    },
    "wd4_upland1": {
      "q": "Is it found in damp deciduous woodland/brushy thickets, or in dry open grassland/pasture?",
      "tip": "Woodcock is a woodland bird; Upland Sandpiper favors dry fields and fence posts.",
      "choices": [
        {"text": "Damp woodland thickets and forest edges, plump camouflaged body, very long straight bill", "species": "american_woodcock", "photo": "american_woodcock"},
        {"text": "Dry grasslands/pastures, small head on long thin neck, often perches on fence posts", "species": "upland_sandpiper", "photo": "upland_sandpiper"}
      ]
    },
    "wd4_wet1": {
      "q": "Does the bird actively swim and spin in tight circles on open water to stir up prey?",
      "tip": "This spinning feeding behavior is unique among this group.",
      "choices": [
        {"text": "Swims and spins in tight circles, needle-thin straight bill, small head on thin neck", "species": "wilsons_phalarope", "photo": "wilsons_phalarope"},
        {"text": "Walks/wades and forages on foot rather than spinning while swimming", "next": "wd4_wet2", "photo": "ruddy_turnstone"}
      ]
    },
    "wd4_wet2": {
      "q": "Is the body plumage a bold calico pattern of black, white, and rufous-chestnut with bright orange legs?",
      "tip": "No other species in this group shows this stocky, brightly patterned combination.",
      "choices": [
        {"text": "Stocky, short-legged, bold black/white/rufous calico pattern, bright orange legs, wedge-shaped bill", "species": "ruddy_turnstone", "photo": "ruddy_turnstone"},
        {"text": "Plumage is grayish, brownish, buff, or streaked — not a bold calico pattern", "next": "wd4_wet3", "photo": "spotted_sandpiper"}
      ]
    },
    "wd4_wet3": {
      "q": "Does the bird constantly teeter/bob its rear end while walking, usually seen solitary?",
      "tip": "This bobbing behavior is diagnostic and unique to one small sandpiper here.",
      "choices": [
        {"text": "Continuous teetering/bobbing motion, short legs, solitary along water's edge", "species": "spotted_sandpiper", "photo": "spotted_sandpiper"},
        {"text": "No constant teetering behavior", "next": "wd4_wet4", "photo": "american_golden_plover"}
      ]
    },
    "wd4_wet4": {
      "q": "Does it have a plover-like shape (short, stout bill, rounded head) rather than a long probing bill?",
      "tip": "This is the only true plover left in the group; all others are long-billed sandpipers/tringas.",
      "choices": [
        {"text": "Plover-shaped with short bill; darker, golden-spangled upperparts; grayish axillaries and no white wing stripe in flight", "species": "american_golden_plover", "photo": "american_golden_plover"},
        {"text": "Long, slender probing bill and more elongated shorebird shape", "next": "wd4_wet5", "photo": "whimbrel"}
      ]
    },
    "wd4_wet5": {
      "q": "Is the bill very long and distinctly curved — either strongly downcurved or slightly upturned?",
      "tip": "Whimbrel and Marbled Godwit both have very long curved bills, unlike the straighter-billed yellowlegs and willet.",
      "choices": [
        {"text": "Bill long and distinctly curved (strongly downcurved or upturned)", "next": "wd4_curvebill", "photo": "whimbrel"},
        {"text": "Bill straight or only slightly upturned, not strongly curved", "next": "wd4_straightbill", "photo": "willet"}
      ]
    },
    "wd4_curvebill": {
      "q": "Is the bill strongly downcurved (sickle-shaped), or long and slightly upturned with a bicolored pink-and-dark pattern?",
      "tip": "Whimbrel's bill curves down; Godwit's bill curves up and is pink at the base.",
      "choices": [
        {"text": "Very long, strongly downcurved bill; bold dark crown stripes with pale central stripe", "species": "whimbrel", "photo": "whimbrel"},
        {"text": "Long, slightly upturned bill, pink at base with dark tip; warm cinnamon-buff plumage", "species": "marbled_godwit", "photo": "marbled_godwit"}
      ]
    },
    "wd4_straightbill": {
      "q": "Is the bird plain gray-brown and rather unremarkable at rest, revealing a bold black-and-white wing stripe only in flight?",
      "tip": "Willet looks nondescript on the ground but flashes a striking wing pattern in flight; yellowlegs lack this and instead show bright yellow legs.",
      "choices": [
        {"text": "Plain gray-brown, thick blue-gray bill and legs, bold black-and-white wing stripe in flight, loud 'pill-will-willet' call", "species": "willet", "photo": "willet"},
        {"text": "Bright yellow legs, gray-brown spotted upperparts, no bold wing stripe", "next": "wd4_yellowlegs", "photo": "greater_yellowlegs"}
      ]
    },
    "wd4_yellowlegs": {
      "q": "Is the bill long and heavy with a slight upward bend, clearly longer than the head, paired with a loud ringing 3-4 note call?",
      "tip": "Greater Yellowlegs has a longer, slightly upturned bill and a louder call; Lesser's bill is short, straight, and about equal to head length, with a softer 1-2 note call.",
      "choices": [
        {"text": "Larger, more robust; long heavy bill slightly upturned, longer than head; loud ringing 'tew-tew-tew' call", "species": "greater_yellowlegs", "photo": "greater_yellowlegs"},
        {"text": "Slimmer, daintier; short, straight, needle-like bill about equal to head length; soft 1-2 note 'tu' call", "species": "lesser_yellowlegs", "photo": "lesser_yellowlegs"}
      ]
    },
    "wd5_root": {
      "q": "Does the bird have a very long, straight, snipe-like bill combined with short legs and bold buffy stripes down the back, and is it found in wet grassy marshes/ditches rather than open mudflats?",
      "tip": "Wilson's Snipe stands out immediately from all the Calidris sandpipers and dowitchers by its cryptic striped-back camouflage and marsh/ditch habitat.",
      "choices": [
        {"text": "Yes — stocky, boldly striped brown bird, short legs, very long straight bill, wet grassy marsh/ditch habitat", "species": "wilsons_snipe", "photo": "wilsons_snipe"},
        {"text": "No — a Calidris-type sandpiper or dowitcher, seen on mudflats, fields, or beaches", "next": "wd5_size1", "photo": "short_billed_dowitcher"}
      ]
    },
    "wd5_size1": {
      "q": "Is the bird noticeably larger and chunkier than the tiny 'peeps', with a long straight bill and a rapid, mechanical up-and-down 'sewing machine' probing motion?",
      "tip": "Dowitchers are plump, long-billed, and probe the mud rapidly like a sewing machine needle — very different from the daintier peeps and other Calidris.",
      "choices": [
        {"text": "Yes — chunky, long straight bill, sewing-machine probing action", "next": "wd5_dowitcher", "photo": "long_billed_dowitcher"},
        {"text": "No — smaller or differently proportioned sandpiper", "next": "wd5_group2", "photo": "pectoral_sandpiper"}
      ]
    },
    "wd5_dowitcher": {
      "q": "Listen to the call: does it give a sharp, single 'keek' note, favor fresher water, and show a solidly barred (not spotted) tail?",
      "tip": "Bill length overlaps too much to separate dowitchers reliably — voice is the definitive mark, per the field guide note.",
      "choices": [
        {"text": "Yes — sharp single 'keek' call, solidly barred tail, prefers fresher water", "species": "long_billed_dowitcher", "photo": "long_billed_dowitcher"},
        {"text": "No — mellower multi-note 'tu-tu-tu' call, favors coastal/saltier mudflats and tidal pools", "species": "short_billed_dowitcher", "photo": "short_billed_dowitcher"}
      ]
    },
    "wd5_group2": {
      "q": "Does the bird show dense brown streaking across the breast that ends abruptly at a clean white belly (a sharp breast-belly demarcation), with yellowish legs, typically in wet grassy fields rather than open mudflats?",
      "tip": "Pectoral Sandpiper's sharply demarcated streaked breast against a white belly is diagnostic and unlike any other bird in this group.",
      "choices": [
        {"text": "Yes — sharp streaked-breast/white-belly border, yellowish legs, wet grassy fields", "species": "pectoral_sandpiper", "photo": "pectoral_sandpiper"},
        {"text": "No — lacks that sharp breast/belly demarcation", "next": "wd5_group3", "photo": "stilt_sandpiper"}
      ]
    },
    "wd5_group3": {
      "q": "Is the bird medium-sized with long yellowish-green legs, a slender neck, upright posture, and a long slender slightly downcurved bill, feeding with a deep methodical probing motion on freshwater mudflats or flooded fields?",
      "tip": "Stilt Sandpiper looks like a slim, long-legged dowitcher mimic, but its slender neck, upright stance, and yellowish-green legs set it apart.",
      "choices": [
        {"text": "Yes — long yellowish-green legs, slender neck, upright dowitcher-like probing", "species": "stilt_sandpiper", "photo": "stilt_sandpiper"},
        {"text": "No — different leg color, shape, or behavior", "next": "wd5_group4", "photo": "dunlin"}
      ]
    },
    "wd5_group4": {
      "q": "Is the bird notably large and stocky for a small sandpiper (about 8 in), with black legs and a long bill that droops distinctly downward at the tip? Look for a bold black belly patch and rusty back if in breeding plumage.",
      "tip": "Dunlin is bigger and huskier than the tiny peeps, with a longer, more strongly drooped bill and black legs.",
      "choices": [
        {"text": "Yes — stocky, black legs, long strongly drooped bill, bold black belly patch when breeding", "species": "dunlin", "photo": "dunlin"},
        {"text": "No — smaller 'peep'-sized or paler bird", "next": "wd5_group5", "photo": "sanderling"}
      ]
    },
    "wd5_group5": {
      "q": "Is the bird pale and very active, running back and forth chasing the surf edge on sandy beaches, with black legs and a black bill and plain pale gray winter plumage — the palest of the small shorebirds?",
      "tip": "Sanderling's surf-chasing habit on open sand beaches is unlike any of the peeps, which favor mudflats, marsh edges, or vegetated margins.",
      "choices": [
        {"text": "Yes — pale, black-legged, chases the surf edge on sandy beaches", "species": "sanderling", "photo": "sanderling"},
        {"text": "No — grayish-brown 'peep' typically on mudflats, marsh edges, or pond margins, not surf-chasing", "next": "wd5_peep_legs", "photo": "least_sandpiper"}
      ]
    },
    "wd5_peep_legs": {
      "q": "Check leg color first: are the legs distinctly yellowish-green rather than black?",
      "tip": "Leg color is the fastest sort of the three peeps — check it before worrying about bill shape, per the field guide note.",
      "choices": [
        {"text": "Yes — yellowish-green legs, thin short slightly downcurved bill, browner/warmer plumage, often at muddy vegetated pond/marsh edges", "species": "least_sandpiper", "photo": "least_sandpiper"},
        {"text": "No — legs are blackish", "next": "wd5_peep_bill", "photo": "western_sandpiper"}
      ]
    },
    "wd5_peep_bill": {
      "q": "With black legs confirmed, check the bill: is it slightly longer with a subtle downward droop near the tip (more pronounced in females), giving a somewhat longer-billed, front-heavy look?",
      "tip": "Between the two black-legged peeps, bill shape is key: Semipalmated is short, straight, and blunt-tipped, while Western is slightly longer with a subtle droop.",
      "choices": [
        {"text": "Yes — bill slightly longer with a subtle downward droop at the tip", "species": "western_sandpiper", "photo": "western_sandpiper"},
        {"text": "No — bill is shorter, straight, and blunt-tipped", "species": "semipalmated_sandpiper", "photo": "semipalmated_sandpiper"}
      ]
    },
    "conn_1": {
      "q": "Is the bird a bittern, ibis, spoonbill, wood stork, sandhill crane, or one of the larger rails (King, Clapper, or Sora), or is it a marsh bird, plover, or other shorebird covered later in this key?",
      "tip": "This splits the bitterns, ibis, spoonbill, stork, crane, and larger rails from the marsh birds, plovers, and other shorebirds covered next.",
      "choices": [
        {"text": "Bittern, ibis, spoonbill, wood stork, sandhill crane, or one of the larger rails (King, Clapper, or Sora)", "next": "wd2_root", "photo": "american_bittern"},
        {"text": "Marsh bird, plover, or other shorebird", "next": "conn_2", "photo": "great_egret"}
      ]
    },
    "conn_2": {
      "q": "Is the bird a swimming marsh bird (gallinule or coot), a tiny secretive rail, a stilt/avocet, or a plover, or is it one of the remaining shorebirds covered next?",
      "tip": "This splits the swimming marsh birds, secretive rails, stilts/avocets, and plovers from the remaining shorebirds.",
      "choices": [
        {"text": "Swimming marsh bird (gallinule or coot), tiny secretive rail, stilt/avocet, or plover", "next": "wd3_root", "photo": "black_necked_stilt"},
        {"text": "One of the remaining shorebirds", "next": "conn_3", "photo": "great_egret"}
      ]
    },
    "conn_3": {
      "q": "Is the bird one of the larger shorebirds (yellowlegs, willet, godwit, whimbrel, turnstone, phalarope, woodcock, or upland/spotted sandpiper), or is it a small 'peep' sandpiper, dowitcher, dunlin, sanderling, stilt/pectoral sandpiper, or snipe?",
      "tip": "This splits the larger shorebirds from the small 'peep' sandpipers, dowitchers, and snipe.",
      "choices": [
        {"text": "One of the larger shorebirds (yellowlegs, willet, godwit, whimbrel, turnstone, phalarope, woodcock, or upland/spotted sandpiper)", "next": "wd4_root", "photo": "american_woodcock"},
        {"text": "A small 'peep' sandpiper, dowitcher, dunlin, sanderling, stilt/pectoral sandpiper, or snipe", "next": "wd5_root", "photo": "wilsons_snipe"}
      ]
    }
  }
};
