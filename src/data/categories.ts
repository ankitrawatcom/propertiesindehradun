import type { Locale } from './siteConfig';
import type { PageKey } from '../utils/routes';

export interface CategoryMeta {
  key: PageKey;
  slugKey: string;
  filterTransaction?: 'sale' | 'rent';
  filterCategory?: string;
  labels: Record<Locale, {
    name: string;
    h1: string;
    shortDesc: string;
    seoTitle: string;
    seoDescription: string;
    directAnswer: string;
    checklistTitle: string;
    checklistItems: string[];
  }>;
}

export const COMMERCIAL_CATEGORIES: CategoryMeta[] = [
  {
    key: 'sale',
    slugKey: 'sale',
    filterTransaction: 'sale',
    labels: {
      en: {
        name: 'Properties for Sale',
        h1: 'Properties for Sale in Dehradun, Uttarakhand',
        shortDesc: 'Plots, flats, independent houses, villas, and vacation homes for sale.',
        seoTitle: 'Properties for Sale in Dehradun | Plots, Flats, Houses & Villas',
        seoDescription: 'Browse residential plots, flats, independent houses, and villas for sale in Dehradun with clear listing attribution and MDDA/UKRERA context.',
        directAnswer: 'Dehradun offers residential plots, builder floors, gated society apartments, independent houses, and foothill villas across municipal core zones and developing MDDA/district corridors.',
        checklistTitle: 'Key Checks Before Buying in Dehradun',
        checklistItems: [
          'Verify whether the property falls under Dehradun Municipal Corporation, MDDA planning limits, or outer district revenue records.',
          'For plots/projects above 500 sq.m or 8 units, confirm active UKRERA registration on ukrera.uk.gov.in.',
          'Check Khatauni ownership on bhulekh.uk.gov.in and confirm Section 143 status on revenue land.',
        ],
      },
      hi: {
        name: 'बिक्री के लिए प्रॉपर्टी',
        h1: 'देहरादून, उत्तराखंड में बिक्री के लिए प्रॉपर्टी',
        shortDesc: 'देहरादून में प्लॉट, फ्लैट, स्वतंत्र मकान, विला और वेकेशन होम देखें।',
        seoTitle: 'देहरादून में बिक्री के लिए प्रॉपर्टी | प्लॉट, फ्लैट और मकान',
        seoDescription: 'देहरादून में आवासीय प्लॉट, फ्लैट, स्वतंत्र मकान और विला देखें — स्पष्ट लिस्टिंग स्रोत और MDDA/UKRERA जानकारी के साथ।',
        directAnswer: 'देहरादून के नगर निगम क्षेत्रों, MDDA प्लानिंग बेल्ट और बाहरी जिलों में आवासीय प्लॉट, फ्लैट, स्वतंत्र मकान और विला उपलब्ध हैं।',
        checklistTitle: 'खरीदने से पहले मुख्य जांच बिंदु',
        checklistItems: [
          'जांचें कि प्रॉपर्टी नगर निगम, MDDA क्षेत्र या बाहरी राजस्व सीमा में आती है।',
          '500 वर्ग मीटर या 8 से अधिक यूनिट वाले प्रोजेक्ट के लिए UKRERA पंजीकरण अवश्य देखें।',
          'bhulekh.uk.gov.in पर खतौनी और गैर-कृषि (धारा 143) स्थिति की पुष्टि करें।',
        ],
      },
      hinglish: {
        name: 'Sale Properties',
        h1: 'Dehradun Mein Sale Ke Liye Properties',
        shortDesc: 'Dehradun mein plots, flats, independent houses, villas aur vacation homes.',
        seoTitle: 'Dehradun Mein Property For Sale | Plots, Flats, Ghar aur Villas',
        seoDescription: 'Dehradun mein sale ke liye plots, flats, independent houses aur villas dekhein — clear attribution aur MDDA/RERA context ke saath.',
        directAnswer: 'Dehradun ke municipal core areas aur MDDA/outer corridors mein residential plots, apartments, independent houses aur foothill villas sale ke liye milte hain.',
        checklistTitle: 'Kharidne Se Pehle Zaroori Checks',
        checklistItems: [
          'Confirm karein ki property Nagar Nigam, MDDA area ya outer district revenue belt mein hai.',
          '500 sq.m ya 8 se zyada units wale projects ke liye UKRERA registration zaroor check karein.',
          'bhulekh.uk.gov.in par Khatauni aur Section 143 land-use status verify karein.',
        ],
      },
    },
  },
  {
    key: 'rent',
    slugKey: 'rent',
    filterTransaction: 'rent',
    labels: {
      en: {
        name: 'Properties for Rent',
        h1: 'Properties for Rent in Dehradun',
        shortDesc: 'Verified flats, builder floors, and independent houses on rent.',
        seoTitle: 'Properties for Rent in Dehradun | Flats & Houses on Rent',
        seoDescription: 'Find residential flats, builder floors, and independent houses for rent in Jakhan, Sahastradhara Road, Vasant Vihar, Prem Nagar & across Dehradun.',
        directAnswer: 'Dehradun rental demand clusters around Rajpur Road, Jakhan, Sahastradhara Road (IT Park), Vasant Vihar, and university corridors like Prem Nagar and Clement Town.',
        checklistTitle: 'Rental Checklist for Dehradun Tenants',
        checklistItems: [
          'Confirm monthly rent, maintenance charges, and refundable security deposit terms in writing.',
          'Execute a clear rent agreement and complete local tenant police verification.',
          'Verify water supply timing, inverter/power backup, and dedicated parking allocation.',
        ],
      },
      hi: {
        name: 'किराए के लिए प्रॉपर्टी',
        h1: 'देहरादून में किराए के लिए प्रॉपर्टी',
        shortDesc: 'जाखन, सहस्रधारा रोड, वसंत विहार और प्रमुख क्षेत्रों में किराए के फ्लैट व मकान।',
        seoTitle: 'देहरादून में किराए पर प्रॉपर्टी | फ्लैट और मकान किराए के लिए',
        seoDescription: 'देहरादून में परिवारों, छात्रों और पेशेवरों के लिए किराए के फ्लैट और स्वतंत्र मकान देखें।',
        directAnswer: 'देहरादून में किराए की मांग मुख्य रूप से राजपुर रोड, जाखन, सहस्रधारा रोड (IT पार्क), वसंत विहार, प्रेम नगर और क्लेमेंट टाउन में केंद्रित है।',
        checklistTitle: 'किराएदारों के लिए आवश्यक जांच',
        checklistItems: [
          'मासिक किराया, मेंटेनेंस शुल्क और सिक्योरिटी डिपॉज़िट लिखित रूप में स्पष्ट करें।',
          'स्पष्ट रेंट एग्रीमेंट बनवाएं और स्थानीय पुलिस वेरिफिकेशन कराएं।',
          'पानी, पावर बैकअप और पार्किंग की सुविधा पहले जांच लें।',
        ],
      },
      hinglish: {
        name: 'Rent Properties',
        h1: 'Dehradun Mein Rent Ke Liye Properties',
        shortDesc: 'Jakhan, Sahastradhara Road, Vasant Vihar aur major hubs mein flats aur ghar rent par.',
        seoTitle: 'Dehradun Mein Property Rent Par | Flats aur Ghar Rent Ke Liye',
        seoDescription: 'Dehradun mein families, students aur IT professionals ke liye flats aur houses rent par dekhein.',
        directAnswer: 'Dehradun mein rental homes Rajpur Road, Jakhan, Sahastradhara Road (IT Park), Vasant Vihar, Prem Nagar aur Clement Town mein sabse zyada demand mein rehte hain.',
        checklistTitle: 'Rent Lene Se Pehle Check Karein',
        checklistItems: [
          'Monthly rent, maintenance charges aur security deposit written mein clear rakhein.',
          'Proper rent agreement aur local police tenant verification zaroor karwayein.',
          'Paani supply, power backup aur parking space pehle confirm karein.',
        ],
      },
    },
  },
  {
    key: 'plots',
    slugKey: 'plot',
    filterTransaction: 'sale',
    filterCategory: 'plot',
    labels: {
      en: {
        name: 'Plots for Sale',
        h1: 'Residential Plots & Land for Sale in Dehradun',
        shortDesc: 'Residential plots in MDDA planning belts and developing corridors.',
        seoTitle: 'Plots for Sale in Dehradun | Residential Plots & Land',
        seoDescription: 'Explore residential plots for sale in Dehradun across Sahastradhara Road, Shimla Bypass, Doiwala, and Jolly Grant with honest unit & MDDA disclosures.',
        directAnswer: 'Residential plots inside Dehradun municipal and MDDA limits typically transact in Sq. Yards (Gaj) or Sq. Ft., whereas outer district parcels also reference Bigha, Biswa, or Nali.',
        checklistTitle: 'Plot Verification Essentials in Uttarakhand',
        checklistItems: [
          'Confirm Khasra/plot inclusion in MDDA approved layout lists on mddaonline.in where applicable.',
          'Verify road width (20–30 ft norms), demarcation, and Section 143 non-agricultural status.',
          'Outstation non-domicile buyers must check Uttarakhand Bhoo Kanoon limits (250 sq.m residential cap outside municipal bounds).',
        ],
      },
      hi: {
        name: 'बिक्री के लिए प्लॉट',
        h1: 'देहरादून में बिक्री के लिए आवासीय प्लॉट एवं भूमि',
        shortDesc: 'MDDA क्षेत्र और विकसित कॉरिडोर में आवासीय प्लॉट देखें।',
        seoTitle: 'देहरादून में प्लॉट खरीदें | आवासीय प्लॉट और जमीन',
        seoDescription: 'सहस्रधारा रोड, शिमला बाईपास, डोईवाला और जॉली ग्रांट में आवासीय प्लॉट देखें — स्पष्ट माप और MDDA जानकारी के साथ।',
        directAnswer: 'देहरादून के शहरी व MDDA क्षेत्रों में प्लॉट सामान्यतः वर्ग गज या वर्ग फीट में मिलते हैं, जबकि बाहरी इलाकों में बीघा, बिस्वा या नाली का भी उपयोग होता है।',
        checklistTitle: 'प्लॉट खरीदने से पहले जांच बिंदु',
        checklistItems: [
          'MDDA क्षेत्र में होने पर mddaonline.in पर लेआउट स्वीकृति की जांच करें।',
          'सड़क की चौड़ाई और भूमि की धारा 143 (गैर-कृषि) स्थिति स्पष्ट करें।',
          'बाहरी खरीदार उत्तराखंड भू-कानून के 250 वर्ग मीटर नियम की पात्रता अवश्य जांचें।',
        ],
      },
      hinglish: {
        name: 'Plots for Sale',
        h1: 'Dehradun Mein Residential Plots Aur Land For Sale',
        shortDesc: 'Sahastradhara Road, Shimla Bypass, Doiwala aur MDDA belts mein plots.',
        seoTitle: 'Dehradun Mein Plot Kharidein | Residential Plots for Sale',
        seoDescription: 'Dehradun mein residential plots aur land dekhein — Gaj/Sq.Ft units aur MDDA/Bhoo Kanoon transparency ke saath.',
        directAnswer: 'Dehradun municipal aur MDDA limits mein plots mostly Gaj (Sq. Yards) ya Sq. Ft. mein bikte hain, jabki outer areas mein Bigha, Biswa ya Nali units bhi use hote hain.',
        checklistTitle: 'Plot Verification Checklist',
        checklistItems: [
          'MDDA area ke plots ke liye mddaonline.in par layout approval confirm karein.',
          'Approach road width aur Section 143 non-agricultural status zaroor check karein.',
          'Non-domicile buyers outer Dehradun mein 250 sq.m Bhoo Kanoon rule zaroor samjhein.',
        ],
      },
    },
  },
  {
    key: 'flats',
    slugKey: 'flat',
    filterTransaction: 'sale',
    filterCategory: 'flat',
    labels: {
      en: {
        name: 'Flats for Sale',
        h1: 'Flats & Builder Floors for Sale in Dehradun',
        shortDesc: '2 BHK, 3 BHK & 4 BHK builder floors and residential flats.',
        seoTitle: 'Flats for Sale in Dehradun | 2 BHK & 3 BHK Builder Floors',
        seoDescription: 'Discover 2 BHK, 3 BHK, and 4 BHK residential flats and builder floors in Dehradun across Rajpur Road, Jakhan, GMS Road & Vasant Vihar.',
        directAnswer: 'Residential flats and low-rise builder floors are concentrated along Rajpur Road, Jakhan, GMS Road, Dalanwala, and Vasant Vihar for families seeking central city access.',
        checklistTitle: 'Flat & Builder Floor Checklist',
        checklistItems: [
          'Distinguish carpet area from super built-up area before comparing price per sq. ft.',
          'Confirm sanctioned building map, completion certificate, and parking rights.',
          'Check lift, power backup, water storage, and society/floor maintenance rules.',
        ],
      },
      hi: {
        name: 'बिक्री के लिए फ्लैट',
        h1: 'देहरादून में बिक्री के लिए फ्लैट व बिल्डर फ्लोर',
        shortDesc: '2 BHK, 3 BHK और 4 BHK आवासीय फ्लैट एवं बिल्डर फ्लोर।',
        seoTitle: 'देहरादून में फ्लैट बिक्री के लिए | 2 BHK और 3 BHK फ्लैट',
        seoDescription: 'राजपुर रोड, जाखन, जीएमएस रोड और वसंत विहार में 2 BHK और 3 BHK फ्लैट देखें।',
        directAnswer: 'देहरादून के मध्य क्षेत्रों जैसे राजपुर रोड, जाखन, जीएमएस रोड, डालनवाला और वसंत विहार में आवासीय फ्लैट और लो-राइज बिल्डर फ्लोर लोकप्रिय हैं।',
        checklistTitle: 'फ्लैट खरीदने से पहले जांच',
        checklistItems: [
          'कारपेट एरिया और बिल्ट-अप एरिया का अंतर स्पष्ट रूप से समझें।',
          'स्वीकृत नक्शा, पार्किंग अधिकार और बिजली/पानी कनेक्शन की जांच करें।',
        ],
      },
      hinglish: {
        name: 'Flats for Sale',
        h1: 'Dehradun Mein Flats Aur Builder Floors For Sale',
        shortDesc: 'Rajpur Road, Jakhan, GMS Road aur Vasant Vihar mein 2/3/4 BHK flats.',
        seoTitle: 'Dehradun Mein Flats For Sale | 2 BHK aur 3 BHK Builder Floors',
        seoDescription: 'Dehradun mein 2 BHK aur 3 BHK residential flats aur builder floors dekhein carpet area aur verified source info ke saath.',
        directAnswer: 'Central Dehradun ke Jakhan, Rajpur Road, GMS Road, Dalanwala aur Vasant Vihar mein flats aur low-rise builder floors families ke liye kaafi popular hain.',
        checklistTitle: 'Flat Lene Se Pehle Check Karein',
        checklistItems: [
          'Carpet area aur built-up area ko alag-alag compare karein.',
          'Sanctioned map, parking allocation aur water/power backup confirm karein.',
        ],
      },
    },
  },
  {
    key: 'apartments',
    slugKey: 'apartment',
    filterTransaction: 'sale',
    filterCategory: 'apartment',
    labels: {
      en: {
        name: 'Gated Apartments',
        h1: 'Gated Society Apartments in Dehradun',
        shortDesc: 'Multi-storey gated community apartments with modern amenities.',
        seoTitle: 'Apartments in Dehradun | Gated Society Condominiums',
        seoDescription: 'Explore gated society apartments in Dehradun on Sahastradhara Road, Rajpur Road, and Mussoorie Road with lift, security, and UKRERA context.',
        directAnswer: 'Gated society apartments in Dehradun are concentrated along Sahastradhara Road (IT Park belt), Rajpur Road, and Mussoorie Road—offering security, lifts, and shared amenities.',
        checklistTitle: 'Gated Society & UKRERA Checklist',
        checklistItems: [
          'Verify project UKRERA registration number and quarterly progress on ukrera.uk.gov.in.',
          'Inspect society RWA rules, monthly maintenance charges, and covered parking allocation.',
        ],
      },
      hi: {
        name: 'गेटेड अपार्टमेंट्स',
        h1: 'देहरादून में गेटेड सोसाइटी अपार्टमेंट्स',
        shortDesc: 'लिफ्ट, 24x7 सुरक्षा और आधुनिक सुविधाओं वाली गेटेड सोसाइटी।',
        seoTitle: 'देहरादून में अपार्टमेंट्स | गेटेड सोसाइटी फ्लैट',
        seoDescription: 'सहस्रधारा रोड, राजपुर रोड और मसूरी रोड पर गेटेड सोसाइटी अपार्टमेंट्स देखें।',
        directAnswer: 'सहस्रधारा रोड, राजपुर रोड और मसूरी रोड पर आधुनिक गेटेड सोसाइटी अपार्टमेंट्स लिफ्ट, सुरक्षा और क्लबहाउस सुविधाओं के साथ उपलब्ध हैं।',
        checklistTitle: 'अपार्टमेंट जांच बिंदु',
        checklistItems: [
          'UKRERA वेबसाइट पर प्रोजेक्ट का पंजीकरण नंबर जांचें।',
          'सोसाइटी मेंटेनेंस शुल्क और कवर्ड पार्किंग की पुष्टि करें।',
        ],
      },
      hinglish: {
        name: 'Gated Apartments',
        h1: 'Dehradun Mein Gated Society Apartments',
        shortDesc: '24x7 security, lift aur clubhouse wali gated society apartments.',
        seoTitle: 'Dehradun Mein Apartments | Gated Society Flats',
        seoDescription: 'Sahastradhara Road, Rajpur Road aur Mussoorie Road par gated society apartments UKRERA details ke saath dekhein.',
        directAnswer: 'Sahastradhara Road (IT Park), Rajpur Road aur Mussoorie Road par gated society apartments security, lift aur amenities ke saath milte hain.',
        checklistTitle: 'Apartment Verification Checklist',
        checklistItems: [
          'UKRERA portal par project registration ID verify karein.',
          'Monthly maintenance aur covered parking details check karein.',
        ],
      },
    },
  },
  {
    key: 'houses',
    slugKey: 'independent-house',
    filterTransaction: 'sale',
    filterCategory: 'independent-house',
    labels: {
      en: {
        name: 'Independent Houses',
        h1: 'Independent Houses & Duplexes for Sale in Dehradun',
        shortDesc: 'Standalone homes and duplexes in peaceful Dehradun colonies.',
        seoTitle: 'Independent Houses for Sale in Dehradun | Standalone Homes',
        seoDescription: 'Browse independent houses and duplexes for sale in Vasant Vihar, Dalanwala, Clement Town, and Prem Nagar, Dehradun.',
        directAnswer: 'Independent houses and duplexes in colonies like Vasant Vihar, Dalanwala, and Clement Town combine land ownership with multi-bedroom family living.',
        checklistTitle: 'Independent House Title & Structure Checks',
        checklistItems: [
          'Verify both land title (sale deed / Khatauni) and sanctioned building plan.',
          'Inspect structural age, drainage, and approach road width.',
        ],
      },
      hi: {
        name: 'स्वतंत्र मकान',
        h1: 'देहरादून में बिक्री के लिए स्वतंत्र मकान एवं डुप्लेक्स',
        shortDesc: 'शांत आवासीय कॉलोनियों में स्वतंत्र घर और डुप्लेक्स।',
        seoTitle: 'देहरादून में स्वतंत्र मकान बिक्री के लिए | घर खरीदें',
        seoDescription: 'वसंत विहार, डालनवाला, क्लेमेंट टाउन और प्रेम नगर में स्वतंत्र मकान देखें।',
        directAnswer: 'वसंत विहार, डालनवाला और क्लेमेंट टाउन जैसे क्षेत्रों में स्वतंत्र मकान भूमि स्वामित्व के साथ पारिवारिक जीवन के लिए उपयुक्त हैं।',
        checklistTitle: 'स्वतंत्र मकान जांच बिंदु',
        checklistItems: [
          'ज़मीन की रजिस्ट्री के साथ मकान का स्वीकृत नक्शा अवश्य जांचें।',
          'निर्माण गुणवत्ता, जल निकासी और सड़क की चौड़ाई देखें।',
        ],
      },
      hinglish: {
        name: 'Independent Houses',
        h1: 'Dehradun Mein Independent Houses Aur Duplex For Sale',
        shortDesc: 'Vasant Vihar, Dalanwala aur peaceful colonies mein standalone ghar.',
        seoTitle: 'Dehradun Mein Independent Houses For Sale | Ghar Kharidein',
        seoDescription: 'Vasant Vihar, Dalanwala, Clement Town aur Prem Nagar mein independent houses aur duplexes dekhein.',
        directAnswer: 'Vasant Vihar, Dalanwala aur Clement Town mein independent houses aur duplexes apni zameen aur spacious family living ke liye pasand kiye jaate hain.',
        checklistTitle: 'House Verification Checks',
        checklistItems: [
          'Land registry ke saath sanctioned building plan zaroor check karein.',
          'Road width, drainage aur structure condition inspect karein.',
        ],
      },
    },
  },
  {
    key: 'villas',
    slugKey: 'villa',
    filterTransaction: 'sale',
    filterCategory: 'villa',
    labels: {
      en: {
        name: 'Villas & Luxury Homes',
        h1: 'Villas & Luxury Homes for Sale in Dehradun',
        shortDesc: 'Gated luxury villas and premium residences near foothill belts.',
        seoTitle: 'Villas for Sale in Dehradun | Luxury Homes',
        seoDescription: 'Explore luxury villas and high-end residences in Dehradun along Rajpur Road, Mussoorie Road, Purkul, and Dalanwala.',
        directAnswer: 'Luxury villas in Dehradun cluster along Upper Rajpur Road, Mussoorie Road, Purkul, and Dalanwala—prioritizing hillside views, low density, and gated privacy.',
        checklistTitle: 'Luxury Villa Due Diligence',
        checklistItems: [
          'Verify MDDA/UKRERA permissions for gated villa developments.',
          'Check slope stability, drainage, water source, and estate maintenance terms.',
        ],
      },
      hi: {
        name: 'विला एवं लग्ज़री घर',
        h1: 'देहरादून में बिक्री के लिए विला और लग्ज़री होम',
        shortDesc: 'राजपुर रोड, मसूरी रोड और पुरकुल में प्रीमियम विला।',
        seoTitle: 'देहरादून में विला बिक्री के लिए | लग्ज़री होम्स',
        seoDescription: 'राजपुर रोड, मसूरी रोड, पुरकुल और डालनवाला में लग्ज़री विला देखें।',
        directAnswer: 'देहरादून के अपर राजपुर रोड, मसूरी रोड, पुरकुल और डालनवाला में सुंदर दृश्यों और शांतिपूर्ण वातावरण वाले लग्ज़री विला उपलब्ध हैं।',
        checklistTitle: 'विला जांच बिंदु',
        checklistItems: [
          'गेटेड विला प्रोजेक्ट के लिए MDDA व UKRERA स्वीकृति देखें।',
          'पहाड़ी ढलान क्षेत्रों में ड्रेनेज और पानी की व्यवस्था जांचें।',
        ],
      },
      hinglish: {
        name: 'Villas & Luxury Homes',
        h1: 'Dehradun Mein Villas Aur Luxury Homes For Sale',
        shortDesc: 'Rajpur Road, Mussoorie Road aur Purkul mein luxury villas.',
        seoTitle: 'Dehradun Mein Villas For Sale | Luxury Homes',
        seoDescription: 'Upper Rajpur Road, Mussoorie Road, Purkul aur Dalanwala mein luxury villas aur premium residences dekhein.',
        directAnswer: 'Upper Rajpur Road, Mussoorie Road, Purkul aur Dalanwala mein luxury villas hill views aur gated privacy ke liye jaane jaate hain.',
        checklistTitle: 'Luxury Villa Due Diligence',
        checklistItems: [
          'Gated villa enclaves ke liye MDDA aur UKRERA approvals verify karein.',
          'Slope drainage, water source aur maintenance terms check karein.',
        ],
      },
    },
  },
  {
    key: 'vacation',
    slugKey: 'vacation-home',
    filterTransaction: 'sale',
    filterCategory: 'vacation-home',
    labels: {
      en: {
        name: 'Vacation & Second Homes',
        h1: 'Vacation, Holiday & Second Homes in Dehradun',
        shortDesc: 'Foothill retreats and second homes along Purkul, Mussoorie Road & Maldevta.',
        seoTitle: 'Vacation & Second Homes in Dehradun | Holiday Homes Uttarakhand',
        seoDescription: 'Find scenic vacation homes, holiday homes, and mountain-view second homes near Purkul, Mussoorie Road, and Maldevta in Dehradun.',
        directAnswer: 'Outstation and NRI buyers seek vacation and second homes around Purkul, Malsi/Mussoorie Road, and Maldevta for cooler foothill air and Mussoorie proximity.',
        checklistTitle: 'Second-Home & Outstation Buyer Rules',
        checklistItems: [
          'Non-domiciles of Uttarakhand must verify whether a property is inside municipal limits or subject to the 250 sq.m outer residential ceiling.',
          'Confirm property caretaker, security, and monsoon road access.',
        ],
      },
      hi: {
        name: 'वेकेशन व सेकंड होम',
        h1: 'देहरादून में वेकेशन होम, हॉलिडे होम और सेकंड होम',
        shortDesc: 'पुरकुल, मसूरी रोड और मालदेवता के पास पर्वतीय सेकंड होम।',
        seoTitle: 'देहरादून में वेकेशन होम | उत्तराखंड में सेकंड होम',
        seoDescription: 'पुरकुल, मसूरी रोड और मालदेवता में वेकेशन होम और हॉलिडे होम की जानकारी पाएं।',
        directAnswer: 'दिल्ली-एनसीआर और बाहरी खरीदार पुरकुल, मालसी/मसूरी रोड और मालदेवता में शांत वातावरण और पहाड़ी दृश्यों के लिए सेकंड होम चुनते हैं।',
        checklistTitle: 'सेकंड होम खरीदारों के लिए नियम',
        checklistItems: [
          'उत्तराखंड से बाहर के खरीदार नगर निगम सीमा और 250 वर्ग मीटर भू-कानून नियम की जांच अवश्य करें।',
          'मानसून में सड़क पहुंच और सुरक्षा व्यवस्था की पुष्टि करें।',
        ],
      },
      hinglish: {
        name: 'Vacation & Second Homes',
        h1: 'Dehradun Mein Vacation, Holiday Aur Second Homes',
        shortDesc: 'Purkul, Mussoorie Road aur Maldevta ke paas mountain retreats.',
        seoTitle: 'Dehradun Mein Vacation Homes | Second Homes in Uttarakhand',
        seoDescription: 'Purkul, Mussoorie Road aur Maldevta ke paas vacation homes aur second homes dekhein — Bhoo Kanoon clarity ke saath.',
        directAnswer: 'Outstation aur Delhi-NCR buyers Purkul, Malsi/Mussoorie Road aur Maldevta mein peaceful climate ke liye vacation aur second homes pasand karte hain.',
        checklistTitle: 'Outstation Buyer Rules',
        checklistItems: [
          'Non-Uttarakhand domicile buyers 250 sq.m outer residential limit aur municipal boundary zaroor check karein.',
          'Monsoon road access aur year-round security confirm karein.',
        ],
      },
    },
  },
  {
    key: 'flats_rent',
    slugKey: 'flat-rent',
    filterTransaction: 'rent',
    filterCategory: 'flat',
    labels: {
      en: {
        name: 'Flats for Rent',
        h1: 'Flats & Apartments for Rent in Dehradun',
        shortDesc: 'Furnished and semi-furnished rental flats across Dehradun.',
        seoTitle: 'Flats for Rent in Dehradun | Furnished & Unfurnished Apartments',
        seoDescription: 'Explore 1 BHK, 2 BHK, and 3 BHK flats for rent in Jakhan, Sahastradhara Road, GMS Road, and Prem Nagar, Dehradun.',
        directAnswer: 'Rental flats in Dehradun span student-friendly 1/2 BHK floors in Prem Nagar and Clement Town to gated society 2/3 BHK apartments on Sahastradhara Road and Jakhan.',
        checklistTitle: 'Before Signing a Flat Lease',
        checklistItems: [
          'Review notice period, lock-in clause, and painting/repair terms.',
          'Check society rules on guests, pets, and parking.',
        ],
      },
      hi: {
        name: 'किराए के लिए फ्लैट',
        h1: 'देहरादून में किराए के लिए फ्लैट और अपार्टमेंट',
        shortDesc: 'फर्निश्ड व सेमी-फर्निश्ड 1, 2 और 3 BHK किराए के फ्लैट।',
        seoTitle: 'देहरादून में किराए पर फ्लैट | 2 BHK और 3 BHK फ्लैट',
        seoDescription: 'जाखन, सहस्रधारा रोड, जीएमएस रोड और प्रेम नगर में किराए के फ्लैट देखें।',
        directAnswer: 'देहरादून में जाखन, सहस्रधारा रोड, जीएमएस रोड और प्रेम नगर में फर्निश्ड व सेमी-फर्निश्ड किराए के फ्लैट आसानी से मिलते हैं।',
        checklistTitle: 'फ्लैट किराए पर लेने से पहले',
        checklistItems: [
          'नोटिस पीरियड, लॉक-इन अवधि और रखरखाव शर्तें स्पष्ट पढ़ें।',
          'पार्किंग और सोसाइटी नियमों की जानकारी लें।',
        ],
      },
      hinglish: {
        name: 'Flats for Rent',
        h1: 'Dehradun Mein Rent Par Flats Aur Apartments',
        shortDesc: 'Jakhan, Sahastradhara Road aur Prem Nagar mein furnished flats.',
        seoTitle: 'Dehradun Mein Flats For Rent | Furnished & Semi-Furnished Flats',
        seoDescription: 'Jakhan, Sahastradhara Road, GMS Road aur Prem Nagar mein rent par 1/2/3 BHK flats dekhein.',
        directAnswer: 'Dehradun mein Jakhan, Sahastradhara Road, GMS Road aur Prem Nagar mein furnished aur semi-furnished rental flats easily milte hain.',
        checklistTitle: 'Lease Sign Karne Se Pehle',
        checklistItems: [
          'Notice period, security deposit aur maintenance charges agreement mein likhwayein.',
          'Parking aur society rules check karein.',
        ],
      },
    },
  },
  {
    key: 'houses_rent',
    slugKey: 'house-rent',
    filterTransaction: 'rent',
    filterCategory: 'independent-house',
    labels: {
      en: {
        name: 'Houses for Rent',
        h1: 'Independent Houses for Rent in Dehradun',
        shortDesc: 'Family homes and independent portions on rent.',
        seoTitle: 'Houses for Rent in Dehradun | Independent Homes on Rent',
        seoDescription: 'Browse independent houses and duplexes for rent in Vasant Vihar, Dalanwala, Clement Town, and Rajpur Road, Dehradun.',
        directAnswer: 'Independent rental houses in Vasant Vihar, Dalanwala, and Clement Town suit families seeking private parking, lawns, and quieter residential streets.',
        checklistTitle: 'House Rental Checks',
        checklistItems: [
          'Confirm independent electricity/water meter billing and garden upkeep responsibility.',
          'Verify family/tenant documentation requirements upfront.',
        ],
      },
      hi: {
        name: 'किराए के लिए मकान',
        h1: 'देहरादून में किराए के लिए स्वतंत्र मकान',
        shortDesc: 'परिवारों के लिए स्वतंत्र मकान और डुप्लेक्स किराए पर।',
        seoTitle: 'देहरादून में किराए पर मकान | स्वतंत्र घर किराए के लिए',
        seoDescription: 'वसंत विहार, डालनवाला, क्लेमेंट टाउन और राजपुर रोड में किराए के मकान देखें।',
        directAnswer: 'वसंत विहार, डालनवाला और क्लेमेंट टाउन में स्वतंत्र मकान उन परिवारों के लिए उपयुक्त हैं जो निजी पार्किंग और शांत वातावरण चाहते हैं।',
        checklistTitle: 'मकान किराए जांच बिंदु',
        checklistItems: [
          'बिजली-पानी के अलग मीटर और रखरखाव की जिम्मेदारी स्पष्ट करें।',
        ],
      },
      hinglish: {
        name: 'Houses for Rent',
        h1: 'Dehradun Mein Rent Par Independent Houses',
        shortDesc: 'Families ke liye Vasant Vihar aur Dalanwala mein independent ghar.',
        seoTitle: 'Dehradun Mein Houses For Rent | Independent Homes Rent Par',
        seoDescription: 'Vasant Vihar, Dalanwala, Clement Town aur Rajpur Road mein independent houses rent par dekhein.',
        directAnswer: 'Vasant Vihar, Dalanwala aur Clement Town mein independent houses un families ke liye best hain jo private parking aur peaceful lanes chahte hain.',
        checklistTitle: 'House Rental Checks',
        checklistItems: [
          'Separate electricity/water meters aur upkeep terms confirm karein.',
        ],
      },
    },
  },
];

export function getCategoryMeta(key: PageKey): CategoryMeta {
  const found = COMMERCIAL_CATEGORIES.find((c) => c.key === key);
  if (!found) {
    throw new Error(`Unknown commercial category key: ${key}`);
  }
  return found;
}
