# Property Content Architecture Examples — PropertiesInDehradun.in

**Document Status:** Phase 1 Demonstration Reference (Aligned with [CONTENT_ARCHITECTURE.md](CONTENT_ARCHITECTURE.md))  
> **IMPORTANT NOTICE — SYNTHETIC DEMONSTRATION DATA ONLY:**  
> All four property records below (`PID-DDN-900001` through `PID-DDN-900004`) are **synthetic examples** created strictly to illustrate YAML schema structure, trilingual translation blocks, local unit handling, and regulatory/attribution honesty rules. **They are NOT real listings and must NEVER be placed into production `src/content/properties/`.**

---

## 1. Example 1 — Residential Plot (`PID-DDN-900001`)

Demonstrates: `plot` category, `sale`, `directly_represented`, `sqyd` (Gaj) unit, MDDA & UKRERA status, verified listing with `last_verified_at`.

```yaml
# SYNTHETIC DEMONSTRATION DATA — DO NOT PUBLISH AS REAL INVENTORY
id: "PID-DDN-900001"
transaction_type: "sale"
category: "plot"
tags:
  - "corner-plot"
status: "published"

source_type: "directly_represented"
attribution:
  entity_name: "Properties in Dehradun (Direct Mandate)"
  authorization_confirmed: true
  authorization_type: "exclusive_mandate"

pricing:
  asking_price_inr: 7600000
  negotiable: true

location:
  locality_slug: "sahastradhara-road"
  sub_locality: "Near IT Park Belt"
  city: "Dehradun"
  district: "Dehradun"
  state: "Uttarakhand"
  postal_code: "248013"
  approx_coordinates:
    lat: 30.3624
    lng: 78.0812
    precision: "corridor_approx"

measurements:
  plot_area:
    value: 200
    unit: "sqyd"
    is_approximate: false
    conversion_note: "Declared as 200 Sq. Yards (Gaj) = 1,800 Sq. Ft. standard equivalent."
  comparable_sqft_estimate: 1800

specs:
  furnishing: "not_applicable"
  parking:
    spaces: 0
    type: "none"
  facing: "north_east"
  road_width_ft: 30
  construction_status: "open_plot"
  possession_status: "immediate"
  amenities:
    - "gated_colony"
    - "electricity_connection"
    - "water_supply"

regulatory:
  ukrera_status: "exempt_under_threshold"
  mdda_status: "approved_verified"
  mdda_permit_no: "EXAMPLE-MDDA-LAYOUT-REF"
  land_use_status: "residential_sanctioned"

verification:
  is_verified: true
  last_verified_at: "2026-12-10"
  verified_scopes:
    - "authorization_reviewed"
    - "mdda_checked"
    - "site_visited"
  public_note: "Example: Mandate and layout reference checked offline prior to demonstration."

media:
  images:
    - src: "../../assets/examples/pid-ddn-900001-front.jpg"
      is_primary: true
      alt:
        en: "200 Sq. Yard North-East facing residential plot with 30 ft road off Sahastradhara Road, Dehradun"
        hi: "सहस्रधारा रोड, देहरादून के पास 30 फीट सड़क वाला 200 वर्ग गज उत्तर-पूर्व मुखी आवासीय प्लॉट"
        hinglish: "Sahastradhara Road Dehradun ke paas 30 ft road wala 200 Gaj North-East facing residential plot"

enquiry:
  contact_channel_key: "primary_sales_desk"

translations:
  en:
    status: "approved"
    slug: "200-sqyd-residential-plot-sahastradhara-road-dehradun-pid-ddn-900001"
    title: "200 Sq. Yard North-East Facing Residential Plot near IT Park, Sahastradhara Road"
    summary: "200 Gaj (1,800 Sq. Ft.) corner residential plot on a 30 ft wide internal road in a gated colony off Sahastradhara Road."
    description: |
      Located near the IT Park corridor on Sahastradhara Road, this 200 Sq. Yard (approx. 1,800 Sq. Ft.) north-east facing plot sits on a 30 ft paved road with water and electricity lines ready for residential construction.
    highlights:
      - "200 Sq. Yards (Gaj) residential plot"
      - "30 ft wide internal approach road"
      - "North-East facing corner orientation"
    seo_title: "200 Sq. Yard Plot for Sale on Sahastradhara Road, Dehradun | PID-DDN-900001"
    seo_description: "Explore a 200 Gaj North-East facing residential plot near IT Park on Sahastradhara Road, Dehradun with 30 ft road and verified layout reference."
  hi:
    status: "approved"
    slug: "sahastradhara-road-200-gaj-plot-pid-ddn-900001"
    title: "सहस्रधारा रोड (आईटी पार्क के पास) 200 वर्ग गज उत्तर-पूर्व मुखी आवासीय प्लॉट"
    summary: "सहस्रधारा रोड पर 30 फीट चौड़ी सड़क वाला 200 गज का आवासीय प्लॉट, बिजली व पानी की सुविधा के साथ।"
    description: |
      देहरादून के सहस्रधारा रोड (आईटी पार्क बेल्ट) के पास स्थित यह 200 वर्ग गज का उत्तर-पूर्व मुखी आवासीय प्लॉट 30 फीट पक्की सड़क पर है और घर बनाने के लिए उपयुक्त है।
    highlights:
      - "200 वर्ग गज (लगभग 1,800 वर्ग फीट) आवासीय प्लॉट"
      - "30 फीट चौड़ी सड़क"
      - "उत्तर-पूर्व मुखी कॉर्नर प्लॉट"
    seo_title: "सहस्रधारा रोड, देहरादून में 200 गज प्लॉट बिक्री के लिए | PID-DDN-900001"
    seo_description: "देहरादून में आईटी पार्क, सहस्रधारा रोड के पास 30 फीट सड़क वाला 200 वर्ग गज आवासीय प्लॉट।"
  hinglish:
    status: "approved"
    slug: "sahastradhara-road-200-gaj-plot-sale-pid-ddn-900001"
    title: "Sahastradhara Road (IT Park ke paas) 200 Gaj North-East Facing Residential Plot"
    summary: "Sahastradhara Road par 30 ft chaudi road aur gated colony mein 200 Gaj residential plot bikau hai."
    description: |
      IT Park Sahastradhara Road ke paas yeh 200 Gaj (1,800 Sq. Ft.) ka North-East facing residential plot 30 ft road par sthit hai. Bijli aur paani ki line uplabdh hai.
    highlights:
      - "200 Gaj (Sq. Yards) residential plot"
      - "30 ft chaudi internal road"
      - "North-East facing corner plot"
    seo_title: "Sahastradhara Road Dehradun Mein 200 Gaj Plot Sale | PID-DDN-900001"
    seo_description: "IT Park Sahastradhara Road, Dehradun ke paas 30 ft road wala 200 Gaj residential plot dekhein."
```

