import type { Locale } from '../data/siteConfig';

export function formatInrPrice(amount: number, locale: Locale): string {
  if (amount >= 10000000) {
    const crores = Number((amount / 10000000).toFixed(2));
    if (locale === 'hi') return `₹${crores} करोड़`;
    return `₹${crores} Cr`;
  }
  if (amount >= 100000) {
    const lakhs = Number((amount / 100000).toFixed(2));
    if (locale === 'hi') return `₹${lakhs} लाख`;
    return `₹${lakhs} Lakhs`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatArea(value: number, unit: string, locale: Locale): string {
  const formattedVal = value.toLocaleString('en-IN');
  const unitMap: Record<string, Record<Locale, string>> = {
    sqft: { en: 'Sq. Ft.', hi: 'वर्ग फीट', hinglish: 'Sq. Ft.' },
    sqyd: { en: 'Sq. Yards (Gaj)', hi: 'वर्ग गज', hinglish: 'Gaj (Sq. Yd.)' },
    sqm: { en: 'Sq. Metres', hi: 'वर्ग मीटर', hinglish: 'Sq. Metres' },
    acre: { en: 'Acres', hi: 'एकड़', hinglish: 'Acres' },
    bigha: { en: 'Bigha', hi: 'बीघा', hinglish: 'Bigha' },
    biswa: { en: 'Biswa', hi: 'बिस्वा', hinglish: 'Biswa' },
    nali: { en: 'Nali', hi: 'नाली', hinglish: 'Nali' },
  };
  const label = unitMap[unit]?.[locale] ?? unit;
  return `${formattedVal} ${label}`;
}

export function formatCategoryLabel(category: string, locale: Locale): string {
  const map: Record<string, Record<Locale, string>> = {
    plot: { en: 'Plot', hi: 'प्लॉट', hinglish: 'Plot' },
    'residential-land': { en: 'Residential Land', hi: 'आवासीय भूमि', hinglish: 'Residential Land' },
    flat: { en: 'Flat', hi: 'फ्लैट', hinglish: 'Flat' },
    apartment: { en: 'Apartment', hi: 'अपार्टमेंट', hinglish: 'Apartment' },
    'independent-house': { en: 'Independent House', hi: 'स्वतंत्र मकान', hinglish: 'Independent House' },
    duplex: { en: 'Duplex', hi: 'डुप्लेक्स', hinglish: 'Duplex' },
    villa: { en: 'Villa', hi: 'विला', hinglish: 'Villa' },
    'luxury-home': { en: 'Luxury Home', hi: 'लग्ज़री घर', hinglish: 'Luxury Home' },
    'vacation-home': { en: 'Vacation Home', hi: 'वेकेशन होम', hinglish: 'Vacation Home' },
    'holiday-home': { en: 'Holiday Home', hi: 'हॉलिडे होम', hinglish: 'Holiday Home' },
  };
  return map[category]?.[locale] ?? category.replace(/-/g, ' ');
}

export function formatEnumLabel(value: string, locale: Locale): string {
  const table: Record<string, Record<Locale, string>> = {
    unfurnished: { en: 'Unfurnished', hi: 'अनफर्निश्ड', hinglish: 'Unfurnished' },
    semi_furnished: { en: 'Semi-Furnished', hi: 'सेमी-फर्निश्ड', hinglish: 'Semi-Furnished' },
    fully_furnished: { en: 'Fully Furnished', hi: 'फुली फर्निश्ड', hinglish: 'Fully Furnished' },
    not_applicable: { en: 'Not Applicable', hi: 'लागू नहीं', hinglish: 'Not Applicable' },
    ready_to_move: { en: 'Ready to Move', hi: 'रेडी-टू-मूव', hinglish: 'Ready to Move' },
    under_construction: { en: 'Under Construction', hi: 'निर्माणाधीन', hinglish: 'Under Construction' },
    new_launch: { en: 'New Launch', hi: 'नया प्रोजेक्ट', hinglish: 'New Launch' },
    resale: { en: 'Resale', hi: 'रीसेल', hinglish: 'Resale' },
    open_plot: { en: 'Open Plot', hi: 'खुला प्लॉट', hinglish: 'Open Plot' },
    immediate: { en: 'Immediate', hi: 'तुरंत', hinglish: 'Immediate' },
    within_3_months: { en: 'Within 3 Months', hi: '3 माह के भीतर', hinglish: '3 Months ke andar' },
    within_6_months: { en: 'Within 6 Months', hi: '6 माह के भीतर', hinglish: '6 Months ke andar' },
    within_1_year: { en: 'Within 1 Year', hi: '1 वर्ष के भीतर', hinglish: '1 Year ke andar' },
    over_1_year: { en: 'Over 1 Year', hi: '1 वर्ष से अधिक', hinglish: '1 Year se zyada' },
    custom: { en: 'As per Schedule', hi: 'शेड्यूल अनुसार', hinglish: 'Schedule ke hisab se' },
    north: { en: 'North', hi: 'उत्तर', hinglish: 'North' },
    south: { en: 'South', hi: 'दक्षिण', hinglish: 'South' },
    east: { en: 'East', hi: 'पूर्व', hinglish: 'East' },
    west: { en: 'West', hi: 'पश्चिम', hinglish: 'West' },
    north_east: { en: 'North-East', hi: 'उत्तर-पूर्व', hinglish: 'North-East' },
    north_west: { en: 'North-West', hi: 'उत्तर-पश्चिम', hinglish: 'North-West' },
    south_east: { en: 'South-East', hi: 'दक्षिण-पूर्व', hinglish: 'South-East' },
    south_west: { en: 'South-West', hi: 'दक्षिण-पश्चिम', hinglish: 'South-West' },
    unknown: { en: 'Not Specified', hi: 'उल्लेख नहीं', hinglish: 'Not Specified' },
    registered: { en: 'UKRERA Registered', hi: 'UKRERA पंजीकृत', hinglish: 'UKRERA Registered' },
    exempt_under_threshold: { en: 'Exempt (≤ 500 sq.m / ≤ 8 units)', hi: 'छूट प्राप्त (≤ 500 वर्ग मी. / ≤ 8 यूनिट)', hinglish: 'Exempt (≤ 500 sq.m / ≤ 8 units)' },
    unverified: { en: 'Unverified / Pending Check', hi: 'असत्यापित / जांच लंबित', hinglish: 'Unverified / Check Pending' },
    approved_verified: { en: 'MDDA Approved (Reference Checked)', hi: 'MDDA स्वीकृत (संदर्भ जांचा गया)', hinglish: 'MDDA Approved (Ref Checked)' },
    outside_mdda_limits: { en: 'Outside MDDA Limits', hi: 'MDDA सीमा से बाहर', hinglish: 'Outside MDDA Limits' },
    residential_sanctioned: { en: 'Residential Sanctioned', hi: 'आवासीय स्वीकृत', hinglish: 'Residential Sanctioned' },
    sec_143_converted: { en: 'Section 143 Non-Agricultural', hi: 'धारा 143 गैर-कृषि घोषित', hinglish: 'Section 143 Converted' },
    agricultural_restricted: { en: 'Agricultural / Restricted (Verify Eligibility)', hi: 'कृषि / प्रतिबंधित (पात्रता जांचें)', hinglish: 'Agricultural / Restricted' },
    mixed_use: { en: 'Mixed Use', hi: 'मिश्रित उपयोग', hinglish: 'Mixed Use' },
    seller_provided: { en: 'Seller-Provided (Unverified)', hi: 'विक्रेता-प्रदत्त (असत्यापित)', hinglish: 'Seller-Provided (Unverified)' },
    owner_verified: { en: 'Owner-Verified (Site Checked)', hi: 'साइट-जांच द्वारा सत्यापित', hinglish: 'Owner-Verified (Site Checked)' },
    independently_documented: { en: 'Independently Documented', hi: 'दस्तावेज़ प्रमाणित', hinglish: 'Document-Verified' },
    not_yet_verified: { en: 'Not Yet Verified', hi: 'सत्यापन लंबित', hinglish: 'Not Yet Verified' },
    available: { en: 'Available', hi: 'उपलब्ध', hinglish: 'Available' },
    nearby_line: { en: 'Nearby Supply Line', hi: 'पास में सप्लाई लाइन', hinglish: 'Nearby Line' },
    municipal: { en: 'Municipal Supply', hi: 'नगर जल आपूर्ति', hinglish: 'Municipal Water' },
    borewell: { en: 'Borewell', hi: 'बोरवेल', hinglish: 'Borewell' },
    natural_source: { en: 'Natural Source', hi: 'प्राकृतिक स्रोत', hinglish: 'Natural Water Source' },
    paved: { en: 'Paved Road', hi: 'पक्की सड़क', hinglish: 'Paved Road' },
    concrete: { en: 'Concrete Road', hi: 'कंक्रीट सड़क', hinglish: 'Concrete Road' },
    kaccha: { en: 'Unpaved / Kaccha Track', hi: 'कच्चा मार्ग', hinglish: 'Kaccha Track' },
    public_road: { en: 'Public Road', hi: 'सार्वजनिक सड़क', hinglish: 'Public Road' },
    private_approach: { en: 'Private Approach', hi: 'निजी पहुंच मार्ग', hinglish: 'Private Approach' },
  };
  return table[value]?.[locale] ?? value.replace(/_/g, ' ');
}
