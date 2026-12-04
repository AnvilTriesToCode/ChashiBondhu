import React, { useEffect, useState } from "react";
import {
  SAMPLE_APP_INFO,
  SAMPLE_BACKTEST,
  SAMPLE_CLIMATE,
  SAMPLE_CONFIGS,
  SAMPLE_CROPS,
  SAMPLE_DASHBOARD,
  SAMPLE_FLOOD,
  SAMPLE_GEO_UNITS,
  SAMPLE_MAP_LAYERS,
  SAMPLE_SAVED_CALCULATIONS,
  getMarketAnalytics,
  getSoil,
  getSoilGrids,
  getSuitability,
} from "./data/sampleData";
import {
  ClimateIntelligenceScreen,
  CropSuitabilityScreen,
  DashboardScreen,
  FloodRiskScreen,
  MapScreen,
  MarketIntelligenceScreen,
  SoilIntelligenceScreen,
} from "./components/OverviewScreens";
import {
  CropOptimizationScreen,
  FarmEconomicsScreen,
  IntegratedRecommendationScreen,
  QualityMethodologyScreen,
  RunHistoryScreen,
  AppInfoScreen,
  ScenarioSimulatorScreen,
} from "./components/PlanningScreens";
import {
  CropDecisionSupportScreen,
  HistoricalStatsFreshnessScreen,
  MicrocreditLenderScreen,
  EconomicsComparisonScreen,
} from "./components/DecisionScreens";
import { FertilizerAdvisorScreen, LinkedFertilizerContext } from "./components/FertilizerScreens";
import { Lang, TRANSLATIONS } from "./i18n/translations";

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>("en");
  const [tab, setTab] = useState<string>("dashboard");

  const [upazilas, setUpazilas] = useState<any[]>([]);
  const [unions, setUnions] = useState<any[]>([]);
  const [crops, setCrops] = useState<any[]>([]);
  const [selectedUpazila, setSelectedUpazila] = useState<string>("BD309395");
  const [selectedAdminUnit, setSelectedAdminUnit] = useState<string>("BD309395142");
  const [selectedGrid, setSelectedGrid] = useState<string | null>(null);
  const [season, setSeason] = useState<"Kharif-1" | "Kharif-2" | "Rabi">("Rabi");
  const [selectedCrop, setSelectedCrop] = useState<string>("CROP_03_RICE_BORO");
  const [selectedCrops, setSelectedCrops] = useState<string[]>(["CROP_03_RICE_BORO", "CROP_07_POTATO"]);

  const [dash, setDash] = useState<any>(null);
  const [mapLayers, setMapLayers] = useState<any>(null);
  const [suitabilityData, setSuitabilityData] = useState<any>(null);
  const [soilData, setSoilData] = useState<any>(null);
  const [soilGrids, setSoilGrids] = useState<any>(null);
  const [climateData, setClimateData] = useState<any>(null);
  const [backtestData, setBacktestData] = useState<any>(null);
  const [floodData, setFloodData] = useState<any>(null);
  const [mktPriceType, setMktPriceType] = useState<"wholesale" | "retail">("wholesale");
  const [mktSupp, setMktSupp] = useState<boolean>(false);
  const [marketAnalytics, setMarketAnalytics] = useState<any>(null);
  const [configsData, setConfigsData] = useState<any>(null);
  const [linkedFertilizer, setLinkedFertilizer] = useState<LinkedFertilizerContext | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    setUpazilas(SAMPLE_GEO_UNITS.filter((u) => u.administrative_type === "Upazila"));
    setUnions(SAMPLE_GEO_UNITS.filter((u) => ["Union", "Municipality", "Cantonment"].includes(u.administrative_type)));
    setCrops(SAMPLE_CROPS);
    setDash(SAMPLE_DASHBOARD);
    setConfigsData(SAMPLE_CONFIGS);
    setMapLayers(SAMPLE_MAP_LAYERS);
  }, []);

  useEffect(() => {
    setSuitabilityData(getSuitability(selectedAdminUnit, season));
    setSoilData(getSoil(selectedAdminUnit, selectedCrop));
    setSoilGrids(getSoilGrids(selectedUpazila));
    setClimateData(SAMPLE_CLIMATE);
    setBacktestData(SAMPLE_BACKTEST);
    setFloodData(SAMPLE_FLOOD);
  }, [selectedAdminUnit, selectedUpazila, selectedGrid, season, selectedCrop]);

  useEffect(() => {
    setMarketAnalytics(getMarketAnalytics(selectedUpazila, selectedCrop, mktPriceType, mktSupp));
  }, [selectedCrop, selectedUpazila, mktPriceType, mktSupp]);

  const filteredUnions = unions.filter((u) => u.upazila_id === selectedUpazila || u.verification_status === "EXCEPTION_UNMATCHED");

  const handleUpazilaChange = (upz: string) => {
    setSelectedUpazila(upz);
    setSelectedGrid(null);
    const first = unions.find((u) => u.upazila_id === upz);
    if (first) setSelectedAdminUnit(first.admin_unit_id);
  };

  const selectedUpazilaObj = upazilas.find((u) => u.admin_unit_id === selectedUpazila);
  const selectedUpazilaName = selectedUpazilaObj
    ? (lang === "bn" ? selectedUpazilaObj.upazila_name_bn || selectedUpazilaObj.upazila_name : selectedUpazilaObj.upazila_name)
    : selectedUpazila;

  const navItems: Array<[string, string]> = [
    ["dashboard", t.navDashboard],
    ["map", t.navMap],
    ["suitability", t.navSuitability],
    ["soil", t.navSoil],
    ["climate", t.navClimate],
    ["flood", t.navFlood],
    ["market", t.navMarket],
    ["economics", t.navEconomics],
    ["scenarios", t.navScenarios],
    ["optimization", t.navOptimization],
    ["integrated", t.navIntegrated],
    ["quality", t.navQuality],
    ["runs", t.navRuns],
    ["app_info", t.navAppInfo],
    ["decision_support", t.navDecisionSupport],
    ["historical_stats", t.navHistoricalStats],
    ["economics_compare", t.navEconomicsComparison],
    ["microcredit", t.navMicrocredit],
    ["fertilizer", t.navFertilizer],
  ];

  return (
    <div>
      <header className="topbar">
        <div>
          <div className="topbar-title">{t.brand} ({t.pilotBadge})</div>
          <div className="topbar-sub">{t.tagline}</div>
        </div>
        <div className="lang-toggle" style={{ display: "flex", gap: "0.5rem" }}>
          <button className={`btn ${lang === "en" ? "btn-secondary" : "btn-outline"}`} onClick={() => setLang("en")}>English</button>
          <button className={`btn ${lang === "bn" ? "btn-secondary" : "btn-outline"}`} onClick={() => setLang("bn")}>বাংলা</button>
        </div>
      </header>

      <nav className="nav-strip">
        {navItems.map(([k, lbl]) => (
          <button key={k} className={`nav-tab ${tab === k ? "active" : ""}`} onClick={() => setTab(k)}>
            {lbl}
          </button>
        ))}
      </nav>

      <main className="container">
        <div className="banner-info" style={{ background: "#eff6ff", border: "1px solid #3b82f6", borderLeft: "5px solid #1d4ed8", padding: "0.75rem 1rem", borderRadius: "8px", marginBottom: "1rem", fontSize: "0.9rem" }}>
          <strong>{t.mockupModeLabel}:</strong> {t.mockupBanner}
        </div>

        <div className="card" style={{ padding: "0.75rem" }}>
          <div className="grid-3">
            <div>
              <label>{t.selectUpazila}</label>
              <select value={selectedUpazila} onChange={(e) => handleUpazilaChange(e.target.value)}>
                {upazilas.map((u) => (
                  <option key={u.admin_unit_id} value={u.admin_unit_id}>
                    {lang === "bn" ? (u.upazila_name_bn || u.upazila_name) : u.upazila_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>{t.selectUnion}</label>
              <select value={selectedAdminUnit} onChange={(e) => { setSelectedAdminUnit(e.target.value); setSelectedGrid(null); }}>
                {filteredUnions.map((u) => (
                  <option key={u.admin_unit_id} value={u.admin_unit_id}>
                    {lang === "bn" ? (u.union_name_bn || u.union_name) : u.union_name}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              <div>
                <label>{t.selectSeason}</label>
                <select value={season} onChange={(e) => setSeason(e.target.value as any)}>
                  <option value="Rabi">{t.seasonRabi}</option>
                  <option value="Kharif-1">{t.seasonKharif1}</option>
                  <option value="Kharif-2">{t.seasonKharif2}</option>
                </select>
              </div>
              <div>
                <label>{t.selectCrop}</label>
                <select value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)}>
                  {crops.map((c) => (
                    <option key={c.crop_id} value={c.crop_id}>{lang === "bn" ? c.crop_name_bn : c.standard_crop_name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {tab === "dashboard" && <DashboardScreen lang={lang} dash={dash} onNavigate={setTab} />}
        {tab === "map" && (
          <MapScreen
            lang={lang}
            layersData={mapLayers}
            selectedAdminId={selectedAdminUnit}
            onSelectAdminUnit={(aid, gid) => {
              const matched = unions.find((u) => u.admin_unit_id === aid);
              if (matched?.upazila_id) setSelectedUpazila(matched.upazila_id);
              setSelectedAdminUnit(aid);
              setSelectedGrid(gid || null);
            }}
          />
        )}
        {tab === "suitability" && <CropSuitabilityScreen lang={lang} data={suitabilityData} adminUnitId={selectedAdminUnit} season={season} cropId={selectedCrop} />}
        {tab === "soil" && <SoilIntelligenceScreen lang={lang} soil={soilData} gridSummary={soilGrids} adminUnitId={selectedAdminUnit} cropId={selectedCrop} onSelectGrid={setSelectedGrid} />}
        {tab === "climate" && <ClimateIntelligenceScreen lang={lang} climate={climateData} backtest={backtestData} adminUnitId={selectedAdminUnit} season={season} />}
        {tab === "flood" && <FloodRiskScreen lang={lang} flood={floodData} adminUnitId={selectedAdminUnit} season={season} />}
        {tab === "market" && (
          <MarketIntelligenceScreen
            lang={lang}
            coverage={dash?.market_coverage || []}
            analytics={marketAnalytics}
            adminUnitId={selectedAdminUnit}
            cropId={selectedCrop}
            priceType={mktPriceType}
            includeSupp={mktSupp}
            onTogglePriceType={setMktPriceType}
            onToggleSupp={setMktSupp}
          />
        )}
        {tab === "economics" && <FarmEconomicsScreen lang={lang} adminUnitId={selectedAdminUnit} season={season} cropId={selectedCrop} crops={crops} />}
        {tab === "scenarios" && <ScenarioSimulatorScreen lang={lang} adminUnitId={selectedAdminUnit} season={season} cropId={selectedCrop} />}
        {tab === "optimization" && <CropOptimizationScreen lang={lang} adminUnitId={selectedAdminUnit} season={season} />}
        {tab === "integrated" && <IntegratedRecommendationScreen lang={lang} adminUnitId={selectedAdminUnit} gridId={selectedGrid} season={season} />}
        {tab === "quality" && <QualityMethodologyScreen lang={lang} limitations={dash?.limitations || []} configs={configsData} />}
        {tab === "runs" && <RunHistoryScreen lang={lang} runs={SAMPLE_SAVED_CALCULATIONS} />}
        {tab === "app_info" && <AppInfoScreen lang={lang} info={SAMPLE_APP_INFO} />}
        {tab === "decision_support" && (
          <CropDecisionSupportScreen
            lang={lang}
            adminUnitId={selectedAdminUnit}
            gridId={selectedGrid}
            season={season}
            crops={crops}
            selectedCrops={selectedCrops}
            onChangeSelectedCrops={setSelectedCrops}
          />
        )}
        {tab === "historical_stats" && (
          <HistoricalStatsFreshnessScreen
            lang={lang}
            upazilaId={selectedUpazila}
            upazilaName={selectedUpazilaName}
            cropId={selectedCrop}
            crops={crops}
            season={season}
          />
        )}
        {tab === "economics_compare" && (
          <EconomicsComparisonScreen
            lang={lang}
            season={season}
            crops={crops}
            selectedCrops={selectedCrops}
            linkedFertilizer={linkedFertilizer}
          />
        )}
        {tab === "microcredit" && (
          <MicrocreditLenderScreen
            lang={lang}
            adminUnitId={selectedAdminUnit}
            season={season}
            cropId={selectedCrop}
            linkedFertilizer={linkedFertilizer}
          />
        )}
        {tab === "fertilizer" && (
          <FertilizerAdvisorScreen
            lang={lang}
            adminUnitId={selectedAdminUnit}
            gridId={selectedGrid}
            cropId={selectedCrop}
            crops={crops}
            season={season}
            onSendToEconomics={(ctx) => {
              setLinkedFertilizer(ctx);
              setSelectedCrop(ctx.crop_id);
              if (!selectedCrops.includes(ctx.crop_id)) {
                setSelectedCrops([...selectedCrops, ctx.crop_id]);
              }
            }}
            onSendToMicrocredit={(ctx) => {
              setLinkedFertilizer(ctx);
              setSelectedCrop(ctx.crop_id);
            }}
          />
        )}
      </main>
    </div>
  );
};