---

## 2. Example 2 — Gated Society Apartment (`PID-DDN-900002`)

Demonstrates: `apartment` category, `sale`, `builder_project`, `ukrera_status: 'registered'` with RERA ID, `sqft` carpet & built-up area.

```yaml
# SYNTHETIC DEMONSTRATION DATA — DO NOT PUBLISH AS REAL INVENTORY
id: "PID-DDN-900002"
transaction_type: "sale"
category: "apartment"
tags:
  - "gated-society"
  - "mountain-view"
status: "published"

source_type: "builder_project"
attribution:
  entity_name: "Example Valley Buildtech Pvt. Ltd."
  authorization_confirmed: true
  authorization_type: "builder_mandate"

pricing:
  asking_price_inr: 11800000
  negotiable: false

location:
  locality_slug: "rajpur-road"
  sub_locality: "Upper Rajpur Corridor"
  city: "Dehradun"
  district: "Dehradun"
  state: "Uttarakhand"
  postal_code: "248009"

measurements:
  carpet_area:
    value: 1420
    unit: "sqft"
  builtup_area:
    value: 1780
    unit: "sqft"
  comparable_sqft_estimate: 1780

specs:
  bedrooms: 3
  bathrooms: 3
  balconies: 2
  furnishing: "semi_furnished"
  parking:
    spaces: 1
    type: "covered"
  facing: "north"
  construction_status: "ready_to_move"
  possession_status: "immediate"
  amenities:
    - "lift"
    - "power_backup"
    - "24x7_security"
    - "cctv"
    - "clubhouse"

regulatory:
  ukrera_status: "registered"
  ukrera_reg_no: "UKREP-EXAMPLE-0000"
  mdda_status: "approved_verified"
  mdda_permit_no: "EXAMPLE-MDDA-BLDG-REF"
  land_use_status: "residential_sanctioned"

verification:
  is_verified: true
  last_verified_at: "2026-12-08"
  verified_scopes:
    - "authorization_reviewed"
    - "ukrera_checked"
    - "mdda_checked"
  public_note: "Example: UKRERA registration number verified against UKRERA records."

media:
  images:
    - src: "../../assets/examples/pid-ddn-900002-living.jpg"
      is_primary: true
      alt:
        en: "3 BHK ready-to-move apartment living room overlooking hills on Rajpur Road, Dehradun"
        hi: "राजपुर रोड, देहरादून में पहाड़ी दृश्य वाला रेडी-टू-मूव 3 BHK अपार्टमेंट"
        hinglish: "Rajpur Road Dehradun mein hill view ke saath 3 BHK ready-to-move apartment"

enquiry:
  contact_channel_key: "primary_sales_desk"

translations:
  en:
    status: "approved"
    slug: "3-bhk-apartment-rajpur-road-dehradun-pid-ddn-900002"
    title: "3 BHK Ready-to-Move Apartment on Upper Rajpur Road, Dehradun"
    summary: "1,420 Sq. Ft. carpet area 3 BHK apartment in a UKRERA-registered gated society with covered parking and lift."
    description: |
      Ready-to-move 3 BHK apartment featuring 1,420 Sq. Ft. carpet area (1,780 Sq. Ft. built-up), two north-facing balconies, modular kitchen fittings, and 24x7 gated security.
    highlights:
      - "1,420 Sq. Ft. carpet / 1,780 Sq. Ft. built-up area"
      - "Ready-to-move with 1 covered parking space"
      - "UKRERA registered gated society"
  hi:
    status: "approved"
    slug: "rajpur-road-3-bhk-apartment-pid-ddn-900002"
    title: "अपर राजपुर रोड, देहरादून में रेडी-टू-मूव 3 BHK अपार्टमेंट"
    summary: "UKRERA पंजीकृत गेटेड सोसाइटी में 1,420 वर्ग फीट कारपेट एरिया का 3 BHK फ्लैट, कवर्ड पार्किंग के साथ।"
    description: |
      राजपुर रोड पर स्थित यह रेडी-टू-मूव 3 BHK अपार्टमेंट 1,420 वर्ग फीट कारपेट एरिया (1,780 वर्ग फीट बिल्ट-अप) में उपलब्ध है। इसमें लिफ्ट, पावर बैकअप और 24x7 सुरक्षा की सुविधा है।
    highlights:
      - "1,420 वर्ग फीट कारपेट एरिया"
      - "रेडी-टू-मूव और कवर्ड कार पार्किंग"
      - "UKRERA पंजीकृत प्रोजेक्ट"
  hinglish:
    status: "approved"
    slug: "rajpur-road-3-bhk-apartment-sale-pid-ddn-900002"
    title: "Upper Rajpur Road, Dehradun mein 3 BHK Ready-to-Move Apartment"
    summary: "UKRERA registered gated society mein 1,420 Sq. Ft. carpet area wala 3 BHK apartment covered parking ke saath."
    description: |
      Rajpur Road par yeh ready-to-move 3 BHK apartment 1,420 Sq. Ft. carpet area (1,780 Sq. Ft. built-up) mein available hai, jismein lift, power backup aur 24x7 security milti hai.
    highlights:
      - "1,420 Sq. Ft. carpet / 1,780 Sq. Ft. built-up"
      - "Ready-to-move with covered parking"
      - "UKRERA registered gated community"
```

