/* Velvet Ants of Louisiana: the dataset LouisianaVelvetAntIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaVelvetAntIdentificationKey",
  "pageTitle": "Louisiana Velvet Ant Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 13 species of Louisiana velvet ants (Mutillidae), with identifying features, habitats, host records, and iNaturalist data.",
  "title": "Velvet Ants of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any velvet ant you encounter",
  "tabLabel": "Key Out a Velvet Ant",
  "introTitle": "Identify Your Velvet Ant",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 13 velvet ants (family Mutillidae) recorded in Louisiana, from the large, unmistakable Eastern Velvet Ant (\"cow killer\") down to several small, easily-confused Dasymutilla, Pseudomethoca, and Timulla species. Velvet ants are actually solitary wasps, not true ants — the wingless, ant-mimicking females pictured throughout this key are the form most people encounter running across open ground; males are fully winged, look like an entirely different insect, and cannot sting.",
  "introNote": "Handle with care: female velvet ants deliver one of the most painful defensive stings of any North American insect, though they are not aggressive and sting only when handled, stepped on, or squeezed. Several genera here — especially the three black-and-white banded Timulla and the plain rust-colored Dasymutilla trio (Bear, Scarlet, and Two-spotted Velvet Ants) — are genuinely difficult to separate from a photo alone and are sometimes only confirmed by an expert.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Dasymutilla", "group": "dasymutilla"},
    {"label": "Pseudomethoca", "group": "pseudomethoca"},
    {"label": "Timulla", "group": "timulla"},
    {"label": "Sphaeropthalma", "group": "sphaeropthalma"}
  ],
  "againLabel": "Key Another Velvet Ant",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers regularly recorded Louisiana species · Velvet ants are wasps, not ants — the sexes look completely different, and females sting defensively only when handled",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 48511, "placeId": 27},
  "resources": ["bugguide", "bugguidela"],
  "card": {
    "title": "Velvet Ants",
    "description": "From the large, unmistakable Eastern Velvet Ant (&lsquo;cow killer&rsquo;) to several easily-confused look-alikes, identify 13 of Louisiana&rsquo;s velvet ants (Mutillidae) &mdash; wasps, not true ants.",
    "cover": "occidentalis"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "occidentalis": {
      "name": "Eastern Velvet Ant",
      "sci": "Dasymutilla occidentalis",
      "family": "Mutillidae",
      "length": "17–25 mm (0.7–1 in) — the largest velvet ant in the eastern U.S.",
      "features": [
        "Black head and legs; a dense patch of bright orange-red hair covers the thorax",
        "Abdomen mostly covered in the same bright orange-red hair, but black at its base and again at the very tip",
        "Wingless female runs fast and erratically across open ground in full sun",
        "Produces an audible squeak (stridulation) when picked up or disturbed",
        "Winged males are all black with smoky wings, cannot sting, and look nothing like the female"
      ],
      "habitats": ["Open sandy or disturbed ground", "Lawns, roadsides, and old fields", "Sunny trails and driveways"],
      "note": "Known as the ‘cow killer’ for a sting painful enough that folklore claimed it could kill a cow — it can’t, but the burning pain from this species is rated among the most intense of any U.S. insect sting and can last 30 minutes or more. It is purely a defensive sting; females don’t attack unless handled or stepped on. Females are thought to parasitize the underground nests of cicada killer wasps and other large ground-nesting wasps.",
      "groups": ["dasymutilla"],
      "records": 642,
      "months": [0, 0, 1, 7, 15, 68, 207, 171, 144, 70, 9, 0],
      "taxonId": 117221,
      "bugguide": "13126",
      "wiki": {
        "title": "Dasymutilla occidentalis",
        "url": "https://en.wikipedia.org/wiki/Dasymutilla_occidentalis",
        "summary": "Dasymutilla occidentalis is a species of parasitoid wasp native to the eastern United States. Adults are mostly seen in the summer months. It is the largest of the velvet ant species in the eastern United States, attaining an approximate length of 1.9 cm."
      }
    },
    "quadriguttata": {
      "name": "Four-spotted Velvet Ant",
      "sci": "Dasymutilla quadriguttata",
      "family": "Mutillidae",
      "length": "6–13 mm (0.25–0.5 in)",
      "features": [
        "Bright orange-red hair covers the head and thorax",
        "Abdomen is black with two pairs of pale white to yellow-orange hair spots — four spots total, though they can be faint",
        "Much smaller than the Eastern Velvet Ant, and lacks its solid red abdomen",
        "Found running over bare sand rather than lawns or leaf litter"
      ],
      "habitats": ["Open sandy soil", "Sand bars and riverside sand deposits", "Dry open ground"],
      "note": "May be a Müllerian mimic of a red-and-black checkered beetle (Enoclerus ichneumoneus) that shares its warning colors. Winged males show the same red-and-black scheme with reduced spotting.",
      "groups": ["dasymutilla"],
      "records": 66,
      "months": [0, 0, 0, 3, 10, 15, 15, 14, 5, 4, 4, 0],
      "taxonId": 322978,
      "bugguide": "35454",
      "wiki": {
        "title": "Dasymutilla quadriguttata",
        "url": "https://en.wikipedia.org/wiki/Dasymutilla_quadriguttata",
        "summary": "Dasymutilla quadriguttata is a species of wasp in the family Mutillidae."
      }
    },
    "pensylvanica": {
      "name": "Glossy Velvet Ant",
      "sci": "Sphaeropthalma pensylvanica",
      "family": "Mutillidae",
      "length": "9–14 mm (0.35–0.55 in) female; winged males can appear larger due to their wingspan",
      "features": [
        "Head and thorax covered in dense reddish-orange hair over a glossier, less densely-furred cuticle than most other velvet ants here",
        "Abdomen reddish-orange near the base, shading to dark blackish-brown toward the tip, with a thin pale hair fringe at the base",
        "Wingless females are rarely photographed and may be more active at dusk or after dark",
        "Winged males look like an ordinary wasp and are seen far more often, commonly visiting flowers or resting on foliage in full sun"
      ],
      "habitats": ["Open sandy sites", "Woodland edges and clearings", "Coastal plain, Gulf South into east Texas"],
      "note": "No standardized English common name is in wide use for this species — the name used here is descriptive, not official. During mating the male carries the much smaller, wingless female off the ground entirely, an unusual behavior called phoretic copulation.",
      "groups": ["sphaeropthalma"],
      "records": 53,
      "months": [1, 1, 1, 9, 8, 5, 17, 7, 4, 4, 3, 2],
      "taxonId": 325349,
      "bugguide": "89871"
    },
    "simillima": {
      "name": "Fiery Velvet Ant",
      "sci": "Pseudomethoca simillima",
      "family": "Mutillidae",
      "length": "6–9 mm (0.25–0.35 in)",
      "features": [
        "Head, thorax, and most of the abdomen covered in bright, uniform fiery orange-red hair",
        "Only the very tip of the abdomen is black",
        "Noticeably smaller than the Eastern Velvet Ant, without any black interruption at the base of the abdomen",
        "Runs quickly over bare sandy soil in full sun"
      ],
      "habitats": ["Open sandy ground", "Dry open fields and trails"],
      "note": "No standardized common name is in wide use for this species. Documented as a parasitoid of the mining bee Andrena macra, and may share its bright warning colors with the checkered beetle Enoclerus ichneumoneus.",
      "groups": ["pseudomethoca"],
      "records": 33,
      "months": [1, 0, 11, 8, 10, 0, 0, 0, 0, 3, 1, 0],
      "taxonId": 355527,
      "bugguide": "114574"
    },
    "oceola": {
      "name": "White-patched Velvet Ant",
      "sci": "Pseudomethoca oceola",
      "family": "Mutillidae",
      "length": "7–11 mm (0.3–0.45 in)",
      "features": [
        "Head black, with a band of orange-red hair immediately behind it across the thorax",
        "Abdomen black with one large, squared-off patch of pale cream to white hair covering most of the first abdominal segment",
        "No other species in this key shows a single large pale block set against an otherwise black abdomen"
      ],
      "habitats": ["Open sandy or gravelly ground", "Disturbed dry soil"],
      "note": "No standardized common name is in wide use for this species. Take care not to confuse it with the similarly-spelled but distinct species Pseudomethoca oculata when researching further online.",
      "groups": ["pseudomethoca"],
      "records": 30,
      "months": [0, 0, 0, 6, 6, 4, 4, 4, 4, 2, 3, 1],
      "taxonId": 739634
    },
    "frigida": {
      "name": "Dusky Velvet Ant",
      "sci": "Pseudomethoca frigida",
      "family": "Mutillidae",
      "length": "about 5 mm (0.2 in) — one of the smallest species in this guide",
      "features": [
        "Small and uniformly dark maroon to blackish-red over the whole body",
        "Distinctly duller and darker than the bright fiery-red Fiery Velvet Ant",
        "Diurnal, found low to the ground in leaf litter and disturbed soil"
      ],
      "habitats": ["Leaf litter", "Damp shaded ground", "Disturbed soil near woodland edges"],
      "note": "No standardized common name is in wide use for this species.",
      "groups": ["pseudomethoca"],
      "records": 16,
      "months": [0, 0, 2, 4, 4, 4, 1, 1, 0, 0, 0, 0],
      "taxonId": 474852,
      "bugguide": "59346"
    },
    "floridensis": {
      "name": "Florida Velvet Ant",
      "sci": "Timulla floridensis",
      "family": "Mutillidae",
      "length": "6–9 mm (0.25–0.35 in)",
      "features": [
        "Dark reddish-maroon to blackish body covered in fine golden-tan hair, forming subtle pale bands across the abdomen",
        "Duller and more muted than the crisp white-on-black banding of the other Timulla species in this key",
        "Found on shaded forest floor leaf litter rather than open sun-baked sand — an unusual habitat preference for this genus"
      ],
      "habitats": ["Shaded deciduous forest floor", "Leaf litter"],
      "note": "No standardized common name is in wide use for this species, and its taxonomic status has been questioned — the name traces to an unpublished dissertation and may need future revision. Treat this identification with some caution.",
      "groups": ["timulla"],
      "records": 15,
      "months": [0, 0, 5, 5, 4, 0, 2, 0, 1, 1, 0, 0],
      "taxonId": 926903
    },
    "euterpe": {
      "name": "Red-collared Velvet Ant",
      "sci": "Timulla euterpe",
      "family": "Mutillidae",
      "length": "8–12 mm (0.3–0.5 in)",
      "features": [
        "Head and thorax covered in vivid, bright orange-red hair",
        "Abdomen black with two or more crisp, bold white hair bands",
        "Legs dark, contrasting with the bright head and thorax"
      ],
      "habitats": ["Open sandy ground", "Disturbed open sites"],
      "note": "One of the rarest species in this guide, with very few historical records anywhere. Extremely similar to the Wandering Velvet Ant (Timulla vagans); the two are best separated by leg color — vagans has reddish legs that match its body, while this species has dark, contrasting legs.",
      "groups": ["timulla"],
      "records": 13,
      "months": [0, 0, 1, 1, 3, 2, 0, 4, 3, 2, 1, 0],
      "taxonId": 629122
    },
    "scaevola": {
      "name": "Scarlet Velvet Ant",
      "sci": "Dasymutilla scaevola",
      "family": "Mutillidae",
      "length": "10–15 mm (0.4–0.6 in)",
      "features": [
        "Body covered in dense golden-orange to rust-colored hair without sharp black interruptions",
        "Some individuals show a paler, golden-cream patch near the tip of the abdomen",
        "Lacks the Eastern Velvet Ant’s bold black head, black abdomen base, and black tip — the color here is more even and golden throughout"
      ],
      "habitats": ["Open sandy ground", "Coastal dunes and sandy disturbed sites"],
      "note": "Described as widely distributed and common across the eastern half of North America generally, though only occasionally recorded in Louisiana. No standardized common name is confirmed, though ‘Scarlet Velvet Ant’ circulates informally.",
      "groups": ["dasymutilla"],
      "records": 11,
      "months": [0, 0, 0, 1, 2, 4, 0, 2, 0, 1, 0, 1],
      "taxonId": 555270,
      "wiki": {
        "title": "Dasymutilla scaevola",
        "url": "https://en.wikipedia.org/wiki/Dasymutilla_scaevola",
        "summary": "Dasymutilla scaevola is a species of velvet ant native to North America. This species is \"widely distributed and common,\" and is found on the eastern half of the continent."
      }
    },
    "ursus": {
      "name": "Bear Velvet Ant",
      "sci": "Dasymutilla ursus",
      "family": "Mutillidae",
      "length": "10–15 mm (0.4–0.6 in)",
      "features": [
        "Body covered fairly evenly in warm rust-brown hair from head to abdomen tip, with a dense, thickly furred texture",
        "No sharp color breaks or pale spots or bands — more uniformly colored than the golden-toned Scarlet Velvet Ant or the dark-headed Two-spotted Velvet Ant"
      ],
      "habitats": ["Open sandy or gravelly ground", "Disturbed open sites"],
      "note": "No standardized common name is confirmed, though ‘Bear Velvet Ant’ circulates informally (the species epithet ursus means ‘bear’). Winged males of this species, D. nigripes, and D. vesta are notoriously difficult to distinguish even for specialists; D. nigripes has also been recorded in Louisiana in very small numbers, and its wingless female may be effectively impossible to separate from this species without expert examination.",
      "groups": ["dasymutilla"],
      "records": 10,
      "months": [0, 0, 0, 1, 0, 3, 2, 2, 0, 1, 1, 0],
      "taxonId": 1414712,
      "bugguide": "41359",
      "wiki": {
        "title": "Dasymutilla ursus",
        "url": "https://en.wikipedia.org/wiki/Dasymutilla_ursus",
        "summary": "Dasymutilla ursus is a species of velvet ant. This species is widespread throughout North America."
      }
    },
    "bioculata": {
      "name": "Two-spotted Velvet Ant",
      "sci": "Dasymutilla bioculata",
      "family": "Mutillidae",
      "length": "8–13 mm (0.3–0.5 in) — highly variable across its range",
      "features": [
        "Head dark, contrasting with an orange-rust thorax and abdomen",
        "Overall color and hair density is quite variable from population to population"
      ],
      "habitats": ["Open sandy ground", "Disturbed soil"],
      "note": "A 2010 taxonomic revision lumped 21 previously separate species and subspecies names into this one, so appearance varies more than in most other species here. The name ‘two-spotted’ actually refers to a pair of orange spots on the winged male’s abdomen — a trait not visible on the wingless female shown here. No standardized common name is confirmed.",
      "groups": ["dasymutilla"],
      "records": 8,
      "months": [0, 0, 0, 0, 0, 1, 2, 2, 1, 1, 1, 0],
      "taxonId": 122639,
      "bugguide": "13125",
      "wiki": {
        "title": "Dasymutilla bioculata",
        "url": "https://en.wikipedia.org/wiki/Dasymutilla_bioculata",
        "summary": "Dasymutilla bioculata is a species of velvet ant found in south-central North America, between roughly between the southern border of South Dakota and the northern border of Zacatecas. The specific name comes from the \"two orange spots\" on the second terga in males."
      }
    },
    "leona": {
      "name": "Maroon-headed Velvet Ant",
      "sci": "Timulla leona",
      "family": "Mutillidae",
      "length": "8–12 mm (0.3–0.5 in)",
      "features": [
        "Head and thorax dark maroon-brown rather than bright red",
        "Abdomen black with crisp white hair bands",
        "Duller-headed than the vivid orange-red Red-collared and Wandering Velvet Ants"
      ],
      "habitats": ["Open sandy ground"],
      "note": "Very little has been published on this species; treat identification with caution and consider it alongside the other banded Timulla species in this key. No standardized common name is confirmed.",
      "groups": ["timulla"],
      "records": 8,
      "months": [0, 0, 0, 1, 0, 0, 0, 4, 0, 1, 3, 0],
      "taxonId": 300965,
      "bugguide": "921026"
    },
    "vagans": {
      "name": "Wandering Velvet Ant",
      "sci": "Timulla vagans",
      "family": "Mutillidae",
      "length": "8–12 mm (0.3–0.5 in)",
      "features": [
        "Head and thorax vivid orange-red",
        "Abdomen black with several narrow white to cream hair bands",
        "Legs reddish-orange, matching the body color — unlike the dark legs of the Red-collared Velvet Ant"
      ],
      "habitats": ["Open sandy ground", "Areas near cicada killer wasp burrows"],
      "note": "Documented entering the burrows of cicada killer wasps (Sphecius) to parasitize their larvae, the same host group used by the Eastern Velvet Ant. Extremely similar to the Red-collared Velvet Ant (Timulla euterpe); leg color is the most reliable field mark between them. No standardized common name is confirmed — ‘wandering’ is a literal translation of the epithet vagans.",
      "groups": ["timulla"],
      "records": 5,
      "months": [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0],
      "taxonId": 143142,
      "bugguide": "68201",
      "wiki": {
        "title": "Timulla vagans",
        "url": "https://en.wikipedia.org/wiki/Timulla_vagans",
        "summary": "Timulla vagans is a species of velvet ant, of the Timulla genus. The species lives in the United States, Mexico, and Canada."
      }
    }
  },
  "key": {
    "root": {
      "q": "Does the abdomen show distinct pale (white, cream, or golden-tan) bands or spots against a darker background, or is the whole body a warm reddish-orange to golden-brown tone throughout with no crisp pale markings?",
      "tip": "Look at the abdomen (the rear body segment) first — sharp pale markings versus an even warm color is the fastest way to split this group in half.",
      "choices": [
        {"text": "Abdomen shows crisp pale spots or bands set against black or dark maroon", "next": "pale_marked", "photo": "quadriguttata"},
        {"text": "Body is warm reddish-orange to golden-brown throughout, with no crisp pale markings", "next": "warm_uniform", "photo": "occidentalis"}
      ]
    },
    "pale_marked": {
      "q": "Are the pale markings narrow bands that wrap most of the way across the abdomen, or rounded, separate spots (or one large patch)?",
      "tip": "Bands look like stripes running crosswise around the abdomen; spots are discrete rounded marks with dark color between them.",
      "choices": [
        {"text": "Narrow pale bands crossing the abdomen", "next": "banded_bg", "photo": "euterpe"},
        {"text": "Rounded spots, or one large patch, on an otherwise plain abdomen", "next": "spotted_group", "photo": "quadriguttata"}
      ]
    },
    "banded_bg": {
      "q": "Is the background color of the body black, or a dark reddish-maroon?",
      "tip": "This split separates the glossy black-and-white banded Timulla species from the duller reddish-maroon Florida Velvet Ant.",
      "choices": [
        {"text": "Black background, with crisp white or cream bands", "next": "banded_black", "photo": "euterpe"},
        {"text": "Dark reddish-maroon background with subtler golden-tan bands, in shaded leaf litter", "species": "floridensis", "photo": "floridensis"}
      ]
    },
    "banded_black": {
      "q": "Is the head and thorax a vivid, bright orange-red, or a darker, dull maroon-brown?",
      "tip": "Compare the color of the front third of the body — a bright red-orange versus a duller brownish-maroon.",
      "choices": [
        {"text": "Vivid, bright orange-red head and thorax", "next": "red_head_banded", "photo": "euterpe"},
        {"text": "Darker, dull maroon-brown head and thorax", "species": "leona", "photo": "leona"}
      ]
    },
    "red_head_banded": {
      "q": "Are the legs reddish-orange, matching the body color, or blackish, contrasting with the body?",
      "tip": "Check leg color closely — this is the most reliable way to separate these two very similar, rarely-recorded species.",
      "choices": [
        {"text": "Legs reddish-orange, matching the body color", "species": "vagans", "photo": "vagans"},
        {"text": "Legs blackish, contrasting with the bright body color", "species": "euterpe", "photo": "euterpe"}
      ]
    },
    "spotted_group": {
      "q": "Does the head show the same bright orange-red color as the thorax, with two pairs of small pale spots on an otherwise black abdomen, or is the head solid black with a red-orange collar just behind it and a single large pale patch on the abdomen?",
      "tip": "Count the pale marks — four small separate spots points to one species, one large block-shaped patch points to the other.",
      "choices": [
        {"text": "Orange-red head and thorax; black abdomen with two pairs of small pale spots", "species": "quadriguttata", "photo": "quadriguttata"},
        {"text": "Black head with a red-orange collar; single large pale patch on the abdomen", "species": "oceola", "photo": "oceola"}
      ]
    },
    "warm_uniform": {
      "q": "Is this a large insect (roughly 3/4 to 1 inch / 17–25 mm) with the head, abdomen base, and abdomen tip black, interrupted by broad orange-red bands, or a smaller insect (well under 1/2 inch) without such bold black interruptions?",
      "tip": "Size alone is often enough here — this is by far the largest species in the guide.",
      "choices": [
        {"text": "Large, with a black head and legs and bold black interruptions breaking up an orange-red body", "species": "occidentalis", "photo": "occidentalis"},
        {"text": "Smaller, without such bold black interruptions", "next": "small_warm", "photo": "ursus"}
      ]
    },
    "small_warm": {
      "q": "Is the head clearly black or blackish-brown, sharply contrasting against a warm-colored thorax and abdomen, or is the head the same warm tone as the rest of the body?",
      "tip": "Look specifically at where the head meets the thorax — a sharp color change, or an even color flowing from head to abdomen?",
      "choices": [
        {"text": "Head clearly darker, contrasting with a warm-colored thorax and abdomen", "next": "contrasting_head", "photo": "bioculata"},
        {"text": "Head the same warm tone as the rest of the body", "next": "uniform_small", "photo": "simillima"}
      ]
    },
    "contrasting_head": {
      "q": "Is the abdomen darker/blackish toward the rear beneath a bright orange-red thorax, or is the thorax and abdomen an even warm rust-orange with only the head dark?",
      "tip": "Both of these have a darker head — this couplet is about where else the dark color shows up.",
      "choices": [
        {"text": "Bright orange-red thorax; abdomen darkening toward the rear", "species": "pensylvanica", "photo": "pensylvanica"},
        {"text": "Thorax and abdomen an even warm rust-orange; only the head is dark", "species": "bioculata", "photo": "bioculata"}
      ]
    },
    "uniform_small": {
      "q": "Is the coloring a vivid, bright fiery orange-red, or a duller rust-brown to dark maroon tone?",
      "tip": "Compare against a bright fire-engine red-orange in your mind — vivid and saturated, or muted and earthier?",
      "choices": [
        {"text": "Vivid, bright fiery orange-red", "next": "bright_small", "photo": "simillima"},
        {"text": "Duller rust-brown to dark maroon", "next": "dull_small", "photo": "frigida"}
      ]
    },
    "bright_small": {
      "q": "Is it very small (about 1/4 inch / 6–9 mm) with the same bright red-orange color from head to abdomen tip (aside from a black tip), on bare sandy ground, or somewhat larger (about 1/2 inch / 10–15 mm), more golden-orange, sometimes with a paler golden-cream patch near the abdomen tip, on coastal sand?",
      "tip": "Size and a slightly different shade of orange — fiery red versus golden — separate these two.",
      "choices": [
        {"text": "Very small, bright red-orange, black only at the abdomen tip", "species": "simillima", "photo": "simillima"},
        {"text": "Larger, golden-orange, sometimes with a paler patch near the tip", "species": "scaevola", "photo": "scaevola"}
      ]
    },
    "dull_small": {
      "q": "Is it tiny (about 3/16 inch / 5 mm), dark maroon to blackish-red, in leaf litter or damp shaded ground, or larger (about 1/2 inch / 10–15 mm) and a more even warm rust-brown all over with a dense, thickly furred texture, in open sandy habitat?",
      "tip": "Size and habitat point the same direction here — tiny and in the shade, or larger and out in open sand.",
      "choices": [
        {"text": "Tiny, dark maroon to blackish-red, in shaded leaf litter", "species": "frigida", "photo": "frigida"},
        {"text": "Larger, evenly rust-brown, densely furred, in open sandy habitat", "species": "ursus", "photo": "ursus"}
      ]
    }
  }
};
