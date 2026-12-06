/*
 * Divisiri — central content configuration
 * Editable data used to render navigation, footer links, FAQ, journal
 * previews, and the product catalogue. Keeping this data here means
 * copy can be updated in one place instead of across every page.
 */

/* Primary navigation, shared by every page */
const DIVISIRI_NAV_LINKS = [
  { label: "About Us", href: "about.html" },
  { label: "Products", href: "products.html" },
  { label: "Institutional Sales", href: "institutional.html" },
  { label: "Private Label", href: "private-label.html" },
  { label: "Media & Publications", href: "journal.html" },
  { label: "Contact", href: "contact.html" },
];

/* Four ways Divisiri works, shown as an interactive tab strip on the homepage */
const DIVISIRI_PILLARS = [
  {
    label: "Own Brands",
    heading: "Own Brands",
    body: "Health and wellness products sold directly under the Divisiri name, across medical nutrition and Ayur / Nutri cosmetics.",
    cta: "Explore our products",
    href: "products.html",
  },
  {
    label: "Private Label",
    heading: "Private Label",
    body: "Your brand, our products. We develop and supply wellness and nutrition products under your own label, with packaging and label coordination.",
    cta: "Discuss private label",
    href: "private-label.html",
  },
  {
    label: "Institutional Sales",
    heading: "Institutional & Hospital Sales",
    body: "Supply of medical nutrition and healthcare products to hospitals and institutions, with dependable volumes and documentation.",
    cta: "Institutional enquiries",
    href: "institutional.html",
  },
  {
    label: "Direct Supply",
    heading: "Direct Supply of Healthcare Products",
    body: "Direct supply of healthcare products so patients can access them at affordable prices.",
    cta: "Get in touch",
    href: "contact.html",
  },
];

/* Footer link columns, shared by every page */
const DIVISIRI_FOOTER_GROUPS = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "about.html" },
      { label: "Careers", href: "careers.html" },
      { label: "Media & Publications", href: "journal.html" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Products", href: "products.html" },
      { label: "Institutional Sales", href: "institutional.html" },
      { label: "Private Label", href: "private-label.html" },
      { label: "Quality & Safety", href: "quality-safety.html" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "FAQ", href: "faq.html" },
      { label: "Contact", href: "contact.html" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "privacy.html" },
      { label: "Terms & Conditions", href: "terms.html" },
      { label: "Shipping Policy", href: "shipping.html" },
      { label: "Returns & Refunds", href: "returns.html" },
      { label: "Wellness Disclaimer", href: "disclaimer.html" },
      { label: "Accessibility Statement", href: "accessibility.html" },
    ],
  },
];

/* FAQ data, rendered on faq.html and mirrored in FAQPage JSON-LD */
const DIVISIRI_FAQS = [
  {
    question: "What is Divisiri?",
    answer:
      "Divisiri is a wellness brand offering a comprehensive, holistic approach to human well-being through the science of wellness. We sell our own-brand health products, develop private-label products, and supply healthcare products to institutions and hospitals.",
  },
  {
    question: "What products does Divisiri offer?",
    answer:
      "Our products fall into two categories: Medical Nutrition (including disease-oriented nutrition such as cancer and diabetes support, and lifestyle nutrition for joint health, weight management, stress and anxiety, and sleep) and Ayur / Nutri Cosmetics (natural cosmetics for hair, skin and nails, and edible cosmetics).",
  },
  {
    question: "Are Divisiri products made with natural ingredients?",
    answer:
      "Our Ayur / Nutri Cosmetics are formulated with natural ingredients. Ingredient lists and product details are shown on each product page.",
  },
  {
    question: "Are Divisiri products certified?",
    answer:
      "Certification details for our cosmetic products will be published once verified. Please contact us for current documentation.",
  },
  {
    question: "Can I buy Divisiri products directly?",
    answer:
      "Yes. We sell our own-brand products directly and supply healthcare products at affordable prices. Contact us to place an order or ask about availability in your area.",
  },
  {
    question: "Do you supply hospitals and institutions?",
    answer:
      "Yes. Our institutional sales team supplies medical nutrition and healthcare products to hospitals and institutions. Visit the Institutional Sales page or contact us to discuss requirements.",
  },
  {
    question: "Do you offer private-label products?",
    answer:
      "Yes. We develop and supply products under your own brand, including product selection, packaging and label coordination. Visit the Private Label page to start an enquiry.",
  },
  {
    question: "Are medical nutrition products a substitute for medical treatment?",
    answer:
      "No. Medical nutrition products are intended to be used under the guidance of a qualified healthcare professional. They are not a substitute for diagnosis, treatment, or medical advice. Please read our Wellness Disclaimer.",
  },
  {
    question: "What is an FSMP or FSDU product?",
    answer:
      "FSMP (Food for Special Medical Purposes) and FSDU (Food for Special Dietary Uses) are regulated categories of nutrition products. Where a product falls into one of these categories, its use is subject to applicable regulations and professional guidance.",
  },
  {
    question: "Where are Divisiri products available?",
    answer:
      "Availability varies by product and region. Contact us to confirm whether a product is available to you.",
  },
  {
    question: "How can I request a product catalogue or price list?",
    answer:
      "Use the Contact page and select Product enquiry, or Institutional enquiry if you are a hospital or institution.",
  },
  {
    question: "How can I report a product concern?",
    answer:
      "Please use the Contact page and select Customer support. If your question relates to a medication, medical condition, or personal health decision, please consult a qualified healthcare professional rather than relying on website content.",
  },
];

