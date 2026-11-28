"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)") — not var(), the map draws on a canvas
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// OpenStreetMap with a custom look, built from one color (MapLibre GL + free OpenFreeMap vector tiles).
// theme: "light" | "dark" | "mono" (everything in shades of the color) | "ancient" (parchment, sepia ink, like an old atlas)
//
//   <StyledMap className="h-[28rem]" theme="dark" color="cyan" center={[7.68, 45.07]} zoom={12} />
//
// The style builder is exported too, to use the same look with <PinMap mapStyle={…} />:
//   import { makeMapStyle } from "./styled-map";
//   <PinMap mapStyle={makeMapStyle("ancient", "#7c2d12")} pins={…} />
//
// Needs: npm install maplibre-gl, and its worker copied to public/ (see workerUrl):
//   mkdir -p public/maplibre && cp node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs public/maplibre/

const TILES = "https://tiles.openfreemap.org/planet";
const GLYPHS = "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf";

// any CSS color → [r, g, b] (the browser parses it)
function rgb(color) {
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.fillStyle = color;
    const hex = ctx.fillStyle; // always "#rrggbb" for opaque colors
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}
// mix two colors: t = 0 → a, t = 1 → b
function mix(a, b, t) {
    const [x, y] = [rgb(a), rgb(b)];
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(", ")})`;
}

function palette(theme, c) {
    switch (theme) {
        case "dark":
            return { land: "#0f172a", water: mix(c, "#020617", 0.65), park: "#13233a", building: "#1e293b", road: "#334155", major: c, boundary: mix(c, "#0f172a", 0.4), label: "#cbd5e1", halo: "#0f172a" };
        case "mono":
            return { land: mix(c, "white", 0.9), water: mix(c, "white", 0.45), park: mix(c, "white", 0.78), building: mix(c, "white", 0.7), road: "white", major: mix(c, "white", 0.25), boundary: c, label: mix(c, "black", 0.55), halo: mix(c, "white", 0.9) };
        case "ancient":
            return { land: "#ecdcb4", water: mix(c, "#b5bfa4", 0.75), park: "#d6c99a", building: "#d8c193", road: "#c9a978", major: "#7a4b2a", boundary: "#7a4b2a", label: "#3b2412", halo: "#ecdcb4" };
        default: // light
            return { land: "#f8fafc", water: mix(c, "white", 0.55), park: "#e3efe1", building: "#e8e8ec", road: "white", major: mix(c, "white", 0.35), boundary: mix(c, "#64748b", 0.5), label: "#334155", halo: "white" };
    }
}

// A full MapLibre style (OpenMapTiles schema) in the colors of the theme
export function makeMapStyle(theme = "light", color = "blue") {
    const p = palette(theme, COLORS[color] ?? color);
    const font = theme === "ancient" ? ["Noto Sans Italic"] : ["Noto Sans Regular"];
    const bold = ["Noto Sans Bold"];
    const roads = (classes) => ["in", ["get", "class"], ["literal", classes]];
    const width = (min, max) => ["interpolate", ["exponential", 1.5], ["zoom"], 6, min, 18, max];
    return {
        version: 8,
        glyphs: GLYPHS,
        sources: { osm: { type: "vector", url: TILES, attribution: '© <a href="https://openfreemap.org">OpenFreeMap</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' } },
        layers: [
            { id: "land", type: "background", paint: { "background-color": p.land } },
            { id: "park", type: "fill", source: "osm", "source-layer": "park", paint: { "fill-color": p.park } },
            { id: "wood", type: "fill", source: "osm", "source-layer": "landcover", filter: ["in", ["get", "class"], ["literal", ["wood", "grass"]]], paint: { "fill-color": p.park, "fill-opacity": 0.6 } },
            { id: "water", type: "fill", source: "osm", "source-layer": "water", paint: { "fill-color": p.water } },
            { id: "waterway", type: "line", source: "osm", "source-layer": "waterway", paint: { "line-color": p.water, "line-width": width(0.5, 6) } },
            { id: "building", type: "fill", source: "osm", "source-layer": "building", minzoom: 13, paint: { "fill-color": p.building, "fill-opacity": 0.9 } },
            { id: "roads-minor", type: "line", source: "osm", "source-layer": "transportation", filter: roads(["minor", "service", "track", "path"]), minzoom: 12,
                layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": p.road, "line-width": width(0.5, 10) } },
            { id: "roads", type: "line", source: "osm", "source-layer": "transportation", filter: roads(["secondary", "tertiary"]),
                layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": p.road, "line-width": width(0.6, 16) } },
            { id: "roads-major", type: "line", source: "osm", "source-layer": "transportation", filter: roads(["motorway", "trunk", "primary"]),
                layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": p.major, "line-width": width(0.8, 20) } },
            { id: "boundary", type: "line", source: "osm", "source-layer": "boundary", filter: ["<=", ["get", "admin_level"], 4],
                paint: { "line-color": p.boundary, "line-width": 1.2, "line-dasharray": [3, 2] } },
            { id: "road-names", type: "symbol", source: "osm", "source-layer": "transportation_name", minzoom: 13,
                layout: { "symbol-placement": "line", "text-field": ["get", "name"], "text-font": font, "text-size": 11 },
                paint: { "text-color": p.label, "text-halo-color": p.halo, "text-halo-width": 1.5 } },
            { id: "water-names", type: "symbol", source: "osm", "source-layer": "water_name",
                layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Italic"], "text-size": 13, "text-letter-spacing": 0.2 },
                paint: { "text-color": mix(p.water, p.label, 0.6), "text-halo-color": p.halo, "text-halo-width": 1 } },
            { id: "places", type: "symbol", source: "osm", "source-layer": "place", filter: ["in", ["get", "class"], ["literal", ["city", "town", "village", "suburb"]]],
                layout: { "text-field": ["get", "name"], "text-font": bold, "text-size": ["match", ["get", "class"], "city", 15, "town", 13, 11] },
                paint: { "text-color": p.label, "text-halo-color": p.halo, "text-halo-width": 1.8 } },
            { id: "countries", type: "symbol", source: "osm", "source-layer": "place", filter: ["==", ["get", "class"], "country"],
                layout: { "text-field": ["upcase", ["get", "name"]], "text-font": bold, "text-size": 13, "text-letter-spacing": 0.25 },
                paint: { "text-color": p.label, "text-halo-color": p.halo, "text-halo-width": 2 } },
        ],
    };
}

export default function StyledMap({
    theme = "light", color = "blue", center = [12.5, 42], zoom = 5,
    workerUrl = "/maplibre/maplibre-gl-worker.mjs", className = "h-96",
}) {
    color = COLORS[color] ?? color;
    const box = useRef(null);
    const map = useRef(null);

    // create the map once
    useEffect(() => {
        let cancelled = false;
        let m;
        (async () => {
            const maplibregl = await import("maplibre-gl");
            if (cancelled) return;
            if (workerUrl) maplibregl.setWorkerUrl(workerUrl);
            m = new maplibregl.Map({ container: box.current, style: makeMapStyle(theme, color), center, zoom, attributionControl: { compact: true } });
            map.current = m;
            m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
            m.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");
        })();
        return () => {
            cancelled = true;
            m?.remove();
            map.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // new theme or color: swap the style on the live map (keeps position and zoom)
    useEffect(() => {
        map.current?.setStyle(makeMapStyle(theme, color));
    }, [theme, color]);

    return (
        <div className={`overflow-hidden rounded-xl ${className}`}>
            <div ref={box} className="h-full w-full" />
        </div>
    );
}
