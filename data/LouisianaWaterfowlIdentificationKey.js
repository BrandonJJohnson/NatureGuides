/* Waterfowl of Louisiana: the dataset LouisianaWaterfowlIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaWaterfowlIdentificationKey",
  "pageTitle": "Louisiana Waterfowl Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 23 species of Louisiana ducks, geese, and whistling-ducks, with seasonal occurrence, habitats, features, and iNaturalist data.",
  "title": "Waterfowl of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any duck, goose, or whistling-duck you encounter",
  "tabLabel": "Key Out a Bird",
  "introTitle": "Identify Your Bird",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 23 Louisiana ducks, geese, and whistling-ducks — from common species to less-frequent migrants, winter visitors, and specialty species. Each species lists its typical Louisiana season alongside habitat, silhouette, bill shape, and behavior.",
  "introNote": "Waterfowl numbers and species mix shift dramatically with the seasons — most species here are winter residents, so timing your visit from fall through early spring will yield the most sightings.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Waterfowl", "group": "waterfowl"},
    {"label": "Rare / Notable", "group": "rare"}
  ],
  "againLabel": "Key Another Bird",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Call",
  "inaturalist": {"ancestor": 3, "placeId": 27},
  "resources": ["ebird", "ebirdmap", "allaboutbirds", "macaulay"],
  "card": {
    "title": "Waterfowl",
    "description": "Ducks, geese, and whistling-ducks — identify 23 Louisiana waterfowl species, mostly winter residents on marshes, ponds, and flooded fields.",
    "cover": "wood_duck"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "wood_duck": {
      "name": "Wood Duck",
      "sci": "Aix sponsa",
      "family": "Anatidae",
      "length": "18.5–21.5 in",
      "features": [
        "Male: ornate iridescent green-and-purple head with slicked-back crest, bold white throat/face stripes, red eye and red-based bill",
        "Female: gray-brown head with a distinctive large white teardrop-shaped eye-ring and eye-line",
        "Both sexes show a long, square-ish tail and a boxy head profile in flight",
        "Iridescent blue-green speculum bordered in white",
        "Perches readily in trees; nests in tree cavities near water"
      ],
      "habitats": [
        "Wooded swamps, bottomland hardwood forest, beaver ponds, and quiet backwaters",
        "Cypress-tupelo sloughs and forested bayous throughout Louisiana year-round",
        "Nest boxes over water in forested wetlands"
      ],
      "groups": ["waterfowl"],
      "season": "Year-round resident",
      "records": 1163,
      "months": [70, 113, 152, 242, 149, 69, 55, 71, 87, 88, 69, 64],
      "taxonId": 7107,
      "ebird": "wooduc",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Wood duck",
        "url": "https://en.wikipedia.org/wiki/Wood_duck",
        "summary": "The wood duck or Carolina duck is a partially migratory species of perching duck found in North America. The male is one of the most colorful North American waterfowls."
      }
    },
    "mallard": {
      "name": "Mallard",
      "sci": "Anas platyrhynchos",
      "family": "Anatidae",
      "length": "20–26 in",
      "features": [
        "Male: glossy iridescent green head, bright yellow bill, white neck ring, chestnut breast, pale gray body, black curled central tail feathers",
        "Female: mottled brown overall with a distinct dark eye-line through a pale buffy face, orange bill blotched with black",
        "Both sexes: white-bordered blue speculum (visible as a bright rectangle in flight) and white outer tail feathers",
        "Orange legs and feet",
        "Large-bodied dabbler that tips up rather than dives"
      ],
      "habitats": [
        "Ponds, lakes, flooded fields, marshes, and urban waterways",
        "Common winter visitor across Louisiana, less numerous as a breeder than Mottled Duck"
      ],
      "note": "Female Mallard is frequently confused with Mottled Duck; check for Mallard's contrasting dark eye-line, white outer tail feathers, and bolder white speculum borders, all reduced or absent in Mottled Duck.",
      "groups": ["waterfowl"],
      "season": "Winter resident, some year-round",
      "records": 2749,
      "months": [178, 225, 390, 740, 300, 116, 95, 101, 129, 223, 187, 207],
      "taxonId": 6930,
      "ebird": "mallar3",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Mallard",
        "url": "https://en.wikipedia.org/wiki/Mallard",
        "summary": "The mallard or wild duck is a dabbling duck that breeds throughout temperate and subtropical North America, Eurasia, and North Africa. It has been introduced to New Zealand, Australia, Peru, Brazil, Uruguay, Argentina, Chile, Colombia, the Falkland Islands, and South Africa."
      }
    },
    "mottled_duck": {
      "name": "Mottled Duck",
      "sci": "Anas fulvigula",
      "family": "Anatidae",
      "length": "20–24 in",
      "features": [
        "Both sexes closely resemble a female Mallard: uniformly dark mottled brown body, but darker and more uniform overall with less contrast",
        "Plain, unmarked buffy face lacking Mallard's bold dark eye-line",
        "Male has a clean orange-red to yellow-green bill (unblotched); female's bill is duller orange-olive with little black blotching",
        "Little to no white in the outer tail feathers, and only a narrow white trailing edge on the blue-green speculum (no bold white leading edge)",
        "Sexes look alike year-round, unlike the strongly dimorphic Mallard"
      ],
      "habitats": [
        "Coastal marshes, brackish and freshwater wetlands, rice fields, and impoundments of southern Louisiana",
        "Non-migratory year-round resident, largely restricted to the Gulf Coast"
      ],
      "note": "Louisiana's only true year-round 'default' dabbler in coastal marsh; easily mistaken for female Mallard, but plainer face, darker body, and reduced white in tail/speculum help confirm ID. Hybridization with Mallard is an increasing conservation concern.",
      "groups": ["waterfowl"],
      "season": "Year-round resident",
      "records": 201,
      "months": [21, 20, 15, 54, 20, 12, 7, 6, 8, 13, 19, 20],
      "taxonId": 6948,
      "ebird": "motduc",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Mottled duck",
        "url": "https://en.wikipedia.org/wiki/Mottled_duck",
        "summary": "The mottled duck or mottled mallard is a medium-sized species of dabbling duck. It is intermediate in appearance between the female mallard and the American black duck. It is closely related to those species, and is sometimes erroneously considered a subspecies of the former."
      }
    },
    "blue_winged_teal": {
      "name": "Blue-winged Teal",
      "sci": "Spatula discors",
      "family": "Anatidae",
      "length": "14.5–16 in",
      "features": [
        "Male: blue-gray head with a bold white crescent in front of the eye, buffy-brown spotted body, and a pale buff patch near the black rear end",
        "Female: mottled brown, told from female Green-winged Teal by slightly larger size and a more prominent pale patch at the bill base",
        "Both sexes show a powder-blue forewing patch in flight, separated from a green speculum by a white bar",
        "Small, fast-flying dabbler that often occurs in tight flocks",
        "Among the earliest fall migrants and latest spring migrants through Louisiana"
      ],
      "habitats": [
        "Shallow marshes, flooded agricultural fields, moist-soil impoundments, and pond edges",
        "Common migrant statewide, present chiefly in fall/spring with fewer wintering than Green-winged Teal"
      ],
      "groups": ["waterfowl"],
      "season": "Migrant (spring & fall), some winter",
      "records": 529,
      "months": [42, 42, 117, 173, 21, 1, 2, 9, 35, 52, 26, 44],
      "taxonId": 558433,
      "ebird": "buwtea",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue-winged teal",
        "url": "https://en.wikipedia.org/wiki/Blue-winged_teal",
        "summary": "The blue-winged teal is a species of bird in the duck, goose, and swan family Anatidae. One of the smaller members of the dabbling duck group, it occurs in North America, where it breeds from southern Alaska to Nova Scotia, and south to northern Texas."
      }
    },
    "green_winged_teal": {
      "name": "Green-winged Teal",
      "sci": "Anas crecca",
      "family": "Anatidae",
      "length": "12.5–15.5 in",
      "features": [
        "Male: rich chestnut head with a glossy green ear patch outlined in cream, and a horizontal white side-stripe above the folded wing (not a facial crescent)",
        "Female: mottled brown, very similar to female Blue-winged Teal but slightly smaller and plainer-faced",
        "Bright green speculum bordered with buff/white, lacking the pale-blue forewing patch of Blue-winged Teal",
        "Louisiana's smallest dabbling duck; flies in fast, twisting, tightly bunched flocks",
        "Often feeds in very shallow water or on mudflats, dabbling and upending"
      ],
      "habitats": [
        "Shallow marshes, flooded fields, mudflats, and moist-soil wetlands",
        "Abundant winter resident throughout Louisiana, often in large flocks"
      ],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 172,
      "months": [34, 35, 22, 8, 1, 0, 0, 1, 1, 22, 26, 41],
      "taxonId": 6937,
      "ebird": "gnwtea",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eurasian teal",
        "url": "https://en.wikipedia.org/wiki/Eurasian_teal",
        "summary": "The Eurasian teal, common teal, or Eurasian green-winged teal is a common and widespread duck that breeds in temperate Eurosiberia and migrates south in winter. The Eurasian teal is often called simply the teal due to being the only one of these small dabbling ducks in much of its range."
      }
    },
    "northern_shoveler": {
      "name": "Northern Shoveler",
      "sci": "Spatula clypeata",
      "family": "Anatidae",
      "length": "17.5–20 in",
      "features": [
        "Enormous spoon-shaped (spatulate) bill, unmistakable in any plumage and clearly too large for the head",
        "Male: iridescent green head, white breast, rich chestnut flanks, yellow eye",
        "Female: mottled brown with the same oversized gray-orange bill",
        "Swims with bill often pointed down or skimmed along the surface, straining food through comb-like lamellae",
        "Blue forewing patch and green speculum visible in flight, similar to Blue-winged Teal but bird is larger with the huge bill"
      ],
      "habitats": [
        "Shallow marshes, flooded fields, sewage ponds, and shallow lake edges",
        "Common winter resident across Louisiana, favoring nutrient-rich shallow water"
      ],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 376,
      "months": [66, 79, 54, 19, 2, 0, 0, 0, 4, 34, 69, 86],
      "taxonId": 558438,
      "ebird": "norsho",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern shoveler",
        "url": "https://en.wikipedia.org/wiki/Northern_shoveler",
        "summary": "The northern shoveler, often known simply as the shoveler where other related species do not occur, is a common and widespread duck."
      }
    },
    "gadwall": {
      "name": "Gadwall",
      "sci": "Mareca strepera",
      "family": "Anatidae",
      "length": "18–22 in",
      "features": [
        "Male: subtly patterned gray-brown body with a black rear end (undertail coverts), finely vermiculated gray flanks, and a thin dark bill",
        "Female: mottled brown, very similar to female Mallard but with a thinner orange-sided bill with a dark culmen and a more square head shape",
        "Both sexes show a white speculum patch on the inner wing, often the only bright field mark, flashing white in flight or as a small white square at the rear of the folded wing",
        "Overall the 'plainest' large dabbler, lacking iridescent head color",
        "Steep forehead and fairly angular head shape"
      ],
      "habitats": [
        "Marshes, lakes, ponds, and flooded fields",
        "Common and widespread winter resident throughout Louisiana"
      ],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 219,
      "months": [58, 35, 11, 4, 0, 1, 2, 1, 1, 21, 45, 68],
      "taxonId": 558439,
      "ebird": "gadwal",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Gadwall",
        "url": "https://en.wikipedia.org/wiki/Gadwall",
        "summary": "The gadwall is a common and widespread dabbling duck in the family Anatidae."
      }
    },
    "american_wigeon": {
      "name": "American Wigeon",
      "sci": "Mareca americana",
      "family": "Anatidae",
      "length": "18–23 in",
      "features": [
        "Short, stubby, pale blue-gray bill with a black tip, distinctly smaller than other large dabblers' bills",
        "Male: cream-white forehead and crown stripe, broad iridescent green swath behind the eye, pinkish-brown breast and flanks",
        "Female: gray-brown head contrasting with a warmer brown body, same short stubby bill shape",
        "Large white patch on the forewing (male especially) flashing conspicuously in flight, visible as a white patch at rest above the folded wing",
        "Often grazes on land and steals vegetation pirated from diving ducks and coots"
      ],
      "habitats": ["Marshes, lakes, flooded fields, and grassy pond edges", "Common winter resident across Louisiana"],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 103,
      "months": [20, 15, 8, 3, 0, 0, 0, 0, 0, 20, 29, 22],
      "taxonId": 485176,
      "ebird": "amewig",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American wigeon",
        "url": "https://en.wikipedia.org/wiki/American_wigeon",
        "summary": "The American wigeon, also known as the baldpate, is a species of dabbling duck found in North America. Formerly assigned to Anas, this species is classified with the other wigeons in the dabbling duck genus Mareca. It is the New World counterpart of the Eurasian wigeon."
      }
    },
    "ring_necked_duck": {
      "name": "Ring-necked Duck",
      "sci": "Aythya collaris",
      "family": "Anatidae",
      "length": "14–18 in",
      "features": [
        "Peaked, angular head shape with a distinct point at the back of the crown, unlike the rounded heads of dabblers",
        "Gray bill crossed by a bold white ring near the black tip, plus a thin white ring at the base",
        "Male: black head, back, and breast with pale gray flanks and a white wedge in front of the wing at the waterline; faint chestnut collar (source of the name) is rarely visible in the field",
        "Female: brown overall with a pale eye-ring and thin eye-line, peaked head shape diagnostic",
        "A diving duck — feeds by diving completely underwater, not tipping up"
      ],
      "habitats": [
        "Wooded ponds, flooded timber, borrow pits, and quiet lake coves",
        "Common winter resident throughout Louisiana, often in small flocks on wooded wetlands"
      ],
      "note": "The bill ring is far more reliable in the field than the faint chestnut neck ring the name references.",
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 345,
      "months": [101, 54, 27, 11, 1, 4, 1, 2, 1, 8, 62, 88],
      "taxonId": 7044,
      "ebird": "rinduc",
      "status": {"iucn": "LC", "louisiana": "S5N"},
      "wiki": {
        "title": "Ring-necked duck",
        "url": "https://en.wikipedia.org/wiki/Ring-necked_duck",
        "summary": "The ring-necked duck is a diving duck from North America commonly found in freshwater ponds and lakes. The scientific name is derived from Greek aithuia, an unidentified seabird mentioned by authors including Hesychius and Aristotle, and Latin collaris, \"of the neck\" from collum, \"neck\"."
      }
    },
    "hooded_merganser": {
      "name": "Hooded Merganser",
      "sci": "Lophodytes cucullatus",
      "family": "Anatidae",
      "length": "16–19 in",
      "features": [
        "Male: large fan-shaped white crest bordered in black, which can be raised into a full circular fan or flattened; black body with chestnut flanks and two black bars in front of the wing",
        "Female: overall gray-brown with a shaggy cinnamon-tinged crest",
        "Thin, dark, spike-like bill lined with fine serrations for gripping fish and aquatic insects",
        "Small compact diving duck, often in pairs or small groups on wooded water",
        "Bright yellow eye in males"
      ],
      "habitats": [
        "Wooded swamps, beaver ponds, sloughs, and quiet backwaters with cover",
        "Fairly common winter resident in forested wetlands across Louisiana; a few pairs breed in tree cavities"
      ],
      "groups": ["waterfowl"],
      "season": "Winter resident, some year-round",
      "records": 206,
      "months": [42, 14, 7, 11, 12, 6, 2, 1, 1, 3, 59, 57],
      "taxonId": 7109,
      "ebird": "hoomer",
      "status": {"louisiana": "S2S3B,S4N", "iucn": "LC"},
      "wiki": {
        "title": "Hooded merganser",
        "url": "https://en.wikipedia.org/wiki/Hooded_merganser",
        "summary": "The hooded merganser is a species of fish-eating duck in the subfamily Anatinae. It is the only extant species in the genus Lophodytes. The genus name derives from Greek: lophos meaning 'crest', and dutēs meaning 'diver'."
      }
    },
    "canada_goose": {
      "name": "Canada Goose",
      "sci": "Branta canadensis",
      "family": "Anatidae",
      "length": "30–43 in",
      "features": [
        "Black head and neck sharply set off by a bold white chinstrap patch running under the chin",
        "Brownish-gray body, paler breast, black legs and bill",
        "Long neck typically held erect; large-bodied goose that grazes on land",
        "Flies in V-formation with deep, slow wingbeats; loud honking call",
        "Highly variable in size across subspecies, but chinstrap pattern is constant"
      ],
      "habitats": [
        "Lakes, ponds, marshes, agricultural fields, and urban parks",
        "Uncommon to locally common winter resident in Louisiana; numbers much lower here than in northern/midwestern wintering areas"
      ],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 1566,
      "months": [89, 135, 255, 472, 205, 35, 56, 49, 59, 88, 109, 67],
      "taxonId": 7089,
      "ebird": "cangoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Canada goose",
        "url": "https://en.wikipedia.org/wiki/Canada_goose",
        "summary": "The Canada goose is a large species of goose with a black head and neck, white cheeks, white under its chin, and a brown body. It is native to the Arctic and temperate regions of North America, and it is occasionally found during migration across the Atlantic in northern Europe."
      }
    },
    "snow_goose": {
      "name": "Snow Goose",
      "sci": "Anser caerulescens",
      "family": "Anatidae",
      "length": "25–31 in",
      "features": [
        "White-morph: entirely white body with black primary (wingtip) feathers, visible in flight",
        "Blue-morph ('Blue Goose'): slate-gray-blue body with a white head and neck",
        "Pink bill with a dark 'grinning patch' (serrated black margin along the bill edge) in both morphs",
        "Pink legs and feet; often stained rusty-orange on the head from feeding in iron-rich mud",
        "Forms enormous, dense flocks, often thousands of birds, with loud constant high-pitched calling"
      ],
      "habitats": [
        "Coastal marshes, prairies, flooded rice fields, and agricultural fields of southwest Louisiana",
        "Abundant winter resident, especially in the coastal prairie/marsh region"
      ],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 298,
      "months": [85, 40, 23, 10, 0, 1, 0, 0, 0, 10, 49, 88],
      "taxonId": 558426,
      "ebird": "snogoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Snow goose",
        "url": "https://en.wikipedia.org/wiki/Snow_goose",
        "summary": "The snow goose is a species of goose native to North America. Both white and dark morphs exist, the latter often known as blue goose. Its name derives from the typically white plumage. The species was previously placed in the genus Chen, but is now typically included in the \"gray goose\" genus Anser."
      }
    },
    "black_bellied_whistling_duck": {
      "name": "Black-bellied Whistling-Duck",
      "sci": "Dendrocygna autumnalis",
      "family": "Anatidae",
      "length": "19–22 in",
      "features": [
        "Long pink bill and pink legs",
        "Chestnut body with black belly",
        "Gray face with white eye-ring",
        "Bold white wing patch visible in flight",
        "Upright, long-necked, goose-like posture"
      ],
      "habitats": [
        "Ponds, marshes, and flooded fields",
        "Urban ponds and golf courses in south Louisiana",
        "Often perches in trees"
      ],
      "note": "Increasingly common and expanding in south Louisiana; often confused only with Fulvous Whistling-Duck, which lacks the pink bill/legs and white wing patch.",
      "groups": ["waterfowl"],
      "season": "Year-round resident",
      "records": 2945,
      "months": [171, 172, 287, 508, 399, 258, 257, 244, 185, 326, 204, 205],
      "taxonId": 6893,
      "ebird": "bbwduc",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Black-bellied whistling duck",
        "url": "https://en.wikipedia.org/wiki/Black-bellied_whistling_duck",
        "summary": "The black-bellied whistling duck or black-bellied tree duck, is a whistling duck that before 2000 bred mainly from the southernmost United States to south-central South America. It can be found year-round in much of the United States. It has been recorded in every eastern state and adjacent Canadian province."
      }
    },
    "fulvous_whistling_duck": {
      "name": "Fulvous Whistling-Duck",
      "sci": "Dendrocygna bicolor",
      "family": "Anatidae",
      "length": "18–21 in",
      "features": [
        "Tawny-cinnamon body overall",
        "Dark back with pale streaking on flanks",
        "Blackish bill and legs",
        "Whistles in flight",
        "Long neck, upright goose-like posture"
      ],
      "habitats": ["Rice fields", "Freshwater marshes and shallow wetlands"],
      "note": "Less common than Black-bellied Whistling-Duck; lacks pink bill/legs and white wing patch.",
      "groups": ["waterfowl"],
      "season": "Year-round resident",
      "records": 201,
      "months": [19, 22, 20, 45, 13, 12, 15, 9, 2, 18, 11, 22],
      "taxonId": 6899,
      "ebird": "fuwduc",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Fulvous whistling duck",
        "url": "https://en.wikipedia.org/wiki/Fulvous_whistling_duck",
        "summary": "The fulvous whistling duck or fulvous tree duck is a species of whistling duck that breeds across the world's tropical regions in much of Mexico and South America, the West Indies, the southern United States, sub-Saharan Africa and the Indian subcontinent."
      }
    },
    "greater_white_fronted_goose": {
      "name": "Greater White-fronted Goose",
      "sci": "Anser albifrons",
      "family": "Anatidae",
      "length": "27–31 in",
      "features": [
        "Grayish-brown body",
        "White patch encircling base of pink bill",
        "Black speckled patches on belly (\"specklebelly\")",
        "Orange legs",
        "Travels in flocks, often with other geese"
      ],
      "habitats": ["Rice fields and agricultural fields in southwest Louisiana", "Marshes and prairies"],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 182,
      "months": [42, 29, 5, 4, 1, 0, 0, 0, 0, 35, 41, 34],
      "taxonId": 7019,
      "ebird": "gwfgoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Greater white-fronted goose",
        "url": "https://en.wikipedia.org/wiki/Greater_white-fronted_goose",
        "summary": "The greater white-fronted goose is a species of goose, closely related to the smaller lesser white-fronted goose. The greater white-fronted goose is migratory, breeding in northern Canada, Alaska, Greenland, and Russia, and winters farther south in North America, Europe, and Asia."
      }
    },
    "ross_goose": {
      "name": "Ross's Goose",
      "sci": "Anser rossii",
      "family": "Anatidae",
      "length": "22–25 in",
      "features": [
        "Small, all-white goose with black wingtips",
        "Stubby, triangular bill",
        "Lacks the obvious black \"grinning patch\" of Snow Goose",
        "Rounder head than Snow Goose",
        "Often mixed into large Snow Goose flocks"
      ],
      "habitats": ["Rice fields and agricultural fields", "Marshes and prairies alongside Snow Geese"],
      "note": "Requires careful bill comparison with the larger, more common Snow Goose, which has a longer bill with a black grinning patch.",
      "groups": ["waterfowl", "rare"],
      "season": "Winter resident",
      "records": 57,
      "months": [18, 11, 2, 0, 0, 0, 1, 3, 2, 1, 8, 17],
      "taxonId": 558427,
      "ebird": "rosgoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ross's goose",
        "url": "https://en.wikipedia.org/wiki/Ross's_goose",
        "summary": "Ross's goose is a white goose with black wingtips and a relatively short neck. It is the smallest of the three white geese that breed in North America. It is similar in appearance to a white-phase snow goose, but about 40% smaller."
      }
    },
    "redhead": {
      "name": "Redhead",
      "sci": "Aythya americana",
      "family": "Anatidae",
      "length": "18–22 in",
      "features": [
        "Rounded rusty-red head",
        "Gray body with black breast",
        "Bluish bill with a black tip",
        "Smooth rounded head shape (no peak)",
        "Dives for aquatic vegetation on open water"
      ],
      "habitats": ["Lakes, bays, and open freshwater or brackish water"],
      "note": "Compare to Canvasback (sloped wedge-shaped forehead/bill profile, pale back) and Lesser Scaup (peaked head, grayish-barred back).",
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 69,
      "months": [9, 9, 7, 1, 0, 0, 0, 0, 1, 5, 26, 23],
      "taxonId": 7056,
      "ebird": "redhea",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Redhead (bird)",
        "url": "https://en.wikipedia.org/wiki/Redhead_(bird)",
        "summary": "The redhead is a medium-sized diving duck. Its scientific name is derived from Greek aithuia, an unidentified seabird mentioned by authors including Hesychius and Aristotle, and Latin americana, of America."
      }
    },
    "canvasback": {
      "name": "Canvasback",
      "sci": "Aythya valisineria",
      "family": "Anatidae",
      "length": "19–22 in",
      "features": [
        "Sloping forehead and bill form one straight wedge-shaped line",
        "Rusty-red head and neck",
        "Black breast",
        "Very pale, whitish-gray back",
        "Red eye in males"
      ],
      "habitats": ["Large lakes, bays, and open water"],
      "note": "Unique wedge-shaped head/bill profile separates it from the round-headed Redhead.",
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 97,
      "months": [29, 19, 7, 1, 0, 0, 0, 1, 0, 1, 16, 28],
      "taxonId": 7057,
      "ebird": "canvas",
      "status": {"louisiana": "S4N", "iucn": "LC"},
      "wiki": {
        "title": "Canvasback",
        "url": "https://en.wikipedia.org/wiki/Canvasback",
        "summary": "The canvasback is a species of diving duck, the largest found in North America."
      }
    },
    "lesser_scaup": {
      "name": "Lesser Scaup",
      "sci": "Aythya affinis",
      "family": "Anatidae",
      "length": "15–18 in",
      "features": [
        "Peaked head shape",
        "Blue-gray bill (\"bluebill\")",
        "Purplish-glossed dark head in males",
        "Grayish-barred back (not white)",
        "Compact black-and-white pattern"
      ],
      "habitats": ["Lakes, bays, and open freshwater or brackish water"],
      "note": "Purplish head gloss and grayish back barring distinguish it from the much rarer Greater Scaup, which shows greenish head gloss and whiter back.",
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 451,
      "months": [134, 87, 49, 33, 4, 4, 1, 2, 0, 5, 47, 101],
      "taxonId": 7054,
      "ebird": "lessca",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Lesser scaup",
        "url": "https://en.wikipedia.org/wiki/Lesser_scaup",
        "summary": "The lesser scaup is a small North American diving duck that migrates south as far as Central America in winter. It is colloquially known as the little bluebill or broadbill because of its distinctive blue bill."
      }
    },
    "bufflehead": {
      "name": "Bufflehead",
      "sci": "Bucephala albeola",
      "family": "Anatidae",
      "length": "13–16 in",
      "features": [
        "Smallest diving duck in North America",
        "Male: large white patch wrapping around back of head",
        "Iridescent black-green head in males",
        "Female: dusky gray-brown with small white cheek patch",
        "Compact, large-headed shape"
      ],
      "habitats": ["Lakes, ponds, and sheltered coastal water"],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 205,
      "months": [60, 27, 11, 1, 0, 0, 0, 0, 0, 0, 34, 88],
      "taxonId": 6993,
      "ebird": "buffle",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Bufflehead",
        "url": "https://en.wikipedia.org/wiki/Bufflehead",
        "summary": "The bufflehead is a small sea duck of the genus Bucephala, the goldeneyes. It breeds in Alaska and Canada and migrates in winter to southern North America. This species was first described by Carl Linnaeus in his landmark 1758 10th edition of Systema Naturae as Anas albeola."
      }
    },
    "ruddy_duck": {
      "name": "Ruddy Duck",
      "sci": "Oxyura jamaicensis",
      "family": "Anatidae",
      "length": "14–16 in",
      "features": [
        "Small stiff-tailed diving duck",
        "Breeding male: chestnut-red body with bright blue bill",
        "White cheek patch contrasting with dark cap",
        "Often holds stiff tail cocked upward",
        "Winter birds dull grayish-brown"
      ],
      "habitats": ["Lakes, ponds, and marshes with open water"],
      "note": "Most Louisiana birds are seen in dull winter plumage without the bright blue bill of breeding males.",
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 158,
      "months": [30, 23, 14, 1, 0, 1, 0, 0, 0, 9, 55, 68],
      "taxonId": 850859,
      "ebird": "rudduc",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ruddy duck",
        "url": "https://en.wikipedia.org/wiki/Ruddy_duck",
        "summary": "The ruddy duck is a species of duck, one of six extant species of stiff-tailed duck. In the 1940s, the ruddy duck was introduced to the United Kingdom, where it established a population."
      }
    },
    "red_breasted_merganser": {
      "name": "Red-breasted Merganser",
      "sci": "Mergus serrator",
      "family": "Anatidae",
      "length": "20–25 in",
      "features": [
        "Thin, spiky, serrated (sawbill) bill",
        "Shaggy, double-pointed crest",
        "Male: dark green head and rusty streaked breast band",
        "Larger and slimmer than other diving ducks in this group",
        "Found on open water, often coastal"
      ],
      "habitats": ["Coastal waters, large lakes, and open bays in winter"],
      "note": "Compare to Hooded Merganser, which has a fan-shaped crest and prefers wooded ponds/swamps rather than open coastal water.",
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 98,
      "months": [18, 9, 18, 13, 4, 0, 0, 1, 0, 0, 22, 22],
      "taxonId": 6996,
      "ebird": "rebmer",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red-breasted merganser",
        "url": "https://en.wikipedia.org/wiki/Red-breasted_merganser",
        "summary": "The red-breasted merganser is a duck species that is native to much of the temperate to subarctic Northern Hemisphere. The red breast that gives the species its common name is only displayed by males in breeding plumage."
      }
    },
    "northern_pintail": {
      "name": "Northern Pintail",
      "sci": "Anas acuta",
      "family": "Anatidae",
      "length": "20–30 in",
      "features": [
        "Slender, elegant duck shape with a long thin neck",
        "Male: chocolate-brown head with white stripe running up neck into white breast",
        "Long, pointed black central tail feathers",
        "Male body finely vermiculated gray; female mottled brown with pointed tail",
        "Grayish bill, more pointed tail than other female dabblers"
      ],
      "habitats": [
        "Flooded rice fields and agricultural wetlands",
        "Freshwater marshes and shallow impoundments",
        "Coastal marshes and ponds"
      ],
      "groups": ["waterfowl"],
      "season": "Winter resident",
      "records": 119,
      "months": [37, 19, 4, 0, 0, 0, 0, 0, 4, 19, 24, 25],
      "taxonId": 6933,
      "ebird": "norpin",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern pintail",
        "url": "https://en.wikipedia.org/wiki/Northern_pintail",
        "summary": "The pintail or northern pintail is a duck species with wide geographic distribution that breeds in the northern areas of Europe and across the Palearctic and North America. It is migratory and winters south of its breeding range as far as the equator."
      }
    }
  },
  "key": {
    "root": {
      "q": "Is the bird a goose, whistling-duck, or one of the larger dabbling ducks (Wood Duck, Mallard, Mottled Duck, Gadwall, Wigeon, Pintail), or is it a teal, shoveler, diving duck, or merganser?",
      "tip": "This splits the geese, whistling-ducks, and larger dabblers from the teal, shovelers, diving ducks, and mergansers.",
      "choices": [
        {"text": "Goose, whistling-duck, or one of the larger dabbling ducks (Wood Duck, Mallard, Mottled Duck, Gadwall, Wigeon, Pintail)", "next": "wf1_root", "photo": "black_bellied_whistling_duck"},
        {"text": "Teal, shoveler, diving duck (scaup, ring-necked, redhead, canvasback, bufflehead, ruddy), or merganser", "next": "wf2_root", "photo": "hooded_merganser"}
      ]
    },
    "wf1_root": {
      "q": "Is the bird a goose or whistling-duck (long-necked, upright, goose-like posture) or a typical dabbling duck?",
      "tip": "Whistling-ducks and geese hold an upright, long-necked, goose-like posture and often graze; dabbling ducks have a lower, horizontal duck-shaped body",
      "choices": [
        {"text": "Upright, long-necked, goose-like posture (whistling-duck or true goose)", "next": "wf1_gooselike", "photo": "black_bellied_whistling_duck"},
        {"text": "Horizontal duck-shaped body, classic dabbler", "next": "wf1_dabbler", "photo": "mallard"}
      ]
    },
    "wf1_gooselike": {
      "q": "Does it have a long pink or gray/dark small bill with whistling-duck body shape, or a larger goose bill/body?",
      "tip": "Whistling-ducks are smaller with pink or blackish bills and no white head/chinstrap patterns; true geese are larger-bodied with distinct head/face patterns",
      "choices": [
        {"text": "Whistling-duck: chestnut or tawny body, pink or blackish bill/legs, whistles in flight", "next": "wf1_whistling", "photo": "fulvous_whistling_duck"},
        {"text": "True goose: larger body, white/gray plumage or black head/neck with distinct face pattern", "next": "wf1_goose", "photo": "snow_goose"}
      ]
    },
    "wf1_whistling": {
      "q": "Does it have a pink bill, pink legs, and a bold white wing patch, or a blackish bill/legs with no white wing patch?",
      "tip": "Black-bellied Whistling-Duck has pink bill/legs and white wing patch; Fulvous Whistling-Duck lacks these, showing tawny-cinnamon body with pale flank streaking",
      "choices": [
        {"text": "Pink bill and legs, chestnut body with black belly, bold white wing patch in flight", "species": "black_bellied_whistling_duck", "photo": "black_bellied_whistling_duck"},
        {"text": "Blackish bill and legs, tawny-cinnamon body, dark back with pale flank streaking", "species": "fulvous_whistling_duck", "photo": "fulvous_whistling_duck"}
      ]
    },
    "wf1_goose": {
      "q": "Is the body mostly white or blue-gray (Snow/Ross's type), or brownish-gray/black (Canada/White-fronted type)?",
      "tip": "Snow and Ross's Geese are white-morph (or blue-morph) with black wingtips; Canada and Greater White-fronted Geese are brownish-gray bodied",
      "choices": [
        {"text": "White (or blue-morph) body with black wingtips", "next": "wf1_whitegoose", "photo": "snow_goose"},
        {"text": "Brownish-gray body", "next": "wf1_browngoose", "photo": "canada_goose"}
      ]
    },
    "wf1_whitegoose": {
      "q": "Does the bill show an obvious black 'grinning patch' (serrated dark margin) and larger size, or a small stubby triangular bill lacking the grinning patch?",
      "tip": "Snow Goose has a pink bill with a dark grinning patch; Ross's Goose has a stubby triangular bill without an obvious grinning patch and a rounder head",
      "choices": [
        {"text": "Pink bill with dark grinning patch, larger body", "species": "snow_goose", "photo": "snow_goose"},
        {"text": "Small stubby triangular bill, no obvious grinning patch, rounder head", "species": "ross_goose", "photo": "ross_goose"}
      ]
    },
    "wf1_browngoose": {
      "q": "Does it have a black head/neck with a bold white chinstrap patch, or a grayish-brown head with a white patch encircling the base of the bill and black speckling on the belly?",
      "tip": "Canada Goose shows a black head/neck with white chinstrap; Greater White-fronted Goose ('specklebelly') shows white feathering around the pink bill base and black speckled belly patches",
      "choices": [
        {"text": "Black head and neck with bold white chinstrap patch", "species": "canada_goose", "photo": "canada_goose"},
        {"text": "Grayish-brown head, white patch around bill base, black speckled belly, orange legs", "species": "greater_white_fronted_goose", "photo": "greater_white_fronted_goose"}
      ]
    },
    "wf1_dabbler": {
      "q": "Does the male/female show strong iridescent head coloring and bold facial pattern (Wood Duck/Mallard type), or a plainer, more subdued head pattern (Gadwall/Wigeon/Pintail/Mottled Duck type)?",
      "tip": "Wood Duck and Mallard both show bold, colorful, well-marked heads (male iridescent, female with strong facial markings); the other dabblers here are plainer-headed",
      "choices": [
        {"text": "Bold, strongly patterned/iridescent head", "next": "wf1_boldhead", "photo": "mallard"},
        {"text": "Plainer, more subdued head pattern", "next": "wf1_plainhead", "photo": "american_wigeon"}
      ]
    },
    "wf1_boldhead": {
      "q": "Does it have a boxy crested head with a large white teardrop eye-ring (female) or ornate green/purple crest (male), or a rounded green head with white neck ring and curled black tail feathers (male) / dark eye-line through pale face (female)?",
      "tip": "Wood Duck has a crested, boxy head profile and long square tail; Mallard has a rounded iridescent green head (male) with white neck ring, or a dark eye-line through a pale buffy face (female)",
      "choices": [
        {"text": "Crested, boxy head profile, long square-ish tail, large white teardrop eye-ring (female) or iridescent green/purple crest (male)", "species": "wood_duck", "photo": "wood_duck"},
        {"text": "Rounded head, white neck ring and curled black tail feathers (male) or dark eye-line through pale buffy face (female)", "species": "mallard", "photo": "mallard"}
      ]
    },
    "wf1_plainhead": {
      "q": "Is the bill short and stubby, pale blue-gray with a black tip (American Wigeon), or a longer bill shape typical of Gadwall/Mottled Duck/Pintail?",
      "tip": "American Wigeon has a distinctively short, stubby, pale blue-gray bill with a black tip, unlike the longer bills of Gadwall, Mottled Duck, and Northern Pintail",
      "choices": [
        {"text": "Short, stubby, pale blue-gray bill with black tip; white forewing patch", "species": "american_wigeon", "photo": "american_wigeon"},
        {"text": "Longer bill shape, no stubby pale blue-gray bill", "next": "wf1_longbill", "photo": "northern_pintail"}
      ]
    },
    "wf1_longbill": {
      "q": "Does the tail show long, pointed black central tail feathers with a slender, elegant neck (Northern Pintail), or a shorter, non-pointed tail typical of Gadwall/Mottled Duck?",
      "tip": "Northern Pintail is unmistakable with its long, pointed black central tail feathers and slender long-necked shape, unlike the shorter tails of Gadwall and Mottled Duck",
      "choices": [
        {"text": "Long, pointed black central tail feathers, slender elegant long neck", "species": "northern_pintail", "photo": "northern_pintail"},
        {"text": "Shorter tail, no elongated points, stockier body", "next": "wf1_gadwallvsmottled", "photo": "gadwall"}
      ]
    },
    "wf1_gadwallvsmottled": {
      "q": "Does it show a white speculum patch on the inner wing with a thin dark bill and steep, angular forehead (Gadwall), or a uniformly dark mottled brown body with a plain unmarked buffy face and little to no white in tail/speculum (Mottled Duck)?",
      "tip": "Gadwall shows a bright white speculum patch and steep angular head shape; Mottled Duck is darker and more uniform overall with a plain buffy face lacking bold markings and reduced white in the tail/speculum",
      "choices": [
        {"text": "White speculum patch on inner wing, thin dark bill, steep angular forehead, plainest large dabbler", "species": "gadwall", "photo": "gadwall"},
        {"text": "Uniformly dark mottled brown body, plain unmarked buffy face, little to no white in outer tail feathers/speculum", "species": "mottled_duck", "photo": "mottled_duck"}
      ]
    },
    "wf2_root": {
      "q": "Does the bird have a thin, spiky, serrated (sawbill) bill for gripping fish?",
      "tip": "Mergansers have narrow spike-like bills, unlike the flat or spatulate bills of other ducks",
      "choices": [
        {"text": "Thin spiky serrated sawbill", "next": "wf2_merg", "photo": "hooded_merganser"},
        {"text": "Bill is flat/spatulate or broad, not spiky", "next": "wf2_bigsplit", "photo": "northern_shoveler"}
      ]
    },
    "wf2_merg": {
      "q": "Does the male have a large white fan-shaped crest, and does the bird favor wooded swamps/ponds?",
      "tip": "Hooded Merganser has a bold white-and-black fan crest and prefers wooded backwaters; Red-breasted Merganser has a shaggy double-pointed crest and favors open coastal water",
      "choices": [
        {"text": "Fan-shaped white crest; wooded swamps/ponds", "species": "hooded_merganser", "photo": "hooded_merganser"},
        {"text": "Shaggy double-pointed crest; open coastal water/large lakes", "species": "red_breasted_merganser", "photo": "red_breasted_merganser"}
      ]
    },
    "wf2_bigsplit": {
      "q": "Is the bill enormous and spoon-shaped (spatulate), clearly too large for the head?",
      "tip": "Northern Shoveler's oversized spatulate bill is unmistakable in any plumage",
      "choices": [
        {"text": "Huge spoon-shaped bill", "species": "northern_shoveler", "photo": "northern_shoveler"},
        {"text": "Bill not oversized/spoon-shaped", "next": "wf2_smallvbig", "photo": "blue_winged_teal"}
      ]
    },
    "wf2_smallvbig": {
      "q": "Is this a small dabbling teal (roughly 12.5-16 in) that dabbles/upends in shallow marsh, or a larger diving duck that dives completely underwater on open water?",
      "tip": "Teal are Louisiana's smallest dabblers and feed at the surface; the Aythya divers and stiff-tailed/compact divers submerge fully to feed",
      "choices": [
        {"text": "Small teal, dabbles at surface in shallow marsh", "next": "wf2_teal", "photo": "blue_winged_teal"},
        {"text": "Larger diving duck, dives underwater", "next": "wf2_divers", "photo": "redhead"}
      ]
    },
    "wf2_teal": {
      "q": "Does the male show a bold white facial crescent in front of the eye and a powder-blue forewing patch, or a chestnut head with a green ear patch and a white horizontal side-stripe?",
      "tip": "Blue-winged Teal shows a white facial crescent and blue forewing patch; Green-winged Teal shows a chestnut-and-green head with a white side-stripe (no facial crescent, no blue forewing)",
      "choices": [
        {"text": "White facial crescent, blue forewing patch, common spring/fall migrant", "species": "blue_winged_teal", "photo": "blue_winged_teal"},
        {"text": "Chestnut head with green ear patch, white side-stripe, abundant winter resident", "species": "green_winged_teal", "photo": "green_winged_teal"}
      ]
    },
    "wf2_divers": {
      "q": "Is this a very small, compact diver (13-16 in, large white head patch or stiff cocked tail), or a larger Aythya-type diver (14-22 in) with a plain rounded/peaked/wedge head profile?",
      "tip": "Bufflehead and Ruddy Duck are notably small and distinctively patterned; Ring-necked Duck, Redhead, Canvasback, and Lesser Scaup are the larger 'bay duck' group",
      "choices": [
        {"text": "Very small, distinctive compact diver", "next": "wf2_smalldivers", "photo": "bufflehead"},
        {"text": "Larger Aythya bay-duck type", "next": "wf2_aythya", "photo": "redhead"}
      ]
    },
    "wf2_smalldivers": {
      "q": "Does the male have a large white patch wrapping around the back of an iridescent black-green head, or a chestnut-red body with a bright blue bill and a stiff tail often cocked upward?",
      "tip": "Bufflehead is North America's smallest diving duck with a big white head patch; Ruddy Duck has a stiff, often upcocked tail and (in breeding males) a sky-blue bill",
      "choices": [
        {"text": "White head patch, iridescent black-green head, smallest diving duck", "species": "bufflehead", "photo": "bufflehead"},
        {"text": "Chestnut body, blue bill, stiff cocked tail", "species": "ruddy_duck", "photo": "ruddy_duck"}
      ]
    },
    "wf2_aythya": {
      "q": "Does the bird have a peaked or angular head shape with a point at the back of the crown, or a smoothly rounded/sloped head profile?",
      "tip": "Ring-necked Duck and Lesser Scaup show peaked crowns; Redhead has a smooth round head and Canvasback has a sloping wedge profile",
      "choices": [
        {"text": "Peaked/angular crown", "next": "wf2_peaked", "photo": "ring_necked_duck"},
        {"text": "Smooth rounded or sloped wedge head", "next": "wf2_roundwedge", "photo": "redhead"}
      ]
    },
    "wf2_peaked": {
      "q": "Does the bill show a bold white ring near the black tip (plus a thin white ring at the base), and does the bird favor wooded ponds/flooded timber, or is the bill plain blue-gray and the back grayish-barred (not white)?",
      "tip": "Ring-necked Duck has a distinctive white-ringed bill and prefers wooded/timbered wetlands; Lesser Scaup has a plain blue-gray 'bluebill' and a grayish-barred back, favoring open lakes/bays",
      "choices": [
        {"text": "White-ringed bill, peaked head, wooded ponds/flooded timber", "species": "ring_necked_duck", "photo": "ring_necked_duck"},
        {"text": "Plain blue-gray bill, grayish-barred back, open lakes/bays", "species": "lesser_scaup", "photo": "lesser_scaup"}
      ]
    },
    "wf2_roundwedge": {
      "q": "Does the forehead slope in one straight wedge-shaped line into the bill with a very pale whitish-gray back, or is the head smoothly rounded (no peak, no wedge) with a gray body and bluish black-tipped bill?",
      "tip": "Canvasback shows a unique sloping wedge-shaped head/bill profile and pale back; Redhead has a smoothly rounded head, gray body, and blue bill with a black tip",
      "choices": [
        {"text": "Sloping wedge head/bill, pale whitish-gray back", "species": "canvasback", "photo": "canvasback"},
        {"text": "Smoothly rounded head, gray body, blue black-tipped bill", "species": "redhead", "photo": "redhead"}
      ]
    }
  }
};