/* Journal article previews, rendered on journal.html */
const DIVISIRI_JOURNAL_ARTICLES = [
  {
    title: "What Makes a Wellness Product Meaningful?",
    category: "Consumer Wellness",
    author: "[Author placeholder]",
    date: "[Date placeholder]",
    readingTime: "4 min read",
    excerpt:
      "Meaningful wellness products start with a real, well-understood consumer need rather than a passing trend. This piece explores how Divisiri thinks about that starting point.",
    status: "Draft — pending review",
  },
  {
    title: "From Ingredient Idea to Finished Product.",
    category: "Product Development",
    author: "[Author placeholder]",
    date: "[Date placeholder]",
    readingTime: "5 min read",
    excerpt:
      "An ingredient idea has to travel a long way before it becomes a finished product. Here is a general look at the stages that journey tends to involve.",
    status: "Draft — pending review",
  },
  {
    title: "Understanding Nutraceutical Product Development.",
    category: "Nutraceuticals",
    author: "[Author placeholder]",
    date: "[Date placeholder]",
    readingTime: "6 min read",
    excerpt:
      "Nutraceutical development sits at the intersection of nutrition science and product design. This article introduces the basic vocabulary and considerations.",
    status: "Draft — pending review",
  },
  {
    title: "How Consumer Needs Shape Wellness Innovation.",
    category: "Nutrition",
    author: "[Author placeholder]",
    date: "[Date placeholder]",
    readingTime: "4 min read",
    excerpt:
      "Innovation works best when it responds to a clearly understood need. We look at how consumer insight informs the early stages of concept development.",
    status: "Draft — pending review",
  },
  {
    title: "Traditional Knowledge in Modern Wellness Formulation.",
    category: "Ayurveda & Traditional Knowledge",
    author: "[Author placeholder]",
    date: "[Date placeholder]",
    readingTime: "5 min read",
    excerpt:
      "Traditional botanical knowledge can inform modern wellness formats when approached with care, education, and respect for its origins.",
    status: "Draft — pending review",
  },
  {
    title: "What to Look for on a Wellness Product Label.",
    category: "Ingredient Education",
    author: "[Author placeholder]",
    date: "[Date placeholder]",
    readingTime: "3 min read",
    excerpt:
      "Product labels carry a lot of information. This introductory piece walks through the general categories of information consumers often look for.",
    status: "Draft — pending review",
  },
  {
    title: "The Role of Quality Review in Product Development.",
    category: "Quality & Safety",
    author: "[Author placeholder]",
    date: "[Date placeholder]",
    readingTime: "5 min read",
    excerpt:
      "Quality review is woven throughout product development rather than added at the end. We outline where it typically fits into the process.",
    status: "Draft — pending review",
  },
  {
    title: "Designing Better Everyday Nutrition Solutions.",
    category: "Functional Foods",
    author: "[Author placeholder]",
    date: "[Date placeholder]",
    readingTime: "4 min read",
    excerpt:
      "Everyday nutrition solutions need to fit real routines. This article considers how format, convenience, and nutrition intersect in practice.",
    status: "Draft — pending review",
  },
];

const DIVISIRI_JOURNAL_CATEGORIES = [
  "Nutrition",
  "Nutraceuticals",
  "Functional Foods",
  "Ayurveda & Traditional Knowledge",
  "Personal Care",
  "Product Development",
  "Ingredient Education",
  "Quality & Safety",
  "Consumer Wellness",
  "Industry Insights",
];