---

## 3. Example 3 — Independent House (`PID-DDN-900003`)

Demonstrates: `independent-house`, `owner_listed`, `verification.is_verified: false` (transparently unverified/pending offline check), `hi` draft omitted from public `/hi/` hreflang until approved.

```yaml
# SYNTHETIC DEMONSTRATION DATA — DO NOT PUBLISH AS REAL INVENTORY
id: "PID-DDN-900003"
transaction_type: "sale"
category: "independent-house"
status: "published"

source_type: "owner_listed"
attribution:
  entity_name: "Individual Property Owner"
  authorization_confirmed: true
  authorization_type: "owner_consent"

pricing:
  asking_price_inr: 16500000
  negotiable: true

location:
  locality_slug: "vasant-vihar"
  sub_locality: "Phase II Residential Block"
  city: "Dehradun"
  district: "Dehradun"
  state: "Uttarakhand"
  postal_code: "248006"

measurements:
  plot_area:
    value: 250
    unit: "sqyd"
    is_approximate: false
  builtup_area:
    value: 2400
    unit: "sqft"
  comparable_sqft_estimate: 2400

specs:
  bedrooms: 4
  bathrooms: 4
  balconies: 2
  furnishing: "semi_furnished"
  parking:
    spaces: 2
    type: "open"
  facing: "east"
  road_width_ft: 25
  construction_status: "resale"
  possession_status: "immediate"
  amenities:
    - "garden_lawn"
    - "water_storage"

regulatory:
  ukrera_status: "not_applicable"
  mdda_status: "unverified"
  land_use_status: "residential_sanctioned"

verification:
  is_verified: false
  verified_scopes: []
  public_note: "Owner-submitted listing details; independent title and MDDA map verification pending."

media:
  images:
    - src: "../../assets/examples/pid-ddn-900003-exterior.jpg"
      is_primary: true
      alt:
        en: "East-facing 4 BHK independent house on 250 Sq. Yard plot in Vasant Vihar, Dehradun"
        hinglish: "Vasant Vihar Dehradun mein 250 Gaj plot par 4 BHK independent house"

enquiry:
  contact_channel_key: "primary_sales_desk"

translations:
  en:
    status: "approved"
    slug: "4-bhk-independent-house-vasant-vihar-dehradun-pid-ddn-900003"
    title: "4 BHK East-Facing Independent House on 250 Sq. Yard Plot in Vasant Vihar"
    summary: "Resale 4 BHK independent house on a 250 Gaj plot with 25 ft road access and lawn space in Vasant Vihar."
    description: |
      Spacious two-storey resale independent house built on a 250 Sq. Yard plot in Vasant Vihar, Dehradun. Features 4 bedrooms, open parking for 2 cars, and a small front lawn.
    highlights:
      - "250 Sq. Yard plot with 2,400 Sq. Ft. built-up area"
      - "4 Bedrooms, East-facing, 25 ft road"
      - "Owner listing — documents to be verified independently"
  hinglish:
    status: "approved"
    slug: "vasant-vihar-4-bhk-independent-house-pid-ddn-900003"
    title: "Vasant Vihar, Dehradun mein 250 Gaj Plot par 4 BHK Independent House"
    summary: "Vasant Vihar ke peaceful block mein 250 Gaj plot par bana 4 BHK resale independent ghar."
    description: |
      Dehradun ke Vasant Vihar mein 250 Gaj plot par bana 4 BHK independent house resale ke liye available hai. 25 ft road aur 2 car parking space ke saath.
    highlights:
      - "250 Gaj plot / 2,400 Sq. Ft. built-up"
      - "4 BHK, East-facing, 25 ft road"
      - "Direct owner listing (paper verification buyer ke liye due diligence par)"
```

