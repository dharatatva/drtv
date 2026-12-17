/**
 * Dharatatva — Site Config (Admin-Editable)
 * Logo, brand name, audio URL, WhatsApp support aur animation timings
 * sab yahin se badal sakte hain — bina HTML/CSS chhue.
 */
window.DT_CONFIG = {
  brandName: "Dharatatva",
  brandTagline: "Elements of Earth",
  // Apna final logo PNG/SVG replace karne ke liye sirf yeh path badlein:
  logoPath: "assets/logo.svg",
  // Real ambient flute/nature MP3 lagana ho to path daalein (e.g. "assets/audio/ambient.mp3").
  // Blank chhodne par built-in offline Web Audio calm tanpura + nature breeze chalega!
  ambientAudioUrl: "",
  // Support WhatsApp number (country code ke bina ya 91 ke saath)
  whatsappNumber: "919800000000",
  currency: "₹",
  // Intro animation timings (milliseconds)
  timings: {
    preloaderMs: 1050,     // 000% -> 100% counter
    orbitMs: 1050,         // Flagship product cards orbiting around logo
    mergeBlastMs: 560,     // Center merge + spring blast
    logoDockMs: 560,       // Center logo -> top-center header FLIP glide
    bottomDockDelayMs: 260 // Delayed soft bottom dock rise
  },
  // List View dwell & preview clip timing
  listView: {
    dwellBeforeBufferMs: 950, // Center circle par kitni der rukne ke baad autoplay shuru ho
    bufferPreviewMs: 650,     // Demo fallback shimmer duration (real video par native buffering chalega)
    demoClipDurationMs: 6000  // Fallback preview loop length (real video par actual duration chalega)
  },
  // Text labels (EN / HI quick toggle support)
  labels: {
    en: {
      loading: "LOADING...",
      skip: "Skip",
      grid: "Grid",
      list: "List",
      all: "All",
      categories: { men: "Men", women: "Women", kids: "Kids", health: "Health" },
      menuStory: "Our Story",
      menuTrack: "Track Order",
      menuFaq: "FAQ",
      menuSupport: "WhatsApp Support",
      menuReplay: "Replay Intro",
      menuLang: "Language",
      details: "Details",
      reviews: "Reviews",
      faq: "FAQ",
      addToCart: "Add to Cart",
      addedToCart: "Added",
      options: "Options",
      videoPaused: "Paused · Tap to play",
      videoPlaying: "Tap circle to pause",
      tapForDetails: "Tap image for details",
      cartTitle: "Your Bag",
      cartEmpty: "Abhi aapke bag mein koi product nahi hai.",
      cartPlaceholderNote: "Cart drawer aur checkout flow next step mein finalize honge. Abhi aap yahan selected items dekh aur adjust kar sakte hain.",
      subtotal: "Subtotal",
      clearBag: "Clear Bag",
      close: "Close",
      herbsLabel: "Key Botanicals",
      reviewsHeading: "Customer Experiences",
      faqHeading: "Frequently Asked",
      replayHint: "Double-tap or tap menu → Replay Intro",
      back: "Back",
      itemsCount: "items"
    },
    hi: {
      loading: "LOAD HO RAHA HAI...",
      skip: "Skip",
      grid: "Grid",
      list: "List",
      all: "Sabhi",
      categories: { men: "Men", women: "Women", kids: "Kids", health: "Health" },
      menuStory: "Hamari Kahani",
      menuTrack: "Order Track Karein",
      menuFaq: "Sawaal-Jawaab",
      menuSupport: "WhatsApp Madad",
      menuReplay: "Intro Dobara Dekhein",
      menuLang: "Bhasha",
      details: "Jankari",
      reviews: "Reviews",
      faq: "FAQ",
      addToCart: "Bag Mein Jodein",
      addedToCart: "Jod Diya",
      options: "Size",
      videoPaused: "Ruka Hua · Tap se Play",
      videoPlaying: "Rukne ke liye circle tap karein",
      tapForDetails: "Detail ke liye photo tap karein",
      cartTitle: "Aapka Bag",
      cartEmpty: "Abhi bag khaali hai.",
      cartPlaceholderNote: "Cart drawer aur checkout flow hum agle step mein final karenge. Abhi yahan added items dikh rahe hain.",
      subtotal: "Kul Rashi",
      clearBag: "Khaali Karein",
      close: "Band Karein",
      herbsLabel: "Mukhya Jadi-Bootiyan",
      reviewsHeading: "Grahakon ke Anubhav",
      faqHeading: "Aksar Pooche Gaye Sawaal",
      replayHint: "Menu se Replay Intro chala sakte hain",
      back: "Peeche",
      itemsCount: "products"
    }
  },
  // Secondary menu modal content (Our Story, Track Order, Global FAQ)
  brandStory: {
    heading: "Rooted in Earth, Crafted Slowly",
    paragraphs: [
      "Dharatatva began with a quiet belief: everyday care should come straight from whole roots, barks, leaves, and cold-pressed seed oils — never synthetic fillers or harsh foaming agents.",
      "Every Men, Women, Kids, and Health formulation is steeped, filtered, and prepared in small seasonal batches using traditional Ayurvedic wisdom alongside modern hygiene standards.",
      "Our dark granular churnas preserve volatile herbal aroma longer than fine powders, while our cleansers, oils, and moisturizers consolidate daily rituals into honest, all-in-one care."
    ]
  },
  globalFaqs: [
    { q: "Are all products free from synthetic preservatives?", a: "Yes — all formulations rely on natural botanical extracts, plant oils, and low-moisture granular formats with zero parabens, sulphates, or artificial colors." },
    { q: "How long does shipping take across India?", a: "Orders typically dispatch within 1–2 working days and reach most Indian pin codes in 3–6 working days." },
    { q: "Can I use a single routine for Men, Women & Kids?", a: "Yes, each collection is thoughtfully balanced for its specific skin, hair, or age profile so families can pick pure daily essentials without multi-step clutter." },
    { q: "What is the shelf life of herbal churnas and oils?", a: "Unopened bottles and granular jars stay fresh for 12–18 months when stored in a cool, dry place away from direct sunlight." }
  ]
};
