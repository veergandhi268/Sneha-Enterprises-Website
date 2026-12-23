export type PortfolioCategory = "all" | "corporate" | "exhibition" | "real-estate" | "print-digital" | "jewelry" | "luxury";

export interface ProjectItem {
  readonly slug: string;
  readonly title: string;
  readonly client: string;
  readonly filterCategories: readonly Exclude<PortfolioCategory, "all">[];
  readonly workDone: readonly string[];
  readonly thumbnail: string;
  readonly thumbMode?: "logo" | "photo";
  readonly brandLogo?: string;
  readonly gallery: readonly string[];
  readonly similar: readonly string[];
}

export interface FeaturedHomeCard {
  readonly slug: string;
  readonly title: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly pills: readonly string[];
}

export const HOME_FEATURED_CARDS: readonly FeaturedHomeCard[] = [
  {
    slug: "ambaram-live-the-high-life",
    title: "Ambaram – Live the High Life",
    image: "/assets/images/portfolio/Amabram_feature_image-1.jpg",
    imageAlt: "Ambaram High-Rise Real Estate",
    pills: ["Luxury Real Estate Campaign", "Architectural Brochure", "On-Site Branding"]
  },
  {
    slug: "acufine-life-sciences",
    title: "Acufine Lifesciences",
    image: "/assets/images/portfolio/Acufine-Logo-1.jpg",
    imageAlt: "Acufine Lifesciences",
    pills: ["Pharma Visual Identity", "3D Packaging Design", "Exhibition Stall Display"]
  },
  {
    slug: "kings-diamond-jewellry",
    title: "KINGS Diamond & Jewellry",
    image: "/assets/images/portfolio/Kings_Feature_image.jpg",
    imageAlt: "KINGS Diamond Jewelry",
    pills: ["High-End Diamond Branding", "Luxury Print Catalog", "Social Media Campaigns"]
  },
  {
    slug: "friends",
    title: "Friends Business Bay",
    image: "/assets/images/portfolio/Home_2.jpg",
    imageAlt: "Friends Business Bay",
    pills: ["Commercial Site Signage", "Sales Brochure", "Outdoor Advertising"]
  },
  {
    slug: "alpine_primo",
    title: "ALPINE PRIMO",
    image: "/assets/images/portfolio/Home_1.jpg",
    imageAlt: "Alpine Primo",
    pills: ["Real Estate Branding", "Luxury Print Collateral", "Sales Literature"]
  },
  {
    slug: "cox-kings",
    title: "Cox & Kings",
    image: "/assets/images/portfolio/logos/cox_kings.png",
    imageAlt: "Cox & Kings Official Logo",
    pills: ["Global Travel Literature", "Print Media Campaign", "Promotional Collateral"]
  }
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    "slug": "acufine-life-sciences",
    "title": "Acufine Lifesciences",
    "client": "Acufine Life Sciences",
    "filterCategories": [
      "corporate",
      "print-digital"
    ],
    "workDone": [
      "Pharma Visual Identity",
      "3D Packaging Design",
      "Corporate Brochure",
      "Exhibition Stall Display"
    ],
    "thumbnail": "/assets/images/portfolio/Acufine-Logo-1.jpg",
    "gallery": [
      "/assets/images/portfolio/Acufine-Logo-2.jpg",
      "/assets/images/portfolio/Accufine.jpg",
      "/assets/images/portfolio/brochure.jpg",
      "/assets/images/portfolio/web.jpg",
      "/assets/images/portfolio/Stall.jpg"
    ],
    "similar": [
      "unicorn",
      "kings-diamond-jewellry",
      "wockhardt"
    ]
  },
  {
    "slug": "ambaram-live-the-high-life",
    "title": "Ambaram – Live the High Life",
    "client": "Shree Varad Homes",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Luxury High-Rise Campaign",
      "Real Estate Brochure",
      "On-Site Branding",
      "Digital Launch Experience"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ambaram.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/shree_varad_builders_developers_llp.png",
    "gallery": [
      "/assets/images/portfolio/Ambaram-Banner-1.jpg",
      "/assets/images/portfolio/Ambaram_1.jpg",
      "/assets/images/portfolio/Ambaram_2.jpg",
      "/assets/images/portfolio/Ambaram_3.jpg"
    ],
    "similar": [
      "friends",
      "prem-nagar-legacy",
      "seasons-jawhara"
    ]
  },
  {
    "slug": "arihant-group",
    "title": "Arihant Group",
    "client": "Arihant Group",
    "filterCategories": [
      "corporate",
      "real-estate"
    ],
    "workDone": [
      "Corporate Brand Literature",
      "Print Strategy",
      "Property Catalog"
    ],
    "thumbnail": "/assets/images/portfolio/Arihant_feature.jpg",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/Arihant_banner.jpg",
      "/assets/images/portfolio/Arihant-Group.jpg"
    ],
    "similar": [
      "unicorn",
      "dovoy",
      "ambaram-live-the-high-life"
    ]
  },
  {
    "slug": "cox-kings",
    "title": "Cox & Kings",
    "client": "Cox & Kings",
    "filterCategories": [
      "print-digital",
      "luxury"
    ],
    "workDone": [
      "Global Travel Literature",
      "Print Campaign",
      "Promotional Media"
    ],
    "thumbnail": "/assets/images/portfolio/logos/cox_kings.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/Cox_kings_banner.jpg",
      "/assets/images/portfolio/CoX_kings.jpg",
      "/assets/images/portfolio/CoX_kings_2.jpg"
    ],
    "similar": [
      "dovoy",
      "alpine_primo",
      "shreeji"
    ]
  },
  {
    "slug": "kings-diamond-jewellry",
    "title": "KINGS Diamond & Jewellry",
    "client": "KINGS Diamond & Jewellry",
    "filterCategories": [
      "luxury",
      "print-digital"
    ],
    "workDone": [
      "High-End Diamond Branding",
      "Luxury Print Catalog",
      "Social Media Campaigns"
    ],
    "thumbnail": "/assets/images/portfolio/Kings_Feature_image.jpg",
    "gallery": [
      "/assets/images/portfolio/Kingsbanner.jpg",
      "/assets/images/portfolio/Kings.jpg"
    ],
    "similar": [
      "arihant-group",
      "cox-kings",
      "dovoy"
    ]
  },
  {
    "slug": "unicorn",
    "title": "Unicorn",
    "client": "Avighna Industries LLP",
    "filterCategories": [
      "corporate",
      "print-digital"
    ],
    "workDone": [
      "Industrial Brand Identity",
      "Product Catalog",
      "Corporate Stationery"
    ],
    "thumbnail": "/assets/images/portfolio/logo.jpg",
    "gallery": [
      "/assets/images/portfolio/logo.jpg",
      "/assets/images/portfolio/unicorn-1.jpg",
      "/assets/images/portfolio/unicorn-2.jpg",
      "/assets/images/portfolio/unicorn-4.jpg"
    ],
    "similar": [
      "kings-diamond-jewellry",
      "friends",
      "arihant-group"
    ]
  },
  {
    "slug": "alpine_primo",
    "title": "ALPINE PRIMO",
    "client": "Alpine Infraheights LLP",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "3D Render Showcase",
      "Architectural Brochure",
      "Social Media Creatives"
    ],
    "thumbnail": "/assets/images/portfolio/Home_1.jpg",
    "thumbMode": "photo",
    "brandLogo": "/assets/images/clients/alpine_infraheights_llp.png",
    "gallery": [
      "/assets/images/portfolio/LOGO2.jpg",
      "/assets/images/portfolio/3.jpg",
      "/assets/images/portfolio/Almimo.jpg",
      "/assets/images/portfolio/ALPINE-PRIMO_2.jpg"
    ],
    "similar": [
      "wockhardt",
      "shreeji",
      "cox-kings"
    ]
  },
  {
    "slug": "star-rays",
    "title": "Star Rays",
    "client": "Star Rays",
    "filterCategories": [
      "luxury",
      "corporate"
    ],
    "workDone": [
      "Diamond Brand Identity",
      "Exhibition Display Design",
      "Luxury Print Collateral"
    ],
    "thumbnail": "/assets/images/portfolio/star_rays_user_cover.png",
    "gallery": [
      "/assets/images/portfolio/Star_rays_banner.jpg",
      "/assets/images/portfolio/Star_ray_img1-scaled.jpg",
      "/assets/images/portfolio/Star_ray_img2.jpg"
    ],
    "similar": [
      "dovoy",
      "acufine-life-sciences",
      "friends"
    ]
  },
  {
    "slug": "friends",
    "title": "Friends Business Bay",
    "client": "Friends the Realtors",
    "filterCategories": [
      "real-estate",
      "corporate"
    ],
    "workDone": [
      "Commercial Site Signage",
      "Sales Brochure",
      "Outdoor Advertising & Social Ads"
    ],
    "thumbnail": "/assets/images/portfolio/logos/friends_business_bay.jpg",
    "thumbMode": "photo",
    "brandLogo": "/assets/images/clients/paresh_asher_hiren_asher.png",
    "gallery": [
      "/assets/images/portfolio/Logo-2.jpg",
      "/assets/images/portfolio/Brochure.jpg",
      "/assets/images/portfolio/social.jpg",
      "/assets/images/portfolio/ad.jpg",
      "/assets/images/portfolio/site-branding.jpg",
      "/assets/images/portfolio/signage.jpg"
    ],
    "similar": [
      "cox-kings",
      "alpine_primo",
      "arihant-group"
    ]
  },
  {
    "slug": "prem-nagar-legacy",
    "title": "Prem Nagar Legacy",
    "client": "Chheda Group",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Heritage Builder Profile",
      "Luxury Sales Brochure",
      "Print Campaign"
    ],
    "thumbnail": "/assets/images/portfolio/logos/prem_nagar_legacy.png",
    "thumbMode": "photo",
    "brandLogo": "/assets/images/clients/chheda_group.png",
    "gallery": [
      "/assets/images/portfolio/Prem-nagar_-banner-1.jpg",
      "/assets/images/portfolio/Prem-nagar_ime_1-1.jpg",
      "/assets/images/portfolio/Prem-nagar_ime_2-1.jpg",
      "/assets/images/portfolio/Prem_nagar_1.jpg",
      "/assets/images/portfolio/Prem_nagar_2.jpg",
      "/assets/images/portfolio/Sneha-Enterprises-Builders-Profile_Page_15-1.jpg"
    ],
    "similar": [
      "ambaram-live-the-high-life",
      "friends",
      "shreeji"
    ]
  },
  {
    "slug": "shreeji",
    "title": "SHREEJI",
    "client": "Shreeji Developers",
    "filterCategories": [
      "real-estate",
      "corporate"
    ],
    "workDone": [
      "Real Estate Branding",
      "Luxury Property Literature",
      "Site Collateral"
    ],
    "thumbnail": "/assets/images/portfolio/shreeji_user_cover.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/Shreeji.jpg",
      "/assets/images/portfolio/Shriji.jpg"
    ],
    "similar": [
      "prem-nagar-legacy",
      "alpine_primo",
      "arihant-group"
    ]
  },
  {
    "slug": "wockhardt",
    "title": "Wockhardt",
    "client": "Wockhardt Hospitals",
    "filterCategories": [
      "corporate",
      "print-digital"
    ],
    "workDone": [
      "Healthcare Brand Literature",
      "Patient Awareness Campaign",
      "Hospital Print Media"
    ],
    "thumbnail": "/assets/images/Wockhard.png",
    "gallery": [
      "/assets/images/portfolio/wockhardt_banner.jpg",
      "/assets/images/portfolio/Wockhardt_1.jpg",
      "/assets/images/portfolio/Wockhardt_2.jpg"
    ],
    "similar": [
      "acufine-life-sciences",
      "alpine_primo",
      "cox-kings"
    ]
  },
  {
    "slug": "dovoy",
    "title": "Dovoy",
    "client": "Dovoy Global",
    "filterCategories": [
      "corporate",
      "print-digital"
    ],
    "workDone": [
      "E-Commerce Web Design",
      "Digital Marketing Creatives",
      "Custom Product Packaging"
    ],
    "thumbnail": "/assets/images/portfolio/Logo-1.jpg",
    "gallery": [
      "/assets/images/portfolio/Dovoy_banner.jpg",
      "/assets/images/portfolio/Ad.jpg",
      "/assets/images/portfolio/Bag.jpg"
    ],
    "similar": [
      "star-rays",
      "cox-kings",
      "unicorn"
    ]
  },
  {
    "slug": "seasons-jawhara",
    "title": "Seasons Jawhara",
    "client": "Seasons Jawhara",
    "filterCategories": [
      "luxury",
      "print-digital"
    ],
    "workDone": [
      "Fine Jewelry Catalog",
      "Luxury Brand Identity",
      "Print Campaign"
    ],
    "thumbnail": "/assets/images/portfolio/seasons_user_cover.jpg",
    "gallery": [
      "/assets/images/portfolio/Seasons_banner.jpg",
      "/assets/images/portfolio/SEASON-BY-JAWHARA.jpg"
    ],
    "similar": [
      "ambaram-live-the-high-life",
      "alpine_primo",
      "shreeji"
    ]
  },
  {
    "slug": "ng-eclat",
    "title": "NG Eclat",
    "client": "RNA Builders NG",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Brand Development",
      "Luxury Brochure",
      "Carry Bag",
      "Site Hoarding & Branding"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ng_eclat.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/RNA.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_02.jpg",
      "/assets/images/portfolio/projects/page_03.jpg"
    ],
    "similar": [
      "ocean-breeze",
      "belmonte-corner",
      "ng-valencia"
    ]
  },
  {
    "slug": "ocean-breeze",
    "title": "Ocean Breeze",
    "client": "Bhairav Smile Infraprojects",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Brand Development",
      "Brochure & Carry Bag",
      "Sales Lounge Hoarding",
      "On-Site Branding"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ocean_breeze_bhairav.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/bhairav_smile_infraprojects.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_04.jpg",
      "/assets/images/portfolio/projects/page_05.jpg"
    ],
    "similar": [
      "belmonte-corner",
      "ng-valencia",
      "om-samarpan"
    ]
  },
  {
    "slug": "belmonte-corner",
    "title": "Belmonte Corner",
    "client": "Neo Smile Developers",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Real Estate Identity",
      "Luxury Brochure & Bag",
      "Illuminated Site Signage",
      "Facade Branding"
    ],
    "thumbnail": "/assets/images/portfolio/logos/belmonte_corner.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/neo_smile_developers.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_06.jpg",
      "/assets/images/portfolio/projects/page_07.jpg"
    ],
    "similar": [
      "ng-valencia",
      "om-samarpan",
      "shree-rasraj-tower"
    ]
  },
  {
    "slug": "ng-valencia",
    "title": "NG Valencia",
    "client": "RNA Builders NG",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Brand Development",
      "Sales Brochure",
      "Carry Bag & Hoarding",
      "Site Display Walls"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ng_valencia.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/RNA.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_08.jpg",
      "/assets/images/portfolio/projects/page_09.jpg"
    ],
    "similar": [
      "om-samarpan",
      "shree-rasraj-tower",
      "dotom-domain"
    ]
  },
  {
    "slug": "om-samarpan",
    "title": "Om Samarpan",
    "client": "K. Mehta & Co.",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Project Identity",
      "Architectural Brochure",
      "Hoarding Design",
      "Lobby & Gym Signage"
    ],
    "thumbnail": "/assets/images/portfolio/logos/om_samarpan.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/k_mehta_co.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_10.jpg",
      "/assets/images/portfolio/projects/page_11.jpg"
    ],
    "similar": [
      "shree-rasraj-tower",
      "dotom-domain",
      "emerald-borivali"
    ]
  },
  {
    "slug": "shree-rasraj-tower",
    "title": "Shree Rasraj Tower",
    "client": "K. Mehta & Co.",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Luxury Brochure & Bag",
      "Project Hoarding",
      "3D Metal Signage",
      "Amenity Interior Wall"
    ],
    "thumbnail": "/assets/images/portfolio/logos/shree_rasraj_tower.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/k_mehta_co.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_12.jpg",
      "/assets/images/portfolio/projects/page_13.jpg"
    ],
    "similar": [
      "dotom-domain",
      "emerald-borivali",
      "jalaram-enclave"
    ]
  },
  {
    "slug": "dotom-domain",
    "title": "Domain",
    "client": "Dotom Realty",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Brand Identity",
      "Mobile UI Showcase",
      "Luxury Brochure",
      "Sales Office & Hoardings"
    ],
    "thumbnail": "/assets/images/portfolio/logos/dotom_domain.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/dotom_realty.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_14.jpg",
      "/assets/images/portfolio/projects/page_15.jpg"
    ],
    "similar": [
      "emerald-borivali",
      "jalaram-enclave",
      "aaradhya-residences"
    ]
  },
  {
    "slug": "emerald-borivali",
    "title": "Emerald",
    "client": "Smile Shelters Builders & Developers",
    "filterCategories": [
      "real-estate",
      "luxury",
      "print-digital"
    ],
    "workDone": [
      "Luxury Brochure Design",
      "Foil Carry Bag",
      "Brand Storytelling"
    ],
    "thumbnail": "/assets/images/portfolio/logos/emerald_borivali.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/smile_shelters_builders_developers.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_16.jpg"
    ],
    "similar": [
      "jalaram-enclave",
      "aaradhya-residences",
      "atul-tower-skyline"
    ]
  },
  {
    "slug": "jalaram-enclave",
    "title": "Jalaram Enclave",
    "client": "Jalaram Group",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Outdoor Site Hoardings",
      "3D Lit Signage",
      "Boundary Wall Branding"
    ],
    "thumbnail": "/assets/images/portfolio/logos/jalaram_enclave.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/jalaram_group.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_17.jpg"
    ],
    "similar": [
      "aaradhya-residences",
      "atul-tower-skyline",
      "shiv-sneh"
    ]
  },
  {
    "slug": "aaradhya-residences",
    "title": "Aaradhya",
    "client": "Aaradhya Residences",
    "filterCategories": [
      "real-estate",
      "luxury"
    ],
    "workDone": [
      "Architectural Site Elevation",
      "LED Backlit Lettering",
      "Coming Soon Facade"
    ],
    "thumbnail": "/assets/images/portfolio/logos/aaradhya.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/page_18.jpg"
    ],
    "similar": [
      "atul-tower-skyline",
      "shiv-sneh",
      "codename-tathaastu"
    ]
  },
  {
    "slug": "atul-tower-skyline",
    "title": "Atul Tower",
    "client": "Skyline Infraa",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "3D Lit Facade",
      "Perimeter Hoarding",
      "Project Visual Boards"
    ],
    "thumbnail": "/assets/images/portfolio/logos/atul_tower.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/skyline_infraa.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_19.jpg"
    ],
    "similar": [
      "shiv-sneh",
      "codename-tathaastu",
      "shiv-laj"
    ]
  },
  {
    "slug": "shiv-sneh",
    "title": "Shiv Sneh",
    "client": "Navkarmik Infra",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Site Branding",
      "3D Lit Project Name",
      "Track Record Wall Displays"
    ],
    "thumbnail": "/assets/images/portfolio/logos/shiv_sneh.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/navkarmik_infra.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_20.jpg"
    ],
    "similar": [
      "codename-tathaastu",
      "shiv-laj",
      "trivikram-residency"
    ]
  },
  {
    "slug": "codename-tathaastu",
    "title": "Codename Tathaastu",
    "client": "Navkarmik Infra",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Launch Campaign Hoarding",
      "Exterior Wall Cladding",
      "Teaser Signage"
    ],
    "thumbnail": "/assets/images/portfolio/logos/codename_tathaastu.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/navkarmik_infra.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_21.jpg"
    ],
    "similar": [
      "shiv-laj",
      "trivikram-residency",
      "the-erica"
    ]
  },
  {
    "slug": "shiv-laj",
    "title": "Shiv Laj",
    "client": "Navkarmik Infra",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Outdoor Site Branding",
      "Amenities Showcase Wall",
      "Lit Signage"
    ],
    "thumbnail": "/assets/images/portfolio/logos/shiv_laj.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/navkarmik_infra.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_22.jpg"
    ],
    "similar": [
      "trivikram-residency",
      "the-erica",
      "sheetal-ekta"
    ]
  },
  {
    "slug": "trivikram-residency",
    "title": "Trivikram Residency",
    "client": "Balajee",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Wooden Panel Cladding",
      "Golden 3D Lettering",
      "Site Hoarding Gallery"
    ],
    "thumbnail": "/assets/images/portfolio/logos/trivikram_residency.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/balajee.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_23.jpg"
    ],
    "similar": [
      "the-erica",
      "sheetal-ekta",
      "ng-royal-park"
    ]
  },
  {
    "slug": "the-erica",
    "title": "The Erica",
    "client": "Hindustan Realty Limited",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Elevation Banner",
      "3D Metal Emblem",
      "Project Feature Displays"
    ],
    "thumbnail": "/assets/images/portfolio/logos/the_erica_hindustan.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/hindustan_realty.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_24.jpg"
    ],
    "similar": [
      "sheetal-ekta",
      "ng-royal-park",
      "ng-grand-plaza"
    ]
  },
  {
    "slug": "sheetal-ekta",
    "title": "Sheetal Ekta",
    "client": "DGS Group",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Green Wall Signage",
      "Campaign Hoardings",
      "Site Perimeter Display"
    ],
    "thumbnail": "/assets/images/portfolio/logos/sheetal_ekta.png",
    "thumbMode": "photo",
    "brandLogo": "/assets/images/clients/dgs_group.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_25.jpg"
    ],
    "similar": [
      "ng-royal-park",
      "ng-grand-plaza",
      "ng-platinum-city"
    ]
  },
  {
    "slug": "ng-royal-park",
    "title": "NG Royal Park",
    "client": "RNA Builders NG",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Entrance Arch Branding",
      "Stainless Steel Lettering",
      "Outdoor Banners"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ng_royal_park.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/RNA.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_26.jpg"
    ],
    "similar": [
      "ng-grand-plaza",
      "ng-platinum-city",
      "sanskruti-vrushi"
    ]
  },
  {
    "slug": "ng-grand-plaza",
    "title": "NG Grand Plaza",
    "client": "RNA Builders NG",
    "filterCategories": [
      "real-estate",
      "corporate"
    ],
    "workDone": [
      "Totem Pylon Signage",
      "Tower Entry Pillars",
      "Perimeter Hoarding"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ng_grand_plaza.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/RNA.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_27.jpg"
    ],
    "similar": [
      "ng-platinum-city",
      "sanskruti-vrushi",
      "aura-biplex"
    ]
  },
  {
    "slug": "ng-platinum-city",
    "title": "NG Platinum City",
    "client": "RNA Builders NG",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Backlit Pole Kiosks",
      "Township Lifestyle Boards",
      "Boundary Branding"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ng_platinum_city.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/RNA.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_28.jpg"
    ],
    "similar": [
      "sanskruti-vrushi",
      "aura-biplex",
      "regenta-central-harsha"
    ]
  },
  {
    "slug": "sanskruti-vrushi",
    "title": "Sanskruti Vrushi",
    "client": "Sanskruti Nirman",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "High-Impact Road Hoardings",
      "Lifestyle Illustration Campaign",
      "Lit Tower Display"
    ],
    "thumbnail": "/assets/images/portfolio/logos/sanskruti_vrushi.png",
    "thumbMode": "photo",
    "brandLogo": "/assets/images/clients/sanskruti_nirman.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_29.jpg"
    ],
    "similar": [
      "aura-biplex",
      "regenta-central-harsha",
      "manorama-empress"
    ]
  },
  {
    "slug": "aura-biplex",
    "title": "Aura Biplex",
    "client": "Bhoomi Realty & Nilkamal",
    "filterCategories": [
      "real-estate",
      "corporate",
      "exhibition"
    ],
    "workDone": [
      "Rooftop Building Signage",
      "Property Expo Pavilion",
      "Sales Booth Design"
    ],
    "thumbnail": "/assets/images/portfolio/logos/aura_biplex.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/bhoomi_realty.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_30.jpg"
    ],
    "similar": [
      "regenta-central-harsha",
      "manorama-empress",
      "sanjar-oneworld"
    ]
  },
  {
    "slug": "regenta-central-harsha",
    "title": "Regenta Central, Harsha – Vapi",
    "client": "Royal Orchid Hotels Ltd.",
    "filterCategories": [
      "corporate",
      "luxury"
    ],
    "workDone": [
      "Hotel Facade Identity",
      "LED Illuminated Monolith",
      "Interior Lobby & Restaurant Branding"
    ],
    "thumbnail": "/assets/images/portfolio/logos/regenta_central_harsha.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/page_31.jpg"
    ],
    "similar": [
      "manorama-empress",
      "sanjar-oneworld",
      "northern-hills"
    ]
  },
  {
    "slug": "manorama-empress",
    "title": "Manorama Empress",
    "client": "Yamuna Innovative Spaces",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "LED Halo Site Wall",
      "Vertical Garden Sign",
      "Amenity Campaign Banners"
    ],
    "thumbnail": "/assets/images/portfolio/logos/manorama_empress.png",
    "thumbMode": "photo",
    "brandLogo": "/assets/images/clients/yamuna_innovative_spaces.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_32.jpg"
    ],
    "similar": [
      "sanjar-oneworld",
      "northern-hills",
      "66-palazzio"
    ]
  },
  {
    "slug": "sanjar-oneworld",
    "title": "OneWorld Commercial Business Centre",
    "client": "Sanjar",
    "filterCategories": [
      "real-estate",
      "corporate"
    ],
    "workDone": [
      "Commercial Tower Branding",
      "Long-Span Perimeter Wraps",
      "Office Showcase Signage"
    ],
    "thumbnail": "/assets/images/portfolio/logos/sanjar_oneworld.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/sanjar.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_33.jpg"
    ],
    "similar": [
      "northern-hills",
      "66-palazzio",
      "one-marina"
    ]
  },
  {
    "slug": "northern-hills",
    "title": "Northern Hills",
    "client": "N. Rose Developers Pvt. Ltd.",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Sales Galleria Branding",
      "Reception Wall Logo",
      "Massive Skyline Hoardings"
    ],
    "thumbnail": "/assets/images/portfolio/logos/northern_hills.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/n_rose_developers_pvt_ltd.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_34.jpg"
    ],
    "similar": [
      "66-palazzio",
      "one-marina",
      "auris-serenity"
    ]
  },
  {
    "slug": "66-palazzio",
    "title": "66 Palazzio",
    "client": "Parsh Group",
    "filterCategories": [
      "real-estate",
      "luxury"
    ],
    "workDone": [
      "Green Wall Identity",
      "Tower Render Display",
      "Outdoor Sales Hoardings"
    ],
    "thumbnail": "/assets/images/portfolio/logos/66_palazzio.png",
    "thumbMode": "photo",
    "brandLogo": "/assets/images/clients/parsh_precious_lifestyles.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_35.jpg"
    ],
    "similar": [
      "one-marina",
      "auris-serenity",
      "irene-malad"
    ]
  },
  {
    "slug": "one-marina",
    "title": "One Marina",
    "client": "Sheth Creators & YM Infra",
    "filterCategories": [
      "real-estate",
      "luxury"
    ],
    "workDone": [
      "Backlit Green Wall Co-Branding",
      "Acrylic & Metal 3D Logos",
      "Day & Night Signage"
    ],
    "thumbnail": "/assets/images/portfolio/logos/one_marina.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/sheth_creators.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_36.jpg"
    ],
    "similar": [
      "auris-serenity",
      "irene-malad",
      "kabra-centroid"
    ]
  },
  {
    "slug": "auris-serenity",
    "title": "Auris Serenity",
    "client": "Sheth Creators",
    "filterCategories": [
      "real-estate",
      "luxury",
      "print-digital"
    ],
    "workDone": [
      "Mega Site Hoardings",
      "Backlit Brand Towers",
      "Perimeter Gallery Display"
    ],
    "thumbnail": "/assets/images/portfolio/logos/auris_serenity.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/sheth_creators.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_37.jpg"
    ],
    "similar": [
      "irene-malad",
      "kabra-centroid",
      "aishwarya-heights"
    ]
  },
  {
    "slug": "irene-malad",
    "title": "Irene",
    "client": "Sheth Creators & Sun-Vision",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Project Launch Hoardings",
      "Co-Branded Perimeter Wall",
      "Site Sales Messaging"
    ],
    "thumbnail": "/assets/images/portfolio/logos/irene_malad.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/sheth_creators.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_38.jpg"
    ],
    "similar": [
      "kabra-centroid",
      "aishwarya-heights",
      "triumph-tower"
    ]
  },
  {
    "slug": "kabra-centroid",
    "title": "Kabra Centroid",
    "client": "Kabra Group",
    "filterCategories": [
      "real-estate",
      "luxury"
    ],
    "workDone": [
      "BKC Annexe Branding",
      "Illuminated Metal Facade",
      "Wayfinding & Feature Walls"
    ],
    "thumbnail": "/assets/images/portfolio/logos/kabra_centroid.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/kabra_group.svg",
    "gallery": [
      "/assets/images/portfolio/projects/page_39.jpg"
    ],
    "similar": [
      "aishwarya-heights",
      "triumph-tower",
      "ng-hill-crest"
    ]
  },
  {
    "slug": "aishwarya-heights",
    "title": "Aishwarya Heights",
    "client": "NICCO Builder",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Sales Campaign Banners",
      "Lobby Wall Graphics",
      "Lift Lobby Signage"
    ],
    "thumbnail": "/assets/images/portfolio/logos/aishwarya_heights.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/nicco.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_40.jpg"
    ],
    "similar": [
      "triumph-tower",
      "ng-hill-crest",
      "shreeji-paradise"
    ]
  },
  {
    "slug": "triumph-tower",
    "title": "Triumph Tower",
    "client": "NICCO Builder",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Sales Office Interior Wall",
      "Lifestyle Amenities Display",
      "Outdoor Elevation Hoarding"
    ],
    "thumbnail": "/assets/images/portfolio/logos/triumph_tower.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/nicco.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_41.jpg"
    ],
    "similar": [
      "ng-hill-crest",
      "shreeji-paradise",
      "amazon-alexa-stall"
    ]
  },
  {
    "slug": "ng-hill-crest",
    "title": "NG Hill Crest",
    "client": "RNA Builders NG",
    "filterCategories": [
      "real-estate",
      "print-digital"
    ],
    "workDone": [
      "Mira Road Site Hoardings",
      "Glass Etching Reception",
      "Elevation Display Walls"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ng_hill_crest.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/RNA.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_42.jpg"
    ],
    "similar": [
      "shreeji-paradise",
      "amazon-alexa-stall",
      "balaji-graphics-stall"
    ]
  },
  {
    "slug": "shreeji-paradise",
    "title": "Shreeji Paradise",
    "client": "Shreeji Sharan",
    "filterCategories": [
      "real-estate",
      "luxury"
    ],
    "workDone": [
      "3D Golden Lobby Branding",
      "Glass Facade Graphics",
      "Amenity & Gallery Frames"
    ],
    "thumbnail": "/assets/images/portfolio/logos/shreeji_paradise.png",
    "thumbMode": "photo",
    "brandLogo": "/assets/images/clients/shreeji_sharan_group_of_companies.png",
    "gallery": [
      "/assets/images/portfolio/projects/page_43.jpg"
    ],
    "similar": [
      "amazon-alexa-stall",
      "balaji-graphics-stall",
      "micro-tec-stall"
    ]
  },
  {
    "slug": "amazon-alexa-stall",
    "title": "Amazon Alexa Pavilion",
    "client": "Amazon Alexa",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Exhibition Stall Design",
      "3D Concept Modeling",
      "Live On-Ground Fabrication"
    ],
    "thumbnail": "/assets/images/portfolio/logos/amazon_alexa.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_amazon-alexa_view1.jpg",
      "/assets/images/portfolio/projects/stall_amazon-alexa_view2.jpg"
    ],
    "similar": [
      "balaji-graphics-stall",
      "micro-tec-stall",
      "grafica-flextronica-stall"
    ]
  },
  {
    "slug": "balaji-graphics-stall",
    "title": "Balaji Graphics Expo Stall",
    "client": "Jay Balaji Graphics",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Exhibition Stall Design",
      "3D Wooden Showcase",
      "Turnkey Trade Fair Build"
    ],
    "thumbnail": "/assets/images/portfolio/logos/balaji_graphics.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_balaji-graphics_view1.jpg",
      "/assets/images/portfolio/projects/stall_balaji-graphics_view2.jpg"
    ],
    "similar": [
      "micro-tec-stall",
      "grafica-flextronica-stall",
      "rohan-cards-printers-stall"
    ]
  },
  {
    "slug": "micro-tec-stall",
    "title": "Micro-tec Machinery Stall",
    "client": "Micro-tec Co., Ltd.",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Exhibition Stall Design",
      "3D Industrial Booth",
      "On-Site Fabrication & Lighting"
    ],
    "thumbnail": "/assets/images/portfolio/logos/micro_tec.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_micro-tec_view1.jpg",
      "/assets/images/portfolio/projects/stall_micro-tec_view2.jpg"
    ],
    "similar": [
      "grafica-flextronica-stall",
      "rohan-cards-printers-stall",
      "kunal-enterprise-stall"
    ]
  },
  {
    "slug": "grafica-flextronica-stall",
    "title": "Grafica Flextronica Stall",
    "client": "Grafica Flextronica",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Mega Expo Pavilion",
      "3D Booth Architecture",
      "Live Machine Display Setup"
    ],
    "thumbnail": "/assets/images/clients/grafica_flextronica.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_grafica-flextronica-stall_view1.jpg",
      "/assets/images/portfolio/projects/stall_grafica-flextronica-stall_view2.jpg"
    ],
    "similar": [
      "rohan-cards-printers-stall",
      "kunal-enterprise-stall",
      "upm-heat-shrink-stall"
    ]
  },
  {
    "slug": "rohan-cards-printers-stall",
    "title": "Rohan Cards & Printers Stall",
    "client": "Rohan Cards & Printers Pvt. Ltd.",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Large-Span Trade Booth",
      "3D Visualizer & Graphics",
      "Actual Expo Execution"
    ],
    "thumbnail": "/assets/images/portfolio/logos/rohan_cards.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_rohan-cards-printers_view1.jpg",
      "/assets/images/portfolio/projects/stall_rohan-cards-printers_view2.jpg"
    ],
    "similar": [
      "kunal-enterprise-stall",
      "upm-heat-shrink-stall",
      "siddhi-stall"
    ]
  },
  {
    "slug": "kunal-enterprise-stall",
    "title": "Kunal Enterprise (Sakurai) Stall",
    "client": "Kunal Enterprise",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Exhibition Stall Design",
      "Hexagonal Feature Displays",
      "Turnkey Expo Fabrication"
    ],
    "thumbnail": "/assets/images/portfolio/logos/kunal_enterprise.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_kunal-enterprise_view1.jpg",
      "/assets/images/portfolio/projects/stall_kunal-enterprise_view2.jpg"
    ],
    "similar": [
      "upm-heat-shrink-stall",
      "siddhi-stall",
      "sun-impex-stall"
    ]
  },
  {
    "slug": "upm-heat-shrink-stall",
    "title": "UPM Heat Shrink India Stall",
    "client": "UPM Heat Shrink India Pvt. Ltd.",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Exhibition Stall Design",
      "LED Edge Lighting",
      "3D & Actual Execution"
    ],
    "thumbnail": "/assets/images/portfolio/logos/upm_heat_shrink.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_upm-heat-shrink_view1.jpg",
      "/assets/images/portfolio/projects/stall_upm-heat-shrink_view2.jpg"
    ],
    "similar": [
      "siddhi-stall",
      "sun-impex-stall",
      "vas-infrastructure-stall"
    ]
  },
  {
    "slug": "siddhi-stall",
    "title": "Siddhi Cables & Heat Shrink Stall",
    "client": "Siddhi",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Dual-Face Trade Pavilion",
      "Product Display Panels",
      "Actual Expo Fabrication"
    ],
    "thumbnail": "/assets/images/portfolio/logos/siddhi.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_siddhi_view1.jpg",
      "/assets/images/portfolio/projects/stall_siddhi_view2.jpg"
    ],
    "similar": [
      "sun-impex-stall",
      "vas-infrastructure-stall",
      "ravi-group-stall"
    ]
  },
  {
    "slug": "sun-impex-stall",
    "title": "Sun Impex Diamond Pavilion",
    "client": "Sun Impex",
    "filterCategories": [
      "exhibition",
      "luxury"
    ],
    "workDone": [
      "Luxury Jewelry Stall",
      "Custom Vitrine Counters",
      "Illuminated Arch Fabrication"
    ],
    "thumbnail": "/assets/images/portfolio/logos/sun_impex.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_sun-impex_view1.jpg",
      "/assets/images/portfolio/projects/stall_sun-impex_view2.jpg"
    ],
    "similar": [
      "vas-infrastructure-stall",
      "ravi-group-stall",
      "thakur-realty-stall"
    ]
  },
  {
    "slug": "vas-infrastructure-stall",
    "title": "Vas Infrastructure Expo Stall",
    "client": "Vas Infrastructure Ltd.",
    "filterCategories": [
      "exhibition",
      "real-estate"
    ],
    "workDone": [
      "Real Estate Property Booth",
      "Bamboo & Glow Reception",
      "3D Render to Reality"
    ],
    "thumbnail": "/assets/images/clients/vas_infrastructure_ltd.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_vas-infrastructure-stall_view1.jpg",
      "/assets/images/portfolio/projects/stall_vas-infrastructure-stall_view2.jpg"
    ],
    "similar": [
      "ravi-group-stall",
      "thakur-realty-stall",
      "bhoomi-nilkanth-stall"
    ]
  },
  {
    "slug": "ravi-group-stall",
    "title": "Ravi Group – Gaurav Discovery Stall",
    "client": "Ravi Group",
    "filterCategories": [
      "exhibition",
      "real-estate"
    ],
    "workDone": [
      "Property Expo Lounge",
      "Large Tower Backdrops",
      "Client Discussion Zone Build"
    ],
    "thumbnail": "/assets/images/portfolio/logos/ravi_group.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_ravi-group-the-era_view1.jpg",
      "/assets/images/portfolio/projects/stall_ravi-group-the-era_view2.jpg"
    ],
    "similar": [
      "thakur-realty-stall",
      "bhoomi-nilkanth-stall",
      "sunteck-realty-stall"
    ]
  },
  {
    "slug": "thakur-realty-stall",
    "title": "Thakur Realty Property Pavilion",
    "client": "Thakur Realty",
    "filterCategories": [
      "exhibition",
      "real-estate"
    ],
    "workDone": [
      "Exhibition Stall Design",
      "Lifestyle Amenity Panels",
      "3D Concept & Actual Build"
    ],
    "thumbnail": "/assets/images/portfolio/logos/thakur_realty.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_thakur-realty_view1.jpg",
      "/assets/images/portfolio/projects/stall_thakur-realty_view2.jpg"
    ],
    "similar": [
      "bhoomi-nilkanth-stall",
      "sunteck-realty-stall",
      "rna-builders-stall"
    ]
  },
  {
    "slug": "bhoomi-nilkanth-stall",
    "title": "Bhoomi Realty & Nilkanth Pavilion",
    "client": "Bhoomi Realty & Nilkamal",
    "filterCategories": [
      "exhibition",
      "real-estate"
    ],
    "workDone": [
      "Double-Height Expo Booth",
      "Curved LED Cove Fascia",
      "3D & Live Execution"
    ],
    "thumbnail": "/assets/images/portfolio/logos/bhoomi_nilkanth.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/clients/bhoomi_realty.png",
    "gallery": [
      "/assets/images/portfolio/projects/stall_bhoomi-nilkanth-stall_view1.jpg",
      "/assets/images/portfolio/projects/stall_bhoomi-nilkanth-stall_view2.jpg"
    ],
    "similar": [
      "sunteck-realty-stall",
      "rna-builders-stall",
      "jn-arora-group-stall"
    ]
  },
  {
    "slug": "sunteck-realty-stall",
    "title": "Sunteck Realty Exhibition Stall",
    "client": "Sunteck Realty",
    "filterCategories": [
      "exhibition",
      "real-estate",
      "luxury"
    ],
    "workDone": [
      "Minimalist Luxury Pavilion",
      "Western Suburbs Portfolio Wall",
      "3D Design & Live Build"
    ],
    "thumbnail": "/assets/images/portfolio/logos/sunteck_realty.svg",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_sunteck-realty_view1.jpg",
      "/assets/images/portfolio/projects/stall_sunteck-realty_view2.jpg"
    ],
    "similar": [
      "rna-builders-stall",
      "jn-arora-group-stall",
      "felder-group-india-stall"
    ]
  },
  {
    "slug": "rna-builders-stall",
    "title": "RNA Builders NG Property Stall",
    "client": "RNA Builders NG",
    "filterCategories": [
      "exhibition",
      "real-estate"
    ],
    "workDone": [
      "Property Expo Stall",
      "Backlit Project Translights",
      "3D Render to Fabrication"
    ],
    "thumbnail": "/assets/images/portfolio/logos/rna_builders_ng.png",
    "thumbMode": "logo",
    "brandLogo": "/assets/images/RNA.png",
    "gallery": [
      "/assets/images/portfolio/projects/stall_rna-builders-stall_view1.jpg",
      "/assets/images/portfolio/projects/stall_rna-builders-stall_view2.jpg"
    ],
    "similar": [
      "jn-arora-group-stall",
      "felder-group-india-stall",
      "cruise-air-conditioners-stall"
    ]
  },
  {
    "slug": "jn-arora-group-stall",
    "title": "J. N. Arora Group Exhibition Stall",
    "client": "J. N. Arora Group",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Vertical Tower Expo Structure",
      "Product Showcase Shelving",
      "3D & Actual Build"
    ],
    "thumbnail": "/assets/images/portfolio/logos/jn_arora_group.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_jn-arora-group_view1.jpg",
      "/assets/images/portfolio/projects/stall_jn-arora-group_view2.jpg"
    ],
    "similar": [
      "felder-group-india-stall",
      "cruise-air-conditioners-stall",
      "acufine-life-sciences"
    ]
  },
  {
    "slug": "felder-group-india-stall",
    "title": "Felder Group India Pavilion",
    "client": "Felder Group India",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Two-Tier Woodworking Pavilion",
      "Red Glow Cove Fascia",
      "Turnkey Trade Fair Build"
    ],
    "thumbnail": "/assets/images/clients/felder_group.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_felder-group-india_view1.jpg",
      "/assets/images/portfolio/projects/stall_felder-group-india_view2.jpg"
    ],
    "similar": [
      "cruise-air-conditioners-stall",
      "acufine-life-sciences",
      "ambaram-live-the-high-life"
    ]
  },
  {
    "slug": "cruise-air-conditioners-stall",
    "title": "Cruise Air Conditioners Pavilion",
    "client": "Cruise Appliances",
    "filterCategories": [
      "exhibition",
      "corporate"
    ],
    "workDone": [
      "Archway Expo Structure",
      "AC Product Pedestals",
      "3D Concept & Actual Build"
    ],
    "thumbnail": "/assets/images/clients/cruise.png",
    "thumbMode": "logo",
    "gallery": [
      "/assets/images/portfolio/projects/stall_cruise-air-conditioners_view1.jpg",
      "/assets/images/portfolio/projects/stall_cruise-air-conditioners_view2.jpg"
    ],
    "similar": [
      "acufine-life-sciences",
      "ambaram-live-the-high-life",
      "arihant-group"
    ]
  }
];

export const PROJECTS_BY_SLUG: Record<string, ProjectItem> = Object.fromEntries(
  PROJECTS.map((p) => [p.slug, p])
);