---

## 4. Example 4 — Rental Listing (`PID-DDN-900004`)

Demonstrates: `transaction_type: 'rent'`, `flat`, `agent_listed`, `rent_monthly_inr` + `security_deposit_inr`, full trilingual copy.

```yaml
# SYNTHETIC DEMONSTRATION DATA — DO NOT PUBLISH AS REAL INVENTORY
id: "PID-DDN-900004"
transaction_type: "rent"
category: "flat"
status: "published"

source_type: "agent_listed"
attribution:
  entity_name: "Example Doon Channel Partner"
  authorization_confirmed: true
  authorization_type: "non_exclusive_mandate"

pricing:
  rent_monthly_inr: 24000
  security_deposit_inr: 24000
  negotiable: true

location:
  locality_slug: "jakhan"
  sub_locality: "Canal Road Link Lane"
  city: "Dehradun"
  district: "Dehradun"
  state: "Uttarakhand"
  postal_code: "248001"

measurements:
  carpet_area:
    value: 1050
    unit: "sqft"
  comparable_sqft_estimate: 1050

specs:
  bedrooms: 2
  bathrooms: 2
  balconies: 1
  furnishing: "fully_furnished"
  parking:
    spaces: 1
    type: "stilt"
  facing: "east"
  construction_status: "ready_to_move"
  possession_status: "immediate"
  amenities:
    - "water_supply"
    - "power_backup"
    - "modular_kitchen"

regulatory:
  ukrera_status: "not_applicable"
  mdda_status: "unverified"
  land_use_status: "residential_sanctioned"

verification:
  is_verified: true
  last_verified_at: "2026-12-12"
  verified_scopes:
    - "authorization_reviewed"
    - "site_visited"
  public_note: "Example: Rental availability and owner consent confirmed with channel partner."

media:
  images:
    - src: "../../assets/examples/pid-ddn-900004-bedroom.jpg"
      is_primary: true
      alt:
        en: "Fully furnished 2 BHK builder floor flat for rent in Jakhan, Dehradun"
        hi: "जाखन, देहरादून में किराए के लिए पूरी तरह सुसज्जित 2 BHK फ्लैट"
        hinglish: "Jakhan Dehradun mein rent par fully furnished 2 BHK flat"

enquiry:
  contact_channel_key: "primary_rental_desk"

translations:
  en:
    status: "approved"
    slug: "2-bhk-furnished-flat-for-rent-jakhan-dehradun-pid-ddn-900004"
    title: "2 BHK Fully Furnished Builder Floor Flat for Rent in Jakhan"
    summary: "1,050 Sq. Ft. fully furnished 2 BHK flat with stilt parking near Canal Road link in Jakhan at ₹24,000/month."
    description: |
      Well-lit 2 BHK fully furnished builder floor suitable for working professionals or small families in Jakhan. Includes beds, wardrobes, AC, modular kitchen, and 1 stilt parking space.
    highlights:
      - "₹24,000/month rent + 1 month security deposit"
      - "Fully furnished with stilt car parking"
      - "Immediate possession for families or working professionals"
  hi:
    status: "approved"
    slug: "jakhan-2-bhk-furnished-flat-rent-pid-ddn-900004"
    title: "जाखन, देहरादून में किराए के लिए 2 BHK फुली फर्निश्ड फ्लैट"
    summary: "जाखन में स्टिल्ट पार्किंग और मॉड्यूलर किचन वाला 1,050 वर्ग फीट 2 BHK फ्लैट ₹24,000/माह किराए पर।"
    description: |
      जाखन क्षेत्र में परिवार या कामकाजी पेशेवरों के लिए उपयुक्त पूरी तरह सुसज्जित 2 BHK फ्लैट। इसमें एसी, अलमारी, बेड, मॉड्यूलर किचन और 1 कार पार्किंग उपलब्ध है।
    highlights:
      - "मासिक किराया ₹24,000 + ₹24,000 सिक्योरिटी डिपॉज़िट"
      - "फुली फर्निश्ड, स्टिल्ट पार्किंग सहित"
      - "तुरंत शिफ्टिंग के लिए उपलब्ध"
  hinglish:
    status: "approved"
    slug: "jakhan-2-bhk-furnished-flat-rent-pid-ddn-900004"
    title: "Jakhan, Dehradun mein Rent par 2 BHK Fully Furnished Flat"
    summary: "Jakhan mein 1,050 Sq. Ft. fully furnished 2 BHK flat ₹24,000/month rent aur stilt parking ke saath."
    description: |
      Jakhan mein families aur working professionals ke liye 2 BHK fully furnished builder floor rent par available hai. AC, beds, modular kitchen aur stilt parking shamil hai.
    highlights:
      - "₹24,000/month rent + 1 month deposit"
      - "Fully furnished with 1 stilt parking"
      - "Immediate possession available"
```
