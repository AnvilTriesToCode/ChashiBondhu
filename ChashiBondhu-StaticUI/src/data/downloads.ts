/**
 * In-browser file saving for summaries and data copies.
 * Everything is generated on the device from the built-in sample data.
 */

import { computeFertilizerSingle, computeMicrocredit } from "./sampleData";

export type AnalyticalReportType =
  | "crop_suitability"
  | "soil_intelligence"
  | "climate_summary"
  | "flood_exposure"
  | "market_analysis"
  | "farm_economics"
  | "scenario_comparison"
  | "integrated_recommendation";

const REPORT_TITLES: Record<AnalyticalReportType, string> = {
  crop_suitability: "Crop Suitability",
  soil_intelligence: "Soil Health",
  climate_summary: "Climate Summary",
  flood_exposure: "Flood Risk",
  market_analysis: "Market Prices",
  farm_economics: "Farm Budget",
  scenario_comparison: "Scenario Comparison",
  integrated_recommendation: "Crop Recommendation",
};

const SAMPLE_NOTE = "Illustrative sample only. Figures are built-in demonstration values, not live data or official advice.";

function saveFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function saveJson(filename: string, data: unknown): void {
  saveFile(filename, JSON.stringify(data, null, 2), "application/json");
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export function saveAnalyticalReport(params: {
  report_type: AnalyticalReportType;
  admin_unit_id: string;
  grid_id?: string | null;
  season?: string;
  crop_id?: string;
  format: "summary" | "data";
  economic_assumptions?: Record<string, unknown> | null;
}): void {
  const base = `chashi_bondhu_${params.report_type}_${params.admin_unit_id}`;
  if (params.format === "data") {
    saveJson(`${base}.json`, { report: REPORT_TITLES[params.report_type], note: SAMPLE_NOTE, ...params, format: undefined });
    return;
  }
  const lines = [
    `Chashi Bondhu - ${REPORT_TITLES[params.report_type]} Summary`,
    "",
    `Area: ${params.admin_unit_id}${params.grid_id ? ` / ${params.grid_id}` : ""}`,
    `Season: ${formatValue(params.season)}`,
    `Crop: ${formatValue(params.crop_id)}`,
  ];
  if (params.economic_assumptions) {
    lines.push("", "Budget assumptions:");
    for (const [k, v] of Object.entries(params.economic_assumptions)) lines.push(`  ${k}: ${formatValue(v)}`);
  }
  lines.push("", SAMPLE_NOTE, "");
  saveFile(`${base}.txt`, lines.join("\n"), "text/plain");
}

export function saveLoanSummary(payload: Record<string, unknown>): void {
  saveJson(`chashi_bondhu_loan_summary_${payload.admin_unit_id}_${payload.crop_id}.json`, {
    note: SAMPLE_NOTE,
    summary: computeMicrocredit(payload),
  });
}

export function saveFertilizerSummary(payload: Record<string, unknown>): void {
  saveJson(`chashi_bondhu_fertilizer_summary_${payload.admin_unit_id}_${payload.crop_id}.json`, {
    note: SAMPLE_NOTE,
    summary: computeFertilizerSingle(payload),
  });
}
