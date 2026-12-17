/**
 * Dharatatva — Product Catalog Data (30 Products · Admin-Ready Schema)
 * Admin panel connect karte waqt is array ko Firestore/API response se replace kar sakte hain.
 */
window.DT_CATEGORIES = [
  {
    "id": "men",
    "label": "Men",
    "index": "01",
    "subtitle": "Forest Botanicals",
    "thumb": "assets/images/prod-men-01.webp"
  },
  {
    "id": "women",
    "label": "Women",
    "index": "02",
    "subtitle": "Radiance Apothecary",
    "thumb": "assets/images/prod-women-01.webp"
  },
  {
    "id": "kids",
    "label": "Kids",
    "index": "03",
    "subtitle": "Gentle Nurture",
    "thumb": "assets/images/prod-kids-01.webp"
  },
  {
    "id": "health",
    "label": "Health",
    "index": "04",
    "subtitle": "Granular Rasayana",
    "thumb": "assets/images/prod-health-01.webp"
  }
];

window.DT_PRODUCTS = [
  {
    "id": "men-01",
    "category": "men",
    "titlePart1": "Neem &",
    "titlePart2": "Vetiver",
    "name": "Neem & Vetiver Face Wash",
    "price": 349,
    "mrp": 420,
    "sizeLabel": "100 ml",
    "featured": true,
    "image": "assets/images/prod-men-01.webp",
    "gallery": [
      "assets/images/prod-men-01.webp",
      "assets/images/detail-men.webp",
      "assets/images/ritual-men.webp"
    ],
    "videoUrl": "",
    "story": "Steeped slowly with wild neem leaves and cooling vetiver roots, this earthy daily cleanser lifts excess oil, dust, and sweat without stripping your skin's natural protective barrier. Crafted in small batches with zero sulphates and zero synthetic fragrance.",
    "herbs": [
      "Neem Leaf",
      "Vetiver Root",
      "Aloe Pulp",
      "Tulsi"
    ],
    "meta": {
      "Net Weight": "100 ml",
      "Best For": "Oily & Combo",
      "Format": "Gentle Gel Cleanser",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 18,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Neem & Vetiver Face Wash?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "100 ml",
        "price": 349,
        "mrp": 420
      },
      {
        "label": "200 ml",
        "price": 599,
        "mrp": 720
      }
    ]
  },
  {
    "id": "men-02",
    "category": "men",
    "titlePart1": "Cedarwood",
    "titlePart2": "Hair Oil",
    "name": "Cedarwood Hair Oil",
    "price": 499,
    "mrp": 599,
    "sizeLabel": "100 ml",
    "featured": true,
    "image": "assets/images/prod-men-02.webp",
    "gallery": [
      "assets/images/prod-men-02.webp",
      "assets/images/detail-men.webp",
      "assets/images/ritual-men.webp"
    ],
    "videoUrl": "",
    "story": "A grounding evening scalp ritual blending slow-macerated Himalayan cedarwood, bhringraj, and virgin sesame oil. Strengthens stressed roots, calms dryness, and absorbs cleanly without sticky residue.",
    "herbs": [
      "Himalayan Cedar",
      "Bhringraj",
      "Amla",
      "Black Sesame"
    ],
    "meta": {
      "Net Weight": "100 ml",
      "Best For": "All Scalp Types",
      "Format": "Cold-Infused Tailam",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 25,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Cedarwood Hair Oil?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "100 ml",
        "price": 499,
        "mrp": 599
      },
      {
        "label": "200 ml",
        "price": 849,
        "mrp": 999
      }
    ]
  },
  {
    "id": "men-03",
    "category": "men",
    "titlePart1": "Herbal",
    "titlePart2": "Body Wash",
    "name": "All-in-One Herbal Body Wash",
    "price": 399,
    "mrp": 480,
    "sizeLabel": "200 ml",
    "featured": false,
    "image": "assets/images/prod-men-03.webp",
    "gallery": [
      "assets/images/prod-men-03.webp",
      "assets/images/detail-men.webp",
      "assets/images/ritual-men.webp"
    ],
    "videoUrl": "",
    "story": "Designed for a straightforward morning shower without cluttered shelves. Natural saponins from reetha gently cleanse body and shoulders while vetiver and sandalwood leave a quiet forest freshness.",
    "herbs": [
      "Reetha",
      "Vetiver",
      "Sandalwood",
      "Eucalyptus"
    ],
    "meta": {
      "Net Weight": "200 ml",
      "Best For": "Daily Active Skin",
      "Format": "Botanical Wash",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 32,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use All-in-One Herbal Body Wash?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "men-04",
    "category": "men",
    "titlePart1": "Kokum",
    "titlePart2": "Moisturizer",
    "name": "Kokum & Sandalwood Moisturizer",
    "price": 449,
    "mrp": 540,
    "sizeLabel": "100 g",
    "featured": false,
    "image": "assets/images/prod-men-04.webp",
    "gallery": [
      "assets/images/prod-men-04.webp",
      "assets/images/detail-men.webp",
      "assets/images/ritual-men.webp"
    ],
    "videoUrl": "",
    "story": "Whipped raw kokum butter meets cooling sandalwood hydrosol to hydrate wind-chapped, rough skin with a non-greasy matte finish. One honest jar for face, hands, and body.",
    "herbs": [
      "Kokum Butter",
      "Sandalwood",
      "Aloe Vera",
      "Ashwagandha"
    ],
    "meta": {
      "Net Weight": "100 g",
      "Best For": "Dry & Normal",
      "Format": "Light Matte Cream",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 39,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Kokum & Sandalwood Moisturizer?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "100 g",
        "price": 449,
        "mrp": 540
      },
      {
        "label": "200 g",
        "price": 799,
        "mrp": 960
      }
    ]
  },
  {
    "id": "men-05",
    "category": "men",
    "titlePart1": "Bhringraj",
    "titlePart2": "Elixir",
    "name": "Bhringraj Beard & Scalp Elixir",
    "price": 429,
    "mrp": 520,
    "sizeLabel": "50 ml",
    "featured": false,
    "image": "assets/images/prod-men-05.webp",
    "gallery": [
      "assets/images/prod-men-05.webp",
      "assets/images/detail-men.webp",
      "assets/images/ritual-men.webp"
    ],
    "videoUrl": "",
    "story": "A concentrated botanical elixir that tames coarse beard hair and nourishes thinning patches alike. Five drops warmed between palms keep skin calm and hair naturally conditioned.",
    "herbs": [
      "Bhringraj",
      "Brahmi",
      "Rosemary",
      "Sweet Almond"
    ],
    "meta": {
      "Net Weight": "50 ml",
      "Best For": "Beard & Hair",
      "Format": "Lightweight Drops",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 46,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Bhringraj Beard & Scalp Elixir?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "men-06",
    "category": "men",
    "titlePart1": "Multani",
    "titlePart2": "Clay Scrub",
    "name": "Charcoal & Multani Scrub",
    "price": 329,
    "mrp": 399,
    "sizeLabel": "100 g",
    "featured": false,
    "image": "assets/images/prod-men-06.webp",
    "gallery": [
      "assets/images/prod-men-06.webp",
      "assets/images/detail-men.webp",
      "assets/images/ritual-men.webp"
    ],
    "videoUrl": "",
    "story": "Twice-weekly deep reset crafted with sun-dried Fuller's earth and activated bamboo charcoal. Draws out urban grime, clears clogged pores, and restores balanced skin texture.",
    "herbs": [
      "Multani Mitti",
      "Bamboo Charcoal",
      "Walnut Shell",
      "Neem"
    ],
    "meta": {
      "Net Weight": "100 g",
      "Best For": "Oily & Dull",
      "Format": "Mineral Exfoliator",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 53,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Charcoal & Multani Scrub?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "men-07",
    "category": "men",
    "titlePart1": "Grooming",
    "titlePart2": "Ubtan",
    "name": "Grooming Hair Removal Ubtan",
    "price": 389,
    "mrp": 460,
    "sizeLabel": "100 g",
    "featured": false,
    "image": "assets/images/prod-men-07.webp",
    "gallery": [
      "assets/images/prod-men-07.webp",
      "assets/images/detail-men.webp",
      "assets/images/ritual-men.webp"
    ],
    "videoUrl": "",
    "story": "A traditional chemical-free alternative for clean grooming without razor burns or pungent synthetic creams. Leaves skin soft, calm, and naturally conditioned after rinsing.",
    "herbs": [
      "Chickpea Flour",
      "Haldi",
      "Sandalwood",
      "Natural Clays"
    ],
    "meta": {
      "Net Weight": "100 g",
      "Best For": "Normal Skin",
      "Format": "Herbal Paste",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 60,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Grooming Hair Removal Ubtan?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "men-08",
    "category": "men",
    "titlePart1": "Night",
    "titlePart2": "Recovery",
    "name": "Ashwagandha Night Recovery Balm",
    "price": 549,
    "mrp": 650,
    "sizeLabel": "50 g",
    "featured": false,
    "image": "assets/images/prod-men-08.webp",
    "gallery": [
      "assets/images/prod-men-08.webp",
      "assets/images/detail-men.webp",
      "assets/images/ritual-men.webp"
    ],
    "videoUrl": "",
    "story": "Formulated to repair sun-exposed, fatigued skin overnight. Rich adaptogenic ashwagandha and saffron infusions calm irritation while jojoba locks in lasting moisture.",
    "herbs": [
      "Ashwagandha",
      "Saffron",
      "Beeswax",
      "Jojoba"
    ],
    "meta": {
      "Net Weight": "50 g",
      "Best For": "Tired & Stressed",
      "Format": "Rich Balm",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 67,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Ashwagandha Night Recovery Balm?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "women-01",
    "category": "women",
    "titlePart1": "Kumkumadi",
    "titlePart2": "Wash",
    "name": "Kumkumadi Glow Face Wash",
    "price": 449,
    "mrp": 540,
    "sizeLabel": "100 ml",
    "featured": true,
    "image": "assets/images/prod-women-01.webp",
    "gallery": [
      "assets/images/prod-women-01.webp",
      "assets/images/detail-women.webp",
      "assets/images/ritual-women.webp"
    ],
    "videoUrl": "",
    "story": "Inspired by classical Ayurvedic Kumkumadi tailam, this gentle saffron cleanser washes away fatigue and uneven dullness while wrapping the face in warm floral softness.",
    "herbs": [
      "Kashmiri Saffron",
      "Manjistha",
      "Licorice",
      "Lotus Stamen"
    ],
    "meta": {
      "Net Weight": "100 ml",
      "Best For": "All Skin Types",
      "Format": "Radiance Cleanser",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 74,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Kumkumadi Glow Face Wash?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "100 ml",
        "price": 449,
        "mrp": 540
      },
      {
        "label": "200 ml",
        "price": 789,
        "mrp": 940
      }
    ]
  },
  {
    "id": "women-02",
    "category": "women",
    "titlePart1": "Rose &",
    "titlePart2": "Kokum",
    "name": "Rose & Kokum Body Moisturizer",
    "price": 529,
    "mrp": 640,
    "sizeLabel": "150 g",
    "featured": true,
    "image": "assets/images/prod-women-02.webp",
    "gallery": [
      "assets/images/prod-women-02.webp",
      "assets/images/detail-women.webp",
      "assets/images/ritual-women.webp"
    ],
    "videoUrl": "",
    "story": "Velvety raw kokum butter infused with real steam-distilled rose petals sinks immediately into dry elbows, legs, and hands—giving calm hydration that lasts through dry winters.",
    "herbs": [
      "Damask Rose",
      "Kokum Butter",
      "Shea",
      "Saffron"
    ],
    "meta": {
      "Net Weight": "150 g",
      "Best For": "Dry & Sensitive",
      "Format": "Velvet Body Cream",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 81,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Rose & Kokum Body Moisturizer?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "150 g",
        "price": 529,
        "mrp": 640
      },
      {
        "label": "300 g",
        "price": 899,
        "mrp": 1100
      }
    ]
  },
  {
    "id": "women-03",
    "category": "women",
    "titlePart1": "Hibiscus",
    "titlePart2": "Hair Oil",
    "name": "Hibiscus Multi-Herb Hair Oil",
    "price": 549,
    "mrp": 660,
    "sizeLabel": "100 ml",
    "featured": true,
    "image": "assets/images/prod-women-03.webp",
    "gallery": [
      "assets/images/prod-women-03.webp",
      "assets/images/detail-women.webp",
      "assets/images/ritual-women.webp"
    ],
    "videoUrl": "",
    "story": "Fresh hibiscus blooms simmered gently with 14 strengthening herbs to nourish roots, soothe itchy scalps, and bring back mirror-soft natural sheen without silicone coating.",
    "herbs": [
      "Red Hibiscus",
      "Amla",
      "Bhringraj",
      "Fenugreek"
    ],
    "meta": {
      "Net Weight": "100 ml",
      "Best For": "Dry & Falling Hair",
      "Format": "Nourishing Tailam",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 24,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Hibiscus Multi-Herb Hair Oil?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "100 ml",
        "price": 549,
        "mrp": 660
      },
      {
        "label": "200 ml",
        "price": 949,
        "mrp": 1150
      }
    ]
  },
  {
    "id": "women-04",
    "category": "women",
    "titlePart1": "Saffron",
    "titlePart2": "Body Wash",
    "name": "Saffron & Haldi Body Wash",
    "price": 469,
    "mrp": 560,
    "sizeLabel": "200 ml",
    "featured": false,
    "image": "assets/images/prod-women-04.webp",
    "gallery": [
      "assets/images/prod-women-04.webp",
      "assets/images/detail-women.webp",
      "assets/images/ritual-women.webp"
    ],
    "videoUrl": "",
    "story": "Brings the heritage glow of a bridal haldi ubtan into an effortless daily bath cleanser. Non-staining kasturi haldi brightens tone while raw honey preserves supple softness.",
    "herbs": [
      "Wild Turmeric",
      "Saffron",
      "Reetha",
      "Honey"
    ],
    "meta": {
      "Net Weight": "200 ml",
      "Best For": "All Skin Types",
      "Format": "Silky Bath Cleanser",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 31,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Saffron & Haldi Body Wash?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "women-05",
    "category": "women",
    "titlePart1": "Smooth",
    "titlePart2": "Paste",
    "name": "Natural Herbal Depilatory Paste",
    "price": 429,
    "mrp": 520,
    "sizeLabel": "100 g",
    "featured": false,
    "image": "assets/images/prod-women-05.webp",
    "gallery": [
      "assets/images/prod-women-05.webp",
      "assets/images/detail-women.webp",
      "assets/images/ritual-women.webp"
    ],
    "videoUrl": "",
    "story": "Thoughtfully crafted with mild mineral earths and calming floral extracts for smooth, gentle hair removal without harsh thioglycolate odour or dark post-care patches.",
    "herbs": [
      "Rose Petals",
      "Multani Mitti",
      "Turmeric",
      "Chamomile"
    ],
    "meta": {
      "Net Weight": "100 g",
      "Best For": "Delicate Skin",
      "Format": "Botanical Hair Care",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 38,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Natural Herbal Depilatory Paste?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "women-06",
    "category": "women",
    "titlePart1": "Amla &",
    "titlePart2": "Shikakai",
    "name": "Amla Shikakai Herbal Shampoo",
    "price": 489,
    "mrp": 590,
    "sizeLabel": "200 ml",
    "featured": false,
    "image": "assets/images/prod-women-06.webp",
    "gallery": [
      "assets/images/prod-women-06.webp",
      "assets/images/detail-women.webp",
      "assets/images/ritual-women.webp"
    ],
    "videoUrl": "",
    "story": "Traditional trio of soaked amla, shikakai, and reetha pods bottled in a clean gentle pour. Detangles strands naturally and restores light bouncy volume wash after wash.",
    "herbs": [
      "Amla",
      "Shikakai",
      "Reetha",
      "Hibiscus Leaf"
    ],
    "meta": {
      "Net Weight": "200 ml",
      "Best For": "Normal to Oily Scalp",
      "Format": "Sulphate-Free Wash",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 45,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Amla Shikakai Herbal Shampoo?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "women-07",
    "category": "women",
    "titlePart1": "Manjistha",
    "titlePart2": "Mask",
    "name": "Manjistha Radiance Face Mask",
    "price": 399,
    "mrp": 480,
    "sizeLabel": "80 g",
    "featured": false,
    "image": "assets/images/prod-women-07.webp",
    "gallery": [
      "assets/images/prod-women-07.webp",
      "assets/images/detail-women.webp",
      "assets/images/ritual-women.webp"
    ],
    "videoUrl": "",
    "story": "A quiet 12-minute weekly ritual steeped in blood-purifying Ayurvedic manjistha root and soft rose clay to visibly soften marks and revive sunlit clarity.",
    "herbs": [
      "Manjistha Root",
      "Red Clay",
      "Saffron",
      "Rosewater"
    ],
    "meta": {
      "Net Weight": "80 g",
      "Best For": "Uneven Tone",
      "Format": "Botanical Clay Lepam",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 52,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Manjistha Radiance Face Mask?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "women-08",
    "category": "women",
    "titlePart1": "Jasmine",
    "titlePart2": "Serum",
    "name": "Jasmine & Almond Hair Serum",
    "price": 599,
    "mrp": 720,
    "sizeLabel": "50 ml",
    "featured": false,
    "image": "assets/images/prod-women-08.webp",
    "gallery": [
      "assets/images/prod-women-08.webp",
      "assets/images/detail-women.webp",
      "assets/images/ritual-women.webp"
    ],
    "videoUrl": "",
    "story": "Two feather-light drops smooth flyaways, protect ends from harsh sun and dust, and leave a delicate natural jasmine trail without synthetic silicone sheen.",
    "herbs": [
      "Mogra Jasmine",
      "Cold Almond",
      "Argan",
      "Vitamin E"
    ],
    "meta": {
      "Net Weight": "50 ml",
      "Best For": "Frizzy & Dry Ends",
      "Format": "Leave-In Botanical Oil",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 59,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Jasmine & Almond Hair Serum?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "kids-01",
    "category": "kids",
    "titlePart1": "Chamomile",
    "titlePart2": "Wash",
    "name": "Chamomile Gentle Body Wash",
    "price": 329,
    "mrp": 399,
    "sizeLabel": "200 ml",
    "featured": true,
    "image": "assets/images/prod-kids-01.webp",
    "gallery": [
      "assets/images/prod-kids-01.webp",
      "assets/images/detail-kids.webp",
      "assets/images/ritual-kids.webp"
    ],
    "videoUrl": "",
    "story": "Formulated with extra-gentle oat milk and soothing chamomile flowers to keep playful little skin clean, calm, and soft after every dusty evening bath.",
    "herbs": [
      "Roman Chamomile",
      "Aloe",
      "Oat Extract",
      "Calendula"
    ],
    "meta": {
      "Net Weight": "200 ml",
      "Best For": "Baby & Kids",
      "Format": "Mild Bath Wash",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 66,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Chamomile Gentle Body Wash?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "kids-02",
    "category": "kids",
    "titlePart1": "Sweet",
    "titlePart2": "Almond Oil",
    "name": "Sweet Almond Baby Massage Oil",
    "price": 389,
    "mrp": 460,
    "sizeLabel": "100 ml",
    "featured": true,
    "image": "assets/images/prod-kids-02.webp",
    "gallery": [
      "assets/images/prod-kids-02.webp",
      "assets/images/detail-kids.webp",
      "assets/images/ritual-kids.webp"
    ],
    "videoUrl": "",
    "story": "A nurturing pre-bath abhyanga oil crafted from unrefined cold-pressed sweet almonds and soothing calendula petals—zero mineral oil, zero synthetic perfume.",
    "herbs": [
      "Cold-Pressed Almond",
      "Sesame",
      "Calendula",
      "Olive"
    ],
    "meta": {
      "Net Weight": "100 ml",
      "Best For": "Newborn & Kids",
      "Format": "Pure Massage Oil",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 73,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Sweet Almond Baby Massage Oil?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "100 ml",
        "price": 389,
        "mrp": 460
      },
      {
        "label": "200 ml",
        "price": 699,
        "mrp": 840
      }
    ]
  },
  {
    "id": "kids-03",
    "category": "kids",
    "titlePart1": "Calendula",
    "titlePart2": "Cream",
    "name": "Calendula Soft Body Cream",
    "price": 359,
    "mrp": 430,
    "sizeLabel": "100 g",
    "featured": false,
    "image": "assets/images/prod-kids-03.webp",
    "gallery": [
      "assets/images/prod-kids-03.webp",
      "assets/images/detail-kids.webp",
      "assets/images/ritual-kids.webp"
    ],
    "videoUrl": "",
    "story": "Comforting calendar-tested hydration for tender cheeks, elbows, and dry patches. Absorbs calmly into delicate skin with zero stinging or artificial fragrance.",
    "herbs": [
      "Calendula Flower",
      "Kokum Butter",
      "Oat Kernel",
      "Almond"
    ],
    "meta": {
      "Net Weight": "100 g",
      "Best For": "Sensitive Skin",
      "Format": "Daily Butter Cream",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 80,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Calendula Soft Body Cream?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "kids-04",
    "category": "kids",
    "titlePart1": "Mild Hair",
    "titlePart2": "Cleanser",
    "name": "Tear-Free Shikakai Hair Cleanser",
    "price": 349,
    "mrp": 420,
    "sizeLabel": "200 ml",
    "featured": false,
    "image": "assets/images/prod-kids-04.webp",
    "gallery": [
      "assets/images/prod-kids-04.webp",
      "assets/images/detail-kids.webp",
      "assets/images/ritual-kids.webp"
    ],
    "videoUrl": "",
    "story": "Balanced to a gentle tear-free pH so bath time stays cheerful. Soft botanical lather rinses clean quickly and keeps fine curls easy to comb.",
    "herbs": [
      "Mild Shikakai",
      "Aloe",
      "Chamomile",
      "Coconut Milk"
    ],
    "meta": {
      "Net Weight": "200 ml",
      "Best For": "Kids Scalp",
      "Format": "Gentle Shampoo",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 23,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Tear-Free Shikakai Hair Cleanser?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "kids-05",
    "category": "kids",
    "titlePart1": "Rosewater",
    "titlePart2": "Face Wash",
    "name": "Rosewater Mild Face Wash",
    "price": 299,
    "mrp": 360,
    "sizeLabel": "100 ml",
    "featured": false,
    "image": "assets/images/prod-kids-05.webp",
    "gallery": [
      "assets/images/prod-kids-05.webp",
      "assets/images/detail-kids.webp",
      "assets/images/ritual-kids.webp"
    ],
    "videoUrl": "",
    "story": "Made specially for growing school kids returning from outdoor play. Clears sunscreen and playground dust without over-drying young skin.",
    "herbs": [
      "Steam Rosewater",
      "Glycerin",
      "Aloe",
      "Chamomile"
    ],
    "meta": {
      "Net Weight": "100 ml",
      "Best For": "Ages 4–14",
      "Format": "Light Foam Cleanser",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 30,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Rosewater Mild Face Wash?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "kids-06",
    "category": "kids",
    "titlePart1": "Bal Raksha",
    "titlePart2": "Ubtan",
    "name": "Bal-Raksha Herbal Bath Ubtan",
    "price": 319,
    "mrp": 390,
    "sizeLabel": "100 g",
    "featured": false,
    "image": "assets/images/prod-kids-06.webp",
    "gallery": [
      "assets/images/prod-kids-06.webp",
      "assets/images/detail-kids.webp",
      "assets/images/ritual-kids.webp"
    ],
    "videoUrl": "",
    "story": "Hand-milled moong lentil, delicate turmeric, and dried rose petals mixed with raw milk or warm water for a gentle heritage bath free from harsh soap bars.",
    "herbs": [
      "Moong Flour",
      "Organic Haldi",
      "Rose Petals",
      "Sandalwood"
    ],
    "meta": {
      "Net Weight": "100 g",
      "Best For": "All Kids Skin",
      "Format": "Soft Bath Powder",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 37,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Bal-Raksha Herbal Bath Ubtan?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "kids-07",
    "category": "kids",
    "titlePart1": "Tulsi &",
    "titlePart2": "Honey Balm",
    "name": "Tulsi & Honey Soothing Balm",
    "price": 279,
    "mrp": 340,
    "sizeLabel": "50 g",
    "featured": false,
    "image": "assets/images/prod-kids-07.webp",
    "gallery": [
      "assets/images/prod-kids-07.webp",
      "assets/images/detail-kids.webp",
      "assets/images/ritual-kids.webp"
    ],
    "videoUrl": "",
    "story": "A pocket-size family balm for dry lips, mosquito bumps, scraped knees, and winter wind burn—gentle botanical relief ready in one dab.",
    "herbs": [
      "Holy Tulsi",
      "Raw Honey",
      "Calendula",
      "Beeswax"
    ],
    "meta": {
      "Net Weight": "50 g",
      "Best For": "Dry & Irritated",
      "Format": "Comfort Balm",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 44,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Tulsi & Honey Soothing Balm?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "health-01",
    "category": "health",
    "titlePart1": "Herb-O-Care",
    "titlePart2": "Churna",
    "name": "Herb-O-Care Granular Churna",
    "price": 699,
    "mrp": 849,
    "sizeLabel": "200 g",
    "featured": true,
    "image": "assets/images/prod-health-01.webp",
    "gallery": [
      "assets/images/prod-health-01.webp",
      "assets/images/detail-health.webp",
      "assets/images/ritual-health.webp"
    ],
    "videoUrl": "",
    "story": "Our signature 27-herb Ayurvedic blend crafted in coarse dark gray granules rather than dusty fine powder. Preserves natural essential oils, eases daily heaviness, and supports steady digestive and metabolic balance.",
    "herbs": [
      "Triphala",
      "Guggul",
      "Giloy",
      "Garcinia",
      "Dalchini",
      "Punarnava"
    ],
    "meta": {
      "Net Weight": "200 g",
      "Best For": "Daily Wellness",
      "Format": "Dark Gray Granules",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 51,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Herb-O-Care Granular Churna?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "100 g",
        "price": 399,
        "mrp": 480
      },
      {
        "label": "200 g",
        "price": 699,
        "mrp": 849
      },
      {
        "label": "400 g",
        "price": 1249,
        "mrp": 1549
      }
    ]
  },
  {
    "id": "health-02",
    "category": "health",
    "titlePart1": "Pet-O-Care",
    "titlePart2": "Churna",
    "name": "Pet-O-Care Digestive Churna",
    "price": 499,
    "mrp": 599,
    "sizeLabel": "150 g",
    "featured": true,
    "image": "assets/images/prod-health-02.webp",
    "gallery": [
      "assets/images/prod-health-02.webp",
      "assets/images/detail-health.webp",
      "assets/images/ritual-health.webp"
    ],
    "videoUrl": "",
    "story": "An 18-herb evening digestive ritual designed to calm acidity, bloating, and sluggish digestion naturally—without habit-forming harsh laxatives or artificial flavours.",
    "herbs": [
      "Saunf",
      "Ajwain",
      "Jeera",
      "Hing",
      "Haritaki",
      "Amaltas"
    ],
    "meta": {
      "Net Weight": "150 g",
      "Best For": "Gut Balance",
      "Format": "Herbal Granules",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 58,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Pet-O-Care Digestive Churna?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": [
      {
        "label": "150 g",
        "price": 499,
        "mrp": 599
      },
      {
        "label": "300 g",
        "price": 899,
        "mrp": 1099
      }
    ]
  },
  {
    "id": "health-03",
    "category": "health",
    "titlePart1": "Triphala",
    "titlePart2": "Rasayana",
    "name": "Triphala & Amla Rasayana",
    "price": 399,
    "mrp": 480,
    "sizeLabel": "150 g",
    "featured": false,
    "image": "assets/images/prod-health-03.webp",
    "gallery": [
      "assets/images/prod-health-03.webp",
      "assets/images/detail-health.webp",
      "assets/images/ritual-health.webp"
    ],
    "videoUrl": "",
    "story": "Equal-part classical rasayana using sun-dried orchard amla, haritaki, and bibhitaki prepared slowly to deliver gentle daily gut cleansing and antioxidant support.",
    "herbs": [
      "Haritaki",
      "Bibhitaki",
      "Amla",
      "Black Salt"
    ],
    "meta": {
      "Net Weight": "150 g",
      "Best For": "Daily Immunity",
      "Format": "Coarse Granules",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 65,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Triphala & Amla Rasayana?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "health-04",
    "category": "health",
    "titlePart1": "Ashwagandha",
    "titlePart2": "Vitality",
    "name": "Ashwagandha Vitality Granules",
    "price": 549,
    "mrp": 650,
    "sizeLabel": "150 g",
    "featured": false,
    "image": "assets/images/prod-health-04.webp",
    "gallery": [
      "assets/images/prod-health-04.webp",
      "assets/images/detail-health.webp",
      "assets/images/ritual-health.webp"
    ],
    "videoUrl": "",
    "story": "Sustainably sourced Nagori ashwagandha root blended with soothing cardamom for warm evening milk—restores calm energy, resilience, and restful sleep.",
    "herbs": [
      "Nagori Ashwagandha",
      "Safed Musli",
      "Cardamom",
      "Shatavari"
    ],
    "meta": {
      "Net Weight": "150 g",
      "Best For": "Strength & Calm",
      "Format": "Herbal Granules",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 72,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Ashwagandha Vitality Granules?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "health-05",
    "category": "health",
    "titlePart1": "Tulsi",
    "titlePart2": "Giloy Drops",
    "name": "Tulsi Giloy Immunity Drops",
    "price": 329,
    "mrp": 399,
    "sizeLabel": "30 ml",
    "featured": false,
    "image": "assets/images/prod-health-05.webp",
    "gallery": [
      "assets/images/prod-health-05.webp",
      "assets/images/detail-health.webp",
      "assets/images/ritual-health.webp"
    ],
    "videoUrl": "",
    "story": "Steam-extracted pancha-tulsi and fresh giloy concentrated into a portable amber dropper bottle. Just three drops in warm water uplift seasonal resilience.",
    "herbs": [
      "Five Tulsi Varieties",
      "Giloy",
      "Ginger",
      "Clove"
    ],
    "meta": {
      "Net Weight": "30 ml",
      "Best For": "Seasonal Care",
      "Format": "Liquid Concentrate",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 79,
    "reviews": [
      {
        "author": "Ananya M.",
        "city": "Indore",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Texture aur natural fragrance dono bahut calm aur authentic lagte hain. Ek hafte mein hi difference mehsoos hua."
      },
      {
        "author": "Rohan K.",
        "city": "Pune",
        "rating": 5,
        "date": "Oct 2026",
        "text": "No synthetic smell, clean packaging aur bilkul gentle feel. Daily routine ab kaafi simple ho gaya hai."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Tulsi Giloy Immunity Drops?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "health-06",
    "category": "health",
    "titlePart1": "Brahmi",
    "titlePart2": "Sleep Oil",
    "name": "Brahmi Calm Sleep Blend",
    "price": 479,
    "mrp": 575,
    "sizeLabel": "100 ml",
    "featured": false,
    "image": "assets/images/prod-health-06.webp",
    "gallery": [
      "assets/images/prod-health-06.webp",
      "assets/images/detail-health.webp",
      "assets/images/ritual-health.webp"
    ],
    "videoUrl": "",
    "story": "A serene bedtime ritual oil steeped with jatamansi and brahmi leaves. Warmed gently on temples and soles of the feet to quiet busy thoughts before rest.",
    "herbs": [
      "Brahmi",
      "Jatamansi",
      "Shankhpushpi",
      "Sesame"
    ],
    "meta": {
      "Net Weight": "100 ml",
      "Best For": "Restful Night",
      "Format": "Crown & Foot Oil",
      "Purity": "Preservative-Free"
    },
    "rating": 4.9,
    "reviewCount": 22,
    "reviews": [
      {
        "author": "Meera S.",
        "city": "Jaipur",
        "rating": 5,
        "date": "Dec 2026",
        "text": "Family ke sabhi logon ke liye ek trustworthy herbal option mila. Packaging aur finish premium hai."
      },
      {
        "author": "Vikram D.",
        "city": "Bhopal",
        "rating": 4,
        "date": "Nov 2026",
        "text": "Pure natural feel hai, thoda sa lagao toh kaafi chalta hai. Definitely dobara order karunga."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Brahmi Calm Sleep Blend?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  },
  {
    "id": "health-07",
    "category": "health",
    "titlePart1": "Hing &",
    "titlePart2": "Saunf",
    "name": "Hing & Saunf Relief Powder",
    "price": 299,
    "mrp": 360,
    "sizeLabel": "100 g",
    "featured": false,
    "image": "assets/images/prod-health-07.webp",
    "gallery": [
      "assets/images/prod-health-07.webp",
      "assets/images/detail-health.webp",
      "assets/images/ritual-health.webp"
    ],
    "videoUrl": "",
    "story": "Our grandmother-inspired post-meal companion combining aromatic roasted fennel with pure compounded asafoetida for light, comfortable digestion after heavy meals.",
    "herbs": [
      "Pure Hing",
      "Roasted Saunf",
      "Dry Ginger",
      "Kala Namak"
    ],
    "meta": {
      "Net Weight": "100 g",
      "Best For": "After-Meal Relief",
      "Format": "Digestive Mix",
      "Purity": "Preservative-Free"
    },
    "rating": 4.8,
    "reviewCount": 29,
    "reviews": [
      {
        "author": "Kavita R.",
        "city": "Ahmedabad",
        "rating": 5,
        "date": "Nov 2026",
        "text": "Pehle skeptical thi, par result bahut soft aur genuine mila. Zero irritation on sensitive skin."
      }
    ],
    "faqs": [
      {
        "q": "How often should I use Hing & Saunf Relief Powder?",
        "a": "For best results, include it steadily in your morning or evening daily routine as directed on the jar label."
      },
      {
        "q": "Is it free from parabens and harsh chemicals?",
        "a": "Yes, every small batch uses pure botanicals, cold-pressed oils, and natural mineral earths with zero synthetic preservatives."
      }
    ],
    "variants": []
  }
];
