import type { Locale } from '../data/siteConfig';

export interface UiDictionary {
  skipToContent: string;
  brandSubtitle: string;
  nav: {
    home: string;
    buy: string;
    rent: string;
    plots: string;
    localities: string;
    guides: string;
    about: string;
    contact: string;
    allProperties: string;
    menuOpen: string;
    menuClose: string;
  };
  transaction: {
    sale: string;
    rent: string;
    buyLabel: string;
    rentLabel: string;
    all: string;
  };
  badges: {
    verified: string;
    unverified: string;
    underOffer: string;
    sold: string;
    rented: string;
    demoBanner: string;
    demoShort: string;
    negotiable: string;
  };
  sources: {
    business_owned: string;
    directly_represented: string;
    owner_listed: string;
    builder_project: string;
    agent_listed: string;
  };
  zones: {
    dehradun_municipal: string;
    mdda_planning_area: string;
    dehradun_district_outer: string;
    nearby_corridor: string;
  };
  cta: {
    viewDetails: string;
    whatsapp: string;
    callNow: string;
    emailEnquiry: string;
    contactPendingNotice: string;
    browseProperties: string;
    resetFilters: string;
    readGuide: string;
  };
  search: {
    heading: string;
    subheading: string;
    staticNote: string;
    demoSandboxBanner: string;
    transactionLabel: string;
    categoryLabel: string;
    localityLabel: string;
    minBudgetLabel: string;
    maxBudgetLabel: string;
    bedroomsLabel: string;
    allCategories: string;
    allLocalities: string;
    anyBudget: string;
    anyBedrooms: string;
    resultsCount: string;
    emptyTitle: string;
    emptyBody: string;
  };
  pdp: {
    specsHeading: string;
    descriptionHeading: string;
    highlightsHeading: string;
    amenitiesHeading: string;
    locationHeading: string;
    regulatoryHeading: string;
    verificationHeading: string;
    attributionHeading: string;
    enquiryHeading: string;
    similarHeading: string;
    faqHeading: string;
    propertyId: string;
    category: string;
    transaction: string;
    plotArea: string;
    carpetArea: string;
    builtupArea: string;
    bedrooms: string;
    bathrooms: string;
    balconies: string;
    furnishing: string;
    parking: string;
    facing: string;
    roadWidth: string;
    constructionStatus: string;
    possessionStatus: string;
    securityDeposit: string;
    perMonth: '/ माह' | '/ month';
    ukreraLabel: string;
    mddaLabel: string;
    landUseLabel: string;
    lastVerified: string;
    approximateAreaNote: string;
    disclaimerText: string;
    closedBannerSale: string;
    closedBannerRent: string;
    exploreLocalityLink: string;
    roadAccessHeading: string;
    utilitiesHeading: string;
    characteristicsHeading: string;
    permittedUsesHeading: string;
    investmentHeading: string;
    provenanceHeading: string;
    relatedLinksHeading: string;
    electricityLabel: string;
    waterLabel: string;
    landmarkLabel: string;
    coordinatesLabel: string;
    sellerProvidedLabel: string;
    ownerVerifiedLabel: string;
    documentedLabel: string;
    pendingLabel: string;
    guidesLinkLabel: string;
    categoryHubPrefix: string;
  };
  localityUi: {
    snapshotCaption: string;
    zoneLabel: string;
    propertyMixLabel: string;
    connectivityLabel: string;
    regulatoryNoteLabel: string;
    listingsHeading: string;
    noListings: string;
    noindexNotice: string;
    noindexTag: string;
  };
  footer: {
    brandDescription: string;
    categoriesHeading: string;
    localitiesHeading: string;
    resourcesHeading: string;
    languagesHeading: string;
    privacy: string;
    terms: string;
    disclaimer: string;
    copyright: string;
  };
}

