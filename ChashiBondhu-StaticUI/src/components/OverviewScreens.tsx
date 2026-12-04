import React from "react";
import { AnalyticalReportType, saveAnalyticalReport } from "../data/downloads";
import { Lang, TRANSLATIONS } from "../i18n/translations";
import { TangailMap } from "./TangailMap";

const ReportBar: React.FC<{
  lang: Lang;
  reportType: AnalyticalReportType;
  adminUnitId: string;
  gridId?: string | null;
  season?: string;
  cropId?: string;
  economicAssumptions?: Record<string, unknown> | null;
}> = ({ lang, reportType, adminUnitId, gridId, season, cropId, economicAssumptions }) => {
  const t = TRANSLATIONS[lang];
  return (
    <div className="pill-row" style={{ marginTop: "0.5rem" }}>
      <button
        className="btn btn-primary"
        onClick={() => saveAnalyticalReport({ report_type: reportType, admin_unit_id: adminUnitId, grid_id: gridId, season, crop_id: cropId, format: "summary", economic_assumptions: economicAssumptions })}
      >
        {t.downloadPdf}
      </button>
      <button
        className="btn btn-secondary"
        onClick={() => saveAnalyticalReport({ report_type: reportType, admin_unit_id: adminUnitId, grid_id: gridId, season, crop_id: cropId, format: "data", economic_assumptions: economicAssumptions })}
      >
        {t.downloadJson}
      </button>
    </div>
  );
};

