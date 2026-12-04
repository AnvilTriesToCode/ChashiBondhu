import React, { useEffect, useState } from "react";
import { saveLoanSummary } from "../data/downloads";
import {
  SAMPLE_FRESHNESS,
  computeMicrocredit,
  computeCropDecision,
  computeEconomicsComparison,
  getHistoricalCropSeries,
  getHistoricalSummary,
  getUpazilaCensusSummary,
} from "../data/sampleData";
import { Lang } from "../i18n/translations";

// Screen 15: Compare Multiple Crops
export const CropDecisionSupportScreen: React.FC<{
  lang: Lang;
  adminUnitId: string;
  gridId: string | null;
  season: "Kharif-1" | "Kharif-2" | "Rabi";
  crops: any[];
  selectedCrops: string[];
  onChangeSelectedCrops: (ids: string[]) => void;
}> = ({ lang, adminUnitId, gridId, season, crops, selectedCrops, onChangeSelectedCrops }) => {
  const [irrigation, setIrrigation] = useState(true);
  const [areaDec, setAreaDec] = useState(33);
  const [landType, setLandType] = useState("");
  const [addCropId, setAddCropId] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const addCrop = (cid: string) => {
    if (!cid || selectedCrops.includes(cid)) return;
    onChangeSelectedCrops([...selectedCrops, cid]);
    setAddCropId("");
  };

  const removeCrop = (cid: string) => {
    if (selectedCrops.length <= 1) return;
    onChangeSelectedCrops(selectedCrops.filter((x) => x !== cid));
  };

  const runAssess = async () => {
    setErr("");
    setLoading(true);
    try {
      const res = computeCropDecision({
          admin_unit_id: adminUnitId,
          grid_id: gridId || undefined,
          season,
          selected_crop_ids: selectedCrops,
          irrigation_available: irrigation,
          known_land_type: landType || undefined,
          cultivated_area_decimal: areaDec,
        });
      setData(res);
    } catch (e: any) {
      setErr(e?.message || "Evaluation failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedCrops.length > 0 && adminUnitId) {
      runAssess();
    }
  }, [adminUnitId, gridId, season, selectedCrops.join(",")]);

  const badgeCls = (s: string) =>
    s === "Suitable" ? "badge-ok" : s === "Insufficient data" || s === "Unsuitable" || s === "Not recommended" ? "badge-bad" : "badge-warn";

  const renderCropCard = (c: any, idx: number, isSelected: boolean) => (
    <div key={`${c.selection_source}-${c.crop_id}-${idx}`} className="card" style={{ borderLeft: isSelected ? "5px solid #14532d" : "5px solid #0369a1" }}>
      <div className="pill-row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <strong style={{ fontSize: "1.05rem" }}>
            {idx + 1}. {lang === "bn" ? c.crop_name_bn : c.crop_name}
          </strong>
        </div>
        <div className="pill-row">
          <span className={`badge ${badgeCls(c.suitability_classification)}`}>
            {lang === "bn" ? (c.suitability_label_bn || c.suitability_classification) : (c.suitability_label || c.suitability_classification)}
          </span>
          <span className="badge badge-info">
            {lang === "bn" ? (c.selection_label_bn || c.selection_label) : c.selection_label}
          </span>
          {c.suitability_score !== null && (
            <span className="badge badge-ok">{lang === "bn" ? `স্কোর: ${c.suitability_score}/১০০` : `Score: ${c.suitability_score}/100`}</span>
          )}
        </div>
      </div>

      <p style={{ fontSize: "0.86rem", margin: "0.4rem 0" }}>
        <strong>{lang === "bn" ? "মৌসুম:" : "Season:"}</strong>{" "}
        {lang === "bn" ? (c.selected_season_bn || c.selected_season) : c.selected_season} (
        {c.season_compatible ? (lang === "bn" ? "উপযোগী" : "Good fit") : (lang === "bn" ? "ভিন্ন মৌসুম" : "Mismatch")}) |{" "}
        <strong>{lang === "bn" ? "রোপণ সময়:" : "Planting Time:"}</strong>{" "}
        {lang === "bn" ? (c.planting_window_bn || c.planting_window) : c.planting_window} |{" "}
        <strong>{lang === "bn" ? "মেয়াদ:" : "Growing Period:"}</strong>{" "}
        {c.typical_duration_days ? (lang === "bn" ? `${c.typical_duration_days} দিন` : `${c.typical_duration_days} days`) : (lang === "bn" ? "তথ্য নেই" : "Not available")}
      </p>

      <div className="grid-3" style={{ fontSize: "0.83rem" }}>
        <div>
          <strong>{lang === "bn" ? "মাটি ও জমি:" : "Soil and Land:"}</strong><br />
          {lang === "bn" ? "মাটির অম্লতা:" : "Soil pH Balance:"} {lang === "bn" ? (c.soil_suitability?.soil_ph_class_bn || c.soil_suitability?.soil_ph_class) : c.soil_suitability?.soil_ph_class} ({c.soil_suitability?.soil_ph_midpoint ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")})<br />
          {lang === "bn" ? "মাটির ধরন:" : "Soil Texture:"} {lang === "bn" ? (c.soil_suitability?.texture_class_bn || c.soil_suitability?.texture_class) : c.soil_suitability?.texture_class} |{" "}
          {lang === "bn" ? "আবাদি অংশ:" : "Farm Soil Share:"} {c.soil_suitability?.ag_soil_coverage_pct ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}%<br />
          {lang === "bn" ? "জমির ধরন:" : "Land Type:"} {lang === "bn" ? (c.land_suitability?.effective_land_context_bn || c.land_suitability?.effective_land_context) : c.land_suitability?.effective_land_context}
        </div>
        <div>
          <strong>{lang === "bn" ? "আবহাওয়া ও বন্যা ঝুঁকি (নমুনা):" : "Weather and Flood (Sample):"}</strong><br />
          {lang === "bn" ? "আবহাওয়া স্কোর:" : "Climate Score:"} {c.climate_suitability?.score ?? (lang === "bn" ? "নেই" : "Not available")}/100<br />
          {lang === "bn" ? "বন্যা ঝুঁকি:" : "Flood Risk:"} {lang === "bn" ? (c.flood_risk_considerations?.relative_exposure_tier_bn || c.flood_risk_considerations?.relative_exposure_tier) : c.flood_risk_considerations?.relative_exposure_tier} (
          {lang === "bn" ? `পূর্বের ${c.flood_risk_considerations?.historical_event_count}টি ঘটনা` : `${c.flood_risk_considerations?.historical_event_count} past events`})<br />
          <em>{lang === "bn" ? (c.weather_related_considerations?.note_bn || c.weather_related_considerations?.note) : c.weather_related_considerations?.note}</em>
        </div>
        <div>
          <strong>{lang === "bn" ? "বিগত ফসল ও বাজার দর (নমুনা):" : "Past Harvest and Price (Sample):"}</strong><br />
          {lang === "bn" ? `টাঙ্গাইল জেলা (${c.historical_agricultural_statistics?.latest_reference_year_bn || "২০২৪–২৫"}):` : `Tangail District (${c.historical_agricultural_statistics?.latest_reference_year}):`}{" "}
          {c.historical_agricultural_statistics?.latest_production_tonnes != null
            ? (lang === "bn"
                ? `${c.historical_agricultural_statistics.latest_production_tonnes.toLocaleString()} মে. টন`
                : `${c.historical_agricultural_statistics.latest_production_tonnes.toLocaleString()} tonnes`)
            : (lang === "bn" ? "তথ্য নেই" : "Not available")}<br />
          {lang === "bn" ? "প্রকাশিত ফলন:" : "Published Harvest Rate:"} {c.historical_agricultural_statistics?.latest_published_yield_tonnes_per_ha ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")} {lang === "bn" ? "টন/হেক্টর" : "tonnes per hectare"}<br />
          {lang === "bn" ? "পাইকারি দর:" : "Wholesale Price:"}{" "}
          {c.market_price_information?.wholesale_mean_bdt_per_kg != null
            ? (lang === "bn" ? `${c.market_price_information.wholesale_mean_bdt_per_kg} টাকা/কেজি` : `BDT ${c.market_price_information.wholesale_mean_bdt_per_kg} per kg`)
            : (lang === "bn" ? "তথ্য নেই" : "Not available")}
        </div>
      </div>

      <div style={{ fontSize: "0.84rem", marginTop: "0.5rem" }}>
        <strong>{lang === "bn" ? "সারাংশ:" : "Summary:"}</strong> {lang === "bn" ? (c.explanation?.summary_bn || c.explanation?.summary) : c.explanation?.summary}<br />
        <strong>{lang === "bn" ? "পরামর্শ:" : "Guidance:"}</strong> {lang === "bn" ? (c.recommendation_bn || c.recommendation) : c.recommendation}
      </div>
      {(c.limitations_and_risks || []).length > 0 && (
        <div style={{ fontSize: "0.8rem", color: "#92400e", marginTop: "0.35rem" }}>
          <strong>{lang === "bn" ? "সতর্কতা:" : "Notes:"}</strong>{" "}
          {lang === "bn" ? (c.limitations_and_risks_bn || c.limitations_and_risks).slice(0, 3).join(" | ") : c.limitations_and_risks.slice(0, 3).join(" | ")}
        </div>
      )}
    </div>
  );

  return (
    <div>
      <div className="card">
        <h2>{lang === "bn" ? "একাধিক ফসল নির্বাচন ও তুলনামূলক সিদ্ধান্ত সহায়তা" : "Compare Multiple Crops Side by Side"}</h2>
        <div className="grid-3">
          <div>
            <label>{lang === "bn" ? "তুলনার জন্য নতুন ফসল যোগ করুন" : "Add Another Crop to Compare"}</label>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <select value={addCropId} onChange={(e) => addCrop(e.target.value)}>
                <option value="">{lang === "bn" ? "-- যোগ করতে ফসল বেছে নিন --" : "-- Select a crop to add --"}</option>
                {crops
                  .filter((c) => !selectedCrops.includes(c.crop_id))
                  .map((c) => (
                    <option key={c.crop_id} value={c.crop_id}>
                      {lang === "bn" ? c.crop_name_bn : c.standard_crop_name}
                    </option>
                  ))}
              </select>
            </div>
          </div>
          <div>
            <label>{lang === "bn" ? "আবাদি জমি (শতাংশ) ও জমির ধরন" : "Farm Area (decimals) and Land Type"}</label>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <input type="number" min="1" value={areaDec} onChange={(e) => setAreaDec(+e.target.value)} />
              <input type="text" placeholder={lang === "bn" ? "ঐচ্ছিক: যেমন মাঝারি উঁচু" : "Optional land type"} value={landType} onChange={(e) => setLandType(e.target.value)} />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "0.6rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.5rem" }}>
              <input type="checkbox" checked={irrigation} onChange={(e) => setIrrigation(e.target.checked)} style={{ width: 18, minHeight: 18 }} />
              {lang === "bn" ? "সেচ সুবিধা আছে" : "Watering Available"}
            </label>
            <button className="btn btn-primary" disabled={loading} onClick={runAssess}>
              {loading ? (lang === "bn" ? "তুলনা হচ্ছে..." : "Checking...") : (lang === "bn" ? "ফসল মূল্যায়ন করুন" : "Compare Crops")}
            </button>
          </div>
        </div>

        <div className="pill-row" style={{ marginTop: "0.75rem" }}>
          <strong>{lang === "bn" ? `নির্বাচিত ফসল (${selectedCrops.length}টি):` : `Selected Crops (${selectedCrops.length}):`}</strong>
          {selectedCrops.map((cid) => {
            const m = crops.find((x) => x.crop_id === cid);
            return (
              <span key={cid} className="badge badge-ok" style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                {m ? (lang === "bn" ? m.crop_name_bn : m.standard_crop_name) : cid}
                {selectedCrops.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Remove ${cid}`}
                    onClick={() => removeCrop(cid)}
                    style={{ border: "none", background: "transparent", cursor: "pointer", fontWeight: 700 }}
                  >
                    ×
                  </button>
                )}
              </span>
            );
          })}
        </div>
      </div>

      {err && <div className="banner-danger">{err}</div>}

      {data && (
        <>
          <div className="card">
            <h3>
              {lang === "bn"
                ? `১. আপনার নির্বাচিত ফসলসমূহ (${data.section_1_farmer_selected_crops?.length}টি)`
                : `1. Your Selected Crops (${data.section_1_farmer_selected_crops?.length})`}
            </h3>
            {(data.section_1_farmer_selected_crops || []).map((c: any, idx: number) => renderCropCard(c, idx, true))}
          </div>

          <div className="card">
            <h3>
              {lang === "bn"
                ? `২. এই মৌসুমের অন্যান্য উপযোগী বিকল্প ফসল (${data.section_2_alternative_suitable_crops?.length}টি)`
                : `2. Other Suitable Options for This Season (${data.section_2_alternative_suitable_crops?.length})`}
            </h3>
            <p style={{ fontSize: "0.84rem", color: "#475569" }}>
              {lang === "bn"
                ? `${data.geography?.upazila_name_bn || data.geography?.upazila_name} এলাকায় আপনার পছন্দের বাইরের উপযোগী ফসল:`
                : `Suggested sample alternatives for ${data.geography?.upazila_name} excluding crops you already picked:`}
            </p>
            {(data.section_2_alternative_suitable_crops || []).length === 0 ? (
              <div className="banner-warn">
                {lang === "bn"
                  ? "বর্তমান নমুনা তথ্যে এই মৌসুমের জন্য অতিরিক্ত কোনো বিকল্প ফসল পাওয়া যায়নি।"
                  : "No extra alternative crops are suggested for this season in the current sample."}
              </div>
            ) : (
              (data.section_2_alternative_suitable_crops || []).map((c: any, idx: number) => renderCropCard(c, idx, false))
            )}
          </div>

          <div className="card">
            <h3>{lang === "bn" ? "৩. পাশাপাশি ফসলের তুলনা ছক" : "3. Side by Side Comparison Table"}</h3>
            <div className="banner-warn">
              {lang === "bn" ? (data.comparison_disclaimer_bn || data.comparison_disclaimer) : data.comparison_disclaimer}
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{lang === "bn" ? "ফসল" : "Crop"}</th>
                    <th>{lang === "bn" ? "ধরন" : "Source"}</th>
                    <th>{lang === "bn" ? "উপযোগিতা" : "Suitability"}</th>
                    <th>{lang === "bn" ? "মাটির মিল" : "Soil Fit"}</th>
                    <th>{lang === "bn" ? "মৌসুম মিল" : "Season Fit"}</th>
                    <th>{lang === "bn" ? "বন্যা ঝুঁকি" : "Flood Risk"}</th>
                    <th>{lang === "bn" ? "বিগত উৎপাদন" : "Past Production"}</th>
                    <th>{lang === "bn" ? "আবাদি জমি" : "Planted Area"}</th>
                    <th>{lang === "bn" ? "প্রকাশিত ফলন" : "Published Yield"}</th>
                    <th>{lang === "bn" ? "বাজার দর" : "Market Price"}</th>
                    <th>{lang === "bn" ? "লাভ সম্ভাবনা" : "Profit Check"}</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.section_3_crop_comparison || []).map((row: any) => (
                    <tr key={`${row.selection_source}-${row.crop_id}`}>
                      <td><strong>{lang === "bn" ? (row.crop_name_bn || row.crop_name) : row.crop_name}</strong></td>
                      <td>
                        <span className={`badge ${row.selection_source === "FARMER_SELECTED" ? "badge-ok" : "badge-info"}`}>
                          {lang === "bn" ? (row.selection_label_bn || row.selection_label) : row.selection_label}
                        </span>
                      </td>
                      <td>{lang === "bn" ? (row.crop_suitability_bn || row.crop_suitability) : row.crop_suitability}</td>
                      <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (row.soil_compatibility_bn || row.soil_compatibility) : row.soil_compatibility}</td>
                      <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (row.seasonal_compatibility_bn || row.seasonal_compatibility) : row.seasonal_compatibility}</td>
                      <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (row.environmental_risk_bn || row.environmental_risk) : row.environmental_risk}</td>
                      <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (row.historical_production_bn || row.historical_production) : row.historical_production}</td>
                      <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (row.cultivated_area_bn || row.cultivated_area) : row.cultivated_area}</td>
                      <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (row.published_yield_bn || row.published_yield) : row.published_yield}</td>
                      <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (row.market_price_bn || row.market_price) : row.market_price}</td>
                      <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (row.economic_potential_bn || row.economic_potential) : row.economic_potential}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// Screen 16: Historical Harvests & Source Freshness
export const HistoricalStatsFreshnessScreen: React.FC<{
  lang: Lang;
  upazilaId: string;
  upazilaName?: string;
  cropId: string;
  crops?: any[];
  season: string;
}> = ({ lang, upazilaId, upazilaName, cropId, crops = [], season }) => {
  const [summary, setSummary] = useState<any>(null);
  const [cropHist, setCropHist] = useState<any>(null);
  const [upzSummary, setUpzSummary] = useState<any>(null);
  const [freshness, setFreshness] = useState<any[]>([]);

  const cropMeta = crops.find((c) => c.crop_id === cropId);
  const cropDisplay = cropMeta ? (lang === "bn" ? cropMeta.crop_name_bn : cropMeta.standard_crop_name) : cropId;
  const upazilaDisplay = upazilaName || upazilaId;

  useEffect(() => {
    setSummary(getHistoricalSummary());
  }, []);

  useEffect(() => {
    setCropHist(getHistoricalCropSeries(cropId));
    setUpzSummary(getUpazilaCensusSummary(upazilaId));
    setFreshness(SAMPLE_FRESHNESS.sources || []);
  }, [upazilaId, cropId, season]);

  return (
    <div>
      <div className="card">
        <h2>{lang === "bn" ? "বিগত বছরের কৃষি পরিসংখ্যান ও তথ্যের মান" : "Historical Crop Records and Data Freshness"}</h2>
        {summary && (
          <div className="kpi-grid">
            <div className="kpi-card"><div className="kpi-val">{summary.counts?.total_master_records?.toLocaleString()}</div><div className="kpi-lbl">{lang === "bn" ? "মোট সংরক্ষিত রেকর্ড" : "Total Saved Records"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{summary.counts?.canonical_latest_revision_records?.toLocaleString()}</div><div className="kpi-lbl">{lang === "bn" ? "সর্বশেষ যাচাইকৃত রেকর্ড" : "Unique Verified Rows"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{summary.counts?.distinct_standardized_crop_ids}</div><div className="kpi-lbl">{lang === "bn" ? "মানসম্মত ফসলের সংখ্যা" : "Standard Crop Types"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{summary.counts?.upazila_area_only_records}</div><div className="kpi-lbl">{lang === "bn" ? "উপজেলা শুমারি জমি রেকর্ড" : "Subdistrict Land Rows"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{summary.pending_ocr_quarantined_bulletins?.length}</div><div className="kpi-lbl">{lang === "bn" ? "যাচাই অপেক্ষমাণ স্ক্যান রিপোর্ট" : "Unchecked Scanned Bulletins"}</div></div>
          </div>
        )}
        <div className="banner-warn">
          {lang === "bn"
            ? `${summary?.quality_contract?.yield_semantics_bn || ""} | ${summary?.quality_contract?.upazila_restriction_bn || ""}`
            : `${summary?.quality_contract?.yield_semantics || ""} | ${summary?.quality_contract?.upazila_restriction || ""}`}
        </div>
      </div>

      <div className="card">
        <h3>{lang === "bn" ? "তথ্যের উৎস ও হালনাগাদ অবস্থা" : "Data Sources and Availability"}</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{lang === "bn" ? "তথ্যের উৎস" : "Source"}</th>
                <th>{lang === "bn" ? "ধরন" : "Mode"}</th>
                <th>{lang === "bn" ? "প্রাপ্যতা" : "Availability"}</th>
                <th>{lang === "bn" ? "সময়কাল" : "Period"}</th>
                <th>{lang === "bn" ? "তথ্যের মান" : "Quality"}</th>
                <th>{lang === "bn" ? "সীমাবদ্ধতা" : "Notes"}</th>
              </tr>
            </thead>
            <tbody>
              {freshness.map((f) => (
                <tr key={f.source_key}>
                  <td><strong>{lang === "bn" ? (f.source_name_bn || f.source_name) : f.source_name}</strong></td>
                  <td><span className="badge badge-info">{f.is_live ? (lang === "bn" ? "লাইভ" : "Live") : (lang === "bn" ? "সংরক্ষিত নমুনা" : "Saved Sample")}</span></td>
                  <td><span className={`badge ${f.data_availability === "AVAILABLE" ? "badge-ok" : "badge-warn"}`}>{lang === "bn" ? (f.availability_label_bn || f.data_availability) : (f.availability_label || f.data_availability)}</span></td>
                  <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (f.reporting_period_bn || f.reporting_period) : f.reporting_period}</td>
                  <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (f.data_quality_status_bn || f.data_quality_status) : f.data_quality_status}</td>
                  <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (f.error_or_missing_data_status_bn || f.error_or_missing_data_status) : f.error_or_missing_data_status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>
            {lang === "bn"
              ? `টাঙ্গাইল জেলার পূর্বের ফসল পরিসংখ্যান — ${cropDisplay}`
              : `Tangail District Past Harvests — ${cropDisplay}`}
          </h3>
          {cropHist?.district_series?.length > 0 ? (
            <div className="table-wrap" style={{ maxHeight: 280, overflowY: "auto" }}>
              <table>
                <thead>
                  <tr>
                    <th>{lang === "bn" ? "অর্থবছর" : "Fiscal Year"}</th>
                    <th>{lang === "bn" ? "জাত" : "Variety"}</th>
                    <th>{lang === "bn" ? "জমি (হেক্টর)" : "Area (ha)"}</th>
                    <th>{lang === "bn" ? "উৎপাদন (মে.টন)" : "Output (tonnes)"}</th>
                    <th>{lang === "bn" ? "প্রকাশিত ফলন" : "Published Yield"}</th>
                    <th>{lang === "bn" ? "গড় উৎপাদন/হেক্টর" : "Output per Area"}</th>
                    <th>{lang === "bn" ? "উৎস" : "Source"}</th>
                  </tr>
                </thead>
                <tbody>
                  {(cropHist.district_series || []).map((r: any) => (
                    <tr key={r.record_id}>
                      <td>{lang === "bn" ? (r.reference_year_bn || r.reference_year) : r.reference_year}</td>
                      <td>{lang === "bn" ? (r.crop_variant_bn || r.crop_variant) : r.crop_variant}</td>
                      <td>{r.area_ha ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}</td>
                      <td>{r.production_tonnes ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}</td>
                      <td>{r.published_yield_tonnes_per_ha ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}</td>
                      <td>{r.production_per_reported_cultivated_area ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}</td>
                      <td style={{ fontSize: "0.78rem" }}>{lang === "bn" ? (r.source_bn || r.source_publication_id) : r.source_publication_id}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="badge badge-warn">{lang === "bn" ? "নির্বাচিত ফসলের জন্য কোনো জেলা রেকর্ড পাওয়া যায়নি।" : cropHist?.notice}</p>
          )}
        </div>

        <div className="card">
          <h3>{lang === "bn" ? `উপজেলা শুমারি ২০১৯ (কেবল জমির পরিমাণ) — ${upazilaDisplay}` : `Subdistrict 2019 Census (Land Area Only) — ${upazilaDisplay}`}</h3>
          <div className="banner-warn">{lang === "bn" ? (upzSummary?.geographic_guardrail_notice_bn || upzSummary?.geographic_guardrail_notice) : upzSummary?.geographic_guardrail_notice}</div>
          <div className="table-wrap" style={{ maxHeight: 240, overflowY: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>{lang === "bn" ? "ফসল" : "Crop"}</th>
                  <th>{lang === "bn" ? "জমি (হেক্টর)" : "Planted Area (ha)"}</th>
                  <th>{lang === "bn" ? "উৎপাদন" : "Production"}</th>
                  <th>{lang === "bn" ? "ফলন" : "Yield"}</th>
                </tr>
              </thead>
              <tbody>
                {(upzSummary?.records || []).map((r: any) => (
                  <tr key={r.record_id}>
                    <td>{lang === "bn" ? (r.standard_crop_name_bn || r.standard_crop_name) : r.standard_crop_name}</td>
                    <td>{r.area_ha}</td>
                    <td><span className="badge badge-bad">{lang === "bn" ? "প্রকাশিত নয় (কেবল জমি)" : "Not Reported (Area Only)"}</span></td>
                    <td><span className="badge badge-bad">{lang === "bn" ? "প্রকাশিত নয় (কেবল জমি)" : "Not Reported (Area Only)"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Screen 17: Crop Profit Planner
export const EconomicsComparisonScreen: React.FC<{
  lang: Lang;
  season: string;
  crops: any[];
  selectedCrops: string[];
  linkedFertilizer?: any;
}> = ({ lang, season, crops, selectedCrops, linkedFertilizer }) => {
  const [landArea, setLandArea] = useState(1);
  const [landUnit, setLandUnit] = useState<"decimal" | "bigha" | "acre" | "hectare">("bigha");
  const [inputsByCrop, setInputsByCrop] = useState<Record<string, { yieldPerDec: string; price: string; useTemplate: boolean }>>({
    CROP_03_RICE_BORO: { yieldPerDec: "24", price: "32", useTemplate: true },
    CROP_07_POTATO: { yieldPerDec: "95", price: "22", useTemplate: true },
  });
  const [result, setResult] = useState<any>(null);
  const [err, setErr] = useState("");

  const runCompare = async () => {
    setErr("");
    try {
      const reqs = selectedCrops.map((cid) => {
        const meta = crops.find((c) => c.crop_id === cid);
        const inp = inputsByCrop[cid] || { yieldPerDec: "", price: "", useTemplate: false };
        const useLinked = linkedFertilizer && linkedFertilizer.crop_id === cid;
        return {
          crop_id: cid,
          crop_name: meta?.standard_crop_name || cid,
          season,
          expected_yield_kg_per_decimal: inp.yieldPerDec ? Number(inp.yieldPerDec) : null,
          expected_selling_price_bdt_per_kg: inp.price ? Number(inp.price) : null,
          use_model_cost_assumptions_if_empty: inp.useTemplate,
          fertilizer_recommendation_input: useLinked
            ? {
                pathway: linkedFertilizer.pathway,
                estimated_fertilizer_cost_bdt: linkedFertilizer.estimated_fertilizer_cost_bdt,
                price_source: linkedFertilizer.price_source,
                price_source_label: linkedFertilizer.price_source_label,
                price_source_label_bn: linkedFertilizer.price_source_label_bn,
                recommended_products: linkedFertilizer.fertilizer_products,
                apply_recommended_fertilizer_cost: linkedFertilizer.estimated_fertilizer_cost_bdt !== null,
              }
            : null,
        };
      });
      const res = computeEconomicsComparison({ land_area: landArea, land_unit: landUnit, crop_requests: reqs });
      setResult(res);
    } catch (e: any) {
      setErr(e?.message || "Comparison failed");
    }
  };

  return (
    <div>
      <div className="card">
        <h2>{lang === "bn" ? "একাধিক ফসলের লাভ ও খরচের পরিকল্পনা" : "Multi Crop Profit Planner"}</h2>
        <div className="banner-warn">
          {lang === "bn"
            ? "এখানে কেবল আপনার দেওয়া আনুমানিক ফলন ও দামের ওপর নির্ভর করে সতর্ক, স্বাভাবিক ও অনুকূল পরিস্থিতির হিসাব দেখানো হয়।"
            : "Shows Conservative, Moderate, and Optimistic budget comparisons using the yield and price numbers you enter."}
        </div>
        {linkedFertilizer && (
          <div className="banner-ok" style={{ marginBottom: "0.6rem" }}>
            <strong>{lang === "bn" ? "যুক্ত করা সারের খরচ:" : "Linked Fertilizer Cost:"}</strong>{" "}
            {linkedFertilizer.estimated_fertilizer_cost_bdt != null
              ? (lang === "bn"
                  ? `${linkedFertilizer.estimated_fertilizer_cost_bdt.toLocaleString()} টাকা সারের খরচ হিসেবে যোগ হয়েছে।`
                  : `BDT ${linkedFertilizer.estimated_fertilizer_cost_bdt.toLocaleString()} added once under fertilizer expenses.`)
              : (lang === "bn" ? "সারের পরিমাণ যুক্ত হয়েছে (দাম দেওয়া হয়নি)।" : "Fertilizer quantities linked (unit prices left blank).")}
          </div>
        )}
        <div className="grid-3">
          <div><label>{lang === "bn" ? "মোট জমি" : "Farm Land Area"}</label><input type="number" min="0.1" step="0.5" value={landArea} onChange={(e) => setLandArea(+e.target.value)} /></div>
          <div>
            <label>{lang === "bn" ? "জমির একক" : "Area Unit"}</label>
            <select value={landUnit} onChange={(e) => setLandUnit(e.target.value as any)}>
              <option value="decimal">{lang === "bn" ? "শতাংশ (ডেসিম্যাল)" : "Decimal"}</option>
              <option value="bigha">{lang === "bn" ? "বিঘা (৩৩ শতাংশ)" : "Bigha (33 decimals)"}</option>
              <option value="acre">{lang === "bn" ? "একর (১০০ শতাংশ)" : "Acre (100 decimals)"}</option>
              <option value="hectare">{lang === "bn" ? "হেক্টর (২৪৭.১ শতাংশ)" : "Hectare (247.1 decimals)"}</option>
            </select>
          </div>
        </div>

        <h4 style={{ marginTop: "0.75rem" }}>{lang === "bn" ? "প্রতি ফসলের প্রত্যাশিত ফলন ও বিক্রয় মূল্য" : "Expected Harvest and Price by Crop"}</h4>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{lang === "bn" ? "ফসল" : "Crop"}</th>
                <th>{lang === "bn" ? "প্রত্যাশিত ফলন (কেজি/শতাংশ)" : "Expected Harvest (kg per decimal)"}</th>
                <th>{lang === "bn" ? "প্রত্যাশিত বিক্রয় দর (টাকা/কেজি)" : "Expected Price (BDT per kg)"}</th>
                <th>{lang === "bn" ? "নমুনা খরচের ছক ব্যবহার করবেন?" : "Use Sample Cost Template?"}</th>
              </tr>
            </thead>
            <tbody>
              {selectedCrops.map((cid) => {
                const meta = crops.find((c) => c.crop_id === cid);
                const cur = inputsByCrop[cid] || { yieldPerDec: "", price: "", useTemplate: false };
                return (
                  <tr key={cid}>
                    <td><strong>{meta ? (lang === "bn" ? meta.crop_name_bn : meta.standard_crop_name) : cid}</strong></td>
                    <td><input type="number" placeholder={lang === "bn" ? "ঐচ্ছিক" : "Optional"} value={cur.yieldPerDec} onChange={(e) => setInputsByCrop((p) => ({ ...p, [cid]: { ...cur, yieldPerDec: e.target.value } }))} /></td>
                    <td><input type="number" placeholder={lang === "bn" ? "ঐচ্ছিক" : "Optional"} value={cur.price} onChange={(e) => setInputsByCrop((p) => ({ ...p, [cid]: { ...cur, price: e.target.value } }))} /></td>
                    <td>
                      <input type="checkbox" checked={cur.useTemplate} onChange={(e) => setInputsByCrop((p) => ({ ...p, [cid]: { ...cur, useTemplate: e.target.checked } }))} style={{ width: 18, minHeight: 18 }} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="pill-row" style={{ marginTop: "0.75rem" }}>
          <button className="btn btn-primary" onClick={runCompare}>
            {lang === "bn" ? "ফসলের লাভ ও খরচের তুলনা দেখুন" : "Compare Crop Profit Scenarios"}
          </button>
        </div>
        {err && <div className="banner-danger">{err}</div>}
      </div>

      {result && (
        <div className="card">
          <h3>{lang === "bn" ? `তুলনামূলক ফলাফল (${result.area_decimal} শতাংশ)` : `Comparison Summary (${result.area_decimal} decimals)`}</h3>
          {(result.comparisons || []).map((cmp: any) => (
            <div key={cmp.crop_id} className="card">
              <h4>
                {lang === "bn" ? (cmp.crop_name_bn || cmp.crop_name) : cmp.crop_name} —{" "}
                <span className={`badge ${cmp.status === "COMPUTED_WITH_EXPLICIT_ASSUMPTIONS" ? "badge-ok" : "badge-warn"}`}>
                  {lang === "bn" ? (cmp.display_message_bn || cmp.display_message) : cmp.display_message}
                </span>
              </h4>
              {cmp.scenarios?.length > 0 ? (
                <>
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>{lang === "bn" ? "পরিস্থিতি" : "Season Outlook"}</th>
                          <th>{lang === "bn" ? "মোট খরচ (টাকা)" : "Total Cost (BDT)"}</th>
                          <th>{lang === "bn" ? "আনুমানিক ফলন (কেজি)" : "Expected Harvest (kg)"}</th>
                          <th>{lang === "bn" ? "দর (টাকা/কেজি)" : "Price (BDT/kg)"}</th>
                          <th>{lang === "bn" ? "মোট বিক্রয়" : "Total Sales"}</th>
                          <th>{lang === "bn" ? "নিট লাভ" : "Net Profit"}</th>
                          <th>{lang === "bn" ? "খরচ ওঠার দর" : "Cost Recovery Price"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cmp.scenarios.map((s: any) => (
                          <tr key={s.scenario_label}>
                            <td><strong>{lang === "bn" ? (s.scenario_label_bn || s.scenario_label) : s.scenario_label}</strong></td>
                            <td>{s.total_cost_bdt.toLocaleString()}</td>
                            <td>{s.estimated_production_kg.toLocaleString()}</td>
                            <td>{s.expected_selling_price_bdt_per_kg}</td>
                            <td>{s.gross_revenue_bdt.toLocaleString()}</td>
                            <td><strong>{s.net_return_bdt.toLocaleString()}</strong></td>
                            <td>{lang === "bn" ? `${s.break_even_selling_price_bdt_per_kg} টাকা/কেজি` : `BDT ${s.break_even_selling_price_bdt_per_kg}/kg`}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p style={{ fontSize: "0.82rem", marginTop: "0.4rem" }}>
                    <strong>{lang === "bn" ? "প্রধান খরচের খাত:" : "Biggest Cost Areas:"}</strong>{" "}
                    {(cmp.explanation?.top_cost_drivers || [])
                      .map((d: any) => `${lang === "bn" ? (d.category_bn || d.category) : d.category} (${d.share_pct}%)`)
                      .join(", ")}{" "}
                    | <strong>{lang === "bn" ? "পরিবর্তনশীলতা:" : "Sensitivity:"}</strong>{" "}
                    {lang === "bn" ? (cmp.explanation?.risk_summary_bn || cmp.explanation?.risk_summary) : cmp.explanation?.risk_summary}
                  </p>
                  {cmp.fertilizer_integration && (
                    <div style={{ fontSize: "0.8rem", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 6, padding: "0.45rem 0.6rem", marginTop: "0.35rem" }}>
                      <strong>{lang === "bn" ? (cmp.fertilizer_integration.pathway_label_bn || "যুক্ত সারের খরচ") : (cmp.fertilizer_integration.pathway_label || "Linked Fertilizer Plan")}:</strong>{" "}
                      {lang === "bn"
                        ? `সক্রিয় সারের খরচ = ${cmp.fertilizer_integration.active_cost_included_once_bdt?.toLocaleString()} টাকা (${cmp.fertilizer_integration.price_source_bn}) | সারের দাম +${cmp.fertilizer_integration.hypothetical_fertilizer_price_sensitivity?.shock_pct}% বাড়লে মোট খরচ = ${cmp.fertilizer_integration.hypothetical_fertilizer_price_sensitivity?.total_cost_at_plus_shock_bdt?.toLocaleString()} টাকা`
                        : `Included Cost = BDT ${cmp.fertilizer_integration.active_cost_included_once_bdt?.toLocaleString()} (${cmp.fertilizer_integration.price_source}) | With +${cmp.fertilizer_integration.hypothetical_fertilizer_price_sensitivity?.shock_pct}% fertilizer price rise, total cost = BDT ${cmp.fertilizer_integration.hypothetical_fertilizer_price_sensitivity?.total_cost_at_plus_shock_bdt?.toLocaleString()}`}
                    </div>
                  )}
                </>
              ) : (
                <p style={{ fontSize: "0.84rem" }}>
                  {lang === "bn" ? "বাকি তথ্য:" : "Missing details:"}{" "}
                  {(lang === "bn" ? (cmp.explanation?.missing_inputs_bn || cmp.explanation?.missing_inputs || []) : (cmp.explanation?.missing_inputs || [])).join(", ")}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Screen 18: Farm Loan Check
export const MicrocreditLenderScreen: React.FC<{
  lang: Lang;
  adminUnitId: string;
  season: string;
  cropId: string;
  linkedFertilizer?: any;
}> = ({ lang, adminUnitId, season, cropId, linkedFertilizer }) => {
  const [farmerName, setFarmerName] = useState("Karim Mia (Sample Farmer)");
  const [cost, setCost] = useState(14900);
  const [ownCap, setOwnCap] = useState(4000);
  const [reqLoan, setReqLoan] = useState(10900);
  const [expRev, setExpRev] = useState(25344);
  const [existingDebt, setExistingDebt] = useState(0);
  const [harvestMonth, setHarvestMonth] = useState(4);
  const [incomeMonth, setIncomeMonth] = useState(5);
  const [freq, setFreq] = useState<"harvest_bullet" | "monthly" | "bi_monthly" | "quarterly">("harvest_bullet");
  const [consent, setConsent] = useState(true);
  const [report, setReport] = useState<any>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (farmerName === "Karim Mia (Sample Farmer)" && lang === "bn") {
      setFarmerName("করিম মিয়া (নমুনা কৃষক)");
    } else if (farmerName === "করিম মিয়া (নমুনা কৃষক)" && lang === "en") {
      setFarmerName("Karim Mia (Sample Farmer)");
    }
  }, [lang]);

  const payload = {
    admin_unit_id: adminUnitId,
    crop_id: cropId,
    season,
    farmer_name: farmerName,
    total_estimated_cost_bdt: cost,
    farmer_own_capital_bdt: ownCap,
    requested_financing_amount_bdt: reqLoan,
    expected_gross_revenue_bdt: expRev,
    existing_debt_obligations_bdt: existingDebt,
    expected_harvest_period_month: harvestMonth,
    expected_income_period_month: incomeMonth,
    repayment_frequency: freq,
    consent_given: consent,
    fertilizer_expenditure_details: linkedFertilizer
      ? {
          pathway: linkedFertilizer.pathway,
          estimated_fertilizer_cost_bdt: linkedFertilizer.estimated_fertilizer_cost_bdt,
          unit_price_source: linkedFertilizer.price_source_label || linkedFertilizer.price_source,
          unit_price_source_bn: linkedFertilizer.price_source_label_bn || linkedFertilizer.price_source,
          source_derived_quantities: linkedFertilizer.fertilizer_products,
        }
      : null,
  };

  const runAssess = async () => {
    setErr("");
    try {
      const res = computeMicrocredit(payload);
      setReport(res);
    } catch (e: any) {
      setErr(e?.message || "Assessment failed");
    }
  };

  return (
    <div>
      <div className="card">
        <h2>{lang === "bn" ? "কৃষি ঋণ যোগ্যতা ও পরিশোধ সক্ষমতা যাচাই" : "Farm Loan and Repayment Readiness Check"}</h2>
        <div className="banner-danger">
          {lang === "bn"
            ? "এটি কেবল ঋণ কর্মকর্তার পর্যালোচনার জন্য সহায়ক হিসাব — এটি স্বয়ংক্রিয়ভাবে কোনো ঋণ মঞ্জুর বা বাতিল করে না।"
            : "This tool prepares a summary for human review only. It never automatically approves or rejects any loan."}
        </div>
        {linkedFertilizer && (
          <div className="banner-ok" style={{ marginBottom: "0.6rem" }}>
            <strong>{lang === "bn" ? "যুক্ত করা সারের খরচ:" : "Linked Fertilizer Breakdown:"}</strong>{" "}
            {linkedFertilizer.estimated_fertilizer_cost_bdt != null
              ? (lang === "bn"
                  ? `${linkedFertilizer.estimated_fertilizer_cost_bdt.toLocaleString()} টাকা আলাদাভাবে যুক্ত হয়েছে।`
                  : `BDT ${linkedFertilizer.estimated_fertilizer_cost_bdt.toLocaleString()} included cleanly without double counting.`)
              : (lang === "bn" ? "সারের পরিমাণ যুক্ত হয়েছে (দাম দেওয়া হয়নি)।" : "Fertilizer quantities attached without unit prices.")}
          </div>
        )}
        <div className="grid-3">
          <div><label>{lang === "bn" ? "কৃষকের নাম" : "Farmer Name"}</label><input value={farmerName} onChange={(e) => setFarmerName(e.target.value)} /></div>
          <div><label>{lang === "bn" ? "মোট আনুমানিক চাষের খরচ (টাকা)" : "Total Estimated Farm Cost (BDT)"}</label><input type="number" min="0" value={cost} onChange={(e) => setCost(+e.target.value)} /></div>
          <div><label>{lang === "bn" ? "কৃষকের নিজস্ব পুঁজি (টাকা)" : "Farmer Own Capital (BDT)"}</label><input type="number" min="0" value={ownCap} onChange={(e) => setOwnCap(+e.target.value)} /></div>
          <div><label>{lang === "bn" ? "আবেদিত ঋণের পরিমাণ (টাকা)" : "Requested Loan Amount (BDT)"}</label><input type="number" min="0" value={reqLoan} onChange={(e) => setReqLoan(+e.target.value)} /></div>
          <div><label>{lang === "bn" ? "প্রত্যাশিত মোট বিক্রয় আয় (টাকা)" : "Expected Total Crop Sales (BDT)"}</label><input type="number" min="0" value={expRev} onChange={(e) => setExpRev(+e.target.value)} /></div>
          <div><label>{lang === "bn" ? "চলমান পূর্বের ঋণ (টাকা)" : "Existing Other Debt (BDT)"}</label><input type="number" min="0" value={existingDebt} onChange={(e) => setExistingDebt(+e.target.value)} /></div>
          <div><label>{lang === "bn" ? "ফসল কাটার সম্ভাব্য মাস (১-১২)" : "Expected Harvest Month (1 to 12)"}</label><input type="number" min="1" max="12" value={harvestMonth} onChange={(e) => setHarvestMonth(+e.target.value)} /></div>
          <div><label>{lang === "bn" ? "ফসল বিক্রির টাকা পাওয়ার মাস (১-১২)" : "Expected Cash Income Month (1 to 12)"}</label><input type="number" min="1" max="12" value={incomeMonth} onChange={(e) => setIncomeMonth(+e.target.value)} /></div>
          <div>
            <label>{lang === "bn" ? "কিস্তি পরিশোধের ধরন" : "Repayment Schedule Type"}</label>
            <select value={freq} onChange={(e) => setFreq(e.target.value as any)}>
              <option value="harvest_bullet">{lang === "bn" ? "ফসল তোলার পর এককালীন পরিশোধ" : "Pay After Harvest (One Payment)"}</option>
              <option value="monthly">{lang === "bn" ? "মাসিক কিস্তি (ফসলের আগে চাপ যাচাই)" : "Monthly Installments"}</option>
              <option value="bi_monthly">{lang === "bn" ? "দুই মাস পরপর কিস্তি" : "Every Two Months"}</option>
              <option value="quarterly">{lang === "bn" ? "তিন মাস পরপর কিস্তি" : "Every Three Months"}</option>
            </select>
          </div>
        </div>

        <div className="pill-row" style={{ marginTop: "0.75rem", alignItems: "center" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: 0 }}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ width: 18, minHeight: 18 }} />
            {lang === "bn" ? "আর্থিক তথ্য পর্যালোচনায় কৃষকের সম্মতি আছে" : "Farmer Consent Provided for Financial Check"}
          </label>
          <button className="btn btn-primary" onClick={runAssess}>
            {lang === "bn" ? "ঋণ মূল্যায়ন সারসংক্ষেপ তৈরি করুন" : "Check Loan Readiness"}
          </button>
          <button className="btn btn-secondary" onClick={() => saveLoanSummary(payload)}>
            {lang === "bn" ? "মূল্যায়ন ফাইল ডাউনলোড" : "Download Loan Summary"}
          </button>
        </div>
        {err && <div className="banner-danger">{err}</div>}
      </div>

      {report && (
        <div className="card">
          <div className={report["11_financing_classification_for_human_review"]?.classification_code === "FINANCING_INFORMATION_SUFFICIENT" ? "banner-ok" : "banner-warn"}>
            <strong>{lang === "bn" ? "পর্যালোচনা ফলাফল:" : "Review Status:"}</strong>{" "}
            {lang === "bn" ? report["11_financing_classification_for_human_review"]?.classification_label_bn : report["11_financing_classification_for_human_review"]?.classification_label} —{" "}
            {lang === "bn"
              ? (report["11_financing_classification_for_human_review"]?.reasons_bn || []).join(" ")
              : (report["11_financing_classification_for_human_review"]?.reasons || []).join(" ")}
          </div>
          <div className="kpi-grid">
            <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? `${report["7_estimated_financing_requirement"]?.estimated_financing_requirement_bdt?.toLocaleString()} টাকা` : `BDT ${report["7_estimated_financing_requirement"]?.estimated_financing_requirement_bdt?.toLocaleString()}`}</div><div className="kpi-lbl">{lang === "bn" ? "আনুমানিক ঋণ প্রয়োজন" : "Estimated Funding Gap"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? `${report["6_requested_financing"]?.requested_financing_amount_bdt?.toLocaleString()} টাকা` : `BDT ${report["6_requested_financing"]?.requested_financing_amount_bdt?.toLocaleString()}`}</div><div className="kpi-lbl">{lang === "bn" ? "আবেদিত ঋণ" : "Requested Loan"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{report["9_repayment_capacity_indicators"]?.repayment_coverage_ratio != null ? (lang === "bn" ? `${report["9_repayment_capacity_indicators"].repayment_coverage_ratio} গুণ` : `${report["9_repayment_capacity_indicators"].repayment_coverage_ratio} times`) : (lang === "bn" ? "তথ্য অপর্যাপ্ত" : "Not enough info")}</div><div className="kpi-lbl">{lang === "bn" ? "পরিশোধ নিরাপত্তা মাত্রা" : "Repayment Safety Margin"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? report["10_environmental_and_market_risks"]?.flood_exposure_tier_bn : report["10_environmental_and_market_risks"]?.flood_exposure_tier}</div><div className="kpi-lbl">{lang === "bn" ? "বন্যা ঝুঁকির স্তর" : "Flood Exposure Level"}</div></div>
          </div>

          {report["4_estimated_production_costs"]?.fertilizer_cost_breakdown && (
            <div className="banner-ok" style={{ marginBottom: "0.6rem" }}>
              <strong>{lang === "bn" ? "সারের ব্যয় বিবরণ:" : "Fertilizer Cost Included:"}</strong>{" "}
              {report["4_estimated_production_costs"].fertilizer_cost_breakdown.estimated_fertilizer_cost_bdt != null
                ? (lang === "bn"
                    ? `${report["4_estimated_production_costs"].fertilizer_cost_breakdown.estimated_fertilizer_cost_bdt.toLocaleString()} টাকা (${report["4_estimated_production_costs"].fertilizer_cost_breakdown.unit_price_source_bn})`
                    : `BDT ${report["4_estimated_production_costs"].fertilizer_cost_breakdown.estimated_fertilizer_cost_bdt.toLocaleString()} (${report["4_estimated_production_costs"].fertilizer_cost_breakdown.unit_price_source})`)
                : (lang === "bn" ? "মূল্য দেওয়া হয়নি" : "Prices omitted")}
            </div>
          )}

          <h4>{lang === "bn" ? "মৌসুমভিত্তিক নগদ খরচ ও আয়ের সময়সূচি" : "Seasonal Cash Flow Timeline"}</h4>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{lang === "bn" ? "ধাপ" : "Stage"}</th>
                  <th>{lang === "bn" ? "মাস" : "Month"}</th>
                  <th>{lang === "bn" ? "নগদ খরচ (টাকা)" : "Cash Spent (BDT)"}</th>
                  <th>{lang === "bn" ? "বিক্রয় আয় (টাকা)" : "Cash Earned (BDT)"}</th>
                  <th>{lang === "bn" ? "বিবরণ" : "Notes"}</th>
                </tr>
              </thead>
              <tbody>
                {(report["8_seasonal_cash_flow_timeline"] || []).map((st: any) => (
                  <tr key={st.stage}>
                    <td><strong>{lang === "bn" ? (st.stage_bn || st.stage) : st.stage}</strong></td>
                    <td>{lang === "bn" ? `মাস ${st.month_offset}` : `Month ${st.month_offset}`}</td>
                    <td>{st.cash_outflow_bdt != null ? st.cash_outflow_bdt.toLocaleString() : "-"}</td>
                    <td>{st.cash_inflow_bdt != null ? st.cash_inflow_bdt.toLocaleString() : (lang === "bn" ? "এখনো আয় নেই" : "No harvest yet")}</td>
                    <td style={{ fontSize: "0.82rem" }}>{lang === "bn" ? (st.note_bn || st.note) : st.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