export const UI: Record<Locale, UiDictionary> = {
  en: {
    skipToContent: 'Skip to main content',
    brandSubtitle: 'Dehradun, Uttarakhand',
    nav: {
      home: 'Home',
      buy: 'Buy',
      rent: 'Rent',
      plots: 'Plots',
      localities: 'Localities',
      guides: 'Guides',
      about: 'About',
      contact: 'Contact',
      allProperties: 'Search All',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    transaction: {
      sale: 'For Sale',
      rent: 'For Rent',
      buyLabel: 'Buy',
      rentLabel: 'Rent',
      all: 'All (Buy & Rent)',
    },
    badges: {
      verified: 'Verified',
      unverified: 'Unverified / Seller Claimed',
      underOffer: 'Under Offer',
      sold: 'Sold',
      rented: 'Rented',
      demoBanner: 'SYNTHETIC DEMONSTRATION RECORD — Sample layout only, NOT live real-estate inventory.',
      demoShort: 'Demo Sample',
      negotiable: 'Negotiable',
    },
    sources: {
      business_owned: 'Direct Owner (Properties in Dehradun)',
      directly_represented: 'Directly Represented by Properties in Dehradun',
      owner_listed: 'Individual Owner Listing',
      builder_project: 'Builder / Developer Listing',
      agent_listed: 'Agent / Channel Partner Listing',
    },
    zones: {
      dehradun_municipal: 'Dehradun Municipal Core',
      mdda_planning_area: 'MDDA Planning Area',
      dehradun_district_outer: 'Outer Dehradun District',
      nearby_corridor: 'Surrounding Corridor',
    },
    cta: {
      viewDetails: 'View Details',
      whatsapp: 'Enquire on WhatsApp',
      callNow: 'Call Now',
      emailEnquiry: 'Email Enquiry',
      contactPendingNotice: 'Official WhatsApp, phone, and email channels are pending activation by the owner.',
      browseProperties: 'Explore Properties',
      resetFilters: 'Reset Filters',
      readGuide: 'Read Guide',
    },
    search: {
      heading: 'Filter Properties in Dehradun',
      subheading: 'Client-side filtering across verified static catalog records.',
      staticNote: 'Live verified inventory is currently being onboarded. Synthetic demonstration listings are isolated from public inventory.',
      demoSandboxBanner: 'LOCAL QA DEMO SANDBOX — Displaying synthetic demonstration records only (noindex, nofollow).',
      transactionLabel: 'Transaction',
      categoryLabel: 'Property Category',
      localityLabel: 'Locality',
      minBudgetLabel: 'Min Budget',
      maxBudgetLabel: 'Max Budget',
      bedroomsLabel: 'Bedrooms (BHK)',
      allCategories: 'All Categories',
      allLocalities: 'All Localities',
      anyBudget: 'Any',
      anyBedrooms: 'Any BHK',
      resultsCount: 'Showing {count} matching listings',
      emptyTitle: 'No matching properties found',
      emptyBody: 'Verified properties for your selection will appear here once published, or try adjusting filters.',
    },
    pdp: {
      specsHeading: 'Property Specifications',
      descriptionHeading: 'Overview & Description',
      highlightsHeading: 'Key Highlights',
      amenitiesHeading: 'Amenities',
      locationHeading: 'Location Context',
      regulatoryHeading: 'Regulatory & Land-Use Disclosures',
      verificationHeading: 'Verification Information',
      attributionHeading: 'Listing Source & Attribution',
      enquiryHeading: 'Enquire About This Property',
      similarHeading: 'Similar Properties',
      faqHeading: 'Frequently Asked Questions',
      propertyId: 'Property ID',
      category: 'Category',
      transaction: 'Transaction',
      plotArea: 'Plot / Land Area',
      carpetArea: 'Carpet Area',
      builtupArea: 'Built-up Area',
      bedrooms: 'Bedrooms',
      bathrooms: 'Bathrooms',
      balconies: 'Balconies',
      furnishing: 'Furnishing',
      parking: 'Parking',
      facing: 'Facing',
      roadWidth: 'Approach Road',
      constructionStatus: 'Construction Status',
      possessionStatus: 'Possession',
      securityDeposit: 'Security Deposit',
      perMonth: '/ month',
      ukreraLabel: 'UKRERA Status',
      mddaLabel: 'MDDA Approval Status',
      landUseLabel: 'Land-Use Status',
      lastVerified: 'Last Verified',
      approximateAreaNote: 'Approximate comparison only — verify exact legal area against registered deed / Khatauni.',
      disclaimerText: 'Properties in Dehradun provides discovery information without legal guarantees. Always independently verify ownership, Khatauni, Section 143 status, MDDA approvals, and UKRERA registration before transacting.',
      closedBannerSale: 'This property is marked as SOLD and is no longer available.',
      closedBannerRent: 'This property is marked as RENTED and is no longer available.',
      exploreLocalityLink: 'Read full locality guide',
      roadAccessHeading: 'Access & Site Characteristics',
      utilitiesHeading: 'Utilities & Infrastructure',
      characteristicsHeading: 'Site & Terrain Profile',
      permittedUsesHeading: 'Potential Usage & Verification Status',
      investmentHeading: 'Buyer & Investment Considerations',
      provenanceHeading: 'Verified vs Seller-Provided Information',
      relatedLinksHeading: 'Related Guides & Discovery Hubs',
      electricityLabel: 'Electricity',
      waterLabel: 'Water Supply',
      landmarkLabel: 'Nearest Landmark',
      coordinatesLabel: 'Coordinates',
      sellerProvidedLabel: 'Seller-Provided Claims',
      ownerVerifiedLabel: 'Owner-Verified Checks',
      documentedLabel: 'Independently Documented',
      pendingLabel: 'Pending Verification',
      guidesLinkLabel: 'MDDA / UKRERA & Buyer Guides',
      categoryHubPrefix: 'Browse all',
    },
    localityUi: {
      snapshotCaption: 'Locality Snapshot',
      zoneLabel: 'Zone Classification',
      propertyMixLabel: 'Typical Property Mix',
      connectivityLabel: 'Connectivity',
      regulatoryNoteLabel: 'Regulatory Note',
      listingsHeading: 'Listings in {name} ({count})',
      noListings: 'No active verified listings are currently published in this locality.',
      noindexNotice: 'Threshold-gated locality overview (noindex, follow until sufficient verified inventory is active).',
      noindexTag: 'Overview (noindex)',
    },
    footer: {
      brandDescription: 'Transparent, multilingual real-estate discovery for Dehradun, Uttarakhand — clearly distinguishing listing sources, local units, and regulatory facts.',
      categoriesHeading: 'Property Categories',
      localitiesHeading: 'Dehradun Localities',
      resourcesHeading: 'Guides & Legal',
      languagesHeading: 'Languages',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      disclaimer: 'Legal Disclaimer',
      copyright: 'Properties in Dehradun (propertiesindehradun.in).',
    },
  },
  hi: {
    skipToContent: 'मुख्य सामग्री पर जाएं',
    brandSubtitle: 'देहरादून, उत्तराखंड',
    nav: {
      home: 'होम',
      buy: 'खरीदें',
      rent: 'किराया',
      plots: 'प्लॉट',
      localities: 'प्रमुख क्षेत्र',
      guides: 'गाइड्स',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      allProperties: 'सभी प्रॉपर्टी',
      menuOpen: 'मेनू खोलें',
      menuClose: 'मेनू बंद करें',
    },
    transaction: {
      sale: 'बिक्री के लिए',
      rent: 'किराए के लिए',
      buyLabel: 'खरीदें',
      rentLabel: 'किराए पर',
      all: 'सभी (बिक्री व किराया)',
    },
    badges: {
      verified: 'सत्यापित',
      unverified: 'असत्यापित / विक्रेता द्वारा प्रदत्त',
      underOffer: 'प्रस्ताव प्रक्रियाधीन',
      sold: 'बिक चुका है',
      rented: 'किराए पर जा चुका है',
      demoBanner: 'सिंथेटिक डेमो डेटा — यह केवल प्रदर्शन उदाहरण है, वास्तविक उपलब्ध प्रॉपर्टी नहीं है।',
      demoShort: 'डेमो उदाहरण',
      negotiable: 'मूल्य पर चर्चा संभव',
    },
    sources: {
      business_owned: 'प्रत्यक्ष स्वामी (Properties in Dehradun)',
      directly_represented: 'Properties in Dehradun द्वारा सीधे प्रतिनिधित्व',
      owner_listed: 'व्यक्तिगत संपत्ति स्वामी',
      builder_project: 'बिल्डर / डेवलपर लिस्टिंग',
      agent_listed: 'एजेंट / चैनल पार्टनर लिस्टिंग',
    },
    zones: {
      dehradun_municipal: 'देहरादून नगर निगम क्षेत्र',
      mdda_planning_area: 'MDDA प्लानिंग क्षेत्र',
      dehradun_district_outer: 'बाहरी देहरादून जिला',
      nearby_corridor: 'निकटवर्ती कॉरिडोर',
    },
    cta: {
      viewDetails: 'पूरी जानकारी देखें',
      whatsapp: 'WhatsApp पर पूछें',
      callNow: 'कॉल करें',
      emailEnquiry: 'ईमेल पूछताछ',
      contactPendingNotice: 'आधिकारिक WhatsApp, फ़ोन और ईमेल संपर्क विवरण स्वामी द्वारा सक्रिय किया जाना शेष है।',
      browseProperties: 'प्रॉपर्टी देखें',
      resetFilters: 'फ़िल्टर रीसेट करें',
      readGuide: 'गाइड पढ़ें',
    },
    search: {
      heading: 'देहरादून में प्रॉपर्टी फ़िल्टर करें',
      subheading: 'स्टैटिक डेटा पर तुरंत क्लाइंट-साइड खोज।',
      staticNote: 'लाइव सत्यापित प्रॉपर्टी सूचीबद्ध की जा रही हैं। सिंथेटिक डेमो रिकॉर्ड सार्वजनिक सूची से अलग रखे गए हैं।',
      demoSandboxBanner: 'स्थानीय परीक्षण सैंडबॉक्स — केवल सिंथेटिक डेमो उदाहरण (noindex, nofollow)।',
      transactionLabel: 'लेन-देन प्रकार',
      categoryLabel: 'प्रॉपर्टी श्रेणी',
      localityLabel: 'क्षेत्र / लोकेलिटी',
      minBudgetLabel: 'न्यूनतम बजट',
      maxBudgetLabel: 'अधिकतम बजट',
      bedroomsLabel: 'बेडरूम (BHK)',
      allCategories: 'सभी श्रेणियां',
      allLocalities: 'सभी क्षेत्र',
      anyBudget: 'कोई भी',
      anyBedrooms: 'कोई भी BHK',
      resultsCount: '{count} प्रॉपर्टी मिल रही हैं',
      emptyTitle: 'कोई मिलती-जुलती प्रॉपर्टी नहीं मिली',
      emptyBody: 'सत्यापित प्रॉपर्टी जुड़ने पर यहां दिखाई देंगी, या कृपया फ़िल्टर बदलकर देखें।',
    },
    pdp: {
      specsHeading: 'प्रॉपर्टी विवरण (Specifications)',
      descriptionHeading: 'विस्तृत जानकारी',
      highlightsHeading: 'मुख्य विशेषताएं',
      amenitiesHeading: 'सुविधाएं',
      locationHeading: 'लोकेशन जानकारी',
      regulatoryHeading: 'नियमावली एवं भूमि-उपयोग जानकारी',
      verificationHeading: 'सत्यापन स्थिति',
      attributionHeading: 'लिस्टिंग स्रोत एवं स्वामित्व विवरण',
      enquiryHeading: 'इस प्रॉपर्टी के बारे में पूछताछ करें',
      similarHeading: 'मिलती-जुलती प्रॉपर्टी',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
      propertyId: 'प्रॉपर्टी आईडी',
      category: 'श्रेणी',
      transaction: 'प्रकार',
      plotArea: 'प्लॉट / भूमि क्षेत्रफल',
      carpetArea: 'कारपेट एरिया',
      builtupArea: 'बिल्ट-अप एरिया',
      bedrooms: 'बेडरूम',
      bathrooms: 'बाथरूम',
      balconies: 'बालकनी',
      furnishing: 'फर्निशिंग',
      parking: 'पार्किंग',
      facing: 'दिशा (Facing)',
      roadWidth: 'सड़क की चौड़ाई',
      constructionStatus: 'निर्माण स्थिति',
      possessionStatus: 'कब्ज़ा (Possession)',
      securityDeposit: 'सिक्योरिटी डिपॉज़िट',
      perMonth: '/ माह',
      ukreraLabel: 'UKRERA स्थिति',
      mddaLabel: 'MDDA स्वीकृति स्थिति',
      landUseLabel: 'भूमि-उपयोग स्थिति',
      lastVerified: 'अंतिम सत्यापन तिथि',
      approximateAreaNote: 'केवल अनुमानित तुलना — सटीक कानूनी क्षेत्रफल की पुष्टि रजिस्ट्री / खतौनी से अवश्य करें।',
      disclaimerText: 'Properties in Dehradun केवल जानकारी प्रदान करता है और कोई कानूनी गारंटी नहीं देता। सौदे से पहले स्वामित्व, खतौनी, धारा 143, MDDA स्वीकृति और UKRERA पंजीकरण की स्वतंत्र जांच अवश्य करें।',
      closedBannerSale: 'यह प्रॉपर्टी बिक चुकी है और अब उपलब्ध नहीं है।',
      closedBannerRent: 'यह प्रॉपर्टी किराए पर जा चुकी है और अब उपलब्ध नहीं है।',
      exploreLocalityLink: 'इस क्षेत्र की पूरी गाइड पढ़ें',
      roadAccessHeading: 'पहुंच मार्ग और भूमि की विशेषताएं',
      utilitiesHeading: 'बिजली, पानी और बुनियादी सुविधाएं',
      characteristicsHeading: 'स्थल विवरण',
      permittedUsesHeading: 'संभावित उपयोग और सत्यापन स्थिति',
      investmentHeading: 'खरीदार व निवेश संबंधी मुख्य बिंदु',
      provenanceHeading: 'सत्यापित बनाम विक्रेता-प्रदत्त जानकारी',
      relatedLinksHeading: 'संबंधित गाइड और प्रॉपर्टी श्रेणियां',
      electricityLabel: 'बिजली उपलब्धता',
      waterLabel: 'पानी की व्यवस्था',
      landmarkLabel: 'नजदीकी लैंडमार्क',
      coordinatesLabel: 'निर्देशांक (Coordinates)',
      sellerProvidedLabel: 'विक्रेता द्वारा दी गई जानकारी',
      ownerVerifiedLabel: 'टीम द्वारा सत्यापित जांच',
      documentedLabel: 'आधिकारिक दस्तावेज़ प्रमाणित',
      pendingLabel: 'सत्यापन लंबित',
      guidesLinkLabel: 'MDDA / UKRERA और प्रॉपर्टी गाइड पढ़ें',
      categoryHubPrefix: 'सभी देखें:',
    },
    localityUi: {
      snapshotCaption: 'क्षेत्र का संक्षिप्त विवरण',
      zoneLabel: 'प्रशासनिक क्षेत्र',
      propertyMixLabel: 'प्रमुख प्रॉपर्टी प्रकार',
      connectivityLabel: 'कनेक्टिविटी',
      regulatoryNoteLabel: 'नियमावली नोट',
      listingsHeading: '{name} में प्रॉपर्टी ({count})',
      noListings: 'इस क्षेत्र में अभी कोई सक्रिय सत्यापित प्रॉपर्टी उपलब्ध नहीं है।',
      noindexNotice: 'पर्याप्त सक्रिय प्रॉपर्टी जुड़ने तक यह क्षेत्रीय पृष्ठ indexation-gated (noindex, follow) है।',
      noindexTag: 'संक्षिप्त परिचय (noindex)',
    },
    footer: {
      brandDescription: 'देहरादून, उत्तराखंड के लिए पारदर्शी, त्रिभाषी प्रॉपर्टी खोज मंच — स्पष्ट लिस्टिंग स्रोत, स्थानीय इकाइयों और नियमावली जानकारी के साथ।',
      categoriesHeading: 'प्रॉपर्टी श्रेणियां',
      localitiesHeading: 'देहरादून के प्रमुख क्षेत्र',
      resourcesHeading: 'गाइड्स और कानूनी जानकारी',
      languagesHeading: 'भाषाएं',
      privacy: 'गोपनीयता नीति',
      terms: 'उपयोग की शर्तें',
      disclaimer: 'कानूनी अस्वीकरण',
      copyright: 'Properties in Dehradun (propertiesindehradun.in).',
    },
  },
  hinglish: {
    skipToContent: 'Main content par jayein',
    brandSubtitle: 'Dehradun, Uttarakhand',
    nav: {
      home: 'Home',
      buy: 'Kharidein',
      rent: 'Rent',
      plots: 'Plots',
      localities: 'Localities',
      guides: 'Guides',
      about: 'About',
      contact: 'Contact',
      allProperties: 'Sabhi Listings',
      menuOpen: 'Menu kholein',
      menuClose: 'Menu band karein',
    },
    transaction: {
      sale: 'For Sale',
      rent: 'For Rent',
      buyLabel: 'Kharidein',
      rentLabel: 'Rent Par',
      all: 'Sabhi (Buy & Rent)',
    },
    badges: {
      verified: 'Verified',
      unverified: 'Unverified / Seller Provided',
      underOffer: 'Under Offer',
      sold: 'Sold Out',
      rented: 'Rented Out',
      demoBanner: 'SYNTHETIC DEMO LISTING — Yeh sirf testing sample hai, real available property nahi hai.',
      demoShort: 'Demo Sample',
      negotiable: 'Price Negotiable',
    },
    sources: {
      business_owned: 'Direct Owner (Properties in Dehradun)',
      directly_represented: 'Properties in Dehradun Direct Mandate',
      owner_listed: 'Individual Owner Listing',
      builder_project: 'Builder / Developer Project',
      agent_listed: 'Agent / Channel Partner Listing',
    },
    zones: {
      dehradun_municipal: 'Dehradun Municipal Core',
      mdda_planning_area: 'MDDA Planning Area',
      dehradun_district_outer: 'Outer Dehradun District',
      nearby_corridor: 'Surrounding Corridor',
    },
    cta: {
      viewDetails: 'Details Dekhein',
      whatsapp: 'WhatsApp Karein',
      callNow: 'Call Karein',
      emailEnquiry: 'Email Karein',
      contactPendingNotice: 'Official WhatsApp, phone aur email details abhi owner dwara activate hona baaki hain.',
      browseProperties: 'Properties Dekhein',
      resetFilters: 'Filters Reset Karein',
      readGuide: 'Guide Padhein',
    },
    search: {
      heading: 'Dehradun Mein Property Filter Karein',
      subheading: 'Static catalog par fast client-side filtering — bina kisi backend ke.',
      staticNote: 'Verified real Dehradun inventory abhi onboard ho rahi hai. Synthetic demo listings public inventory se alag rakhi gayi hain.',
      demoSandboxBanner: 'LOCAL QA DEMO SANDBOX — Yahan sirf synthetic test listings dikhayi ja rahi hain (noindex, nofollow).',
      transactionLabel: 'Buy / Rent',
      categoryLabel: 'Property Category',
      localityLabel: 'Locality / Area',
      minBudgetLabel: 'Minimum Budget',
      maxBudgetLabel: 'Maximum Budget',
      bedroomsLabel: 'Bedrooms (BHK)',
      allCategories: 'Sabhi Categories',
      allLocalities: 'Sabhi Localities',
      anyBudget: 'Koi Bhi',
      anyBedrooms: 'Koi Bhi BHK',
      resultsCount: '{count} matching properties mili hain',
      emptyTitle: 'Koi matching property nahi mili',
      emptyBody: 'Verified listings publish hone par yahan dikhengi, ya apne filters badalkar dekhein.',
    },
    pdp: {
      specsHeading: 'Property Specifications',
      descriptionHeading: 'Poori Jankari',
      highlightsHeading: 'Key Highlights',
      amenitiesHeading: 'Amenities',
      locationHeading: 'Location Jankari',
      regulatoryHeading: 'MDDA / RERA & Land-Use Disclosures',
      verificationHeading: 'Verification Jankari',
      attributionHeading: 'Listing Source & Attribution',
      enquiryHeading: 'Is Property Ke Liye Enquiry Karein',
      similarHeading: 'Milti-Julti Properties',
      faqHeading: 'Aksar Pooche Jaane Wale Sawal (FAQ)',
      propertyId: 'Property ID',
      category: 'Category',
      transaction: 'Transaction',
      plotArea: 'Plot / Land Area',
      carpetArea: 'Carpet Area',
      builtupArea: 'Built-up Area',
      bedrooms: 'Bedrooms',
      bathrooms: 'Bathrooms',
      balconies: 'Balconies',
      furnishing: 'Furnishing',
      parking: 'Parking',
      facing: 'Facing',
      roadWidth: 'Road Width',
      constructionStatus: 'Construction Status',
      possessionStatus: 'Possession',
      securityDeposit: 'Security Deposit',
      perMonth: '/ month',
      ukreraLabel: 'UKRERA Status',
      mddaLabel: 'MDDA Approval Status',
      landUseLabel: 'Land-Use Status',
      lastVerified: 'Last Verified',
      approximateAreaNote: 'Sirf approximate comparison — exact legal area registry aur Khatauni se zaroor verify karein.',
      disclaimerText: 'Properties in Dehradun sirf discovery information deta hai, koi legal guarantee nahi. Deal se pehle ownership, Khatauni, Section 143, MDDA aur UKRERA records khud verify karein.',
      closedBannerSale: 'Yeh property SOLD ho chuki hai aur ab available nahi hai.',
      closedBannerRent: 'Yeh property RENT ho chuki hai aur ab available nahi hai.',
      exploreLocalityLink: 'Is locality ki poori guide padhein',
      roadAccessHeading: 'Approach Road aur Site Details',
      utilitiesHeading: 'Electricity, Water aur Utilities',
      characteristicsHeading: 'Zameen / Property Profile',
      permittedUsesHeading: 'Potential Usage aur Verification Status',
      investmentHeading: 'Buyer & Investment Considerations',
      provenanceHeading: 'Verified vs Seller-Provided Jankari',
      relatedLinksHeading: 'Related Guides & Category Hubs',
      electricityLabel: 'Electricity',
      waterLabel: 'Water Supply',
      landmarkLabel: 'Nearest Landmark',
      coordinatesLabel: 'Coordinates',
      sellerProvidedLabel: 'Seller-Provided Claims',
      ownerVerifiedLabel: 'Owner-Verified Checks',
      documentedLabel: 'Document-Verified Facts',
      pendingLabel: 'Verification Pending',
      guidesLinkLabel: 'MDDA / UKRERA aur Buyer Guides padhein',
      categoryHubPrefix: 'Saari listings dekhein:',
    },
    localityUi: {
      snapshotCaption: 'Locality Snapshot',
      zoneLabel: 'Zone Classification',
      propertyMixLabel: 'Typical Property Mix',
      connectivityLabel: 'Connectivity',
      regulatoryNoteLabel: 'Regulatory Note',
      listingsHeading: '{name} Mein Listings ({count})',
      noListings: 'Is locality mein abhi koi active verified listing published nahi hai.',
      noindexNotice: 'Threshold-gated locality overview (jab tak sufficient verified listings na hon, noindex, follow rahega).',
      noindexTag: 'Overview (noindex)',
    },
    footer: {
      brandDescription: 'Dehradun, Uttarakhand ke liye transparent aur multilingual property discovery platform — clear listing attribution aur local guidance ke saath.',
      categoriesHeading: 'Property Categories',
      localitiesHeading: 'Dehradun Localities',
      resourcesHeading: 'Guides & Legal',
      languagesHeading: 'Languages',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      disclaimer: 'Legal Disclaimer',
      copyright: 'Properties in Dehradun (propertiesindehradun.in).',
    },
  },
};
