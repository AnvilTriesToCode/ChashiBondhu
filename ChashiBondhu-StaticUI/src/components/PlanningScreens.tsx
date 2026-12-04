import React, { useState } from "react";
import { AnalyticalReportType, saveAnalyticalReport } from "../data/downloads";
import { computeFarmBudget, computeMcda, computeScenarios, getIntegratedRec } from "../data/sampleData";
import { Lang, TRANSLATIONS } from "../i18n/translations";

const COST_ITEMS: Array<{ key: string; en: string; bn: string }> = [
  { key: "land_preparation", en: "Land Preparation", bn: "জমি তৈরি" },
  { key: "seeds", en: "Seeds", bn: "বীজ ক্রয়" },
  { key: "seedlings", en: "Seedlings", bn: "চারা ক্রয়" },
  { key: "fertilizer", en: "Fertilizer", bn: "সার" },
  { key: "irrigation", en: "Irrigation & Water", bn: "সেচ খরচ" },
  { key: "pesticides_protection", en: "Crop Protection", bn: "কীটনাশক ও সুরক্ষা" },
  { key: "labour", en: "Farm Labour", bn: "শ্রমিক মজুরি" },
  { key: "machinery", en: "Farm Machinery", bn: "যন্ত্রপাতি ভাড়া" },
  { key: "harvesting", en: "Harvesting", bn: "ফসল কাটা" },
  { key: "transport", en: "Transport", bn: "পরিবহন" },
  { key: "other", en: "Other Expenses", bn: "অন্যান্য খরচ" },
];

const ReportBtn: React.FC<{
  lang: Lang;
  reportType: AnalyticalReportType;
  adminUnitId: string;
  season?: string;
  cropId?: string;
  economicAssumptions?: Record<string, unknown> | null;
}> = ({ lang, reportType, adminUnitId, season, cropId, economicAssumptions }) => (
  <div className="pill-row" style={{ marginTop: "0.5rem" }}>
    <button
      className="btn btn-primary"
      onClick={() => saveAnalyticalReport({ report_type: reportType, admin_unit_id: adminUnitId, season, crop_id: cropId, format: "summary", economic_assumptions: economicAssumptions })}
    >
      {TRANSLATIONS[lang].downloadPdf}
    </button>
    <button
      className="btn btn-secondary"
      onClick={() => saveAnalyticalReport({ report_type: reportType, admin_unit_id: adminUnitId, season, crop_id: cropId, format: "data", economic_assumptions: economicAssumptions })}
    >
      {TRANSLATIONS[lang].downloadJson}
    </button>
  </div>
);

