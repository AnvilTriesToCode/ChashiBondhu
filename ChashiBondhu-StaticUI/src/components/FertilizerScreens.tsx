import React, { useEffect, useState } from "react";
import { saveFertilizerSummary, saveJson } from "../data/downloads";
import { SAMPLE_SPATIAL_AEZ, computeFertilizerMulti, computeFertilizerSingle } from "../data/sampleData";
import { Lang, TRANSLATIONS } from "../i18n/translations";

export interface LinkedFertilizerContext {
  crop_id: string;
  season: string;
  pathway: "SOIL_TEST_BASED" | "AEZ_BASED";
  farm_area: number;
  land_unit: "decimal" | "bigha" | "acre" | "hectare";
  area_decimal: number;
  estimated_fertilizer_cost_bdt: number | null;
  price_source: string;
  price_source_label?: string;
  price_source_label_bn?: string;
  fertilizer_products: any[];
}

interface MultiCropRow {
  crop_id: string;
  crop_variant: string;
  season: "Kharif-1" | "Kharif-2" | "Rabi";
  allocated_area: string;
}

export const FertilizerAdvisorScreen: React.FC<{
  lang: Lang;
  adminUnitId: string;
  gridId: string | null;
  cropId: string;
  crops?: any[];
  season: "Kharif-1" | "Kharif-2" | "Rabi";
  onSendToEconomics?: (ctx: LinkedFertilizerContext) => void;
  onSendToMicrocredit?: (ctx: LinkedFertilizerContext) => void;
}> = ({ lang, adminUnitId, gridId, cropId, crops = [], season, onSendToEconomics, onSendToMicrocredit }) => {
  const t = TRANSLATIONS[lang];
  const [planningMode, setPlanningMode] = useState<"single" | "multi">("single");
  const [pathway, setPathway] = useState<"SOIL_TEST_BASED" | "AEZ_BASED">("SOIL_TEST_BASED");
  const [farmArea, setFarmArea] = useState<number>(1);
  const [landUnit, setLandUnit] = useState<"decimal" | "bigha" | "acre" | "hectare">("bigha");
  const [pSource, setPSource] = useState<"TSP" | "DAP">("TSP");
  const [selectedAez, setSelectedAez] = useState<string>("");
  const [amanVariant, setAmanVariant] = useState<string>("Transplanted Aman");
  const [spatialInfo, setSpatialInfo] = useState<any>(null);

  const [totalAvailableArea, setTotalAvailableArea] = useState<number>(2);
  const [mcRows, setMcRows] = useState<MultiCropRow[]>([
    { crop_id: "CROP_03_RICE_BORO", crop_variant: "", season: "Rabi", allocated_area: "1.0" },
    { crop_id: "CROP_04_WHEAT", crop_variant: "", season: "Rabi", allocated_area: "0.5" },
  ]);
  const [mcResult, setMcResult] = useState<any>(null);

  const [stv, setStv] = useState<Record<string, string>>({
    N_pct: "0.10",
    P_ug_g: "20.0",
    K_meq_100g: "0.15",
    S_ug_g: "15.0",
    Mg_meq_100g: "0.80",
    Zn_ug_g: "1.20",
    B_ug_g: "0.21",
  });

  const [prices, setPrices] = useState<Record<string, string>>({
    UREA: "27",
    TSP: "27",
    DAP: "21",
    MOP: "20",
    GYPSUM: "12",
    ZNSO4_7H2O: "180",
    MGSO4_H2O: "95",
    BORIC_ACID: "180",
  });

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [actionMsg, setActionMsg] = useState("");

  useEffect(() => {
    const d: any = SAMPLE_SPATIAL_AEZ;
    setSpatialInfo(d);
    if (!d.is_ambiguous_multi_aez && d.intersecting_aezs?.length === 1) {
      setSelectedAez(String(d.intersecting_aezs[0].aez_id));
    } else if (d.intersecting_aezs?.length > 0 && !d.intersecting_aezs.some((a: any) => String(a.aez_id) === selectedAez)) {
      setSelectedAez("");
    }
  }, [adminUnitId, gridId]);

  const buildPriceDict = (): Record<string, number> | null => {
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(prices)) {
      const n = Number(v);
      if (v.trim() !== "" && !Number.isNaN(n) && n > 0) out[k] = n;
    }
    return Object.keys(out).length > 0 ? out : null;
  };

  const buildStvDict = (): Record<string, number> => {
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(stv)) {
      const n = Number(v);
      if (v.trim() !== "" && !Number.isNaN(n) && n >= 0) out[k] = n;
    }
    return out;
  };

  const buildRequestPayload = () => {
    const priceDict = buildPriceDict();
    const variantVal = cropId === "CROP_02_RICE_AMAN" ? (amanVariant || null) : null;
    if (pathway === "SOIL_TEST_BASED") {
      return {
        pathway: "SOIL_TEST_BASED" as const,
        admin_unit_id: adminUnitId,
        crop_id: cropId,
        crop_variant: variantVal,
        season,
        farm_area: farmArea,
        land_unit: landUnit,
        soil_test_values: buildStvDict(),
        phosphorus_source: pSource,
        fertilizer_prices_bdt_per_kg: priceDict,
      };
    }
    return {
      pathway: "AEZ_BASED" as const,
      admin_unit_id: adminUnitId,
      crop_id: cropId,
      crop_variant: variantVal,
      season,
      farm_area: farmArea,
      land_unit: landUnit,
      grid_id: gridId || undefined,
      aez_id: selectedAez ? Number(selectedAez) : undefined,
      phosphorus_source: pSource,
      fertilizer_prices_bdt_per_kg: priceDict,
    };
  };

  const runRecommendation = async () => {
    setErr("");
    setActionMsg("");
    setLoading(true);
    try {
      const payload = buildRequestPayload();
      const res = computeFertilizerSingle(payload);
      setResult(res);
    } catch (e: any) {
      setErr(e?.message || "Calculation failed");
    } finally {
      setLoading(false);
    }
  };

  const allocatedSum = mcRows.reduce((acc, r) => acc + (Number(r.allocated_area) > 0 ? Number(r.allocated_area) : 0), 0);
  const remainingArea = Number((totalAvailableArea - allocatedSum).toFixed(4));
  const hasOverAllocation = allocatedSum > totalAvailableArea + 1e-6;
  const hasInvalidRowArea = mcRows.some((r) => !(Number(r.allocated_area) > 0));
  const rowKeys = mcRows.map((r) => `${r.crop_id}|${r.crop_id === "CROP_02_RICE_AMAN" ? r.crop_variant : ""}|${r.season}`);
  const hasDuplicateMc = new Set(rowKeys).size !== rowKeys.length;

  const runMultiCropRecommendation = async () => {
    setErr("");
    setActionMsg("");
    if (totalAvailableArea <= 0) {
      setErr(lang === "bn" ? "মোট জমির পরিমাণ শূন্যের চেয়ে বেশি হতে হবে।" : "Total farm area must be greater than zero.");
      return;
    }
    if (hasInvalidRowArea) {
      setErr(lang === "bn" ? "প্রতিটি ফসলের জন্য ধনাত্মক জমি লিখুন।" : "Every crop row must have a positive land area.");
      return;
    }
    if (hasOverAllocation) {
      setErr(lang === "bn" ? "বরাদ্দকৃত জমি মোট জমির চেয়ে বেশি হয়ে গেছে।" : "Allocated area exceeds your total available land.");
      return;
    }
    if (hasDuplicateMc) {
      setErr(lang === "bn" ? "একই ফসল ও মৌসুম দুইবার যুক্ত করা হয়েছে।" : "Duplicate crop and season entry found. Adjust rows before calculating.");
      return;
    }
    setLoading(true);
    try {
      const res = computeFertilizerMulti({
          admin_unit_id: adminUnitId,
          pathway,
          grid_id: gridId || undefined,
          aez_id: pathway === "AEZ_BASED" && selectedAez ? Number(selectedAez) : undefined,
          soil_test_values: pathway === "SOIL_TEST_BASED" ? buildStvDict() : undefined,
          phosphorus_source: pSource,
          fertilizer_prices_bdt_per_kg: buildPriceDict(),
          crop_allocations: mcRows.map((r) => ({
            crop_id: r.crop_id,
            crop_variant: r.crop_id === "CROP_02_RICE_AMAN" ? (r.crop_variant || null) : null,
            season: r.season,
            allocated_area: Number(r.allocated_area),
            land_unit: landUnit,
          })),
        });
      setMcResult(res);
    } catch (e: any) {
      setErr(e?.message || "Multi-crop calculation failed");
    } finally {
      setLoading(false);
    }
  };

  const exportJson = () => {
    const payload = planningMode === "single" ? result : mcResult;
    if (!payload) return;
    saveJson(`chashi_bondhu_fertilizer_${planningMode}_${cropId}.json`, payload);
  };

  const buildLinkedContext = (): LinkedFertilizerContext | null => {
    if (!result || result.status !== "RECOMMENDATION_GENERATED") return null;
    const totalCost = result.cost_summary?.total_fertilizer_cost_bdt ?? null;
    return {
      crop_id: result.crop_id,
      season: result.season,
      pathway,
      farm_area: farmArea,
      land_unit: landUnit,
      area_decimal: result.farm_area?.area_decimal || 33,
      estimated_fertilizer_cost_bdt: totalCost,
      price_source: totalCost !== null ? "Entered Fertilizer Prices" : "Prices Omitted",
      price_source_label: totalCost !== null ? "Entered Fertilizer Prices" : "Prices Left Blank",
      price_source_label_bn: totalCost !== null ? "প্রদত্ত সারের বাজার দর" : "দাম দেওয়া হয়নি",
      fertilizer_products: result.fertilizer_products || [],
    };
  };

  const cropOptions =
    crops.length > 0
      ? crops
      : [
          { crop_id: "CROP_01_RICE_AUS", standard_crop_name: "Aus Rice", crop_name_bn: "আউশ ধান" },
          { crop_id: "CROP_02_RICE_AMAN", standard_crop_name: "Aman Rice", crop_name_bn: "আমন ধান" },
          { crop_id: "CROP_03_RICE_BORO", standard_crop_name: "Boro Rice", crop_name_bn: "বোরো ধান" },
          { crop_id: "CROP_04_WHEAT", standard_crop_name: "Wheat", crop_name_bn: "গম" },
          { crop_id: "CROP_06_MAIZE", standard_crop_name: "Maize", crop_name_bn: "ভুট্টা" },
          { crop_id: "CROP_07_POTATO", standard_crop_name: "Potato", crop_name_bn: "আলু" },
          { crop_id: "CROP_08_MUSTARD", standard_crop_name: "Mustard", crop_name_bn: "সরিষা" },
          { crop_id: "CROP_09_LENTIL", standard_crop_name: "Lentil", crop_name_bn: "মসুর ডাল" },
        ];

  const unitLabel = (u: string) => {
    if (lang !== "bn") return u;
    if (u === "decimal") return "শতাংশ";
    if (u === "bigha") return "বিঘা";
    if (u === "acre") return "একর";
    if (u === "hectare") return "হেক্টর";
    return u;
  };

  const seasonLabel = (s: string) => {
    if (s === "Rabi") return t.seasonRabi;
    if (s === "Kharif-1") return t.seasonKharif1;
    return t.seasonKharif2;
  };

  return (
    <div>
      <div className="card">
        <h2>
          {lang === "bn"
            ? "সারের পরিমাণ ও খরচ নির্ণয় (নমুনা প্রদর্শনী)"
            : "Fertilizer Amount and Cost Calculator (Sample Preview)"}
        </h2>
        <div className="banner-warn">
          {lang === "bn"
            ? "প্রদর্শনী বিজ্ঞপ্তি: ১ম পদ্ধতিতে আপনার জমির ল্যাব মাটি পরীক্ষার মান প্রয়োজন (মানচিত্রের গড় মান ব্যবহার করা হয় না)। ২য় পদ্ধতি কেবল আঞ্চলিক সাধারণ ধারণা দেয়।"
            : "Preview Notice: Method 1 uses laboratory soil test values (regional map estimates never replace lab tests). Method 2 gives regional reference estimates only."}
        </div>

        {spatialInfo && (
          <div className={spatialInfo.is_ambiguous_multi_aez ? "banner-warn" : "banner-ok"} style={{ marginBottom: "0.75rem" }}>
            <strong>{lang === "bn" ? `আঞ্চলিক মাটি ও জলবায়ু অঞ্চল (${spatialInfo.geography?.upazila_name_bn || spatialInfo.geography?.upazila_name}):` : `Regional Farming Zones (${spatialInfo.geography?.upazila_name}):`}</strong>{" "}
            {spatialInfo.intersecting_aezs?.map((a: any) => (lang === "bn" ? (a.aez_name_bn || a.aez_name) : a.aez_name)).join(", ") || (lang === "bn" ? "নেই" : "None")}
          </div>
        )}

        <div className="pill-row" style={{ marginBottom: "0.6rem" }}>
          <button
            className={`btn ${planningMode === "single" ? "btn-secondary" : "btn-outline"}`}
            style={planningMode !== "single" ? { color: "#0f172a", borderColor: "#cbd5e1" } : undefined}
            onClick={() => { setPlanningMode("single"); setErr(""); }}
          >
            {lang === "bn" ? "একটি ফসলের হিসাব" : "Single Crop Calculator"}
          </button>
          <button
            className={`btn ${planningMode === "multi" ? "btn-secondary" : "btn-outline"}`}
            style={planningMode !== "multi" ? { color: "#0f172a", borderColor: "#cbd5e1" } : undefined}
            onClick={() => { setPlanningMode("multi"); setErr(""); }}
          >
            {lang === "bn" ? "একাধিক ফসলের জমি ভাগ" : "Multiple Crops Across Farm"}
          </button>
        </div>

        <div className="pill-row" style={{ marginBottom: "0.75rem" }}>
          <button
            className={`btn ${pathway === "SOIL_TEST_BASED" ? "btn-primary" : "btn-outline"}`}
            style={pathway !== "SOIL_TEST_BASED" ? { color: "#0f172a", borderColor: "#cbd5e1" } : undefined}
            onClick={() => setPathway("SOIL_TEST_BASED")}
          >
            {lang === "bn" ? "পদ্ধতি ১: মাটি পরীক্ষার ফলাফল দিয়ে হিসাব" : "Method 1: Using Soil Lab Test Values"}
          </button>
          <button
            className={`btn ${pathway === "AEZ_BASED" ? "btn-primary" : "btn-outline"}`}
            style={pathway !== "AEZ_BASED" ? { color: "#0f172a", borderColor: "#cbd5e1" } : undefined}
            onClick={() => setPathway("AEZ_BASED")}
          >
            {lang === "bn" ? "পদ্ধতি ২: আঞ্চলিক সাধারণ নির্দেশিকা" : "Method 2: Using Regional Soil Zone"}
          </button>
        </div>

        <div className="grid-3">
          {planningMode === "single" ? (
            <div>
              <label>{lang === "bn" ? "জমির পরিমাণ" : "Farm Land Area"}</label>
              <input type="number" min="0.01" step="0.5" value={farmArea} onChange={(e) => setFarmArea(+e.target.value)} />
            </div>
          ) : (
            <div>
              <label>{lang === "bn" ? "মোট ব্যবহারযোগ্য জমি" : "Total Available Land"}</label>
              <input type="number" min="0.01" step="0.5" value={totalAvailableArea} onChange={(e) => setTotalAvailableArea(+e.target.value)} />
            </div>
          )}
          <div>
            <label>{lang === "bn" ? "জমির মাপের একক" : "Area Unit"}</label>
            <select value={landUnit} onChange={(e) => setLandUnit(e.target.value as any)}>
              <option value="decimal">{lang === "bn" ? "শতাংশ" : "Decimal"}</option>
              <option value="bigha">{lang === "bn" ? "বিঘা (৩৩ শতাংশ)" : "Bigha (33 decimals)"}</option>
              <option value="acre">{lang === "bn" ? "একর (১০০ শতাংশ)" : "Acre (100 decimals)"}</option>
              <option value="hectare">{lang === "bn" ? "হেক্টর (২৪৭.১ শতাংশ)" : "Hectare (247.1 decimals)"}</option>
            </select>
          </div>
          <div>
            <label>{lang === "bn" ? "ফসফরাস সারের উৎস (টিএসপি বনাম ডিএপি)" : "Phosphorus Fertilizer Choice"}</label>
            <select value={pSource} onChange={(e) => setPSource(e.target.value as any)}>
              <option value="TSP">{lang === "bn" ? "টিএসপি (শুধু ফসফরাস)" : "TSP Fertilizer (Phosphorus only)"}</option>
              <option value="DAP">{lang === "bn" ? "ডিএপি (ফসফরাস + নাইট্রোজেন, ইউরিয়া কমাবে)" : "DAP Fertilizer (Adds Nitrogen, reduces Urea)"}</option>
            </select>
          </div>
        </div>

        {pathway === "AEZ_BASED" && (
          <div style={{ marginTop: "0.75rem" }}>
            <label>{lang === "bn" ? "কৃষি পরিবেশ অঞ্চল নির্বাচন করুন" : "Select Regional Soil Zone"}</label>
            <select value={selectedAez} onChange={(e) => setSelectedAez(e.target.value)}>
              <option value="">{lang === "bn" ? "-- সুনির্দিষ্ট অঞ্চল বেছে নিন --" : "-- Select a Regional Soil Zone --"}</option>
              {(spatialInfo?.intersecting_aezs?.length > 0 ? spatialInfo.intersecting_aezs : []).map((a: any) => (
                <option key={a.aez_id} value={String(a.aez_id)}>
                  {lang === "bn" ? (a.aez_name_bn || a.aez_name) : a.aez_name}
                </option>
              ))}
            </select>
          </div>
        )}

        {planningMode === "single" && cropId === "CROP_02_RICE_AMAN" && (
          <div style={{ marginTop: "0.75rem" }}>
            <label>{lang === "bn" ? "আমন ধানের ধরন (রোপা বনাম বোনা আমন)" : "Aman Rice Type"}</label>
            <select value={amanVariant} onChange={(e) => setAmanVariant(e.target.value)}>
              <option value="Transplanted Aman">{lang === "bn" ? "রোপা আমন ধান" : "Transplanted Aman Rice"}</option>
              <option value="Broadcast Aman">{lang === "bn" ? "বোনা / জলি আমন ধান" : "Broadcast Aman Rice"}</option>
            </select>
          </div>
        )}

        {planningMode === "multi" && (
          <div style={{ marginTop: "0.9rem" }}>
            <h4>{lang === "bn" ? "বিভিন্ন ফসলে জমি বণ্টন" : "Divide Land Between Crops"}</h4>
            <div className="kpi-grid" style={{ marginBottom: "0.6rem" }}>
              <div className="kpi-card"><div className="kpi-val">{totalAvailableArea} {unitLabel(landUnit)}</div><div className="kpi-lbl">{lang === "bn" ? "মোট জমি" : "Total Land"}</div></div>
              <div className="kpi-card"><div className="kpi-val">{allocatedSum.toFixed(2)} {unitLabel(landUnit)}</div><div className="kpi-lbl">{lang === "bn" ? "বরাদ্দকৃত জমি" : "Allocated Land"}</div></div>
              <div className="kpi-card"><div className="kpi-val" style={{ color: hasOverAllocation ? "#dc2626" : "#15803d" }}>{remainingArea} {unitLabel(landUnit)}</div><div className="kpi-lbl">{lang === "bn" ? "অবশিষ্ট জমি" : "Remaining Land"}</div></div>
            </div>
            {hasOverAllocation && (
              <div className="banner-danger" style={{ marginBottom: "0.5rem" }}>
                {lang === "bn" ? "সতর্কতা: বরাদ্দকৃত জমি মোট জমির চেয়ে বেশি হয়ে গেছে।" : "Allocated land cannot exceed your total available farm area."}
              </div>
            )}
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{lang === "bn" ? "ফসল" : "Crop"}</th>
                    <th>{lang === "bn" ? "জাত" : "Variety"}</th>
                    <th>{lang === "bn" ? "মৌসুম" : "Season"}</th>
                    <th>{lang === "bn" ? `জমির পরিমাণ (${unitLabel(landUnit)})` : `Area (${unitLabel(landUnit)})`}</th>
                    <th>{lang === "bn" ? "বাদ দিন" : "Action"}</th>
                  </tr>
                </thead>
                <tbody>
                  {mcRows.map((row, idx) => (
                    <tr key={idx}>
                      <td>
                        <select
                          value={row.crop_id}
                          onChange={(e) => {
                            const next = [...mcRows];
                            next[idx] = { ...row, crop_id: e.target.value, crop_variant: e.target.value === "CROP_02_RICE_AMAN" ? "Transplanted Aman" : "" };
                            setMcRows(next);
                          }}
                        >
                          {cropOptions.map((c: any) => (
                            <option key={c.crop_id} value={c.crop_id}>{lang === "bn" ? c.crop_name_bn : c.standard_crop_name}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        {row.crop_id === "CROP_02_RICE_AMAN" ? (
                          <select
                            value={row.crop_variant}
                            onChange={(e) => {
                              const next = [...mcRows];
                              next[idx] = { ...row, crop_variant: e.target.value };
                              setMcRows(next);
                            }}
                          >
                            <option value="Transplanted Aman">{lang === "bn" ? "রোপা আমন" : "Transplanted Aman"}</option>
                            <option value="Broadcast Aman">{lang === "bn" ? "বোনা আমন" : "Broadcast Aman"}</option>
                          </select>
                        ) : (
                          <span style={{ fontSize: "0.8rem", color: "#64748b" }}>{lang === "bn" ? "সাধারণ" : "Standard"}</span>
                        )}
                      </td>
                      <td>
                        <select
                          value={row.season}
                          onChange={(e) => {
                            const next = [...mcRows];
                            next[idx] = { ...row, season: e.target.value as any };
                            setMcRows(next);
                          }}
                        >
                          <option value="Rabi">{t.seasonRabi}</option>
                          <option value="Kharif-1">{t.seasonKharif1}</option>
                          <option value="Kharif-2">{t.seasonKharif2}</option>
                        </select>
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0.01"
                          step="0.25"
                          value={row.allocated_area}
                          onChange={(e) => {
                            const next = [...mcRows];
                            next[idx] = { ...row, allocated_area: e.target.value };
                            setMcRows(next);
                          }}
                        />
                      </td>
                      <td>
                        <button
                          className="btn btn-outline"
                          style={{ color: "#0f172a", borderColor: "#cbd5e1" }}
                          disabled={mcRows.length <= 1}
                          onClick={() => setMcRows(mcRows.filter((_, i) => i !== idx))}
                        >
                          {lang === "bn" ? "বাদ দিন" : "Remove"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              className="btn btn-outline"
              style={{ marginTop: "0.5rem", color: "#0f172a", borderColor: "#cbd5e1" }}
              onClick={() => setMcRows([...mcRows, { crop_id: "CROP_09_LENTIL", crop_variant: "", season: "Rabi", allocated_area: "0.25" }])}
            >
              {lang === "bn" ? "+ আরেকটি ফসল যোগ করুন" : "+ Add Another Crop"}
            </button>
          </div>
        )}

        {pathway === "SOIL_TEST_BASED" && (
          <div style={{ marginTop: "0.75rem" }}>
            <h4>{lang === "bn" ? "মাটি পরীক্ষার ল্যাব মানসমূহ" : "Soil Lab Test Readings"}</h4>
            <div className="grid-3">
              <div><label>{lang === "bn" ? "নাইট্রোজেন (%)" : "Soil Nitrogen (%)"}</label><input type="number" step="0.01" value={stv.N_pct} onChange={(e) => setStv({ ...stv, N_pct: e.target.value })} /></div>
              <div><label>{lang === "bn" ? "ফসফরাস (ল্যাব মাত্রা)" : "Soil Phosphorus (Lab Reading)"}</label><input type="number" step="0.5" value={stv.P_ug_g} onChange={(e) => setStv({ ...stv, P_ug_g: e.target.value })} /></div>
              <div><label>{lang === "bn" ? "পটাশিয়াম (ল্যাব মাত্রা)" : "Soil Potassium (Lab Reading)"}</label><input type="number" step="0.01" value={stv.K_meq_100g} onChange={(e) => setStv({ ...stv, K_meq_100g: e.target.value })} /></div>
              <div><label>{lang === "bn" ? "সালফার (ল্যাব মাত্রা)" : "Soil Sulphur (Lab Reading)"}</label><input type="number" step="0.5" value={stv.S_ug_g} onChange={(e) => setStv({ ...stv, S_ug_g: e.target.value })} /></div>
              <div><label>{lang === "bn" ? "ম্যাগনেশিয়াম (ল্যাব মাত্রা)" : "Soil Magnesium (Lab Reading)"}</label><input type="number" step="0.05" value={stv.Mg_meq_100g} onChange={(e) => setStv({ ...stv, Mg_meq_100g: e.target.value })} /></div>
              <div><label>{lang === "bn" ? "জিংক (ল্যাব মাত্রা)" : "Soil Zinc (Lab Reading)"}</label><input type="number" step="0.05" value={stv.Zn_ug_g} onChange={(e) => setStv({ ...stv, Zn_ug_g: e.target.value })} /></div>
              <div><label>{lang === "bn" ? "বোরন (ল্যাব মাত্রা)" : "Soil Boron (Lab Reading)"}</label><input type="number" step="0.01" value={stv.B_ug_g} onChange={(e) => setStv({ ...stv, B_ug_g: e.target.value })} /></div>
            </div>
          </div>
        )}

        <div style={{ marginTop: "0.75rem" }}>
          <h4>{lang === "bn" ? "স্থানীয় সারের বাজার দর (টাকা/কেজি, ঐচ্ছিক)" : "Local Fertilizer Prices (BDT per kg, optional)"}</h4>
          <div className="grid-3">
            <div><label>{lang === "bn" ? "ইউরিয়া (টাকা/কেজি)" : "Urea Price (BDT/kg)"}</label><input type="number" min="0" value={prices.UREA} onChange={(e) => setPrices({ ...prices, UREA: e.target.value })} /></div>
            <div><label>{lang === "bn" ? `${pSource === "DAP" ? "ডিএপি" : "টিএসপি"} (টাকা/কেজি)` : `${pSource} Fertilizer Price (BDT/kg)`}</label><input type="number" min="0" value={prices[pSource]} onChange={(e) => setPrices({ ...prices, [pSource]: e.target.value })} /></div>
            <div><label>{lang === "bn" ? "এমওপি বা পটাশ (টাকা/কেজি)" : "Potash / MoP Price (BDT/kg)"}</label><input type="number" min="0" value={prices.MOP} onChange={(e) => setPrices({ ...prices, MOP: e.target.value })} /></div>
            <div><label>{lang === "bn" ? "জিপসাম (টাকা/কেজি)" : "Gypsum Price (BDT/kg)"}</label><input type="number" min="0" value={prices.GYPSUM} onChange={(e) => setPrices({ ...prices, GYPSUM: e.target.value })} /></div>
            <div><label>{lang === "bn" ? "জিংক সালফেট (টাকা/কেজি)" : "Zinc Sulfate Price (BDT/kg)"}</label><input type="number" min="0" value={prices.ZNSO4_7H2O} onChange={(e) => setPrices({ ...prices, ZNSO4_7H2O: e.target.value })} /></div>
            <div><label>{lang === "bn" ? "বোরিক অ্যাসিড (টাকা/কেজি)" : "Boric Acid Price (BDT/kg)"}</label><input type="number" min="0" value={prices.BORIC_ACID} onChange={(e) => setPrices({ ...prices, BORIC_ACID: e.target.value })} /></div>
          </div>
        </div>

        <div className="pill-row" style={{ marginTop: "0.75rem" }}>
          {planningMode === "single" ? (
            <button className="btn btn-primary" onClick={runRecommendation} disabled={loading}>
              {loading ? (lang === "bn" ? "হিসাব হচ্ছে..." : "Calculating...") : (lang === "bn" ? "সারের পরিমাণ ও খরচ হিসাব করুন" : "Calculate Fertilizer Plan")}
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={runMultiCropRecommendation}
              disabled={loading || hasOverAllocation || hasInvalidRowArea || hasDuplicateMc}
            >
              {loading ? (lang === "bn" ? "হিসাব হচ্ছে..." : "Calculating...") : (lang === "bn" ? "সকল ফসলের মোট সার হিসাব করুন" : "Calculate All Crops Fertilizer")}
            </button>
          )}
          {planningMode === "single" && result?.status === "RECOMMENDATION_GENERATED" && (
            <>
              <button className="btn btn-secondary" onClick={() => saveFertilizerSummary(buildRequestPayload())}>
                {lang === "bn" ? "সারের সারসংক্ষেপ ডাউনলোড" : "Download Fertilizer Summary"}
              </button>
              <button className="btn btn-outline" style={{ color: "#0f172a", borderColor: "#cbd5e1" }} onClick={exportJson}>
                {lang === "bn" ? "তথ্য কপি সংরক্ষণ" : "Save Data Copy"}
              </button>
            </>
          )}
          {planningMode === "multi" && mcResult && (
            <button className="btn btn-outline" style={{ color: "#0f172a", borderColor: "#cbd5e1" }} onClick={exportJson}>
              {lang === "bn" ? "সকল ফসলের তথ্য সংরক্ষণ" : "Save All Crops Data Copy"}
            </button>
          )}
        </div>
        {err && <div className="banner-danger" style={{ marginTop: "0.5rem" }}>{err}</div>}
        {actionMsg && <div className="banner-ok" style={{ marginTop: "0.5rem" }}>{actionMsg}</div>}
      </div>

      {planningMode === "single" && result && (
        <div className="card">
          <h3>
            {lang === "bn" ? "সারের সুপারিশ ফলাফল" : "Fertilizer Plan Result"} —{" "}
            <span className={`badge ${result.status === "RECOMMENDATION_GENERATED" ? "badge-ok" : "badge-warn"}`}>
              {lang === "bn" ? (result.status_label_bn || result.status) : (result.status_label || result.status)}
            </span>{" "}
            {result.schedule_status && (
              <span className="badge badge-info">
                {lang === "bn" ? (result.schedule_label_bn || result.schedule_status) : (result.schedule_label || result.schedule_status)}
              </span>
            )}
          </h3>

          {(result.warnings || []).length > 0 && (
            <div className="banner-warn" style={{ marginBottom: "0.75rem" }}>
              {(lang === "bn" ? (result.warnings_bn || result.warnings) : result.warnings).map((w: string, i: number) => (
                <div key={i}>• {w}</div>
              ))}
            </div>
          )}

          {result.status === "RECOMMENDATION_GENERATED" && (
            <>
              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-val">{result.farm_area?.area_decimal} {lang === "bn" ? "শতাংশ" : "decimals"}</div>
                  <div className="kpi-lbl">{result.farm_area?.area_ha} {lang === "bn" ? "হেক্টর" : "hectares"} ({result.farm_area?.input_value} {unitLabel(result.farm_area?.input_unit)})</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-val">{lang === "bn" ? (result.ecosystem_bn || result.aez_name_bn || "মাটি পরীক্ষা") : (result.ecosystem || result.aez_name || "Soil Test Plan")}</div>
                  <div className="kpi-lbl">{lang === "bn" ? "হিসাব পদ্ধতি" : "Calculation Method"}</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-val">{result.compound_nutrient_credits?.dap_nitrogen_credit_kg_per_ha?.toFixed(1) || "0.0"} {lang === "bn" ? "কেজি/হেক্টর" : "kg per hectare"}</div>
                  <div className="kpi-lbl">{lang === "bn" ? "ডিএপি থেকে প্রাপ্ত নাইট্রোজেন" : "Nitrogen Saved from DAP"}</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-val">
                    {result.cost_summary?.total_fertilizer_cost_bdt != null
                      ? (lang === "bn" ? `${result.cost_summary.total_fertilizer_cost_bdt.toLocaleString()} টাকা` : `BDT ${result.cost_summary.total_fertilizer_cost_bdt.toLocaleString()}`)
                      : (lang === "bn" ? "দাম দেওয়া হয়নি" : "Prices Omitted")}
                  </div>
                  <div className="kpi-lbl">{lang === "bn" ? (result.cost_summary?.status_bn || result.cost_summary?.status) : result.cost_summary?.status}</div>
                </div>
              </div>

              {onSendToEconomics && onSendToMicrocredit && (
                <div className="pill-row" style={{ margin: "0.75rem 0" }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      const ctx = buildLinkedContext();
                      if (ctx) {
                        onSendToEconomics(ctx);
                        setActionMsg(lang === "bn" ? "সারের খরচ '১৭. একাধিক ফসলের লাভ হিসাব' পাতায় যুক্ত হয়েছে।" : "Fertilizer cost linked to Crop Profit Planner (Tab 17).");
                      }
                    }}
                  >
                    {lang === "bn" ? "লাভ হিসাব পাতায় সারের খরচ পাঠান" : "Use Cost in Crop Profit Planner"}
                  </button>
                  <button
                    className="btn btn-outline"
                    style={{ color: "#0f172a", borderColor: "#cbd5e1" }}
                    onClick={() => {
                      const ctx = buildLinkedContext();
                      if (ctx) {
                        onSendToMicrocredit(ctx);
                        setActionMsg(lang === "bn" ? "সারের ব্যয় বিবরণী '১৮. কৃষি ঋণ যাচাই' পাতায় যুক্ত হয়েছে।" : "Fertilizer breakdown linked to Farm Loan Check (Tab 18).");
                      }
                    }}
                  >
                    {lang === "bn" ? "ঋণ যাচাই পাতায় সারের খরচ পাঠান" : "Use Cost in Farm Loan Check"}
                  </button>
                </div>
              )}

              <h4>{lang === "bn" ? "প্রয়োজনীয় সার ও আপনার জমির মোট পরিমাণ" : "Fertilizer Products and Farm Quantities"}</h4>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{lang === "bn" ? "সারের নাম" : "Fertilizer Product"}</th>
                      <th>{lang === "bn" ? "মূল উপাদান" : "Nutrient"}</th>
                      <th>{lang === "bn" ? "হেক্টর প্রতি মাত্রা (কেজি)" : "Amount per Hectare (kg)"}</th>
                      <th>{lang === "bn" ? "আপনার জমির পরিমাণ (কেজি)" : "Your Farm Amount (kg)"}</th>
                      <th>{lang === "bn" ? "দর (টাকা/কেজি)" : "Price (BDT per kg)"}</th>
                      <th>{lang === "bn" ? "আনুমানিক খরচ (টাকা)" : "Estimated Cost"}</th>
                      <th>{lang === "bn" ? "হিসাবের ভিত্তি" : "Notes"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(result.fertilizer_products || []).map((p: any) => (
                      <tr key={p.product_code}>
                        <td><strong>{lang === "bn" ? (p.product_name_bn || p.product_name) : p.product_name}</strong> <small>({lang === "bn" ? (p.chemical_formula_bn || p.chemical_formula) : p.chemical_formula})</small></td>
                        <td>{lang === "bn" ? (p.primary_nutrient_bn || p.primary_nutrient) : p.primary_nutrient}</td>
                        <td>{p.rate_kg_per_ha}</td>
                        <td><strong>{p.farm_quantity_kg}</strong></td>
                        <td>{p.unit_price_bdt_per_kg ?? (lang === "bn" ? "লেখা হয়নি" : "Not entered")}</td>
                        <td>{p.estimated_cost_bdt != null ? (lang === "bn" ? `${p.estimated_cost_bdt.toLocaleString()} টাকা` : `BDT ${p.estimated_cost_bdt.toLocaleString()}`) : (lang === "bn" ? "নেই" : "Unavailable")}</td>
                        <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (p.conversion_note_bn || p.conversion_note) : p.conversion_note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h4 style={{ marginTop: "0.9rem" }}>{lang === "bn" ? "পুষ্টি উপাদান সারাংশ" : "Nutrient Requirement Summary"}</h4>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{lang === "bn" ? "পুষ্টি উপাদান" : "Nutrient"}</th>
                      <th>{lang === "bn" ? "মাটির মাত্রা" : "Soil Level"}</th>
                      <th>{lang === "bn" ? "হেক্টর প্রতি (কেজি)" : "Amount per Hectare (kg)"}</th>
                      <th>{lang === "bn" ? "জমির মোট (কেজি)" : "Total for Your Farm (kg)"}</th>
                      <th>{lang === "bn" ? "নির্দেশিকা সূত্র" : "Reference Guide"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(result.nutrient_summary || {}).map(([nut, info]: [string, any]) => (
                      <tr key={nut}>
                        <td><strong>{lang === "bn" ? (info.label_bn || nut) : nut}</strong></td>
                        <td>{lang === "bn" ? (info.stvi_class_bn || info.stvi_class) : (info.stvi_class || "Regional Target")}</td>
                        <td>{info.recommended_kg_per_ha ?? "-"}</td>
                        <td>{info.farm_total_kg ?? "-"}</td>
                        <td style={{ fontSize: "0.8rem" }}>{lang === "bn" ? (info.formula_bn || info.formula) : info.formula}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {(result.application_schedule || []).length > 0 && (
                <div style={{ marginTop: "0.9rem" }}>
                  <h4>{lang === "bn" ? "সার প্রয়োগের সময়সূচি" : "Application Timing Guide"}</h4>
                  <ul>
                    {result.application_schedule.map((s: any) => (
                      <li key={s.schedule_id} style={{ fontSize: "0.85rem", marginBottom: "0.3rem" }}>
                        <strong>
                          {lang === "bn" ? (s.crop_name_bn || s.crop_name_original) : s.crop_name_original} (
                          {lang === "bn" ? (s.yield_goal_bn || s.yield_goal) : s.yield_goal}):
                        </strong>{" "}
                        {lang === "bn" ? (s.application_instructions_bn || s.application_instructions) : s.application_instructions}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={{ marginTop: "0.9rem", fontSize: "0.8rem", color: "#475569" }}>
                <strong>{lang === "bn" ? "তথ্যসূত্র:" : "Reference:"}</strong>{" "}
                {lang === "bn" ? (result.explanation?.source_bn || result.explanation?.source_id) : result.explanation?.source_id} |{" "}
                {lang === "bn" ? "জমির মাপ:" : "Area Conversion:"}{" "}
                {lang === "bn" ? (result.explanation?.area_conversion_bn || result.explanation?.area_conversion) : result.explanation?.area_conversion}
              </div>
            </>
          )}
        </div>
      )}

      {planningMode === "multi" && mcResult && (
        <div className="card">
          <h3>
            {lang === "bn" ? "সকল ফসলের সার ফলাফল" : "Multi Crop Fertilizer Summary"} —{" "}
            <span className="badge badge-ok">{lang === "bn" ? (mcResult.status_label_bn || mcResult.status) : (mcResult.status_label || mcResult.status)}</span>
          </h3>
          {(mcResult.warnings || []).length > 0 && (
            <div className="banner-warn" style={{ marginBottom: "0.75rem" }}>
              {(lang === "bn" ? (mcResult.warnings_bn || mcResult.warnings) : mcResult.warnings).map((w: string, i: number) => (
                <div key={i}>• {w}</div>
              ))}
            </div>
          )}

          <h4>{lang === "bn" ? "ফসলভিত্তিক সার হিসাব" : "Breakdown by Crop"}</h4>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{lang === "bn" ? "ফসল" : "Crop"}</th>
                  <th>{lang === "bn" ? "মৌসুম" : "Season"}</th>
                  <th>{lang === "bn" ? "জমি (শতাংশ)" : "Area (decimals)"}</th>
                  <th>{lang === "bn" ? "অবস্থা" : "Status"}</th>
                  <th>{lang === "bn" ? "সময়সূচি" : "Timing Guide"}</th>
                  <th>{lang === "bn" ? "মন্তব্য" : "Notes"}</th>
                </tr>
              </thead>
              <tbody>
                {(mcResult.crop_results || []).map((cr: any, i: number) => (
                  <tr key={i}>
                    <td><strong>{lang === "bn" ? (cr.crop_name_bn || cr.crop_name) : (cr.crop_name || cr.crop_id)}</strong></td>
                    <td>{seasonLabel(cr.season)}</td>
                    <td>{cr.farm_area?.area_decimal ?? "-"}</td>
                    <td><span className="badge badge-ok">{lang === "bn" ? (cr.recommendation_status_bn || cr.recommendation_status) : cr.recommendation_status}</span></td>
                    <td>{lang === "bn" ? (cr.schedule_status_bn || cr.schedule_status || "তথ্য নেই") : (cr.schedule_status || "Not recorded")}</td>
                    <td style={{ fontSize: "0.8rem" }}>{(lang === "bn" ? (cr.warnings_bn || cr.warnings) : cr.warnings || []).slice(0, 2).join(" | ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 style={{ marginTop: "0.9rem" }}>{lang === "bn" ? "সকল জমির সম্মিলিত সার প্রয়োজন" : "Total Combined Fertilizer Needed"}</h4>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{lang === "bn" ? "সারের নাম" : "Fertilizer"}</th>
                  <th>{lang === "bn" ? "মোট পরিমাণ (কেজি)" : "Total Quantity (kg)"}</th>
                  <th>{lang === "bn" ? "দর (টাকা/কেজি)" : "Price (BDT/kg)"}</th>
                  <th>{lang === "bn" ? "আনুমানিক খরচ (টাকা)" : "Estimated Cost"}</th>
                </tr>
              </thead>
              <tbody>
                {(mcResult.aggregate_products || []).map((ap: any) => (
                  <tr key={ap.product_code}>
                    <td><strong>{lang === "bn" ? (ap.product_name_bn || ap.product_name) : ap.product_name}</strong></td>
                    <td>{ap.total_farm_quantity_kg}</td>
                    <td>{ap.unit_price_bdt_per_kg ?? (lang === "bn" ? "লেখা হয়নি" : "Not entered")}</td>
                    <td>{ap.estimated_cost_bdt != null ? (lang === "bn" ? `${ap.estimated_cost_bdt.toLocaleString()} টাকা` : `BDT ${ap.estimated_cost_bdt.toLocaleString()}`) : (lang === "bn" ? "নেই" : "Unavailable")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "0.6rem", fontWeight: 600 }}>
            {lang === "bn" ? `মোট সারের আনুমানিক খরচ (${mcResult.cost_status_bn}):` : `Total Estimated Fertilizer Cost (${mcResult.cost_status}):`}{" "}
            {mcResult.total_fertilizer_cost_bdt != null
              ? (lang === "bn" ? `${mcResult.total_fertilizer_cost_bdt.toLocaleString()} টাকা` : `BDT ${mcResult.total_fertilizer_cost_bdt.toLocaleString()}`)
              : (lang === "bn" ? "দাম দেওয়া হয়নি" : "Prices not entered")}
          </p>
        </div>
      )}
    </div>
  );
};
