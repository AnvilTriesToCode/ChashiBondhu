/**
 * Built-in sample data and in-browser preview calculations for the
 * Chashi Bondhu farmer planning preview.
 */

import tangailGeo from "./tangailGeo.json";

const UPAZILA_BN: Record<string, string> = {
  "Tangail Sadar": "টাঙ্গাইল সদর",
  Madhupur: "মধুপুর",
  Dhanbari: "ধনবাড়ী",
  Basail: "বাসাইল",
  Bhuapur: "ভুয়াপুর",
  Delduar: "দেলদুয়ার",
  Ghatail: "ঘাটাইল",
  Gopalpur: "গোপালপুর",
  Kalihati: "কালিহাতী",
  Mirzapur: "মির্জাপুর",
  Nagarpur: "নাগরপুর",
  Sakhipur: "সখীপুর",
};

export const SAMPLE_GEO_UNITS = [
  { admin_unit_id: "BD309395", administrative_type: "Upazila", upazila_id: "BD309395", upazila_name: "Tangail Sadar", upazila_name_bn: "টাঙ্গাইল সদর", union_name: "Tangail Sadar", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309357", administrative_type: "Upazila", upazila_id: "BD309357", upazila_name: "Madhupur", upazila_name_bn: "মধুপুর", union_name: "Madhupur", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309325", administrative_type: "Upazila", upazila_id: "BD309325", upazila_name: "Dhanbari", upazila_name_bn: "ধনবাড়ী", union_name: "Dhanbari", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309309", administrative_type: "Upazila", upazila_id: "BD309309", upazila_name: "Basail", upazila_name_bn: "বাসাইল", union_name: "Basail", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309319", administrative_type: "Upazila", upazila_id: "BD309319", upazila_name: "Bhuapur", upazila_name_bn: "ভুয়াপুর", union_name: "Bhuapur", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309323", administrative_type: "Upazila", upazila_id: "BD309323", upazila_name: "Delduar", upazila_name_bn: "দেলদুয়ার", union_name: "Delduar", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309328", administrative_type: "Upazila", upazila_id: "BD309328", upazila_name: "Ghatail", upazila_name_bn: "ঘাটাইল", union_name: "Ghatail", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309338", administrative_type: "Upazila", upazila_id: "BD309338", upazila_name: "Gopalpur", upazila_name_bn: "গোপালপুর", union_name: "Gopalpur", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309347", administrative_type: "Upazila", upazila_id: "BD309347", upazila_name: "Kalihati", upazila_name_bn: "কালিহাতী", union_name: "Kalihati", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309366", administrative_type: "Upazila", upazila_id: "BD309366", upazila_name: "Mirzapur", upazila_name_bn: "মির্জাপুর", union_name: "Mirzapur", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309376", administrative_type: "Upazila", upazila_id: "BD309376", upazila_name: "Nagarpur", upazila_name_bn: "নাগরপুর", union_name: "Nagarpur", verification_status: "VERIFIED" },
  { admin_unit_id: "BD309385", administrative_type: "Upazila", upazila_id: "BD309385", upazila_name: "Sakhipur", upazila_name_bn: "সখীপুর", union_name: "Sakhipur", verification_status: "VERIFIED" },
  ...tangailGeo.union_units.map((u: any) => ({
    ...u,
    upazila_name_bn: u.upazila_name_bn || UPAZILA_BN[u.upazila_name] || u.upazila_name,
  })),
];

export const SAMPLE_CROPS = [
  { crop_id: "CROP_03_RICE_BORO", standard_crop_name: "Boro Rice (Winter)", crop_name_bn: "বোরো ধান (শীতকালীন)" },
  { crop_id: "CROP_02_RICE_AMAN", standard_crop_name: "Aman Rice (Monsoon)", crop_name_bn: "আমন ধান (বর্ষাকালীন)" },
  { crop_id: "CROP_01_RICE_AUS", standard_crop_name: "Aus Rice (Summer)", crop_name_bn: "আউশ ধান (গ্রীষ্মকালীন)" },
  { crop_id: "CROP_04_WHEAT", standard_crop_name: "Wheat", crop_name_bn: "গম" },
  { crop_id: "CROP_06_MAIZE", standard_crop_name: "Maize (Corn)", crop_name_bn: "ভুট্টা" },
  { crop_id: "CROP_07_POTATO", standard_crop_name: "Potato", crop_name_bn: "আলু" },
  { crop_id: "CROP_08_MUSTARD", standard_crop_name: "Mustard Oilseed", crop_name_bn: "সরিষা" },
  { crop_id: "CROP_09_LENTIL", standard_crop_name: "Lentil (Masur Dal)", crop_name_bn: "মসুর ডাল" },
  { crop_id: "CROP_12_JUTE", standard_crop_name: "Jute", crop_name_bn: "পাট" },
];

export const SAMPLE_LIMITATIONS = [
  {
    limitation_id: "Notice 1",
    dataset_name: "Built-In Sample Preview Data",
    dataset_name_bn: "সংরক্ষিত নমুনা প্রদর্শনী তথ্য",
    severity: "Preview Notice",
    severity_bn: "প্রদর্শনী সতর্কতা",
    affected_record_count: "All preview screens",
    affected_record_count_bn: "সকল প্রদর্শনী পর্দা",
    user_facing_warning_en: "Displayed figures, maps, and charts are built-in sample values for demonstration only, not live field readings.",
    user_facing_warning_bn: "প্রদর্শিত সকল সংখ্যা, মানচিত্র ও চার্ট কেবল দেখানোর জন্য সংরক্ষিত নমুনা তথ্য, বাস্তব মাঠের লাইভ তথ্য নয়।",
  },
  {
    limitation_id: "Notice 2",
    dataset_name: "Regional Soil Map Averages (About 1.1 km)",
    dataset_name_bn: "আঞ্চলিক মাটির মানচিত্র (প্রায় ১.১ কিমি এলাকা)",
    severity: "Important",
    severity_bn: "গুরুত্বপূর্ণ",
    affected_record_count: "3,412 local sample points",
    affected_record_count_bn: "৩,৪১২টি এলাকা বিন্দু",
    user_facing_warning_en: "Regional soil map averages never replace testing a soil sample directly from a farmer's own plot.",
    user_facing_warning_bn: "আঞ্চলিক মাটির গড় মান কখনোই কৃষকের নিজস্ব জমির মাটি পরীক্ষার বিকল্প নয়।",
  },
  {
    limitation_id: "Notice 3",
    dataset_name: "Government Market Price Coverage (3 of 12 Subdistricts)",
    dataset_name_bn: "সরকারি বাজার দর প্রাপ্তি (১২ উপজেলার মধ্যে ৩টি)",
    severity: "Moderate",
    severity_bn: "মাঝারি",
    affected_record_count: "9 subdistricts without data",
    affected_record_count_bn: "৯টি উপজেলায় তথ্য নেই",
    user_facing_warning_en: "Market monitoring covers Tangail Sadar, Madhupur, and Dhanbari in this sample; prices from one subdistrict are never copied to another.",
    user_facing_warning_bn: "এই নমুনায় টাঙ্গাইল সদর, মধুপুর ও ধনবাড়ীর বাজার দর দেখানো হয়েছে; এক উপজেলার দাম অন্য উপজেলায় বসানো হয় না।",
  },
  {
    limitation_id: "Notice 4",
    dataset_name: "Past Flood Risk Index",
    dataset_name_bn: "পূর্ববর্তী বন্যা ঝুঁকি সূচক",
    severity: "Important",
    severity_bn: "গুরুত্বপূর্ণ",
    affected_record_count: "118 union areas",
    affected_record_count_bn: "১১৮টি ইউনিয়ন এলাকা",
    user_facing_warning_en: "Flood scores show past patterns only and are never real-time official emergency flood alerts.",
    user_facing_warning_bn: "বন্যা ঝুঁকি স্কোর কেবল পূর্বের প্রবণতা দেখায়; এটি সরকারি তাৎক্ষণিক বন্যার সতর্কবার্তা নয়।",
  },
  {
    limitation_id: "Notice 5",
    dataset_name: "2019 Upazila Agricultural Census (Land Size Only)",
    dataset_name_bn: "২০১৯ উপজেলা কৃষি শুমারি (কেবল জমির পরিমাণ)",
    severity: "Moderate",
    severity_bn: "মাঝারি",
    affected_record_count: "176 census records",
    affected_record_count_bn: "১৭৬টি শুমারি রেকর্ড",
    user_facing_warning_en: "Subdistrict census rows show planted land area only; district harvest totals are never divided up or guessed per subdistrict.",
    user_facing_warning_bn: "উপজেলা শুমারিতে কেবল আবাদি জমির পরিমাণ রয়েছে; জেলার মোট ফলন কখনো উপজেলায় ভাগ করে অনুমান করা হয় না।",
  },
];