// Screen 8: Farm Budget Calculator
export const FarmEconomicsScreen: React.FC<{ lang: Lang; adminUnitId: string; season: string; cropId: string; crops: any[] }> = ({
  lang,
  adminUnitId,
  season,
  cropId,
}) => {
  const [area, setArea] = useState(33);
  const [yieldPerDec, setYieldPerDec] = useState(24);
  const [saleablePct, setSaleablePct] = useState(95);
  const [price, setPrice] = useState(32);
  const [contrib, setContrib] = useState(4000);
  const [costs, setCosts] = useState<Record<string, number>>({
    land_preparation: 1200,
    seeds: 800,
    seedlings: 400,
    fertilizer: 2400,
    irrigation: 2200,
    pesticides_protection: 700,
    labour: 4500,
    machinery: 600,
    harvesting: 1400,
    transport: 500,
    other: 300,
  });
  const [result, setResult] = useState<any>(null);
  const [err, setErr] = useState("");

  const calculate = async () => {
    setErr("");
    try {
      const res = computeFarmBudget({
          crop_id: cropId,
          season,
          cultivated_area_decimal: area,
          expected_yield_kg_per_decimal: yieldPerDec,
          saleable_yield_pct: saleablePct,
          selling_price_bdt_per_kg: price,
          farmer_contribution_bdt: contrib,
          cost_items: costs,
        });
      setResult(res);
    } catch (e: any) {
      setErr(e?.message || "Calculation error");
    }
  };

  return (
    <div className="card">
      <h2>{TRANSLATIONS[lang].navEconomics}</h2>
      <div className="banner-warn">
        {lang === "bn"
          ? "এটি আপনার নিজস্ব আনুমানিক সংখ্যার ওপর ভিত্তি করে হিসাব। এটি বাস্তব মাঠে নিশ্চিত আয় বা ফলনের গ্যারান্টি নয়।"
          : "Estimates below are calculated only from the numbers you enter. They do not guarantee real harvest yields or farm profit."}
      </div>
      <div className="grid-3">
        <div><label>{lang === "bn" ? "আবাদি জমি (শতাংশ)" : "Farm Land Size (decimals)"}</label><input type="number" min="1" value={area} onChange={(e) => setArea(+e.target.value)} /></div>
        <div><label>{lang === "bn" ? "প্রত্যাশিত ফলন (কেজি / শতাংশ)" : "Expected Harvest (kg per decimal)"}</label><input type="number" min="0.1" step="0.5" value={yieldPerDec} onChange={(e) => setYieldPerDec(+e.target.value)} /></div>
        <div><label>{lang === "bn" ? "বিক্রয়যোগ্য অংশ (%)" : "Crop Sold After Losses (%)"}</label><input type="number" min="1" max="100" value={saleablePct} onChange={(e) => setSaleablePct(+e.target.value)} /></div>
        <div><label>{lang === "bn" ? "বিক্রয় মূল্য (টাকা / কেজি)" : "Selling Price (BDT per kg)"}</label><input type="number" min="0.1" step="0.5" value={price} onChange={(e) => setPrice(+e.target.value)} /></div>
        <div><label>{lang === "bn" ? "কৃষকের নিজস্ব পুঁজি (টাকা)" : "Farmer Own Funds (BDT)"}</label><input type="number" min="0" step="100" value={contrib} onChange={(e) => setContrib(+e.target.value)} /></div>
      </div>

      <h4 style={{ marginTop: "0.75rem" }}>{lang === "bn" ? "১১টি খাতের চাষের খরচ (টাকা)" : "11 Farming Cost Items (BDT)"}</h4>
      <div className="grid-3">
        {COST_ITEMS.map((item) => (
          <div key={item.key}>
            <label>{lang === "bn" ? item.bn : item.en}</label>
            <input type="number" min="0" value={costs[item.key] ?? 0} onChange={(e) => setCosts((p) => ({ ...p, [item.key]: Math.max(0, +e.target.value) }))} />
          </div>
        ))}
      </div>

      <div className="pill-row" style={{ marginTop: "0.75rem" }}>
        <button className="btn btn-primary" onClick={calculate}>
          {lang === "bn" ? "খরচ ও লাভ-লোকসানের হিসাব দেখুন" : "Calculate Farm Budget and Cost Recovery"}
        </button>
      </div>
      {err && <div className="banner-danger">{err}</div>}

      {result && (
        <div>
          <div className="kpi-grid">
            <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? `${result.base_summary.total_cost_bdt.toLocaleString()} টাকা` : `BDT ${result.base_summary.total_cost_bdt.toLocaleString()}`}</div><div className="kpi-lbl">{lang === "bn" ? "মোট উৎপাদন খরচ" : "Total Growing Cost"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? `${result.base_summary.gross_revenue_bdt.toLocaleString()} টাকা` : `BDT ${result.base_summary.gross_revenue_bdt.toLocaleString()}`}</div><div className="kpi-lbl">{lang === "bn" ? "মোট বিক্রয় আয়" : "Total Expected Sales"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? `${result.base_summary.net_return_bdt.toLocaleString()} টাকা` : `BDT ${result.base_summary.net_return_bdt.toLocaleString()}`}</div><div className="kpi-lbl">{lang === "bn" ? `নিট লাভ (${result.base_summary.net_return_per_decimal_bdt} টাকা/শতাংশ)` : `Net Profit (BDT ${result.base_summary.net_return_per_decimal_bdt} per decimal)`}</div></div>
            <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? `${result.base_summary.break_even_price_bdt_per_kg} টাকা` : `BDT ${result.base_summary.break_even_price_bdt_per_kg}`}</div><div className="kpi-lbl">{lang === "bn" ? "খরচ ওঠার সর্বনিম্ন দর (/কেজি)" : "Minimum Price to Recover Costs (per kg)"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{result.base_summary.break_even_yield_kg} {lang === "bn" ? "কেজি" : "kg"}</div><div className="kpi-lbl">{lang === "bn" ? "খরচ ওঠার ন্যূনতম ফলন" : "Minimum Harvest to Recover Costs"}</div></div>
            <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? `${result.financing_gap_bdt.toLocaleString()} টাকা` : `BDT ${result.financing_gap_bdt.toLocaleString()}`}</div><div className="kpi-lbl">{lang === "bn" ? "অতিরিক্ত পুঁজি প্রয়োজন" : "Additional Funds Needed"}</div></div>
          </div>
          <ReportBtn
            lang={lang}
            reportType="farm_economics"
            adminUnitId={adminUnitId}
            season={season}
            cropId={cropId}
            economicAssumptions={{ cultivated_area_decimal: area, expected_yield_kg_per_decimal: yieldPerDec, selling_price_bdt_per_kg: price, cost_items: costs, farmer_contribution_bdt: contrib }}
          />
        </div>
      )}
    </div>
  );
};

