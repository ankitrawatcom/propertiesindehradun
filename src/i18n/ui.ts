import type { Locale } from '../data/siteConfig';

export interface UiDictionary {
  skipToContent: string;
  brandSubtitle: string;
  nav: {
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
    perMonth: string;
    ukreraLabel: string;
    mddaLabel: string;
    landUseLabel: string;
    lastVerified: string;
    approximateAreaNote: string;
    disclaimerText: string;
    closedBannerSale: string;
    closedBannerRent: string;
    exploreLocalityLink: string;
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
      subheading: 'Instant client-side filtering across pre-built catalog records.',
      staticNote: 'Note: Displaying curated static repository records (including labeled synthetic demo samples for Phase 2 testing).',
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
      emptyBody: 'Try widening your budget range, changing locality, or resetting all filters.',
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
      copyright: 'Properties in Dehradun (propertiesindehradun.in). Static Phase 2 Foundation.',
    },
  },
  hi: {
    skipToContent: 'मुख्य सामग्री पर जाएं',
    brandSubtitle: 'देहरादून, उत्तराखंड',
    nav: {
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
      buyLabel: 'खरीदें (Sale)',
      rentLabel: 'किराए पर (Rent)',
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
      staticNote: 'नोट: अभी Phase 2 परीक्षण के लिए स्पष्ट रूप से चिह्नित डेमो प्रॉपर्टी उदाहरण दिखाए जा रहे हैं।',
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
      emptyBody: 'कृपया बजट सीमा बढ़ाएं, दूसरा क्षेत्र चुनें या फ़िल्टर रीसेट करें।',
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
      copyright: 'Properties in Dehradun (propertiesindehradun.in). स्टैटिक Phase 2 फाउंडेशन।',
    },
  },
  hinglish: {
    skipToContent: 'Main content par jayein',
    brandSubtitle: 'Dehradun, Uttarakhand',
    nav: {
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
      buyLabel: 'Kharidein (Buy)',
      rentLabel: 'Rent Par Lein',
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
      staticNote: 'Note: Abhi Phase 2 testing ke liye clearly marked synthetic demo listings dikhayi ja rahi hain.',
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
      emptyBody: 'Apna budget range badhayein, doosri locality chunein ya filters reset karein.',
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
      copyright: 'Properties in Dehradun (propertiesindehradun.in). Static Phase 2 Foundation.',
    },
  },
};