export const SAMPLE_MARKET_COVERAGE = [
  { upazila_id: "BD309395", upazila_name: "Tangail Sadar", upazila_name_bn: "টাঙ্গাইল সদর", reporting_status: "ACTIVE_REPORTING", reporting_label: "Prices Available", reporting_label_bn: "বাজার দর সক্রিয়", active_markets: 2, valid_price_observations: 148, latest_daily_date: "Winter 2025 Sample", latest_daily_date_bn: "শীতকালীন নমুনা ২০২৫" },
  { upazila_id: "BD309357", upazila_name: "Madhupur", upazila_name_bn: "মধুপুর", reporting_status: "ACTIVE_REPORTING", reporting_label: "Prices Available", reporting_label_bn: "বাজার দর সক্রিয়", active_markets: 1, valid_price_observations: 96, latest_daily_date: "Winter 2025 Sample", latest_daily_date_bn: "শীতকালীন নমুনা ২০২৫" },
  { upazila_id: "BD309325", upazila_name: "Dhanbari", upazila_name_bn: "ধনবাড়ী", reporting_status: "ACTIVE_REPORTING", reporting_label: "Prices Available", reporting_label_bn: "বাজার দর সক্রিয়", active_markets: 1, valid_price_observations: 84, latest_daily_date: "Winter 2025 Sample", latest_daily_date_bn: "শীতকালীন নমুনা ২০২৫" },
  { upazila_id: "BD309309", upazila_name: "Basail", upazila_name_bn: "বাসাইল", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
  { upazila_id: "BD309319", upazila_name: "Bhuapur", upazila_name_bn: "ভুয়াপুর", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
  { upazila_id: "BD309323", upazila_name: "Delduar", upazila_name_bn: "দেলদুয়ার", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
  { upazila_id: "BD309328", upazila_name: "Ghatail", upazila_name_bn: "ঘাটাইল", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
  { upazila_id: "BD309338", upazila_name: "Gopalpur", upazila_name_bn: "গোপালপুর", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
  { upazila_id: "BD309347", upazila_name: "Kalihati", upazila_name_bn: "কালিহাতী", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
  { upazila_id: "BD309366", upazila_name: "Mirzapur", upazila_name_bn: "মির্জাপুর", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
  { upazila_id: "BD309376", upazila_name: "Nagarpur", upazila_name_bn: "নাগরপুর", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
  { upazila_id: "BD309385", upazila_name: "Sakhipur", upazila_name_bn: "সখীপুর", reporting_status: "NO_ACTIVE_DAM_DATA", reporting_label: "No Market Data", reporting_label_bn: "তথ্য নেই", active_markets: 0, valid_price_observations: 0, latest_daily_date: null, latest_daily_date_bn: null },
];

export const SAMPLE_DASHBOARD = {
  agronomic_validation_status: "Sample Preview Data",
  agronomic_validation_status_bn: "নমুনা প্রদর্শনী তথ্য",
  preview_status: "Built Into App",
  preview_status_bn: "অ্যাপের নিজস্ব নমুনা তথ্য",
  kpis: {
    upazila_count: 12,
    sub_admin_count: 118,
    soil_grid_count: 3412,
    crop_group_count: 14,
    dam_active_upazilas: 3,
    weather_rows: 13140,
    historical_flood_events: 18,
    river_gauge_rows: 4280,
    total_computational_runs: 12,
  },
  limitations: SAMPLE_LIMITATIONS,
  market_coverage: SAMPLE_MARKET_COVERAGE,
};

export const SAMPLE_MAP_LAYERS = {
  geometry_disclaimer:
    "District Map Preview: Shows Tangail District's 118 union areas, river lines, river gauge markers, and sample soil points for visual demonstration only.",
  geometry_disclaimer_bn:
    "জেলা মানচিত্র প্রদর্শনী: এখানে কেবল দেখানোর জন্য টাঙ্গাইল জেলার ১১৮টি ইউনিয়ন, নদ-নদী, পানির উচ্চতা কেন্দ্র এবং মাটির নমুনা বিন্দু প্রদর্শিত হয়েছে।",
  unions_geojson: tangailGeo.unions_geojson,
  rivers_geojson: tangailGeo.rivers_geojson,
  ffwc_stations_geojson: tangailGeo.ffwc_stations_geojson,
  soil_grids: tangailGeo.soil_grids,
};

export function getSuitability(adminUnitId: string, season: string) {
  const isKharif = season !== "Rabi";
  return {
    admin_unit_id: adminUnitId,
    grid_id: "Sample Area Point 104",
    grid_id_bn: "নমুনা এলাকা বিন্দু ১০৪",
    season,
    season_label: season === "Rabi" ? "Winter Season (Rabi)" : season === "Kharif-1" ? "Summer Season (Kharif 1)" : "Monsoon Season (Kharif 2)",
    season_label_bn: season === "Rabi" ? "শীতকালীন মৌসুম (রবি)" : season === "Kharif-1" ? "গ্রীষ্ম মৌসুম (খরিফ ১)" : "বর্ষা মৌসুম (খরিফ ২)",
    agronomic_validation_status: "Sample Preview Only",
    agronomic_validation_status_bn: "কেবল নমুনা প্রদর্শনী",
    rule_version: "Crop Guide Version 3.0",
    rule_version_bn: "ফসল নির্দেশিকা সংস্করণ ৩.০",
    missing_variables: ["Direct soil test from your own plot (sample reminder)"],
    missing_variables_bn: ["আপনার নিজস্ব জমির সরাসরি মাটি পরীক্ষা (নমুনা বিজ্ঞপ্তি)"],
    suitability_results: [
      {
        crop_season_id: "CS_BORO_RABI",
        crop_id: "CROP_03_RICE_BORO",
        crop_name_en: "Boro Rice",
        crop_name_bn: "বোরো ধান",
        crop_variant: "Winter High Yield",
        crop_variant_bn: "শীতকালীন উচ্চ ফলনশীল",
        suitability_status: season === "Rabi" ? "Suitable" : "Not recommended",
        suitability_label: season === "Rabi" ? "Well Suited" : "Off Season",
        suitability_label_bn: season === "Rabi" ? "বেশ উপযোগী" : "এই মৌসুমে উপযোগী নয়",
        eligible: season === "Rabi",
        criteria_scores: { crop_suitability_score: season === "Rabi" ? 86 : 24, flood_safety_score: 88, market_price_availability_score: 74 },
        hard_constraint_reason: season === "Rabi" ? "Fits typical soil and seasonal weather checks." : "Does not match this planting season.",
        hard_constraint_reason_bn: season === "Rabi" ? "সাধারণ মাটি ও মৌসুমের আবহাওয়ার সাথে সামঞ্জস্যপূর্ণ।" : "এই রোপণ মৌসুমের সাথে মানানসই নয়।",
      },
      {
        crop_season_id: "CS_POTATO_RABI",
        crop_id: "CROP_07_POTATO",
        crop_name_en: "Potato",
        crop_name_bn: "আলু",
        crop_variant: "Winter Crop",
        crop_variant_bn: "শীতকালীন ফসল",
        suitability_status: season === "Rabi" ? "Suitable" : "Not recommended",
        suitability_label: season === "Rabi" ? "Well Suited" : "Off Season",
        suitability_label_bn: season === "Rabi" ? "বেশ উপযোগী" : "এই মৌসুমে উপযোগী নয়",
        eligible: season === "Rabi",
        criteria_scores: { crop_suitability_score: season === "Rabi" ? 82 : 18, flood_safety_score: 90, market_price_availability_score: 78 },
        hard_constraint_reason: season === "Rabi" ? "Good match for cool dry winter weather." : "Too warm or wet in this season.",
        hard_constraint_reason_bn: season === "Rabi" ? "শীতল ও শুষ্ক শীতকালের জন্য উপযোগী।" : "এই মৌসুমে অতিরিক্ত গরম বা ভেজা আবহাওয়া।",
      },
      {
        crop_season_id: "CS_MUSTARD_RABI",
        crop_id: "CROP_08_MUSTARD",
        crop_name_en: "Mustard Oilseed",
        crop_name_bn: "সরিষা",
        crop_variant: "Short Winter Season",
        crop_variant_bn: "স্বল্পমেয়াদী শীতকালীন",
        suitability_status: season === "Rabi" ? "Moderately Suitable" : "Not recommended",
        suitability_label: season === "Rabi" ? "Fairly Suited" : "Off Season",
        suitability_label_bn: season === "Rabi" ? "মোটামুটি উপযোগী" : "এই মৌসুমে উপযোগী নয়",
        eligible: season === "Rabi",
        criteria_scores: { crop_suitability_score: 74, flood_safety_score: 84, market_price_availability_score: 68 },
        hard_constraint_reason: season === "Rabi" ? "Needs good water drainage in low fields." : "Grown during winter season only.",
        hard_constraint_reason_bn: season === "Rabi" ? "নিচু জমিতে পানি নিষ্কাশন ভালো হতে হবে।" : "কেবল শীতকালীন মৌসুমে চাষ হয়।",
      },
      {
        crop_season_id: "CS_AMAN_T",
        crop_id: "CROP_02_RICE_AMAN",
        crop_name_en: "Transplanted Aman Rice",
        crop_name_bn: "রোপা আমন ধান",
        crop_variant: "Monsoon Paddy",
        crop_variant_bn: "বর্ষাকালীন ধান",
        suitability_status: isKharif ? "Suitable" : "Not recommended",
        suitability_label: isKharif ? "Well Suited" : "Off Season",
        suitability_label_bn: isKharif ? "বেশ উপযোগী" : "এই মৌসুমে উপযোগী নয়",
        eligible: isKharif,
        criteria_scores: { crop_suitability_score: isKharif ? 84 : 20, flood_safety_score: 62, market_price_availability_score: 70 },
        hard_constraint_reason: isKharif ? "Fits monsoon rainfall conditions." : "Needs monsoon rainfall conditions.",
        hard_constraint_reason_bn: isKharif ? "বর্ষাকালের বৃষ্টিপাতের সাথে উপযোগী।" : "বর্ষাকালের বৃষ্টিপাত প্রয়োজন।",
      },
    ],
  };
}

export function getSoil(adminUnitId: string, cropId: string) {
  return {
    admin_unit_id: adminUnitId,
    crop_id: cropId,
    grid_id: "Sample Soil Point 104",
    grid_id_bn: "নমুনা মাটি বিন্দু ১০৪",
    status: "Regional Sample Only",
    status_bn: "আঞ্চলিক নমুনা মাত্র",
    spatial_uncertainty: {
      farm_scale_warning: "Shows regional map estimates (about 1.1 km square); always check your own plot before final farming choices.",
      farm_scale_warning_bn: "এটি কেবল আঞ্চলিক মানচিত্রের অনুমান (প্রায় ১.১ কিমি এলাকা); চূড়ান্ত সিদ্ধান্তের আগে নিজ জমির মাটি পরীক্ষা করুন।",
    },
    original_attributes: {
      soil_ph_class: "Slightly Acidic",
      soil_ph_class_bn: "সামান্য অম্লীয়",
      soil_ph_midpoint: 6.1,
      texture_class: "Silty Clay Loam",
      texture_class_bn: "পলি এঁটেল দোআঁশ",
      drainage_class: "Drains Fairly Well",
      drainage_class_bn: "মাঝারি ভালো পানি নিষ্কাশন",
      land_type: "Medium Highland",
      land_type_bn: "মাঝারি উঁচু জমি",
      ag_soil_coverage_pct: 78,
    },
    derived_indicators: {
      soil_completeness_pct: 72,
      agricultural_coverage_adequate: true,
      admin_boundary_verified: true,
    },
    crop_specific_compatibility: { status: "Likely Compatible (Sample)", status_bn: "সম্ভাব্য উপযোগী (নমুনা)" },
    missing_attributes: [
      "Plot organic matter level (requires field lab test)",
      "Zinc and Boron micronutrient levels (requires field lab test)",
    ],
    missing_attributes_bn: [
      "জমির জৈব পদার্থের পরিমাণ (মাঠপর্যায়ের ল্যাব পরীক্ষা প্রয়োজন)",
      "জিংক ও বোরনের মাত্রা (মাঠপর্যায়ের ল্যাব পরীক্ষা প্রয়োজন)",
    ],
  };
}

export function getSoilGrids(upazilaId: string) {
  const filtered = SAMPLE_MAP_LAYERS.soil_grids.filter((g) => !upazilaId || g.admin_unit_id.startsWith(upazilaId));
  return { grids: filtered.length > 0 ? filtered : SAMPLE_MAP_LAYERS.soil_grids };
}

export const SAMPLE_CLIMATE = {
  metadata: {
    dataset_source: "Past Weather Averages",
    dataset_source_bn: "পূর্ববর্তী আবহাওয়ার গড় তথ্য",
    spatial_resolution: "About 5 km area",
    spatial_resolution_bn: "প্রায় ৫ কিমি এলাকা",
    missing_data_pct: 0.4,
    forecast_prohibition_notice: "Shows typical past rainfall and temperature patterns only. Do not use as a daily weather forecast.",
    forecast_prohibition_notice_bn: "এটি কেবল বিগত বছরের গড় বৃষ্টি ও তাপমাত্রার চিত্র। এটি দৈনিক আবহাওয়ার পূর্বাভাস হিসেবে ব্যবহার করবেন না।",
  },
  indicators: {
    max_consecutive_dry_days_lt_1mm: 34,
    excess_rain_days_ge_50mm: 8,
  },
  monthly_climatology: [
    { month: 1, label: "Jan", label_bn: "জানু", mean_monthly_rainfall_mm: 9, mean_temp_c: 18.2 },
    { month: 2, label: "Feb", label_bn: "ফেব্রু", mean_monthly_rainfall_mm: 19, mean_temp_c: 21.0 },
    { month: 3, label: "Mar", label_bn: "মার্চ", mean_monthly_rainfall_mm: 46, mean_temp_c: 25.4 },
    { month: 4, label: "Apr", label_bn: "এপ্রিল", mean_monthly_rainfall_mm: 128, mean_temp_c: 28.2 },
    { month: 5, label: "May", label_bn: "মে", mean_monthly_rainfall_mm: 245, mean_temp_c: 28.9 },
    { month: 6, label: "Jun", label_bn: "জুন", mean_monthly_rainfall_mm: 342, mean_temp_c: 29.1 },
    { month: 7, label: "Jul", label_bn: "জুলাই", mean_monthly_rainfall_mm: 376, mean_temp_c: 28.8 },
    { month: 8, label: "Aug", label_bn: "আগস্ট", mean_monthly_rainfall_mm: 312, mean_temp_c: 29.0 },
    { month: 9, label: "Sep", label_bn: "সেপ্টে", mean_monthly_rainfall_mm: 256, mean_temp_c: 28.6 },
    { month: 10, label: "Oct", label_bn: "অক্টো", mean_monthly_rainfall_mm: 148, mean_temp_c: 27.1 },
    { month: 11, label: "Nov", label_bn: "নভে", mean_monthly_rainfall_mm: 28, mean_temp_c: 23.4 },
    { month: 12, label: "Dec", label_bn: "ডিসে", mean_monthly_rainfall_mm: 8, mean_temp_c: 19.5 },
  ],
};

export const SAMPLE_BACKTEST = {
  validation_verdict: "Historical Comparison Passed (Sample)",
  validation_verdict_bn: "ঐতিহাসিক তুলনা সম্পন্ন (নমুনা)",
  climatology_holdout_rmse_mm: 142.6,
  accuracy_metrics_prohibition: "Sample comparison between long-term rainfall averages (1991 to 2020) and recent years (2021 to 2025). Does not predict tomorrow's rain.",
  accuracy_metrics_prohibition_bn: "এটি দীর্ঘমেয়াদী গড় বৃষ্টিপাত (১৯৯১ থেকে ২০২০) ও সাম্প্রতিক বছরের (২০২১ থেকে ২০২৫) একটি নমুনা তুলনা। এটি আগামীকালের বৃষ্টির পূর্বাভাস নয়।",
};

export const SAMPLE_FLOOD = {
  relative_exposure_tier: "Moderate Risk (Sample)",
  relative_exposure_tier_bn: "মাঝারি ঝুঁকি (নমুনা)",
  historical_event_count: 7,
  uncertainty_and_methodology: {
    station_proximity_disclaimer: "River gauge readings below are preview examples, not live flood control alerts.",
    station_proximity_disclaimer_bn: "নিচের নদীর পানির মাপ কেবল নমুনা প্রদর্শনী, সরকারি তাৎক্ষণিক বন্যার সতর্কতা নয়।",
    border_grid_limitation: "Local embankment breaks or sudden drainage blocks are not modeled here.",
    border_grid_limitation_bn: "স্থানীয় বাঁধ ভেঙে যাওয়া বা আকস্মিক জলাবদ্ধতা এখানে অন্তর্ভুক্ত নয়।",
  },
  observed_river_gauges: [
    { station_id: "STN_ELASHIN", station_name: "Elashin (Sample)", station_name_bn: "এলাসিন (নমুনা)", river_name: "Dhaleshwari", river_name_bn: "ধলেশ্বরী", influence_role: "Main River Gauge", influence_role_bn: "প্রধান নদী কেন্দ্র", danger_level_mmsl: 11.4, peak_water_level_mmsl: 10.85 },
    { station_id: "STN_MIRZAPUR", station_name: "Mirzapur (Sample)", station_name_bn: "মির্জাপুর (নমুনা)", river_name: "Bangshi", river_name_bn: "বংশী", influence_role: "Downstream Gauge", influence_role_bn: "ভাটি অঞ্চলের কেন্দ্র", danger_level_mmsl: 8.6, peak_water_level_mmsl: 8.12 },
  ],
  modeled_risk_indices: {
    summary: { mean_monsoon_risk_3yr: 34.5, barc_flood_zone: "Medium Depth Zone (Sample)", barc_flood_zone_bn: "মাঝারি বন্যার গভীরতা অঞ্চল (নমুনা)" },
  },
  seasonal_historical_overlap_counts: { Rabi: 0, "Kharif-1": 2, "Kharif-2": 5 },
};

export function getMarketAnalytics(upazilaId: string, cropId: string, priceType: string, includeSupp: boolean) {
  const active = ["BD309395", "BD309357", "BD309325"].includes(upazilaId);
  if (!active && !includeSupp) {
    return {
      status: "UNAVAILABLE",
      notice: "No active local market price records exist for this subdistrict. Turn on nearby reference markets above to view regional sample prices.",
      notice_bn: "এই উপজেলার নিজস্ব বাজার দরের তথ্য নেই। আশেপাশের জেলার সহায়ক বাজার দর দেখতে উপরের ঘরটি টিক দিন।",
    };
  }
  const basePrice = cropId.includes("POTATO") ? 24.5 : cropId.includes("MUSTARD") ? 76.0 : cropId.includes("LENTIL") ? 108.0 : 31.8;
  const adj = priceType === "retail" ? 4.2 : 0;
  return {
    status: "AVAILABLE",
    notice: "Sample market price summary shown for preview only.",
    notice_bn: "এখানে কেবল দেখানোর জন্য নমুনা বাজার দর প্রদর্শিত হয়েছে।",
    forecast_prohibition: "Past sample summary only. Future crop prices are not predicted.",
    forecast_prohibition_bn: "এটি কেবল পূর্ববর্তী তথ্যের সারাংশ। ভবিষ্যতের বাজার দর এখানে অনুমান করা হয়নি।",
    summary_stats: {
      mean_bdt_per_kg: +(basePrice + adj).toFixed(2),
      volatility_cv_pct: 9.4,
      historical_trend_direction: "Fairly Steady",
      historical_trend_direction_bn: "মোটামুটি স্থিতিশীল",
      observation_count: active ? 96 : 42,
    },
  };
}

export function computeFarmBudget(body: any) {
  const area = Number(body.cultivated_area_decimal || 33);
  const ypd = Number(body.expected_yield_kg_per_decimal || 24);
  const salePct = Number(body.saleable_yield_pct ?? 95) / 100;
  const price = Number(body.selling_price_bdt_per_kg || 32);
  const contrib = Number(body.farmer_contribution_bdt || 0);
  const costs: Record<string, number> = body.cost_items || {};
  const totalCost = Object.values(costs).reduce((a, b) => a + Number(b || 0), 0);
  const saleableKg = +(area * ypd * salePct).toFixed(2);
  const grossRev = Math.round(saleableKg * price);
  const netReturn = grossRev - totalCost;
  return {
    base_summary: {
      total_cost_bdt: totalCost,
      gross_revenue_bdt: grossRev,
      net_return_bdt: netReturn,
      net_return_per_decimal_bdt: +(netReturn / Math.max(1, area)).toFixed(1),
      break_even_price_bdt_per_kg: +(totalCost / Math.max(1, saleableKg)).toFixed(2),
      break_even_yield_kg: +(totalCost / Math.max(1, price)).toFixed(1),
    },
    financing_gap_bdt: Math.max(0, totalCost - contrib),
  };
}

export function computeScenarios(body: any) {
  const base = computeFarmBudget(body);
  const lowA = body.low_assumptions || {};
  const floodLoss = Number(lowA.flood_loss_pct ?? 12) / 100;
  const priceShift = Number(lowA.price_variation_pct ?? -15) / 100;
  const fertSpike = Number(lowA.fertilizer_cost_variation_pct ?? 15) / 100;
  const baseCost = base.base_summary.total_cost_bdt;
  const baseRev = base.base_summary.gross_revenue_bdt;
  const baseKg = Number(body.cultivated_area_decimal || 33) * Number(body.expected_yield_kg_per_decimal || 24);
  const price = Number(body.selling_price_bdt_per_kg || 32);
  const fertCost = Number(body.cost_items?.fertilizer || 2600);

  const lowCost = Math.round(baseCost + fertCost * fertSpike);
  const lowKg = +(baseKg * (1 - floodLoss)).toFixed(1);
  const lowRev = Math.round(lowKg * price * (1 + priceShift));
  const lowNet = lowRev - lowCost;

  const highCost = Math.round(baseCost * 0.96);
  const highKg = +(baseKg * 1.08).toFixed(1);
  const highRev = Math.round(highKg * price * 1.08);
  const highNet = highRev - highCost;

  const mkRow = (name: string, nameBn: string, cost: number, kg: number, rev: number, net: number) => ({
    scenario_name: name,
    scenario_name_bn: nameBn,
    total_cost_bdt: cost,
    effective_saleable_yield_kg: kg,
    gross_revenue_bdt: rev,
    net_return_bdt: net,
    break_even_price_bdt_per_kg: +(cost / Math.max(1, kg)).toFixed(2),
    repayment_available_cash_bdt: Math.max(0, rev - Math.round(cost * 0.45)),
    dscr: +(Math.max(0.2, rev / Math.max(1, cost))).toFixed(2),
  });

  return {
    financial_classification: lowNet > 0 ? "Manageable Under Stress (Sample)" : "Sensitive to Market or Weather Drop (Sample)",
    financial_classification_bn: lowNet > 0 ? "কঠিন পরিস্থিতিতেও টিকে থাকার সম্ভাবনা আছে (নমুনা)" : "বাজার বা আবহাওয়া খারাপ হলে ঝুঁকিপূর্ণ (নমুনা)",
    classification_reasons: ["Calculated directly in your browser using the numbers you entered above."],
    classification_reasons_bn: ["উপরে আপনার দেওয়া সংখ্যাগুলো ব্যবহার করে ব্রাউজারে তাৎক্ষণিক হিসাব করা হয়েছে।"],
    scenarios: [
      mkRow("Tough Season", "খারাপ পরিস্থিতি", lowCost, lowKg, lowRev, lowNet),
      mkRow("Normal Season", "স্বাভাবিক পরিস্থিতি", baseCost, +baseKg.toFixed(1), baseRev, baseRev - baseCost),
      mkRow("Good Season", "ভালো পরিস্থিতি", highCost, highKg, highRev, highNet),
    ],
  };
}

export function computeMcda(body: any) {
  const w = body.custom_weights || {};
  const ws = Number(w.crop_suitability_score ?? 0.25);
  const wf = Number(w.flood_safety_score ?? 0.18);
  const wm = Number(w.market_price_availability_score ?? 0.05);
  const suit = getSuitability(body.admin_unit_id || "BD309395142", body.season || "Rabi");
  const candidates = suit.suitability_results
    .map((c: any) => {
      const cs = c.criteria_scores.crop_suitability_score || 0;
      const fs = c.criteria_scores.flood_safety_score || 0;
      const ms = c.criteria_scores.market_price_availability_score || 0;
      const norm = Math.max(0.01, ws + wf + wm);
      const score = +((cs * ws + fs * wf + ms * wm) / norm).toFixed(1);
      return {
        ...c,
        pareto_optimal: c.eligible && score >= 80,
        weighted_mcda_score: score,
      };
    })
    .sort((a: any, b: any) => Number(b.eligible) - Number(a.eligible) || b.weighted_mcda_score - a.weighted_mcda_score);

  const el = candidates.filter((x: any) => x.eligible).length;
  return {
    status_flag: "Sample Ranking Complete",
    status_flag_bn: "নমুনা র‍্যাংকিং সম্পন্ন",
    defensible_ranking_possible: el > 0,
    eligible_count: el,
    blocked_count: candidates.length - el,
    sensitivity_analysis: {
      note: "Updated live using your chosen priority weights across sample crops.",
      note_bn: "আপনার নির্ধারিত গুরুত্ব অনুযায়ী নমুনা ফসলের তালিকা তৈরি হয়েছে।",
    },
    ranked_candidates: candidates,
  };
}

export function getIntegratedRec(body: any) {
  const season = body.season || "Rabi";
  const isRabi = season === "Rabi";
  const topEn = isRabi ? "Boro Rice" : "Transplanted Aman Rice";
  const topBn = isRabi ? "বোরো ধান" : "রোপা আমন ধান";
  return {
    status: "Sample Summary Ready",
    status_bn: "নমুনা পরামর্শ প্রস্তুত",
    agronomic_validation_status: "Preview Data Only",
    agronomic_validation_status_bn: "কেবল নমুনা প্রদর্শনী",
    "1_recommended_options": { top_crop: { crop_name_en: topEn, crop_name_bn: topBn } },
    "10_expected_net_return": 10364,
    "11_break_even_conditions": { break_even_price_bdt_per_kg: 19.8 },
    "14_explanation_why_generated": `For this area in the ${isRabi ? "Winter" : "Monsoon"} season, ${topEn} scored highest across sample soil, water safety, and local market availability.`,
    "14_explanation_why_generated_bn": `এই এলাকার ${isRabi ? "শীত" : "বর্ষা"} মৌসুমে মাটির গুণাগুণ, নিরাপদ পানি ও বাজার সুবিধার দিক থেকে ${topBn} সর্বোচ্চ স্কোর পেয়েছে।`,
    "15_explanation_why_alternatives_lower": [
      "Mustard ranked slightly lower in this sample because of drainage sensitivity in low pockets.",
      "Potato required higher upfront seed and fertilizer spending per 33 decimals.",
    ],
    "15_explanation_why_alternatives_lower_bn": [
      "নিচু জমিতে পানি নিষ্কাশন সমস্যার কারণে সরিষা কিছুটা কম স্কোর পেয়েছে।",
      "আলু চাষে প্রতি বিঘায় বীজ ও সারে প্রাথমিক খরচ তুলনামূলক বেশি ধরা হয়েছে।",
    ],
  };
}

export const SAMPLE_CONFIGS = {
  mcda_configuration: {
    version: "Version 3.0 (Preview)",
    version_bn: "সংস্করণ ৩.০ (প্রদর্শনী)",
    rationale: "Balanced sample weights across crop match, flood safety, and market price availability.",
    rationale_bn: "ফসলের উপযোগিতা, বন্যা নিরাপত্তা ও বাজার সুবিধার ওপর ভিত্তি করে ভারসাম্যপূর্ণ নমুনা গুরুত্ব।",
  },
};

export const SAMPLE_SAVED_CALCULATIONS = [
  {
    entry_no: 1099,
    module_name: "Crop Summary Advice",
    module_name_bn: "পূর্ণাঙ্গ ফসল পরামর্শ",
    data_origin: "Standard Sample Calculation",
    data_origin_bn: "সাধারণ নমুনা হিসাব",
    admin_unit_id: "Tangail Sadar (Baghil)",
    admin_unit_bn: "টাঙ্গাইল সদর (বাঘিল)",
    grid_id: "Point 104",
    grid_id_bn: "বিন্দু ১০৪",
    data_quality_status: "Preview Sample",
    data_quality_status_bn: "নমুনা প্রদর্শনী",
    created_at: "29 Nov 2026, 12:00 PM",
    created_at_bn: "২৯ নভেম্বর ২০২৬, দুপুর ১২:০০",
  },
  {
    entry_no: 1098,
    module_name: "Risk and Income Test",
    module_name_bn: "ঝুঁকি ও আয় যাচাই",
    data_origin: "Stress Test Example",
    data_origin_bn: "ঝুঁকি পরীক্ষা নমুনা",
    admin_unit_id: "Madhupur (Aushnara)",
    admin_unit_bn: "মধুপুর (আউশনারা)",
    grid_id: null,
    grid_id_bn: "",
    data_quality_status: "Preview Sample",
    data_quality_status_bn: "নমুনা প্রদর্শনী",
    created_at: "29 Nov 2026, 11:45 AM",
    created_at_bn: "২৯ নভেম্বর ২০২৬, সকাল ১১:৪৫",
  },
];

export const SAMPLE_APP_INFO = {
  application_version: "Chashi Bondhu Sample Preview",
  application_version_bn: "চাষী বন্ধু নমুনা প্রদর্শনী সংস্করণ",
  map_source: "Built-In District Map Shapes",
  map_source_bn: "অ্যাপের নিজস্ব জেলা মানচিত্র",
  coverage: "Tangail District, all 12 subdistricts",
  coverage_bn: "টাঙ্গাইল জেলা, ১২টি উপজেলা",
  languages: "English and Bangla",
  languages_bn: "ইংরেজি ও বাংলা",
  data_status: "Sample Preview Data Only",
  data_status_bn: "কেবল নমুনা প্রদর্শনী তথ্য",
  notice: "All figures in this preview are built-in sample values for demonstration, not live field readings or official advice.",
  notice_bn: "এই প্রদর্শনীর সব তথ্য প্রদর্শনের জন্য তৈরি নমুনা মান; এগুলো সরাসরি মাঠের তথ্য বা সরকারি পরামর্শ নয়।",
};

export function computeCropDecision(body: any) {
  const selectedIds: string[] = body.selected_crop_ids || ["CROP_03_RICE_BORO"];
  const season = body.season || "Rabi";
  const allSuit = getSuitability(body.admin_unit_id || "BD309395142", season).suitability_results;

  const mkCard = (cid: string, isSel: boolean) => {
    const meta = SAMPLE_CROPS.find((c) => c.crop_id === cid);
    const sMatch = allSuit.find((s) => s.crop_id === cid);
    const score = sMatch?.criteria_scores?.crop_suitability_score ?? 76;
    const status = sMatch?.suitability_status || "Moderately Suitable";
    const statusLabel = sMatch?.suitability_label || "Fairly Suited";
    const statusLabelBn = sMatch?.suitability_label_bn || "মোটামুটি উপযোগী";
    return {
      selection_source: isSel ? "FARMER_SELECTED" : "SYSTEM_ALTERNATIVE",
      selection_label: isSel ? "Your Choice" : "Suggested Option",
      selection_label_bn: isSel ? "আপনার পছন্দ" : "প্রস্তাবিত বিকল্প",
      crop_id: cid,
      crop_name: meta?.standard_crop_name || cid,
      crop_name_bn: meta?.crop_name_bn || cid,
      suitability_classification: status,
      suitability_label: statusLabel,
      suitability_label_bn: statusLabelBn,
      suitability_score: score,
      selected_season: season === "Rabi" ? "Winter (Rabi)" : season === "Kharif-1" ? "Summer (Kharif 1)" : "Monsoon (Kharif 2)",
      selected_season_bn: season === "Rabi" ? "শীত (রবি)" : season === "Kharif-1" ? "গ্রীষ্ম (খরিফ ১)" : "বর্ষা (খরিফ ২)",
      season_compatible: status !== "Not recommended",
      planting_window: season === "Rabi" ? "Nov to Jan (Sample)" : "Jun to Aug (Sample)",
      planting_window_bn: season === "Rabi" ? "নভেম্বর থেকে জানুয়ারি (নমুনা)" : "জুন থেকে আগস্ট (নমুনা)",
      typical_duration_days: cid.includes("POTATO") ? 95 : 135,
      soil_suitability: {
        soil_ph_class: "Slightly Acidic",
        soil_ph_class_bn: "সামান্য অম্লীয়",
        soil_ph_midpoint: 6.1,
        texture_class: "Silty Clay Loam",
        texture_class_bn: "পলি এঁটেল দোআঁশ",
        ag_soil_coverage_pct: 78,
      },
      land_suitability: {
        effective_land_context: body.known_land_type || "Medium Highland",
        effective_land_context_bn: body.known_land_type || "মাঝারি উঁচু জমি",
      },
      climate_suitability: { score: 82 },
      flood_risk_considerations: {
        relative_exposure_tier: "Moderate Risk",
        relative_exposure_tier_bn: "মাঝারি ঝুঁকি",
        historical_event_count: 7,
      },
      weather_related_considerations: {
        note: "Based on long-term sample rainfall averages.",
        note_bn: "দীর্ঘমেয়াদী নমুনা গড় বৃষ্টিপাতের ওপর ভিত্তি করে।",
      },
      historical_agricultural_statistics: {
        latest_reference_year: "2024 to 2025",
        latest_reference_year_bn: "২০২৪–২৫",
        latest_production_tonnes: 142500,
        latest_published_yield_tonnes_per_ha: 4.35,
      },
      market_price_information: { wholesale_mean_bdt_per_kg: cid.includes("POTATO") ? 22.5 : 32.0 },
      explanation: {
        summary: "Evaluated using built-in sample soil, weather, and market figures.",
        summary_bn: "সংরক্ষিত নমুনা মাটি, আবহাওয়া ও বাজার তথ্যের ভিত্তিতে মূল্যায়ন করা হয়েছে।",
      },
      recommendation: status === "Not recommended" ? "Check season fit in the comparison table below." : "Strong candidate under current sample assumptions.",
      recommendation_bn: status === "Not recommended" ? "নিচের তুলনামূলক ছকে মৌসুমের উপযোগিতা দেখুন।" : "বর্তমান নমুনা তথ্যে ভালো সম্ভাবনা রয়েছে।",
      limitations_and_risks: ["Sample preview data only, not verified in your plot."],
      limitations_and_risks_bn: ["কেবল নমুনা প্রদর্শনী তথ্য; নিজ জমিতে যাচাইকৃত নয়।"],
    };
  };

  const sec1 = selectedIds.map((cid) => mkCard(cid, true));
  const altIds = allSuit.filter((s) => s.eligible && !selectedIds.includes(s.crop_id)).map((s) => s.crop_id);
  const sec2 = altIds.map((cid) => mkCard(cid, false));
  const combined = [...sec1, ...sec2].map((c) => ({
    crop_id: c.crop_id,
    crop_name: c.crop_name,
    crop_name_bn: c.crop_name_bn,
    selection_source: c.selection_source,
    selection_label: c.selection_label,
    selection_label_bn: c.selection_label_bn,
    crop_suitability: `${c.suitability_label} (${c.suitability_score})`,
    crop_suitability_bn: `${c.suitability_label_bn} (${c.suitability_score})`,
    soil_compatibility: `${c.soil_suitability.texture_class}, pH ${c.soil_suitability.soil_ph_midpoint}`,
    soil_compatibility_bn: `${c.soil_suitability.texture_class_bn}, পিএইচ ${c.soil_suitability.soil_ph_midpoint}`,
    seasonal_compatibility: c.season_compatible ? "Fits Season" : "Off Season",
    seasonal_compatibility_bn: c.season_compatible ? "মৌসুম উপযোগী" : "ভিন্ন মৌসুম",
    environmental_risk: c.flood_risk_considerations.relative_exposure_tier,
    environmental_risk_bn: c.flood_risk_considerations.relative_exposure_tier_bn,
    historical_production: `${c.historical_agricultural_statistics.latest_production_tonnes.toLocaleString()} tonnes`,
    historical_production_bn: `${c.historical_agricultural_statistics.latest_production_tonnes.toLocaleString()} মে. টন`,
    cultivated_area: "District area sample",
    cultivated_area_bn: "জেলা আবাদি জমি (নমুনা)",
    published_yield: `${c.historical_agricultural_statistics.latest_published_yield_tonnes_per_ha} tonnes per hectare`,
    published_yield_bn: `${c.historical_agricultural_statistics.latest_published_yield_tonnes_per_ha} মে.টন/হেক্টর`,
    market_price: `BDT ${c.market_price_information.wholesale_mean_bdt_per_kg} per kg`,
    market_price_bn: `${c.market_price_information.wholesale_mean_bdt_per_kg} টাকা/কেজি`,
    economic_potential: "Check profit planner",
    economic_potential_bn: "লাভ হিসাব পাতায় দেখুন",
  }));

  return {
    season,
    geography: { upazila_name: "Tangail District", upazila_name_bn: "টাঙ্গাইল এলাকা" },
    comparison_disclaimer: "Preview Comparison: Combines sample district harvest numbers with placeholder crop profiles.",
    comparison_disclaimer_bn: "নমুনা তুলনা: এখানে জেলার নমুনা ফসল তথ্যের সাথে সাধারণ ফসল প্রোফাইল তুলনা করা হয়েছে।",
    section_1_farmer_selected_crops: sec1,
    section_2_alternative_suitable_crops: sec2,
    section_3_crop_comparison: combined,
  };
}

export function getHistoricalSummary() {
  return {
    counts: {
      total_master_records: 324971,
      canonical_latest_revision_records: 137593,
      distinct_standardized_crop_ids: 170,
      upazila_area_only_records: 176,
    },
    pending_ocr_quarantined_bulletins: [1, 2, 3, 4, 5, 6, 7],
    quality_contract: {
      yield_semantics: "Official published harvest rate and output per planted hectare are kept clearly separate.",
      yield_semantics_bn: "সরকারি প্রকাশিত ফলন এবং রোপিত জমির উৎপাদন হার আলাদাভাবে সংরক্ষিত রয়েছে।",
      upazila_restriction: "2019 subdistrict census tables show land size only with zero guessed harvest numbers.",
      upazila_restriction_bn: "২০১৯ উপজেলা শুমারিতে কেবল জমির পরিমাণ দেখানো হয়েছে; অনুমাননির্ভর ফলন যুক্ত করা হয়নি।",
    },
  };
}

export function getHistoricalCropSeries(cropId: string) {
  const meta = SAMPLE_CROPS.find((c) => c.crop_id === cropId);
  const name = meta?.standard_crop_name || cropId;
  return {
    district_series: [
      { record_id: "SAMPLE_REC_2425", reference_year: "2024 to 2025", reference_year_bn: "২০২৪–২৫", crop_variant: "All Varieties", crop_variant_bn: "সকল জাত", area_ha: 168420, production_tonnes: 732627, published_yield_tonnes_per_ha: 4.35, production_per_reported_cultivated_area: 4.35, source_publication_id: "Yearbook 2025 (Sample)", source_bn: "কৃষি বর্ষপঞ্জি ২০২৫ (নমুনা)" },
      { record_id: "SAMPLE_REC_2324", reference_year: "2023 to 2024", reference_year_bn: "২০২৩–২৪", crop_variant: "All Varieties", crop_variant_bn: "সকল জাত", area_ha: 166910, production_tonnes: 719382, published_yield_tonnes_per_ha: 4.31, production_per_reported_cultivated_area: 4.31, source_publication_id: "Yearbook 2024 (Sample)", source_bn: "কৃষি বর্ষপঞ্জি ২০২৪ (নমুনা)" },
      { record_id: "SAMPLE_REC_2223", reference_year: "2022 to 2023", reference_year_bn: "২০২২–২৩", crop_variant: "All Varieties", crop_variant_bn: "সকল জাত", area_ha: 165200, production_tonnes: 705404, published_yield_tonnes_per_ha: 4.27, production_per_reported_cultivated_area: 4.27, source_publication_id: "Yearbook 2023 (Sample)", source_bn: "কৃষি বর্ষপঞ্জি ২০২৩ (নমুনা)" },
    ],
    notice: `Sample records for ${name}`,
  };
}

export function getUpazilaCensusSummary(upazilaId: string) {
  const upzMeta = SAMPLE_GEO_UNITS.find((u) => u.admin_unit_id === upazilaId);
  const upzBn = upzMeta?.upazila_name_bn || upazilaId;
  return {
    geographic_guardrail_notice: "Subdistrict 2019 Census shows planted land size only. District totals are never split down artificially.",
    geographic_guardrail_notice_bn: `২০১৯ সালের ${upzBn} উপজেলা শুমারিতে কেবল আবাদি জমির পরিমাণ রয়েছে; জেলার উৎপাদন কখনো উপজেলায় ভাগ করা হয় না।`,
    records: [
      { record_id: "SAMPLE_UZ_01", standard_crop_name: "Boro Rice", standard_crop_name_bn: "বোরো ধান", area_ha: 14280.4 },
      { record_id: "SAMPLE_UZ_02", standard_crop_name: "Transplanted Aman Rice", standard_crop_name_bn: "রোপা আমন ধান", area_ha: 11840.2 },
      { record_id: "SAMPLE_UZ_03", standard_crop_name: "Mustard Oilseed", standard_crop_name_bn: "সরিষা", area_ha: 4120.8 },
    ],
  };
}

export const SAMPLE_FRESHNESS = {
  sources: [
    { source_key: "sample_builtin", source_name: "Built-In Sample Data", source_name_bn: "সংরক্ষিত নমুনা তথ্য", is_live: false, data_availability: "AVAILABLE", availability_label: "Ready", availability_label_bn: "প্রস্তুত", reporting_period: "Sample Preview", reporting_period_bn: "নমুনা প্রদর্শনী", data_quality_status: "Sample Only", data_quality_status_bn: "নমুনা মাত্র", error_or_missing_data_status: "None", error_or_missing_data_status_bn: "নেই" },
    { source_key: "dam_ref", source_name: "Subdistrict Market Coverage", source_name_bn: "উপজেলা বাজার দর তথ্য", is_live: false, data_availability: "PARTIAL", availability_label: "Partial", availability_label_bn: "আংশিক", reporting_period: "Sample Coverage", reporting_period_bn: "নমুনা কভারেজ", data_quality_status: "3 of 12 Active Subdistricts", data_quality_status_bn: "১২টির মধ্যে ৩ উপজেলা সক্রিয়", error_or_missing_data_status: "9 subdistricts without data", error_or_missing_data_status_bn: "৯টি উপজেলায় তথ্য নেই" },
    { source_key: "hist_bbs", source_name: "National Agricultural Yearbooks", source_name_bn: "জাতীয় কৃষি পরিসংখ্যান বর্ষপঞ্জি", is_live: false, data_availability: "AVAILABLE", availability_label: "Ready", availability_label_bn: "প্রস্তুত", reporting_period: "2013 to 2025", reporting_period_bn: "২০১৩ থেকে ২০২৫", data_quality_status: "Land Size and Published Yield", data_quality_status_bn: "জমি ও প্রকাশিত ফলন", error_or_missing_data_status: "7 scanned bulletins waiting review", error_or_missing_data_status_bn: "৭টি স্ক্যান প্রতিবেদন যাচাই বাকি" },
  ],
};

export function computeEconomicsComparison(body: any) {
  const areaVal = Number(body.land_area || 1);
  const mult = body.land_unit === "hectare" ? 247.1 : body.land_unit === "acre" ? 100 : body.land_unit === "bigha" ? 33 : 1;
  const areaDec = +(areaVal * mult).toFixed(2);
  const comparisons = (body.crop_requests || []).map((req: any) => {
    const meta = SAMPLE_CROPS.find((c) => c.crop_id === req.crop_id);
    const cropName = meta?.standard_crop_name || req.crop_name || req.crop_id;
    const cropNameBn = meta?.crop_name_bn || cropName;
    const ypd = req.expected_yield_kg_per_decimal;
    const price = req.expected_selling_price_bdt_per_kg;
    if (!ypd || !price) {
      return {
        crop_id: req.crop_id,
        crop_name: cropName,
        crop_name_bn: cropNameBn,
        season: req.season,
        status: "INSUFFICIENT_DATA",
        display_message: "Please enter expected harvest and selling price to compare",
        display_message_bn: "তুলনার জন্য অনুগ্রহ করে প্রত্যাশিত ফলন ও বিক্রয় মূল্য লিখুন",
        scenarios: [],
        explanation: {
          missing_inputs: [!ypd ? "Expected Harvest" : "", !price ? "Selling Price" : ""].filter(Boolean),
          missing_inputs_bn: [!ypd ? "প্রত্যাশিত ফলন" : "", !price ? "বিক্রয় মূল্য" : ""].filter(Boolean),
        },
      };
    }
    const estProd = +(areaDec * ypd).toFixed(1);
    const fertInput = req.fertilizer_recommendation_input;
    const baseFertCost = fertInput?.estimated_fertilizer_cost_bdt != null ? Number(fertInput.estimated_fertilizer_cost_bdt) : Math.round(areaDec * 75);
    const baseCost = Math.round(areaDec * 380 + baseFertCost);
    const revMod = Math.round(estProd * price);
    const scenarios = [
      { scenario_label: "Tough Season", scenario_label_bn: "সতর্ক অবস্থা", total_cost_bdt: Math.round(baseCost * 1.08), estimated_production_kg: +(estProd * 0.88).toFixed(1), expected_selling_price_bdt_per_kg: +(price * 0.9).toFixed(1), gross_revenue_bdt: Math.round(estProd * 0.88 * price * 0.9), net_return_bdt: Math.round(estProd * 0.88 * price * 0.9) - Math.round(baseCost * 1.08), break_even_selling_price_bdt_per_kg: +((baseCost * 1.08) / Math.max(1, estProd * 0.88)).toFixed(2) },
      { scenario_label: "Normal Season", scenario_label_bn: "স্বাভাবিক অবস্থা", total_cost_bdt: baseCost, estimated_production_kg: estProd, expected_selling_price_bdt_per_kg: price, gross_revenue_bdt: revMod, net_return_bdt: revMod - baseCost, break_even_selling_price_bdt_per_kg: +(baseCost / Math.max(1, estProd)).toFixed(2) },
      { scenario_label: "Good Season", scenario_label_bn: "অনুকূল অবস্থা", total_cost_bdt: Math.round(baseCost * 0.96), estimated_production_kg: +(estProd * 1.1).toFixed(1), expected_selling_price_bdt_per_kg: +(price * 1.08).toFixed(1), gross_revenue_bdt: Math.round(estProd * 1.1 * price * 1.08), net_return_bdt: Math.round(estProd * 1.1 * price * 1.08) - Math.round(baseCost * 0.96), break_even_selling_price_bdt_per_kg: +((baseCost * 0.96) / Math.max(1, estProd * 1.1)).toFixed(2) },
    ];
    return {
      crop_id: req.crop_id,
      crop_name: cropName,
      crop_name_bn: cropNameBn,
      season: req.season,
      status: "COMPUTED_WITH_EXPLICIT_ASSUMPTIONS",
      display_message: "Calculated From Your Inputs",
      display_message_bn: "আপনার দেওয়া তথ্যে হিসাব সম্পন্ন",
      scenarios,
      explanation: {
        top_cost_drivers: [{ category: "Farm Labour", category_bn: "শ্রমিক মজুরি", share_pct: 36 }, { category: "Fertilizer", category_bn: "সার", share_pct: 22 }, { category: "Watering", category_bn: "সেচ", share_pct: 18 }],
        risk_summary: "Shows about 10% to 12% swing in harvest or market price.",
        risk_summary_bn: "ফলন বা বাজার দরের ১০% থেকে ১২% ওঠানামা অনুযায়ী হিসাব দেখানো হয়েছে।",
      },
      fertilizer_integration: fertInput
        ? {
            pathway: fertInput.pathway,
            pathway_label: fertInput.pathway === "SOIL_TEST_BASED" ? "Soil Lab Test Plan" : "Regional Zone Plan",
            pathway_label_bn: fertInput.pathway === "SOIL_TEST_BASED" ? "মাটি পরীক্ষা ভিত্তিক সার" : "আঞ্চলিক সার পরিকল্পনা",
            active_cost_included_once_bdt: baseFertCost,
            price_source: fertInput.price_source_label || "Entered Fertilizer Prices",
            price_source_bn: fertInput.price_source_label_bn || "প্রদত্ত সারের বাজার দর",
            hypothetical_fertilizer_price_sensitivity: { shock_pct: 20, total_cost_at_plus_shock_bdt: Math.round(baseCost + baseFertCost * 0.2) },
          }
        : null,
    };
  });
  return { area_decimal: areaDec, comparisons };
}

export function computeMicrocredit(body: any) {
  const cost = Number(body.total_estimated_cost_bdt || 0);
  const own = Number(body.farmer_own_capital_bdt || 0);
  const req = Number(body.requested_financing_amount_bdt || 0);
  const rev = Number(body.expected_gross_revenue_bdt || 0);
  const debt = Number(body.existing_debt_obligations_bdt || 0);
  const gap = Math.max(0, cost - own);
  const dscr = +(Math.max(0, rev - cost * 0.35) / Math.max(1, req + debt)).toFixed(2);
  const sufficient = Boolean(body.consent_given && rev > 0 && req > 0);
  return {
    "4_estimated_production_costs": {
      fertilizer_cost_breakdown: body.fertilizer_expenditure_details || null,
    },
    "6_requested_financing": { requested_financing_amount_bdt: req },
    "7_estimated_financing_requirement": { estimated_financing_requirement_bdt: gap },
    "8_seasonal_cash_flow_timeline": [
      { stage: "Land Prep and Seed", stage_bn: "জমি তৈরি ও বীজ", month_offset: 1, cash_outflow_bdt: Math.round(cost * 0.35), cash_inflow_bdt: null, note: "Early season planting expenses", note_bn: "মৌসুমের শুরুতে রোপণ খরচ" },
      { stage: "Fertilizer and Watering", stage_bn: "সার ও সেচ", month_offset: 2, cash_outflow_bdt: Math.round(cost * 0.30), cash_inflow_bdt: null, note: "Mid-season crop care", note_bn: "মৌসুমের মাঝামাঝি পরিচর্যা খরচ" },
      { stage: "Harvest and Sale", stage_bn: "ফসল কাটা ও বিক্রি", month_offset: Number(body.expected_harvest_period_month || 4), cash_outflow_bdt: Math.round(cost * 0.35), cash_inflow_bdt: rev, note: body.repayment_frequency === "harvest_bullet" ? "Aligned with harvest income" : "Installments due before harvest", note_bn: body.repayment_frequency === "harvest_bullet" ? "ফসল বিক্রির সময়ের সাথে মিল রয়েছে" : "ফসল কাটার আগে কিস্তি পরিশোধের চাপ" },
    ],
    "9_repayment_capacity_indicators": { repayment_coverage_ratio: sufficient ? dscr : null },
    "10_environmental_and_market_risks": { flood_exposure_tier: "Moderate Risk (Sample)", flood_exposure_tier_bn: "মাঝারি ঝুঁকি (নমুনা)" },
    "11_financing_classification_for_human_review": {
      classification_code: sufficient ? "FINANCING_INFORMATION_SUFFICIENT" : "REQUIRES_HUMAN_FOLLOWUP",
      classification_label: sufficient ? "Complete Information Provided for Officer Review" : "Missing Consent or Expected Sales Figures",
      classification_label_bn: sufficient ? "কর্মকর্তার পর্যালোচনার জন্য পর্যাপ্ত তথ্য দেওয়া হয়েছে" : "সম্মতি বা প্রত্যাশিত আয়ের তথ্য বাকি আছে",
      reasons: ["Preview summary for review only. Never grants or refuses a loan automatically."],
      reasons_bn: ["এটি কেবল পর্যালোচনার জন্য নমুনা সারসংক্ষেপ। স্বয়ংক্রিয়ভাবে কোনো ঋণ মঞ্জুর বা বাতিল করে না।"],
    },
  };
}

export const SAMPLE_SPATIAL_AEZ = {
  geography: { upazila_name: "Tangail Area", upazila_name_bn: "টাঙ্গাইল এলাকা" },
  is_ambiguous_multi_aez: true,
  intersecting_aezs: [
    { aez_id: 8, aez_name: "Young Brahmaputra Floodplain (Zone 8)", aez_name_bn: "নবীন ব্রহ্মপুত্র প্লাবনভূমি (অঞ্চল ৮)" },
    { aez_id: 9, aez_name: "Old Brahmaputra Floodplain (Zone 9)", aez_name_bn: "পুরাতন ব্রহ্মপুত্র প্লাবনভূমি (অঞ্চল ৯)" },
    { aez_id: 28, aez_name: "Madhupur Highland Tract (Zone 28)", aez_name_bn: "মধুপুর গড় অঞ্চল (অঞ্চল ২৮)" },
  ],
};

export function computeFertilizerSingle(body: any) {
  const unitMap: Record<string, number> = { decimal: 1, bigha: 33, acre: 100, hectare: 247.105 };
  const dec = +((Number(body.farm_area || 1)) * (unitMap[body.land_unit] || 33)).toFixed(2);
  const ha = +(dec / 247.105).toFixed(4);
  const pSrc = body.phosphorus_source === "DAP" ? "DAP" : "TSP";
  const prices = body.fertilizer_prices_bdt_per_kg || null;

  const mkProd = (code: string, name: string, nameBn: string, formula: string, formulaBn: string, nut: string, nutBn: string, rateHa: number, note: string, noteBn: string) => {
    const qty = +(rateHa * ha).toFixed(2);
    const up = prices && prices[code] != null ? Number(prices[code]) : null;
    return {
      product_code: code,
      product_name: name,
      product_name_bn: nameBn,
      chemical_formula: formula,
      chemical_formula_bn: formulaBn,
      primary_nutrient: nut,
      primary_nutrient_bn: nutBn,
      rate_kg_per_ha: rateHa,
      farm_quantity_kg: qty,
      unit_price_bdt_per_kg: up,
      estimated_cost_bdt: up != null ? Math.round(qty * up) : null,
      conversion_note: note,
      conversion_note_bn: noteBn,
    };
  };

  const ureaRate = pSrc === "DAP" ? 215 : 240;
  const products = [
    mkProd("UREA", "Urea", "ইউরিয়া", "46% Nitrogen", "৪৬% নাইট্রোজেন", "Nitrogen", "নাইট্রোজেন", ureaRate, pSrc === "DAP" ? "Reduced because DAP adds nitrogen" : "Standard nitrogen conversion", pSrc === "DAP" ? "ডিএপি সারের নাইট্রোজেন বাদ দিয়ে হিসাব" : "নাইট্রোজেন মাত্রা থেকে সাধারণ রূপান্তর"),
    mkProd(pSrc, pSrc === "DAP" ? "DAP Fertilizer" : "TSP Fertilizer", pSrc === "DAP" ? "ডিএপি সার" : "টিএসপি সার", pSrc === "DAP" ? "18% Nitrogen, 20% Phosphorus" : "20% Phosphorus", pSrc === "DAP" ? "১৮% নাইট্রোজেন, ২০% ফসফরাস" : "২০% ফসফরাস", "Phosphorus", "ফসফরাস", 100, "Standard fertilizer guide rate", "সরকারি সার নির্দেশিকা অনুযায়ী হিসাব"),
    mkProd("MOP", "Potash (MoP)", "এমওপি (পটাশ)", "50% Potassium", "৫০% পটাশিয়াম", "Potassium", "পটাশিয়াম", 120, "Standard potassium conversion", "পটাশিয়াম মাত্রা থেকে রূপান্তর"),
    mkProd("GYPSUM", "Gypsum", "জিপসাম", "18% Sulphur", "১৮% সালফার", "Sulphur", "সালফার", 65, "Sample sulphur supplement", "সালফারের ঘাটতি পূরণে নমুনা মাত্রা"),
  ];
  const totalCost = prices ? products.reduce((acc, p) => acc + (p.estimated_cost_bdt || 0), 0) : null;
  const cropMeta = SAMPLE_CROPS.find((c) => c.crop_id === body.crop_id);

  return {
    status: "RECOMMENDATION_GENERATED",
    status_label: "Fertilizer Plan Ready",
    status_label_bn: "সারের হিসাব প্রস্তুত",
    schedule_status: "VERIFIED_SCHEDULE_AVAILABLE",
    schedule_label: "Timing Guide Included",
    schedule_label_bn: "প্রয়োগের সময়সূচি যুক্ত",
    crop_id: body.crop_id,
    crop_name: cropMeta?.standard_crop_name || body.crop_id,
    crop_name_bn: cropMeta?.crop_name_bn || body.crop_id,
    season: body.season,
    aez_id: body.aez_id || 8,
    aez_name: "Young Brahmaputra Floodplain (Zone 8 Sample)",
    aez_name_bn: "নবীন ব্রহ্মপুত্র প্লাবনভূমি (অঞ্চল ৮ নমুনা)",
    ecosystem: body.pathway === "SOIL_TEST_BASED" ? "Soil Lab Test Plan" : undefined,
    ecosystem_bn: body.pathway === "SOIL_TEST_BASED" ? "মাটি পরীক্ষা ভিত্তিক হিসাব" : undefined,
    farm_area: { input_value: body.farm_area, input_unit: body.land_unit, area_decimal: dec, area_ha: ha },
    compound_nutrient_credits: { dap_nitrogen_credit_kg_per_ha: pSrc === "DAP" ? 18.0 : 0, compound_sulphur_credit_kg_per_ha: 0 },
    cost_summary: {
      total_fertilizer_cost_bdt: totalCost,
      status: totalCost != null ? "Calculated Using Your Entered Prices" : "Prices Left Blank",
      status_bn: totalCost != null ? "আপনার দেওয়া বাজার দরে হিসাবকৃত" : "দাম লেখা হয়নি",
    },
    warnings: ["Sample preview output only. Confirm final fertilizer amounts with local agriculture officers."],
    warnings_bn: ["এটি কেবল নমুনা প্রদর্শনী হিসাব। চূড়ান্ত প্রয়োগের আগে স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।"],
    fertilizer_products: products,
    nutrient_summary: {
      Nitrogen: { label_bn: "নাইট্রোজেন", stvi_class: "Low", stvi_class_bn: "কম", recommended_kg_per_ha: 110, farm_total_kg: +(110 * ha).toFixed(1), formula: "Soil Test Method (Guide Page 217)", formula_bn: "মাটি পরীক্ষা পদ্ধতি (নির্দেশিকা পৃ. ২১৭)" },
      Phosphorus: { label_bn: "ফসফরাস", stvi_class: "Medium", stvi_class_bn: "মাঝারি", recommended_kg_per_ha: 20, farm_total_kg: +(20 * ha).toFixed(1), formula: "Soil Test Method (Guide Page 217)", formula_bn: "মাটি পরীক্ষা পদ্ধতি (নির্দেশিকা পৃ. ২১৭)" },
      Potassium: { label_bn: "পটাশিয়াম", stvi_class: "Medium", stvi_class_bn: "মাঝারি", recommended_kg_per_ha: 60, farm_total_kg: +(60 * ha).toFixed(1), formula: "Soil Test Method (Guide Page 217)", formula_bn: "মাটি পরীক্ষা পদ্ধতি (নির্দেশিকা পৃ. ২১৭)" },
      Sulphur: { label_bn: "সালফার", stvi_class: "Low", stvi_class_bn: "কম", recommended_kg_per_ha: 12, farm_total_kg: +(12 * ha).toFixed(1), formula: "Soil Test Method (Guide Page 217)", formula_bn: "মাটি পরীক্ষা পদ্ধতি (নির্দেশিকা পৃ. ২১৭)" },
    },
    application_schedule: [
      {
        schedule_id: "SCH_1",
        crop_name_original: cropMeta?.standard_crop_name || body.crop_id,
        crop_name_bn: cropMeta?.crop_name_bn || body.crop_id,
        yield_goal: "High Yield Target",
        yield_goal_bn: "উচ্চ ফলন লক্ষ্যমাত্রা",
        source_page: 218,
        application_instructions: "Apply full Phosphorus, Potash, and Gypsum during final land preparation; split Urea across early growth and flowering stages.",
        application_instructions_bn: "শেষ চাষের সময় সম্পূর্ণ টিএসপি/ডিএপি, এমওপি ও জিপসাম প্রয়োগ করুন; ইউরিয়া সার সমান কিস্তিতে চারা গজানো ও থোড় বের হওয়ার সময় দিন।",
      },
    ],
    normalization_notes: ["Placeholder rates shown for visual preview only."],
    normalization_notes_bn: ["কেবল দেখানোর জন্য নমুনা মাত্রা প্রদর্শিত হয়েছে।"],
    explanation: {
      source_id: "National Fertilizer Guide 2024 (Sample)",
      source_bn: "জাতীয় সার সুপারিশ নির্দেশিকা ২০২৪ (নমুনা)",
      retrieved_recommendation_ids: ["Sample Row 101"],
      area_conversion: `${dec} decimals = ${ha} hectares`,
      area_conversion_bn: `${dec} শতাংশ = ${ha} হেক্টর`,
    },
  };
}

export function computeFertilizerMulti(body: any) {
  const rows = body.crop_allocations || [];
  const crop_results = rows.map((r: any) => {
    const single = computeFertilizerSingle({ ...body, crop_id: r.crop_id, season: r.season, farm_area: r.allocated_area, land_unit: r.land_unit });
    return {
      crop_id: r.crop_id,
      crop_name: single.crop_name,
      crop_name_bn: single.crop_name_bn,
      season: r.season,
      farm_area: single.farm_area,
      status: single.status,
      recommendation_status: single.status_label,
      recommendation_status_bn: single.status_label_bn,
      schedule_status: single.schedule_label,
      schedule_status_bn: single.schedule_label_bn,
      warnings: ["Calculated using browser sample rates"],
      warnings_bn: ["ব্রাউজার নমুনা হারে হিসাবকৃত"],
      products: single.fertilizer_products,
    };
  });

  const aggMap: Record<string, any> = {};
  for (const cr of crop_results) {
    for (const p of cr.products) {
      if (!aggMap[p.product_code]) {
        aggMap[p.product_code] = { product_code: p.product_code, product_name: p.product_name, product_name_bn: p.product_name_bn, total_farm_quantity_kg: 0, unit_price_bdt_per_kg: p.unit_price_bdt_per_kg, estimated_cost_bdt: p.estimated_cost_bdt != null ? 0 : null };
      }
      aggMap[p.product_code].total_farm_quantity_kg = +(aggMap[p.product_code].total_farm_quantity_kg + p.farm_quantity_kg).toFixed(2);
      if (p.estimated_cost_bdt != null && aggMap[p.product_code].estimated_cost_bdt != null) {
        aggMap[p.product_code].estimated_cost_bdt += p.estimated_cost_bdt;
      }
    }
  }
  const aggregate_products = Object.values(aggMap);
  const hasPrice = aggregate_products.some((p: any) => p.estimated_cost_bdt != null);
  return {
    status: "MULTI_CROP_FERTILIZER_COMPLETE",
    status_label: "All Crop Plots Calculated",
    status_label_bn: "সকল জমির সার হিসাব সম্পন্ন",
    warnings: ["Multi-crop totals calculated directly in your browser using sample preview rates."],
    warnings_bn: ["নমুনা হারের ওপর ভিত্তি করে ব্রাউজারে মোট সারের হিসাব করা হয়েছে।"],
    crop_results,
    aggregate_products,
    cost_status: hasPrice ? "Calculated With Entered Prices" : "Prices Left Blank",
    cost_status_bn: hasPrice ? "প্রদত্ত বাজার দরে হিসাবকৃত" : "দাম দেওয়া হয়নি",
    total_fertilizer_cost_bdt: hasPrice ? aggregate_products.reduce((a: number, p: any) => a + (p.estimated_cost_bdt || 0), 0) : null,
  };
}
