import React, { useMemo, useState } from "react";
import { Lang } from "../i18n/translations";

interface Props {
  lang: Lang;
  layersData: any;
  selectedAdminId: string;
  onSelectAdminUnit: (adminUnitId: string, gridId?: string) => void;
}

function walkCoords(geom: any, cb: (lon: number, lat: number) => void) {
  if (!geom) return;
  const t = geom.type;
  const c = geom.coordinates;
  if (t === "Point") cb(c[0], c[1]);
  else if (t === "LineString" || t === "MultiPoint") c.forEach((p: number[]) => cb(p[0], p[1]));
  else if (t === "Polygon" || t === "MultiLineString") c.forEach((ring: number[][]) => ring.forEach((p) => cb(p[0], p[1])));
  else if (t === "MultiPolygon") c.forEach((poly: number[][][]) => poly.forEach((ring) => ring.forEach((p) => cb(p[0], p[1]))));
}

function ringToPath(ring: number[][], proj: (lon: number, lat: number) => [number, number]): string {
  return (
    ring
      .map((p, i) => {
        const [x, y] = proj(p[0], p[1]);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ") + " Z"
  );
}

function geomToPath(geom: any, proj: (lon: number, lat: number) => [number, number]): string {
  if (!geom) return "";
  if (geom.type === "Polygon") {
    return geom.coordinates.map((r: number[][]) => ringToPath(r, proj)).join(" ");
  }
  if (geom.type === "MultiPolygon") {
    return geom.coordinates
      .map((poly: number[][][]) => poly.map((r: number[][]) => ringToPath(r, proj)).join(" "))
      .join(" ");
  }
  if (geom.type === "LineString") {
    return geom.coordinates
      .map((p: number[], i: number) => {
        const [x, y] = proj(p[0], p[1]);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }
  if (geom.type === "MultiLineString") {
    return geom.coordinates
      .map((line: number[][]) =>
        line
          .map((p: number[], i: number) => {
            const [x, y] = proj(p[0], p[1]);
            return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ")
      )
      .join(" ");
  }
  return "";
}

export const TangailMap: React.FC<Props> = ({ lang, layersData, selectedAdminId, onSelectAdminUnit }) => {
  const [layerMode, setLayerMode] = useState<"flood" | "market" | "admin">("flood");
  const [showRivers, setShowRivers] = useState(true);
  const [showStations, setShowStations] = useState(true);
  const [showGrids, setShowGrids] = useState(true);
  const [hoverInfo, setHoverInfo] = useState<string>("");
  const [zoom, setZoom] = useState<number>(1);

  const bounds = useMemo(() => {
    let minLon = 999,
      maxLon = -999,
      minLat = 999,
      maxLat = -999;
    const feats = layersData?.unions_geojson?.features || [];
    feats.forEach((f: any) =>
      walkCoords(f.geometry, (lon, lat) => {
        if (lon < minLon) minLon = lon;
        if (lon > maxLon) maxLon = lon;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      })
    );
    if (minLon > 900) return { minLon: 89.7, maxLon: 90.35, minLat: 23.98, maxLat: 24.82 };
    return { minLon, maxLon, minLat, maxLat };
  }, [layersData]);

  const W = 680;
  const H = 640;
  const pad = 24;
  const proj = (lon: number, lat: number): [number, number] => {
    const x = pad + ((lon - bounds.minLon) / Math.max(0.001, bounds.maxLon - bounds.minLon)) * (W - pad * 2);
    const y = H - pad - ((lat - bounds.minLat) / Math.max(0.001, bounds.maxLat - bounds.minLat)) * (H - pad * 2);
    return [x, y];
  };

  const unions = layersData?.unions_geojson?.features || [];
  const rivers = layersData?.rivers_geojson?.features || [];
  const stations = layersData?.ffwc_stations_geojson?.features || [];
  const grids = layersData?.soil_grids || [];

  const getFill = (props: any) => {
    if (layerMode === "market") {
      return props?.dam_reporting_status === "ACTIVE_REPORTING" ? "#16a34a" : "#e2e8f0";
    }
    if (layerMode === "flood") {
      const r = props?.flood_risk?.mean_monsoon_risk_3yr;
      if (r == null) return "#cbd5e1";
      if (r >= 45) return "#dc2626";
      if (r >= 25) return "#f59e0b";
      return "#4ade80";
    }
    return "#bbf7d0";
  };

  const formatUnionHover = (p: any, uid: string) => {
    const upz = lang === "bn" ? (p.upazila_name_bn || p.upazila_name || "") : (p.upazila_name || p.ADM3_EN || "");
    const un = lang === "bn" ? (p.union_name_bn || p.union_name || uid) : (p.union_name || p.ADM4_EN || uid);
    const score = p.flood_risk?.mean_monsoon_risk_3yr;
    const mktAvail = p.dam_reporting_status === "ACTIVE_REPORTING";
    if (lang === "bn") {
      return `${upz} উপজেলার ${un} | বন্যা ঝুঁকি মাত্রা: ${score ?? "তথ্য নেই"} | বাজার দর: ${mktAvail ? "পাওয়া যায়" : "নেই"}`;
    }
    return `${un} (${upz}) | Flood Risk Score: ${score ?? "Not recorded"} | Market Prices: ${mktAvail ? "Available" : "Not available"}`;
  };

  return (
    <div>
      <div className="pill-row">
        <button className={`nav-tab ${layerMode === "flood" ? "active" : ""}`} onClick={() => setLayerMode("flood")}>
          {lang === "bn" ? "বন্যার ঝুঁকি স্তর" : "Flood Risk View"}
        </button>
        <button className={`nav-tab ${layerMode === "market" ? "active" : ""}`} onClick={() => setLayerMode("market")}>
          {lang === "bn" ? "বাজার দর প্রাপ্তি (১২টির মধ্যে ৩টি)" : "Market Data Coverage (3 of 12)"}
        </button>
        <button className={`nav-tab ${layerMode === "admin" ? "active" : ""}`} onClick={() => setLayerMode("admin")}>
          {lang === "bn" ? "এলাকার সীমানা" : "Area Boundaries"}
        </button>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, margin: 0 }}>
          <input type="checkbox" style={{ width: 18, minHeight: 18 }} checked={showRivers} onChange={(e) => setShowRivers(e.target.checked)} />
          {lang === "bn" ? "নদী" : "Rivers"}
        </label>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, margin: 0 }}>
          <input type="checkbox" style={{ width: 18, minHeight: 18 }} checked={showStations} onChange={(e) => setShowStations(e.target.checked)} />
          {lang === "bn" ? "নদীর পানি মাপার কেন্দ্র" : "River Gauges"}
        </label>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, margin: 0 }}>
          <input type="checkbox" style={{ width: 18, minHeight: 18 }} checked={showGrids} onChange={(e) => setShowGrids(e.target.checked)} />
          {lang === "bn" ? "মাটির নমুনা বিন্দু" : "Soil Points"}
        </label>
        <button className="btn btn-secondary" onClick={() => setZoom((z) => Math.min(3, +(z + 0.3).toFixed(1)))}>+</button>
        <button className="btn btn-secondary" onClick={() => setZoom((z) => Math.max(1, +(z - 0.3).toFixed(1)))}>−</button>
      </div>

      <div className="banner-warn" style={{ marginBottom: "0.5rem" }}>
        {hoverInfo || (lang === "bn" ? "বিস্তারিত দেখতে টাঙ্গাইলের যেকোনো ইউনিয়ন, মাটির বিন্দু বা নদী কেন্দ্রে ক্লিক করুন বা মাউস রাখুন।" : "Click or hover over any Tangail area, soil point, or river gauge to inspect details.")}
      </div>

      <div className="chart-box" style={{ maxHeight: 580, overflow: "auto", textAlign: "center" }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: `${Math.round(100 * zoom)}%`, maxWidth: zoom === 1 ? 660 : 2000, height: "auto", background: "#f8fafc" }}>
          {unions.map((f: any, idx: number) => {
            const p = f.properties || {};
            const uid = p.union_id || p.ADM4_PCODE || p.admin_unit_id || `u_${idx}`;
            const isSel = uid === selectedAdminId;
            return (
              <path
                key={uid}
                d={geomToPath(f.geometry, proj)}
                fill={getFill(p)}
                fillOpacity={isSel ? 0.95 : 0.72}
                stroke={isSel ? "#0f172a" : "#475569"}
                strokeWidth={isSel ? 2.2 : 0.65}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHoverInfo(formatUnionHover(p, uid))}
                onClick={() => {
                  setHoverInfo(formatUnionHover(p, uid));
                  onSelectAdminUnit(uid);
                }}
              />
            );
          })}

          {showRivers &&
            rivers.map((rf: any, idx: number) => (
              <path key={`rv_${idx}`} d={geomToPath(rf.geometry, proj)} fill="none" stroke="#0284c7" strokeWidth={1.3} strokeOpacity={0.75} pointerEvents="none" />
            ))}

          {showGrids &&
            grids.map((g: any) => {
              if (g.centroid_lon == null || g.centroid_lat == null) return null;
              const [cx, cy] = proj(g.centroid_lon, g.centroid_lat);
              const color = g.ag_soil_coverage_pct < 50 ? "#ef4444" : "#15803d";
              const msg =
                lang === "bn"
                  ? `মাটির নমুনা এলাকা (${g.upazila_name_bn || g.upazila_name}, ${g.union_name_bn || g.union_name}): আবাদি জমি ${g.ag_soil_coverage_pct}%, মাটির পিএইচ ${g.soil_ph_midpoint ?? "তথ্য নেই"}`
                  : `Soil Sample Area (${g.upazila_name}, ${g.union_name}): Farm land ${g.ag_soil_coverage_pct}%, Soil pH ${g.soil_ph_midpoint ?? "Not recorded"}`;
              return (
                <circle
                  key={g.grid_id}
                  cx={cx}
                  cy={cy}
                  r={2.5}
                  fill={color}
                  opacity={0.75}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHoverInfo(msg)}
                  onClick={() => {
                    setHoverInfo(msg);
                    onSelectAdminUnit(g.admin_unit_id, g.grid_id);
                  }}
                />
              );
            })}

          {showStations &&
            stations.map((sf: any, idx: number) => {
              const c = sf.geometry?.coordinates;
              if (!c) return null;
              const [sx, sy] = proj(c[0], c[1]);
              const sp = sf.properties || {};
              const msg =
                lang === "bn"
                  ? `নদীর পানি মাপার কেন্দ্র: ${sp.station_name_bn || sp.station_name || "কেন্দ্র"}`
                  : `River Gauge Station: ${sp.station_name || "Station"}`;
              return (
                <g key={`st_${idx}`} onMouseEnter={() => setHoverInfo(msg)}>
                  <polygon points={`${sx},${sy - 6} ${sx - 5},${sy + 4} ${sx + 5},${sy + 4}`} fill="#1e3a8a" stroke="#fff" strokeWidth={1} />
                </g>
              );
            })}
        </svg>
      </div>

      <div className="pill-row" style={{ marginTop: 8, fontSize: "0.82rem" }}>
        {layerMode === "flood" && (
          <>
            <span className="badge badge-ok">{lang === "bn" ? "কম বন্যা ঝুঁকি" : "Lower Risk (Under 25)"}</span>
            <span className="badge badge-warn">{lang === "bn" ? "মাঝারি বন্যা ঝুঁকি" : "Moderate Risk (25 to 44)"}</span>
            <span className="badge badge-bad">{lang === "bn" ? "বেশি বন্যা ঝুঁকি" : "Higher Risk (45 and above)"}</span>
          </>
        )}
        {layerMode === "market" && (
          <>
            <span className="badge badge-ok">
              {lang === "bn" ? "বাজার দর সক্রিয় (ধনবাড়ী, মধুপুর, টাঙ্গাইল সদর)" : "Market Prices Available (Dhanbari, Madhupur, Tangail Sadar)"}
            </span>
            <span className="badge badge-warn">
              {lang === "bn" ? "বাজার দর তথ্য নেই (৯টি উপজেলা)" : "No Market Data (9 Subdistricts)"}
            </span>
          </>
        )}
        <span className="badge badge-info">
          {lang === "bn"
            ? "নীল রেখা: নদী | নীল ত্রিভুজ: পানির উচ্চতা কেন্দ্র | বিন্দু: মাটির নমুনা (লাল বিন্দু মানে কম আবাদি জমি)"
            : "Blue Lines: Rivers | Blue Triangles: River Gauges | Dots: Soil Points (Red means low farmland share)"}
        </span>
      </div>
    </div>
  );
};