// Screen 9: Risk & Income Test
export const ScenarioSimulatorScreen: React.FC<{ lang: Lang; adminUnitId: string; season: string; cropId: string }> = ({
  lang,
  adminUnitId,
  season,
  cropId,
}) => {
  const [lowFloodLoss, setLowFloodLoss] = useState(12);
  const [lowPriceDrop, setLowPriceDrop] = useState(-15);
  const [lowFertSpike, setLowFertSpike] = useState(15);
  const [originTag, setOriginTag] = useState<"IN_SILICO_COMPUTATION" | "SYNTHETIC_SCENARIO">("IN_SILICO_COMPUTATION");
  const [sim, setSim] = useState<any>(null);

  const runSim = async () => {
    const res = computeScenarios({
        crop_id: cropId,
        season,
        admin_unit_id: adminUnitId,
        cultivated_area_decimal: 33,
        expected_yield_kg_per_decimal: 24,
        selling_price_bdt_per_kg: 32,
        cost_items: { land_preparation: 1200, seeds: 800, fertilizer: 2600, irrigation: 2000, labour: 4500, harvesting: 1400, transport: 600 },
        farmer_contribution_bdt: 4000,
        low_assumptions: { flood_loss_pct: lowFloodLoss, price_variation_pct: lowPriceDrop, fertilizer_cost_variation_pct: lowFertSpike },
        data_origin: originTag,
      });
    setSim(res);
  };

  return (
    <div className="card">
      <h2>{TRANSLATIONS[lang].navScenarios}</h2>
      <div className="pill-row">
        <span className="badge badge-info">
          {originTag === "IN_SILICO_COMPUTATION"
            ? (lang === "bn" ? "সাধারণ নমুনা হিসাব" : "Standard Sample Calculation")
            : (lang === "bn" ? "ঝুঁকি পরীক্ষা নমুনা" : "Stress Test Example")}
        </span>
        <select style={{ maxWidth: 280 }} value={originTag} onChange={(e) => setOriginTag(e.target.value as any)}>
          <option value="IN_SILICO_COMPUTATION">{lang === "bn" ? "সাধারণ নমুনা হিসাব" : "Standard Sample Calculation"}</option>
          <option value="SYNTHETIC_SCENARIO">{lang === "bn" ? "কঠিন পরিস্থিতি পরীক্ষা" : "Heavy Stress Test Example"}</option>
        </select>
      </div>
      <div className="grid-3">
        <div><label>{lang === "bn" ? "খারাপ মৌসুমে ফসলের ক্ষতি (%)" : "Crop Loss in Tough Season (%)"}</label><input type="number" min="0" max="80" value={lowFloodLoss} onChange={(e) => setLowFloodLoss(+e.target.value)} /></div>
        <div><label>{lang === "bn" ? "বাজার দরের পরিবর্তন (%)" : "Market Price Change (%)"}</label><input type="number" min="-60" max="20" value={lowPriceDrop} onChange={(e) => setLowPriceDrop(+e.target.value)} /></div>
        <div><label>{lang === "bn" ? "সারের দাম বৃদ্ধি (%)" : "Fertilizer Price Increase (%)"}</label><input type="number" min="-20" max="80" value={lowFertSpike} onChange={(e) => setLowFertSpike(+e.target.value)} /></div>
      </div>
      <div className="pill-row" style={{ marginTop: "0.75rem" }}>
        <button className="btn btn-primary" onClick={runSim}>
          {lang === "bn" ? "তিন পরিস্থিতিতে আয় পরীক্ষা করুন" : "Compare Tough, Normal, and Good Seasons"}
        </button>
      </div>
      {sim && (
        <div>
          <div className={sim.financial_classification.includes("Manageable") ? "banner-ok" : "banner-warn"}>
            <strong>{lang === "bn" ? "মূল্যায়ন:" : "Result:"}</strong>{" "}
            {lang === "bn" ? sim.financial_classification_bn : sim.financial_classification} —{" "}
            {lang === "bn" ? (sim.classification_reasons_bn || []).join(" ") : (sim.classification_reasons || []).join(" ")}
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{lang === "bn" ? "পরিস্থিতি" : "Season Outlook"}</th>
                  <th>{lang === "bn" ? "মোট খরচ" : "Total Cost"}</th>
                  <th>{lang === "bn" ? "বিক্রয়যোগ্য ফলন" : "Harvest Sold"}</th>
                  <th>{lang === "bn" ? "মোট বিক্রয়" : "Total Sales"}</th>
                  <th>{lang === "bn" ? "নিট লাভ" : "Net Profit"}</th>
                  <th>{lang === "bn" ? "খরচ ওঠার দর" : "Cost Recovery Price"}</th>
                  <th>{lang === "bn" ? "হাতে থাকা নগদ" : "Cash After Core Costs"}</th>
                  <th>{lang === "bn" ? "পরিশোধ সক্ষমতা" : "Safety Margin"}</th>
                </tr>
              </thead>
              <tbody>
                {sim.scenarios.map((s: any) => (
                  <tr key={s.scenario_name}>
                    <td><strong>{lang === "bn" ? (s.scenario_name_bn || s.scenario_name) : s.scenario_name}</strong></td>
                    <td>{s.total_cost_bdt.toLocaleString()}</td>
                    <td>{s.effective_saleable_yield_kg} {lang === "bn" ? "কেজি" : "kg"}</td>
                    <td>{s.gross_revenue_bdt.toLocaleString()}</td>
                    <td><strong>{s.net_return_bdt.toLocaleString()}</strong></td>
                    <td>{s.break_even_price_bdt_per_kg}</td>
                    <td>{s.repayment_available_cash_bdt.toLocaleString()}</td>
                    <td>{lang === "bn" ? `${s.dscr} গুণ` : `${s.dscr} times`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ReportBtn lang={lang} reportType="scenario_comparison" adminUnitId={adminUnitId} season={season} cropId={cropId} />
        </div>
      )}
    </div>
  );
};

// Screen 10: Best Crop Ranking
export const CropOptimizationScreen: React.FC<{ lang: Lang; adminUnitId: string; season: string }> = ({ lang, adminUnitId, season }) => {
  const [suitW, setSuitW] = useState(0.25);
  const [floodW, setFloodW] = useState(0.18);
  const [mktW, setMktW] = useState(0.05);
  const [mcda, setMcda] = useState<any>(null);

  const runOpt = async () => {
    const res = computeMcda({
        admin_unit_id: adminUnitId,
        season,
        custom_weights: { crop_suitability_score: suitW, flood_safety_score: floodW, market_price_availability_score: mktW },
      });
    setMcda(res);
  };

  return (
    <div className="card">
      <h2>{TRANSLATIONS[lang].navOptimization}</h2>
      <div className="grid-3">
        <div><label>{lang === "bn" ? `মাটি ও ফসল মানানসই গুরুত্ব (${suitW})` : `Crop Fit Priority (${suitW})`}</label><input type="number" step="0.05" min="0" max="1" value={suitW} onChange={(e) => setSuitW(+e.target.value)} /></div>
        <div><label>{lang === "bn" ? `বন্যা নিরাপত্তার গুরুত্ব (${floodW})` : `Flood Safety Priority (${floodW})`}</label><input type="number" step="0.05" min="0" max="1" value={floodW} onChange={(e) => setFloodW(+e.target.value)} /></div>
        <div><label>{lang === "bn" ? `বাজার সুবিধার গুরুত্ব (${mktW})` : `Market Access Priority (${mktW})`}</label><input type="number" step="0.05" min="0" max="1" value={mktW} onChange={(e) => setMktW(+e.target.value)} /></div>
      </div>
      <div className="pill-row" style={{ marginTop: "0.75rem" }}>
        <button className="btn btn-primary" onClick={runOpt}>
          {lang === "bn" ? "সেরা ফসলের তালিকা তৈরি করুন" : "Rank Best Matching Crops"}
        </button>
      </div>
      {mcda && (
        <div>
          <div className={mcda.defensible_ranking_possible ? "banner-ok" : "banner-danger"}>
            <strong>{lang === "bn" ? mcda.status_flag_bn : mcda.status_flag}</strong> |{" "}
            {lang === "bn" ? `উপযোগী: ${mcda.eligible_count}টি` : `Matched: ${mcda.eligible_count}`} |{" "}
            {lang === "bn" ? `ভিন্ন মৌসুম: ${mcda.blocked_count}টি` : `Off Season: ${mcda.blocked_count}`} |{" "}
            {lang === "bn" ? mcda.sensitivity_analysis?.note_bn : mcda.sensitivity_analysis?.note}
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{lang === "bn" ? "ক্রম" : "Rank"}</th>
                  <th>{lang === "bn" ? "ফসল" : "Crop"}</th>
                  <th>{lang === "bn" ? "অবস্থা" : "Match Status"}</th>
                  <th>{lang === "bn" ? "রোপণযোগ্য?" : "Season Match"}</th>
                  <th>{lang === "bn" ? "শীর্ষ পছন্দ" : "Top Pick"}</th>
                  <th>{lang === "bn" ? "বন্যা নিরাপত্তা" : "Flood Safety"}</th>
                  <th>{lang === "bn" ? "সামগ্রিক স্কোর" : "Overall Score"}</th>
                  <th>{lang === "bn" ? "মন্তব্য" : "Notes"}</th>
                </tr>
              </thead>
              <tbody>
                {mcda.ranked_candidates.slice(0, 12).map((c: any, idx: number) => (
                  <tr key={c.crop_season_id}>
                    <td>{c.eligible ? idx + 1 : "-"}</td>
                    <td><strong>{lang === "bn" ? c.crop_name_bn : c.crop_name_en}</strong> <small>({lang === "bn" ? (c.crop_variant_bn || c.crop_variant) : c.crop_variant})</small></td>
                    <td>{lang === "bn" ? (c.suitability_label_bn || c.suitability_status) : (c.suitability_label || c.suitability_status)}</td>
                    <td>{c.eligible ? (lang === "bn" ? "হ্যাঁ" : "Yes") : (lang === "bn" ? "না" : "No")}</td>
                    <td>{c.pareto_optimal ? (lang === "bn" ? "সেরা পছন্দ" : "Top Pick") : "-"}</td>
                    <td>{c.criteria_scores.flood_safety_score}</td>
                    <td><strong>{c.weighted_mcda_score}</strong></td>
                    <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (c.hard_constraint_reason_bn || c.hard_constraint_reason) : c.hard_constraint_reason}</td>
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

// Screen 11: Crop Summary Advice
export const IntegratedRecommendationScreen: React.FC<{ lang: Lang; adminUnitId: string; gridId: string | null; season: string }> = ({
  lang,
  adminUnitId,
  gridId,
  season,
}) => {
  const [rec, setRec] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = getIntegratedRec({
          admin_unit_id: adminUnitId,
          grid_id: gridId || undefined,
          season,
          cultivated_area_decimal: 33,
          economic_assumptions: { expected_yield_kg_per_decimal: 24, selling_price_bdt_per_kg: 32 },
        });
      setRec(res);
    } finally {
      setLoading(false);
    }
  };

  const whyOther = lang === "bn" ? (rec?.["15_explanation_why_alternatives_lower_bn"] || rec?.["15_explanation_why_alternatives_lower"] || []) : (rec?.["15_explanation_why_alternatives_lower"] || []);

  return (
    <div className="card">
      <h2>{TRANSLATIONS[lang].navIntegrated}</h2>
      <div className="pill-row">
        <button className="btn btn-primary" disabled={loading} onClick={generate}>
          {loading ? (lang === "bn" ? "হিসাব হচ্ছে..." : "Preparing...") : (lang === "bn" ? "সমন্বিত ফসল পরামর্শ দেখুন" : "Show Complete Sample Recommendation")}
        </button>
      </div>
      {rec && (
        <div>
          <div className="banner-ok">
            <strong>{lang === "bn" ? rec.status_bn : rec.status}</strong> |{" "}
            {lang === "bn" ? rec.agronomic_validation_status_bn : rec.agronomic_validation_status} |{" "}
            {lang === "bn" ? "শীর্ষ ফসল:" : "Top Sample Crop:"}{" "}
            <strong>{lang === "bn" ? (rec["1_recommended_options"]?.top_crop?.crop_name_bn || "তথ্য অপর্যাপ্ত") : (rec["1_recommended_options"]?.top_crop?.crop_name_en || "Not enough sample data")}</strong>
          </div>
          <p>
            <strong>{lang === "bn" ? "কেন এটি সেরা:" : "Why This Crop Ranked Highest:"}</strong>{" "}
            {lang === "bn" ? (rec["14_explanation_why_generated_bn"] || rec["14_explanation_why_generated"]) : rec["14_explanation_why_generated"]}
          </p>
          <p><strong>{lang === "bn" ? "অন্য ফসল কেন পেছনে:" : "Why Other Crops Ranked Lower:"}</strong></p>
          <ul style={{ fontSize: "0.86rem" }}>
            {whyOther.map((x: string, i: number) => <li key={i}>{x}</li>)}
          </ul>
          <p>
            <strong>{lang === "bn" ? "আনুমানিক নিট আয়:" : "Expected Net Return:"}</strong>{" "}
            {lang === "bn" ? `${rec["10_expected_net_return"]?.toLocaleString() ?? "তথ্য নেই"} টাকা` : `BDT ${rec["10_expected_net_return"]?.toLocaleString() ?? "Not recorded"}`} |{" "}
            <strong>{lang === "bn" ? "খরচ ওঠার সর্বনিম্ন দর:" : "Minimum Price to Recover Costs:"}</strong>{" "}
            {lang === "bn" ? `${rec["11_break_even_conditions"]?.break_even_price_bdt_per_kg ?? "তথ্য নেই"} টাকা/কেজি` : `BDT ${rec["11_break_even_conditions"]?.break_even_price_bdt_per_kg ?? "Not recorded"} per kg`}
          </p>
          <ReportBtn lang={lang} reportType="integrated_recommendation" adminUnitId={adminUnitId} season={season} />
        </div>
      )}
    </div>
  );
};

// Screen 12: Data Notes & Limits
export const QualityMethodologyScreen: React.FC<{ lang: Lang; limitations: any[]; configs: any }> = ({ lang, limitations, configs }) => (
  <div className="card">
    <h2>{TRANSLATIONS[lang].navQuality}</h2>
    <div className="banner-warn">
      {lang === "bn"
        ? "তথ্যের সকল সীমাবদ্ধতা ও সতর্কতা পুরো প্রদর্শনী অ্যাপ্লিকেশন জুড়ে স্পষ্টভাবে দেখানো হয়েছে।"
        : "All data boundaries and sample limits are openly shown across every page and calculation."}
    </div>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{lang === "bn" ? "ক্রমিক" : "Item"}</th>
            <th>{lang === "bn" ? "তথ্যের উৎস" : "Data Source"}</th>
            <th>{lang === "bn" ? "গুরুত্ব" : "Level"}</th>
            <th>{lang === "bn" ? "আওতা" : "Scope"}</th>
            <th>{lang === "bn" ? "বিস্তারিত সতর্কতা" : "Explanation for Users"}</th>
          </tr>
        </thead>
        <tbody>
          {(limitations || []).map((l: any, idx: number) => (
            <tr key={l.limitation_id}>
              <td><strong>{lang === "bn" ? `বিজ্ঞপ্তি ${idx + 1}` : `Note ${idx + 1}`}</strong></td>
              <td>{lang === "bn" ? (l.dataset_name_bn || l.dataset_name) : l.dataset_name}</td>
              <td><span className="badge badge-warn">{lang === "bn" ? (l.severity_bn || l.severity) : l.severity}</span></td>
              <td style={{ fontSize: "0.82rem" }}>{lang === "bn" ? (l.affected_record_count_bn || l.affected_record_count) : l.affected_record_count}</td>
              <td style={{ fontSize: "0.84rem" }}>{lang === "bn" ? l.user_facing_warning_bn : l.user_facing_warning_en}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {configs?.mcda_configuration && (
      <div style={{ marginTop: "1rem" }}>
        <h4>{lang === "bn" ? "ফসল মূল্যায়ন মানদণ্ড (সংস্করণ ৩.০)" : `Crop Scoring Method (${configs.mcda_configuration.version})`}</h4>
        <p style={{ fontSize: "0.85rem" }}>{lang === "bn" ? (configs.mcda_configuration.rationale_bn || configs.mcda_configuration.rationale) : configs.mcda_configuration.rationale}</p>
      </div>
    )}
  </div>
);

// Screen 13: Past Calculations
export const RunHistoryScreen: React.FC<{ lang: Lang; runs: any[] }> = ({ lang, runs }) => (
  <div className="card">
    <h2 style={{ marginTop: 0 }}>{TRANSLATIONS[lang].navRuns}</h2>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{lang === "bn" ? "ক্রম" : "Entry"}</th>
            <th>{lang === "bn" ? "বিভাগ" : "Tool Used"}</th>
            <th>{lang === "bn" ? "উৎস" : "Sample Type"}</th>
            <th>{lang === "bn" ? "এলাকা" : "Area"}</th>
            <th>{lang === "bn" ? "অবস্থা" : "Status"}</th>
            <th>{lang === "bn" ? "তারিখ ও সময়" : "Saved Time"}</th>
          </tr>
        </thead>
        <tbody>
          {(runs || []).map((r: any) => (
            <tr key={r.entry_no}>
              <td>#{r.entry_no}</td>
              <td>{lang === "bn" ? (r.module_name_bn || r.module_name) : r.module_name}</td>
              <td><span className="badge badge-info">{lang === "bn" ? (r.data_origin_bn || r.data_origin) : r.data_origin}</span></td>
              <td>{lang === "bn" ? (r.admin_unit_bn || r.admin_unit_id) : r.admin_unit_id} {r.grid_id ? `/ ${lang === "bn" ? (r.grid_id_bn || r.grid_id) : r.grid_id}` : ""}</td>
              <td>{lang === "bn" ? (r.data_quality_status_bn || r.data_quality_status) : r.data_quality_status}</td>
              <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (r.created_at_bn || r.created_at) : r.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// Screen 14: About This App
export const AppInfoScreen: React.FC<{ lang: Lang; info: any }> = ({ lang, info }) => (
  <div className="card">
    <h2 style={{ marginTop: 0 }}>{TRANSLATIONS[lang].navAppInfo}</h2>
    <div className="table-wrap">
      <table>
        <tbody>
          <tr><td>{lang === "bn" ? "অ্যাপ্লিকেশন সংস্করণ" : "Application Edition"}</td><td><strong>{lang === "bn" ? info.application_version_bn : info.application_version}</strong></td></tr>
          <tr><td>{lang === "bn" ? "এলাকা" : "Coverage"}</td><td>{lang === "bn" ? info.coverage_bn : info.coverage}</td></tr>
          <tr><td>{lang === "bn" ? "মানচিত্র তথ্য" : "Map Geometries"}</td><td>{lang === "bn" ? info.map_source_bn : info.map_source}</td></tr>
          <tr><td>{lang === "bn" ? "ভাষা" : "Languages"}</td><td>{lang === "bn" ? info.languages_bn : info.languages}</td></tr>
          <tr><td>{lang === "bn" ? "তথ্য যাচাই অবস্থা" : "Data Status"}</td><td><span className="badge badge-warn">{lang === "bn" ? info.data_status_bn : info.data_status}</span></td></tr>
        </tbody>
      </table>
    </div>
    <p style={{ fontSize: "0.82rem", color: "#475569", marginTop: "0.75rem" }}>
      {lang === "bn" ? info.notice_bn : info.notice}
    </p>
  </div>
);