// Screen 1: Overview Dashboard
export const DashboardScreen: React.FC<{ lang: Lang; dash: any; onNavigate: (tab: string) => void }> = ({ lang, dash, onNavigate }) => {
  if (!dash) return <div className="card">{TRANSLATIONS[lang].loading}</div>;
  const k = dash.kpis || {};
  return (
    <div>
      <div className="banner-warn">
        <strong>{lang === "bn" ? dash.agronomic_validation_status_bn : dash.agronomic_validation_status}</strong> |{" "}
        <strong>{lang === "bn" ? dash.preview_status_bn : dash.preview_status}</strong> — {TRANSLATIONS[lang].decisionNotice}
      </div>
      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-val">{k.upazila_count}</div><div className="kpi-lbl">{lang === "bn" ? "টাঙ্গাইলের উপজেলা" : "Tangail Subdistricts (Upazilas)"}</div></div>
        <div className="kpi-card"><div className="kpi-val">{k.sub_admin_count}</div><div className="kpi-lbl">{lang === "bn" ? "ইউনিয়ন ও পৌরসভা" : "Unions and Towns"}</div></div>
        <div className="kpi-card"><div className="kpi-val">{k.soil_grid_count?.toLocaleString()}</div><div className="kpi-lbl">{lang === "bn" ? "মাটির নমুনা এলাকা" : "Local Soil Map Areas"}</div></div>
        <div className="kpi-card"><div className="kpi-val">{k.crop_group_count}</div><div className="kpi-lbl">{lang === "bn" ? "প্রধান ফসল শ্রেণি" : "Standard Crop Groups"}</div></div>
        <div className="kpi-card"><div className="kpi-val">{k.dam_active_upazilas} / {k.upazila_count}</div><div className="kpi-lbl">{lang === "bn" ? "সক্রিয় বাজার দর উপজেলা" : "Active Market Subdistricts"}</div></div>
        <div className="kpi-card"><div className="kpi-val">{k.weather_rows?.toLocaleString()}</div><div className="kpi-lbl">{lang === "bn" ? "দৈনিক আবহাওয়ার নমুনা তথ্য" : "Daily Weather Records"}</div></div>
        <div className="kpi-card"><div className="kpi-val">{k.historical_flood_events} / {k.river_gauge_rows?.toLocaleString()}</div><div className="kpi-lbl">{lang === "bn" ? "পূর্বের বন্যা ঘটনা / নদী মাপ" : "Past Floods / River Gauges"}</div></div>
        <div className="kpi-card"><div className="kpi-val">{k.total_computational_runs}</div><div className="kpi-lbl">{lang === "bn" ? "সংরক্ষিত নমুনা হিসাব" : "Saved Preview Runs"}</div></div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>{lang === "bn" ? "সহজ পাতা নেভিগেশন" : "Quick Module Links"}</h3>
          <div className="pill-row">
            <button className="btn btn-primary" onClick={() => onNavigate("map")}>{TRANSLATIONS[lang].navMap}</button>
            <button className="btn btn-primary" onClick={() => onNavigate("suitability")}>{TRANSLATIONS[lang].navSuitability}</button>
            <button className="btn btn-secondary" onClick={() => onNavigate("optimization")}>{TRANSLATIONS[lang].navOptimization}</button>
            <button className="btn btn-primary" onClick={() => onNavigate("integrated")}>{TRANSLATIONS[lang].navIntegrated}</button>
            <button className="btn btn-primary" onClick={() => onNavigate("decision_support")}>{TRANSLATIONS[lang].navDecisionSupport}</button>
            <button className="btn btn-secondary" onClick={() => onNavigate("historical_stats")}>{TRANSLATIONS[lang].navHistoricalStats}</button>
            <button className="btn btn-secondary" onClick={() => onNavigate("economics_compare")}>{TRANSLATIONS[lang].navEconomicsComparison}</button>
            <button className="btn btn-primary" onClick={() => onNavigate("microcredit")}>{TRANSLATIONS[lang].navMicrocredit}</button>
          </div>
        </div>
        <div className="card">
          <h3>{lang === "bn" ? "জরুরি তথ্য-মান ও সতর্কতা" : "Important Data Notes and Limits"}</h3>
          <ul style={{ paddingLeft: "1.1rem", margin: 0, fontSize: "0.86rem" }}>
            {(dash.limitations || []).slice(0, 5).map((l: any) => (
              <li key={l.limitation_id}>
                <strong>{lang === "bn" ? (l.dataset_name_bn || l.dataset_name) : l.dataset_name}:</strong>{" "}
                {lang === "bn" ? l.user_facing_warning_bn : l.user_facing_warning_en}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// Screen 2: Interactive District Map
export const MapScreen: React.FC<{
  lang: Lang;
  layersData: any;
  selectedAdminId: string;
  onSelectAdminUnit: (aid: string, gid?: string) => void;
}> = ({ lang, layersData, selectedAdminId, onSelectAdminUnit }) => {
  if (!layersData) return <div className="card">{TRANSLATIONS[lang].loading}</div>;
  return (
    <div className="card">
      <h2>{TRANSLATIONS[lang].navMap}</h2>
      <p style={{ fontSize: "0.88rem", color: "#475569" }}>
        {lang === "bn" ? (layersData.geometry_disclaimer_bn || layersData.geometry_disclaimer) : layersData.geometry_disclaimer}
      </p>
      <TangailMap lang={lang} layersData={layersData} selectedAdminId={selectedAdminId} onSelectAdminUnit={onSelectAdminUnit} />
    </div>
  );
};

// Screen 3: Crop Suitability Explorer
export const CropSuitabilityScreen: React.FC<{
  lang: Lang;
  data: any;
  adminUnitId: string;
  season: string;
  cropId: string;
}> = ({ lang, data, adminUnitId, season, cropId }) => {
  if (!data) return <div className="card">{TRANSLATIONS[lang].loading}</div>;
  const missingList = lang === "bn" ? (data.missing_variables_bn || data.missing_variables || []) : (data.missing_variables || []);
  return (
    <div className="card">
      <h2>
        {TRANSLATIONS[lang].navSuitability} ({lang === "bn" ? data.season_label_bn : data.season_label})
      </h2>
      <div className="pill-row">
        <span className="badge badge-info">{lang === "bn" ? data.grid_id_bn : data.grid_id}</span>
        <span className="badge badge-warn">{lang === "bn" ? data.agronomic_validation_status_bn : data.agronomic_validation_status}</span>
        <span className="badge badge-ok">{lang === "bn" ? data.rule_version_bn : data.rule_version}</span>
      </div>
      {missingList.length > 0 && (
        <div className="banner-warn">
          <strong>{lang === "bn" ? "যে তথ্যগুলো অনুপস্থিত (অনুমান করা হয়নি)" : "Missing Local Measurements (Not Guessed)"}:</strong>{" "}
          {missingList.join(", ")}
        </div>
      )}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{lang === "bn" ? "ফসল" : "Crop"}</th>
              <th>{lang === "bn" ? "উপযোগিতার মান" : "Match Status"}</th>
              <th>{lang === "bn" ? "রোপণযোগ্য?" : "Season Match"}</th>
              <th>{lang === "bn" ? "স্কোর (১০০ মধ্যে)" : "Suitability Score"}</th>
              <th>{lang === "bn" ? "ব্যাখ্যা ও সীমাবদ্ধতা" : "Notes and Limits"}</th>
            </tr>
          </thead>
          <tbody>
            {(data.suitability_results || []).map((r: any) => (
              <tr key={r.crop_season_id}>
                <td>
                  <strong>{lang === "bn" ? r.crop_name_bn : r.crop_name_en}</strong>{" "}
                  <small>({lang === "bn" ? (r.crop_variant_bn || r.crop_variant) : r.crop_variant})</small>
                </td>
                <td>
                  <span className={`badge ${r.suitability_status === "Suitable" ? "badge-ok" : r.suitability_status === "Not recommended" ? "badge-bad" : "badge-warn"}`}>
                    {lang === "bn" ? (r.suitability_label_bn || r.suitability_status) : (r.suitability_label || r.suitability_status)}
                  </span>
                </td>
                <td>{r.eligible ? (lang === "bn" ? "হ্যাঁ" : "Yes") : (lang === "bn" ? "না" : "No")}</td>
                <td>{r.criteria_scores?.crop_suitability_score ?? (lang === "bn" ? "তথ্য নেই" : "Not available")}</td>
                <td style={{ fontSize: "0.82rem" }}>
                  {lang === "bn" ? (r.hard_constraint_reason_bn || r.hard_constraint_reason) : r.hard_constraint_reason}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ReportBar lang={lang} reportType="crop_suitability" adminUnitId={adminUnitId} gridId={data.grid_id} season={season} cropId={cropId} />
    </div>
  );
};

// Screen 4: Soil Profile
export const SoilIntelligenceScreen: React.FC<{
  lang: Lang;
  soil: any;
  gridSummary: any;
  adminUnitId: string;
  cropId: string;
  onSelectGrid: (gid: string) => void;
}> = ({ lang, soil, gridSummary, adminUnitId, cropId, onSelectGrid }) => {
  if (!soil) return <div className="card">{TRANSLATIONS[lang].loading}</div>;
  const orig = soil.original_attributes || {};
  const derived = soil.derived_indicators || {};
  const missingList = lang === "bn" ? (soil.missing_attributes_bn || soil.missing_attributes || []) : (soil.missing_attributes || []);
  return (
    <div>
      <div className="card">
        <h2>{TRANSLATIONS[lang].navSoil}: {lang === "bn" ? (soil.grid_id_bn || adminUnitId) : (soil.grid_id || adminUnitId)}</h2>
        <div className="banner-warn">
          <strong>{lang === "bn" ? "অবস্থা:" : "Note:"} {lang === "bn" ? soil.status_bn : soil.status}</strong> —{" "}
          {lang === "bn" ? soil.spatial_uncertainty?.farm_scale_warning_bn : soil.spatial_uncertainty?.farm_scale_warning}
        </div>
        <div className="grid-3">
          <div className="card">
            <h4>{lang === "bn" ? "১. এলাকার মাটির ধরন" : "1. Local Soil Features"}</h4>
            <p style={{ fontSize: "0.86rem" }}>
              {lang === "bn" ? "মাটির অম্লতা (পিএইচ):" : "Soil Acidity Balance (pH):"} <strong>{lang === "bn" ? orig.soil_ph_class_bn : orig.soil_ph_class} ({orig.soil_ph_midpoint ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")})</strong><br />
              {lang === "bn" ? "মাটির গঠন:" : "Soil Texture:"} <strong>{lang === "bn" ? orig.texture_class_bn : orig.texture_class}</strong><br />
              {lang === "bn" ? "পানি নিষ্কাশন:" : "Drainage:"} <strong>{lang === "bn" ? orig.drainage_class_bn : orig.drainage_class}</strong><br />
              {lang === "bn" ? "জমির উচ্চতা:" : "Land Type:"} <strong>{lang === "bn" ? orig.land_type_bn : orig.land_type}</strong><br />
              {lang === "bn" ? "আবাদি জমির অংশ:" : "Farm Soil Share:"} <strong>{orig.ag_soil_coverage_pct}%</strong>
            </p>
          </div>
          <div className="card">
            <h4>{lang === "bn" ? "২. তথ্যের পূর্ণতা ও ফসল যাচাই" : "2. Coverage and Crop Match"}</h4>
            <p style={{ fontSize: "0.86rem" }}>
              {lang === "bn" ? "তথ্যের পূর্ণতা:" : "Data Completeness:"} <strong>{derived.soil_completeness_pct}%</strong><br />
              {lang === "bn" ? "পর্যাপ্ত আবাদি জমি (৫০%+):" : "Adequate Farmland (50%+):"} <strong>{derived.agricultural_coverage_adequate ? (lang === "bn" ? "হ্যাঁ" : "Yes") : (lang === "bn" ? "না" : "No")}</strong><br />
              {lang === "bn" ? "সীমানা যাচাইকৃত:" : "Area Boundary Verified:"} <strong>{derived.admin_boundary_verified ? (lang === "bn" ? "হ্যাঁ" : "Yes") : (lang === "bn" ? "না" : "No")}</strong><br />
              {lang === "bn" ? "ফসলের সাথে মিল:" : "Crop Match:"} <strong>{lang === "bn" ? soil.crop_specific_compatibility?.status_bn : soil.crop_specific_compatibility?.status}</strong>
            </p>
          </div>
          <div className="card">
            <h4>{lang === "bn" ? "৩. অনুপস্থিত তথ্য (নিজস্ব পরীক্ষা দরকার)" : "3. Missing Lab Details"}</h4>
            <ul style={{ paddingLeft: "1rem", margin: 0, fontSize: "0.84rem" }}>
              {missingList.map((m: string, i: number) => <li key={i}>{m}</li>)}
            </ul>
          </div>
        </div>
        <ReportBar lang={lang} reportType="soil_intelligence" adminUnitId={adminUnitId} gridId={soil.grid_id} cropId={cropId} />
      </div>

      {gridSummary?.grids && (
        <div className="card">
          <h3>{lang === "bn" ? "এই এলাকার মাটির নমুনা বিন্দুসমূহ (ক্লিক করে দেখুন)" : "Soil Sample Points in This Area (Click a Row)"}</h3>
          <div className="table-wrap" style={{ maxHeight: 260, overflowY: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>{lang === "bn" ? "নমুনা বিন্দু" : "Sample Point"}</th>
                  <th>{lang === "bn" ? "ইউনিয়ন / এলাকা" : "Local Area"}</th>
                  <th>{lang === "bn" ? "আবাদি জমি (%)" : "Farmland Share"}</th>
                  <th>{lang === "bn" ? "মাটির পিএইচ" : "Soil pH"}</th>
                  <th>{lang === "bn" ? "জৈব সার অবস্থা" : "Organic Matter"}</th>
                  <th>{lang === "bn" ? "তথ্যের মান" : "Status"}</th>
                </tr>
              </thead>
              <tbody>
                {gridSummary.grids.slice(0, 60).map((g: any, idx: number) => (
                  <tr key={g.grid_id} style={{ cursor: "pointer" }} onClick={() => onSelectGrid(g.grid_id)}>
                    <td>{lang === "bn" ? `বিন্দু ${idx + 1}` : `Point ${idx + 1}`}</td>
                    <td>{lang === "bn" ? (g.union_name_bn || g.union_name || g.admin_unit_id) : (g.union_name || g.admin_unit_id)}</td>
                    <td>{g.ag_soil_coverage_pct}%</td>
                    <td>{g.soil_ph_midpoint ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}</td>
                    <td><span className="badge badge-warn">{lang === "bn" ? (g.organic_matter_status === "Low" ? "কম" : "কম থেকে মাঝারি") : g.organic_matter_status}</span></td>
                    <td>{lang === "bn" ? "নমুনা প্রস্তুত" : "Sample Ready"}</td>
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

// Screen 5: Rainfall & Climate
export const ClimateIntelligenceScreen: React.FC<{
  lang: Lang;
  climate: any;
  backtest: any;
  adminUnitId: string;
  season: string;
}> = ({ lang, climate, backtest, adminUnitId, season }) => {
  if (!climate) return <div className="card">{TRANSLATIONS[lang].loading}</div>;
  const mc = climate.monthly_climatology || [];
  const maxRain = Math.max(10, ...mc.map((m: any) => m.mean_monthly_rainfall_mm || 0));
  const ind = climate.indicators || {};
  const meta = climate.metadata || {};

  return (
    <div>
      <div className="card">
        <h2>{TRANSLATIONS[lang].navClimate}</h2>
        <div className="banner-warn">{lang === "bn" ? meta.forecast_prohibition_notice_bn : meta.forecast_prohibition_notice}</div>
        <div className="pill-row">
          <span className="badge badge-info">
            {lang === "bn" ? meta.dataset_source_bn : meta.dataset_source} ({lang === "bn" ? meta.spatial_resolution_bn : meta.spatial_resolution})
          </span>
          <span className="badge badge-warn">{lang === "bn" ? "তথ্য ঘাটতি:" : "Missing Data:"} {meta.missing_data_pct}%</span>
          <span className="badge badge-ok">{lang === "bn" ? "টানা শুষ্ক দিন:" : "Longest Dry Spell:"} {ind.max_consecutive_dry_days_lt_1mm}{lang === "bn" ? " দিন" : " days"}</span>
          <span className="badge badge-bad">{lang === "bn" ? "ভারী বৃষ্টি (৫০+ মিমি):" : "Heavy Rain Days (50+ mm):"} {ind.excess_rain_days_ge_50mm}{lang === "bn" ? " দিন" : " days"}</span>
        </div>

        <div className="chart-box">
          <h4>{lang === "bn" ? "মাসিক গড় বৃষ্টিপাত (মিমি) ও গড় তাপমাত্রা (°সে)" : "Average Monthly Rainfall (mm) and Temperature (°C)"}</h4>
          <svg viewBox="0 0 640 210" style={{ width: "100%", maxWidth: 680, height: "auto" }}>
            {mc.map((m: any, idx: number) => {
              const bw = 36;
              const x = 42 + idx * 48;
              const bh = ((m.mean_monthly_rainfall_mm || 0) / maxRain) * 130;
              return (
                <g key={m.month}>
                  <rect x={x} y={165 - bh} width={bw} height={bh} fill="#0284c7" rx={4} />
                  <text x={x + bw / 2} y={160 - bh} textAnchor="middle" fontSize="9" fill="#0f172a">{Math.round(m.mean_monthly_rainfall_mm)}</text>
                  <text x={x + bw / 2} y={182} textAnchor="middle" fontSize="10" fill="#475569">{lang === "bn" ? (m.label_bn || m.month) : (m.label || `M${m.month}`)}</text>
                  <text x={x + bw / 2} y={197} textAnchor="middle" fontSize="9" fill="#b45309">{m.mean_temp_c ?? "-"}°</text>
                </g>
              );
            })}
          </svg>
        </div>

        <ReportBar lang={lang} reportType="climate_summary" adminUnitId={adminUnitId} season={season} />
      </div>

      {backtest && (
        <div className="card">
          <h3>{lang === "bn" ? "বিগত বছরের আবহাওয়ার তুলনা" : "Past Weather Comparison (Sample)"}</h3>
          <p style={{ fontSize: "0.86rem" }}>{lang === "bn" ? backtest.accuracy_metrics_prohibition_bn : backtest.accuracy_metrics_prohibition}</p>
          <p>
            <strong>{lang === "bn" ? "ফলাফল:" : "Summary:"}</strong> {lang === "bn" ? backtest.validation_verdict_bn : backtest.validation_verdict} |{" "}
            <strong>{lang === "bn" ? "বার্ষিক গড় পার্থক্য:" : "Annual Variation:"}</strong> {backtest.climatology_holdout_rmse_mm} {lang === "bn" ? "মিমি/বছর" : "mm/year"}
          </p>
        </div>
      )}
    </div>
  );
};

// Screen 6: Flood Risk
export const FloodRiskScreen: React.FC<{ lang: Lang; flood: any; adminUnitId: string; season: string }> = ({ lang, flood, adminUnitId, season }) => {
  if (!flood) return <div className="card">{TRANSLATIONS[lang].loading}</div>;
  const ov = flood.seasonal_historical_overlap_counts || {};
  return (
    <div className="card">
      <h2>{TRANSLATIONS[lang].navFlood}</h2>
      <div className="banner-danger">
        {lang === "bn" ? flood.uncertainty_and_methodology?.station_proximity_disclaimer_bn : flood.uncertainty_and_methodology?.station_proximity_disclaimer} |{" "}
        {lang === "bn" ? flood.uncertainty_and_methodology?.border_grid_limitation_bn : flood.uncertainty_and_methodology?.border_grid_limitation}
      </div>
      <div className="pill-row">
        <span className="badge badge-warn">{lang === "bn" ? "ঝুঁকির মাত্রা:" : "Exposure Level:"} {lang === "bn" ? flood.relative_exposure_tier_bn : flood.relative_exposure_tier}</span>
        <span className="badge badge-info">{lang === "bn" ? "অতীতের বন্যার সংখ্যা:" : "Past Flood Events:"} {flood.historical_event_count}</span>
        <span className="badge badge-bad">{lang === "bn" ? "লাইভ সরকারি সতর্কতা নয় (নমুনা সূচক)" : "Not a Live Warning (Sample Index)"}</span>
      </div>
      <div className="grid-2">
        <div className="card">
          <h4>{lang === "bn" ? "১. নিকটবর্তী নদীর পানি মাপার কেন্দ্র (নমুনা)" : "1. Nearby River Gauge Stations (Sample)"}</h4>
          <table>
            <thead>
              <tr>
                <th>{lang === "bn" ? "কেন্দ্র" : "Station"}</th>
                <th>{lang === "bn" ? "নদী" : "River"}</th>
                <th>{lang === "bn" ? "ধরন" : "Role"}</th>
                <th>{lang === "bn" ? "বিপদসীমা (মি.)" : "Danger Level (m)"}</th>
                <th>{lang === "bn" ? "সর্বোচ্চ স্তর" : "Peak Level"}</th>
              </tr>
            </thead>
            <tbody>
              {(flood.observed_river_gauges || []).map((g: any) => (
                <tr key={`${g.station_id}_${g.influence_role}`}>
                  <td>{lang === "bn" ? (g.station_name_bn || g.station_name) : g.station_name}</td>
                  <td>{lang === "bn" ? (g.river_name_bn || g.river_name) : g.river_name}</td>
                  <td>{lang === "bn" ? (g.influence_role_bn || g.influence_role) : g.influence_role}</td>
                  <td>{g.danger_level_mmsl ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}</td>
                  <td>{g.peak_water_level_mmsl ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h4>{lang === "bn" ? "২. মৌসুম অনুযায়ী বন্যা ঝুঁকির সারাংশ" : "2. Flood Risk and Season Summary"}</h4>
          <p style={{ fontSize: "0.86rem" }}>
            {lang === "bn" ? "৩ বছরের গড় বর্ষাকালীন ঝুঁকি:" : "3 Year Average Monsoon Score:"} <strong>{flood.modeled_risk_indices?.summary?.mean_monsoon_risk_3yr ?? (lang === "bn" ? "তথ্য নেই" : "Not recorded")}</strong><br />
            {lang === "bn" ? "বন্যার গভীরতা অঞ্চল:" : "Flood Depth Category:"} <strong>{lang === "bn" ? flood.modeled_risk_indices?.summary?.barc_flood_zone_bn : flood.modeled_risk_indices?.summary?.barc_flood_zone}</strong><br />
            {lang === "bn"
              ? `মৌসুম অনুযায়ী অতীত বন্যা: শীত (${ov.Rabi ?? 0}), গ্রীষ্ম (${ov["Kharif-1"] ?? 0}), বর্ষা (${ov["Kharif-2"] ?? 0})`
              : `Past Floods by Season: Winter (${ov.Rabi ?? 0}), Summer (${ov["Kharif-1"] ?? 0}), Monsoon (${ov["Kharif-2"] ?? 0})`}
          </p>
        </div>
      </div>
      <ReportBar lang={lang} reportType="flood_exposure" adminUnitId={adminUnitId} season={season} />
    </div>
  );
};

// Screen 7: Market Prices
export const MarketIntelligenceScreen: React.FC<{
  lang: Lang;
  coverage: any[];
  analytics: any;
  adminUnitId: string;
  cropId: string;
  priceType: "wholesale" | "retail";
  includeSupp: boolean;
  onTogglePriceType: (p: "wholesale" | "retail") => void;
  onToggleSupp: (v: boolean) => void;
}> = ({ lang, coverage, analytics, adminUnitId, cropId, priceType, includeSupp, onTogglePriceType, onToggleSupp }) => {
  return (
    <div>
      <div className="card">
        <h2>{TRANSLATIONS[lang].navMarket}</h2>
        <div className="pill-row">
          <button className={`nav-tab ${priceType === "wholesale" ? "active" : ""}`} onClick={() => onTogglePriceType("wholesale")}>
            {lang === "bn" ? "পাইকারি দর" : "Wholesale"}
          </button>
          <button className={`nav-tab ${priceType === "retail" ? "active" : ""}`} onClick={() => onTogglePriceType("retail")}>
            {lang === "bn" ? "খুচরা দর" : "Retail"}
          </button>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 6, margin: 0 }}>
            <input type="checkbox" style={{ width: 18, minHeight: 18 }} checked={includeSupp} onChange={(e) => onToggleSupp(e.target.checked)} />
            {lang === "bn" ? "অন্য জেলার সহায়ক বাজার দর দেখান" : "Include Nearby District Sample Markets"}
          </label>
        </div>

        {analytics?.status === "AVAILABLE" ? (
          <div>
            <div className="banner-warn">
              {lang === "bn" ? (analytics.notice_bn || analytics.notice) : analytics.notice} |{" "}
              {lang === "bn" ? (analytics.forecast_prohibition_bn || analytics.forecast_prohibition) : analytics.forecast_prohibition}
            </div>
            <div className="kpi-grid">
              <div className="kpi-card"><div className="kpi-val">{analytics.summary_stats.mean_bdt_per_kg}</div><div className="kpi-lbl">{lang === "bn" ? "গড় দর (টাকা/কেজি)" : "Average Price (BDT/kg)"}</div></div>
              <div className="kpi-card"><div className="kpi-val">{analytics.summary_stats.volatility_cv_pct}%</div><div className="kpi-lbl">{lang === "bn" ? "দাম ওঠানামার হার (%)" : "Price Variation (%)"}</div></div>
              <div className="kpi-card"><div className="kpi-val">{lang === "bn" ? (analytics.summary_stats.historical_trend_direction_bn || analytics.summary_stats.historical_trend_direction) : analytics.summary_stats.historical_trend_direction}</div><div className="kpi-lbl">{lang === "bn" ? "পূর্বের দামের প্রবণতা" : "Recent Price Trend"}</div></div>
              <div className="kpi-card"><div className="kpi-val">{analytics.summary_stats.observation_count}</div><div className="kpi-lbl">{lang === "bn" ? "নমুনা তথ্য সংখ্যা" : "Sample Price Entries"}</div></div>
            </div>
          </div>
        ) : (
          <div className="banner-danger">
            {lang === "bn" ? (analytics?.notice_bn || TRANSLATIONS[lang].unavailableMarket) : (analytics?.notice || TRANSLATIONS[lang].unavailableMarket)}
          </div>
        )}
        <ReportBar lang={lang} reportType="market_analysis" adminUnitId={adminUnitId} cropId={cropId} />
      </div>

      <div className="card">
        <h3>{lang === "bn" ? "টাঙ্গাইলের ১২ উপজেলার বাজার দর প্রাপ্তির অবস্থা (৩টি সক্রিয়)" : "Market Data Availability Across 12 Tangail Subdistricts"}</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{lang === "bn" ? "উপজেলা" : "Subdistrict"}</th>
                <th>{lang === "bn" ? "অবস্থা" : "Data Status"}</th>
                <th>{lang === "bn" ? "সক্রিয় বাজার" : "Markets"}</th>
                <th>{lang === "bn" ? "নমুনা তথ্য" : "Price Records"}</th>
                <th>{lang === "bn" ? "নমুনা সময়কাল" : "Latest Sample"}</th>
              </tr>
            </thead>
            <tbody>
              {(coverage || []).map((c: any) => (
                <tr key={c.upazila_id}>
                  <td>{lang === "bn" ? (c.upazila_name_bn || c.upazila_name) : c.upazila_name}</td>
                  <td>
                    <span className={`badge ${c.reporting_status === "ACTIVE_REPORTING" ? "badge-ok" : "badge-warn"}`}>
                      {lang === "bn" ? (c.reporting_label_bn || c.reporting_label) : (c.reporting_label || c.reporting_status)}
                    </span>
                  </td>
                  <td>{c.active_markets}</td>
                  <td>{c.valid_price_observations}</td>
                  <td>{c.latest_daily_date ? (lang === "bn" ? (c.latest_daily_date_bn || c.latest_daily_date) : c.latest_daily_date) : (lang === "bn" ? "নেই" : "Not available")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