/* Product categories (name + accent colour), in display order */
const DIVISIRI_PRODUCT_CATEGORY_META = [
  {
    "name": "Detox & Gut Health",
    "color": "#2f6b4a"
  },
  {
    "name": "VMS & Immunity",
    "color": "#2f5bb7"
  },
  {
    "name": "Energy & Vitality",
    "color": "#cf7a2b"
  },
  {
    "name": "Stress, Anxiety & Sleep",
    "color": "#592e86"
  },
  {
    "name": "Bone & Joint Health",
    "color": "#b08a2e"
  },
  {
    "name": "ERAS",
    "color": "#a03563"
  },
  {
    "name": "Fat Burner",
    "color": "#d95f3b"
  }
];
const DIVISIRI_PRODUCT_CATEGORIES = DIVISIRI_PRODUCT_CATEGORY_META.map(function (c) { return c.name; });

/* Product catalogue, rendered on products.html. Images: assets/images/products/<id>.webp */
const DIVISIRI_PRODUCTS = [
  {
    "id": "charcoal-pro",
    "name": "CharcoalPro",
    "tagline": "Natural Gut Detox",
    "pack": "30 Capsules",
    "composition": "Activated Charcoal (coconut shell) 500 mg + Bacillus coagulans 2 billion CFU",
    "indication": "Indigestion, bloating & flatulence; gut detox",
    "category": "Detox & Gut Health"
  },
  {
    "id": "green-good",
    "name": "GreenGood",
    "tagline": "Plant Powered Wellness",
    "pack": "1 g × 30 Serves",
    "composition": "Sodium Copper Chlorophyllin 50 mg + Guarana Seed Extract 50 mg per serve",
    "indication": "Oxidative stress, low haemoglobin & fatigue",
    "category": "Detox & Gut Health"
  },
  {
    "id": "herbosome",
    "name": "Herbosome",
    "tagline": "Liposomal Curcumin",
    "pack": "30 Veg Capsules",
    "composition": "Liposomal Curcumin 500 mg (22% curcuminoids, HERBOSOME technology) + Piperine 5 mg",
    "indication": "Pain & inflammation, peptic ulcers, IBS / IBD",
    "category": "Detox & Gut Health"
  },
  {
    "id": "herbagut",
    "name": "HerbaGut",
    "tagline": "Natural Gut Health Formula",
    "pack": "30 Veg Capsules",
    "composition": "HERBAGUT® Blend 400 mg + Bacillus coagulans 2 billion CFU",
    "indication": "IBS, abdominal bloating and gut dysbiosis",
    "category": "Detox & Gut Health"
  },
  {
    "id": "vita-dk7",
    "name": "VitaDK7",
    "tagline": "D3-600 IU + K2-7 55 mcg",
    "pack": "30 Veg Capsules",
    "composition": "Vitamin D3 600 IU + Vitamin K2-7 55 mcg (100% RDA)",
    "indication": "Osteoporosis risk, bone & nerve health",
    "category": "VMS & Immunity"
  },
  {
    "id": "momvit",
    "name": "MomVit",
    "tagline": "UNIMMAP MMS Formula (WHO Rec)",
    "pack": "30 Tablets",
    "composition": "UNIMMAP MMS: 15 micronutrients incl. Iron 30 mg, Folic Acid 680 mcg & Iodine 150 mcg",
    "indication": "Pregnancy anaemia, fetal growth & maternal fatigue",
    "category": "VMS & Immunity"
  },
  {
    "id": "dailyvit",
    "name": "DailyVit",
    "tagline": "Daily Dose of Wellness",
    "pack": "30 Veg Capsules",
    "composition": "24 vitamins & minerals + Curcumin, Ginkgo, Green Tea & Citrus Bioflavonoids",
    "indication": "Daily nutrient gaps, low energy & general wellness",
    "category": "VMS & Immunity"
  },
  {
    "id": "primmune-pro",
    "name": "Primmune Pro",
    "tagline": "Innate Immunity Booster",
    "pack": "60 Veg Capsules",
    "composition": "Shiitake extract (AHCC) 500 mg + Vitamins D3, C, E, B6, Zinc & Beta-carotene",
    "indication": "Immune compromised, recurrent infections & seasonal flu",
    "category": "VMS & Immunity"
  },
  {
    "id": "cordyvital",
    "name": "CordyVital",
    "tagline": "Goodness of Cordyceps",
    "pack": "30 Capsules",
    "composition": "Cordyceps sinensis extract 500 mg (0.2% Adenosine, 1% Cordycepin by HPLC)",
    "indication": "Fatigue, low vitality, inflammation & oxidative stress",
    "category": "Energy & Vitality"
  },
  {
    "id": "menmaxx",
    "name": "MenMaxx",
    "tagline": "Energy Booster",
    "pack": "30 Capsules",
    "composition": "Ashwagandha, Arjuna, Bellirica",
    "indication": "Stress and anxiety induced erectile dysfunction, endurance",
    "category": "Energy & Vitality"
  },
  {
    "id": "power-fresh-plus",
    "name": "PowerFresh+",
    "tagline": "Instant Energy Drink",
    "pack": "150 g Powder",
    "composition": "Natural Caffeine 50 mg, Green Tea 50 mg, Taurine 75 mg, Vit C, B-vitamins & electrolytes per 5 g",
    "indication": "Fatigue, low energy & endurance",
    "category": "Energy & Vitality"
  },
  {
    "id": "stressnil",
    "name": "Stress-Nil",
    "tagline": "Unwind Naturally",
    "pack": "30 Veg Capsules",
    "composition": "Bioactive Milk Peptides, Saffron, Ginkgo & Natural Caffeine + Magnesium, B6, B12",
    "indication": "Day-to-day stress, low mood & cognitive fatigue",
    "category": "Stress, Anxiety & Sleep"
  },
  {
    "id": "sadnil",
    "name": "SAD-Nil",
    "tagline": "Peace of Mind, Naturally",
    "pack": "30 Veg Capsules",
    "composition": "Ashwagandha, Brahmi, Shankhapushpi & Amla extracts + D3, B6, B9, B12, Zinc, Mg",
    "indication": "Stress, anxiety, low mood & poor focus",
    "category": "Stress, Anxiety & Sleep"
  },
  {
    "id": "sleep-support",
    "name": "Sleep Support",
    "tagline": "Reclaim your Calm",
    "pack": "30 Veg Capsules",
    "composition": "Bioactive Milk Peptides 100 mg, L-Tryptophan, Glycine, L-Theanine, Ginkgo + Mg, B6, B12",
    "indication": "Insomnia & poor sleep quality (non habit-forming)",
    "category": "Stress, Anxiety & Sleep"
  },
  {
    "id": "bonfortis-k2",
    "name": "Bonfortis-K2",
    "tagline": "Calcium + Vitamin D3 + K2-7",
    "pack": "30 Tablets",
    "composition": "Calcium 300 mg (3 sources) + Vitamin D3 300 IU + K2-7 27.5 mcg + Mg, Zinc, B12",
    "indication": "Osteopenia, calcium deficiency & risk of osteoporosis",
    "category": "Bone & Joint Health"
  },
  {
    "id": "orthoflex-pro",
    "name": "Orthoflex Pro",
    "tagline": "Advanced Stem Cell Support",
    "pack": "750 g Powder",
    "composition": "StemCell Regeneration Blend 3500 mg (Glucosamine, Quercetin, Turmeric) + Vit C & D3",
    "indication": "Joint inflammation, stiffness & poor flexibility",
    "category": "Bone & Joint Health"
  },
  {
    "id": "optimeal-pro",
    "name": "Optimeal Pro",
    "tagline": "Semi Elemental Diet (SED)",
    "pack": "500 g Powder",
    "composition": "Hydrolysed whey protein 30 g/serve + Glutamine, BCAA, MCT, Probiotic & Enzymes",
    "indication": "Malabsorption, post-surgery recovery & enteral feeding",
    "category": "ERAS"
  },
  {
    "id": "optimeal-maxx",
    "name": "Optimeal Max",
    "tagline": "Hypermetabolic Diet (HMD)",
    "pack": "500 g Powder",
    "composition": "Whey + casein protein 11.6 g/serve, BCAA, Glutamine, MCT, FOS + 30 micronutrients",
    "indication": "Chronic illness, hypermetabolic states & weakness",
    "category": "ERAS"
  },
  {
    "id": "healogen",
    "name": "Healogen",
    "tagline": "Enhanced Wound Healing",
    "pack": "200 g Powder",
    "composition": "Whey, Glutamine & Collagen peptides, BCAA, CoQ10, Vit A, C, E + Probiotic 10 billion CFU",
    "indication": "Post-surgical wounds, tissue repair & recovery",
    "category": "ERAS"
  },
  {
    "id": "shredd-360",
    "name": "Shredd-360",
    "tagline": "Thermogenic Fat Burner",
    "pack": "300 g Powder",
    "composition": "Herbal thermogenic blend: Fenugreek, Curry Leaf, Tulsi, Cinnamon, Black Pepper & Turmeric",
    "indication": "Slow metabolism & weight management",
    "category": "Fat Burner"
  },
  {
    "id": "omegasea",
    "name": "OmegaSea",
    "tagline": "Sea Buckthorn Oil Capsules",
    "pack": "30 Liquid-filled Capsules",
    "composition": "Sea Buckthorn Oil 500 mg: natural source of Omega 3, 6, 7 & 9",
    "indication": "Cardiovascular health & dyslipidemia, dry, rough skin",
    "category": "Fat Burner"
  }
];

