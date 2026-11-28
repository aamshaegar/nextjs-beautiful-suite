"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// OpenStreetMap with custom pins (MapLibre GL + free OpenFreeMap tiles, no API key).
//  - pins drawn in any color (each pin can have its own), grouped into numbered circles when close;
//  - click a group to zoom in, click a pin to open its popup (title, text, link);
//  - the selected pin is drawn bigger.
//
//   <PinMap
//       className="h-[28rem]"
//       color="rose"
//       center={[12.49, 41.89]} zoom={5}
//       pins={[
//           { id: 1, lng: 12.4922, lat: 41.8902, title: "Colosseum", text: "Rome", url: "https://…" },
//           { id: 2, lng: 14.4848, lat: 40.7484, title: "Pompeii", color: "amber" },
//       ]}
//       onSelect={(pin) => {}}
//   />
//
// Needs: npm install maplibre-gl, and its worker copied to public/ (see workerUrl):
//   mkdir -p public/maplibre && cp node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs public/maplibre/
// mapStyle: any MapLibre style URL or object (e.g. the one from <StyledMap>'s makeMapStyle()).

const OPENFREEMAP = "https://tiles.openfreemap.org/styles/liberty";
const PIN_PATH = "M12 1C6 1 1.5 5.5 1.5 11.3 1.5 19 12 31 12 31s10.5-12 10.5-19.7C22.5 5.5 18 1 12 1Z";
const RATIO = 2;

// a pin drawn on a canvas: white body, colored dot, soft shadow
function pinImage(color) {
    const canvas = document.createElement("canvas");
    canvas.width = 26 * RATIO;
    canvas.height = 34 * RATIO;
    const ctx = canvas.getContext("2d");
    ctx.scale(RATIO, RATIO);
    ctx.translate(1, 1);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1.5;
    const shape = new Path2D(PIN_PATH);
    ctx.fillStyle = color;
    ctx.fill(shape);
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
    ctx.lineWidth = 1;
    ctx.stroke(shape);
    ctx.beginPath();
    ctx.arc(12, 11.5, 4.4, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
    return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

const toGeoJSON = (pins, color) => ({
    type: "FeatureCollection",
    features: pins.map((p) => ({
        type: "Feature",
        geometry: { type: "Point", coordinates: [p.lng, p.lat] },
        properties: { id: String(p.id), title: p.title ?? "", color: COLORS[p.color] ?? p.color ?? color },
    })),
});

function popupContent(pin, color) {
    const root = document.createElement("div");
    root.style.cssText = "font: 14px/1.45 system-ui, sans-serif; color: #262626; min-width: 10rem";
    const title = document.createElement("p");
    title.style.cssText = `margin: 0 0 4px; font-weight: 700; color: ${color}`;
    title.textContent = pin.title ?? "";
    root.append(title);
    if (pin.text) {
        const text = document.createElement("p");
        text.style.cssText = "margin: 0; color: #525252";
        text.textContent = pin.text;
        root.append(text);
    }
    if (pin.url) {
        const link = document.createElement("a");
        link.href = pin.url;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.textContent = "Open ↗";
        link.style.cssText = `display: inline-block; margin-top: 8px; font-weight: 600; color: ${color}`;
        root.append(link);
    }
    return root;
}

export default function PinMap({
    pins = [], center = [12.5, 42], zoom = 5, color = "blue", selected, onSelect,
    mapStyle = OPENFREEMAP, cluster = true, workerUrl = "/maplibre/maplibre-gl-worker.mjs", className = "h-96",
}) {
    color = COLORS[color] ?? color;
    const box = useRef(null);
    const map = useRef(null);
    const lib = useRef(null);
    const popup = useRef(null);
    const loaded = useRef(false);
    const latest = useRef({ pins, color, onSelect });
    useEffect(() => { latest.current = { pins, color, onSelect }; });

    // open the popup of a pin (or close it with null)
    const show = (id) => {
        popup.current?.remove();
        popup.current = null;
        const m = map.current;
        if (!m || !loaded.current) return;
        m.setLayoutProperty("pins", "icon-size", id == null ? 1 : ["case", ["==", ["get", "id"], String(id)], 1.35, 1]);
        const pin = latest.current.pins.find((p) => String(p.id) === String(id));
        if (!pin) return;
        const pinColor = COLORS[pin.color] ?? pin.color ?? latest.current.color;
        popup.current = new lib.current.Popup({ offset: [0, -34], maxWidth: "18rem", focusAfterOpen: false })
            .setLngLat([pin.lng, pin.lat]).setDOMContent(popupContent(pin, pinColor)).addTo(m);
    };

    // create the map once (MapLibre is loaded in the browser only)
    useEffect(() => {
        let cancelled = false;
        let m;
        (async () => {
            const maplibregl = await import("maplibre-gl");
            if (cancelled) return;
            lib.current = maplibregl;
            if (workerUrl) maplibregl.setWorkerUrl(workerUrl);
            m = new maplibregl.Map({ container: box.current, style: mapStyle, center, zoom, attributionControl: { compact: true } });
            map.current = m;
            m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");

            // pin images are drawn on demand, one per color
            m.on("styleimagemissing", (e) => {
                if (!e.id.startsWith("pin:") || m.hasImage(e.id)) return;
                m.addImage(e.id, pinImage(e.id.slice(4)), { pixelRatio: RATIO });
            });

            m.on("load", () => {
                const { pins: ps, color: c } = latest.current;
                m.addSource("pins", { type: "geojson", data: toGeoJSON(ps, c), cluster, clusterRadius: 44, clusterMaxZoom: 12 });
                m.addLayer({
                    id: "groups", type: "circle", source: "pins", filter: ["has", "point_count"],
                    paint: {
                        "circle-color": c,
                        "circle-radius": ["step", ["get", "point_count"], 16, 5, 20, 20, 25],
                        "circle-stroke-color": "white",
                        "circle-stroke-width": 3,
                    },
                });
                m.addLayer({
                    id: "group-count", type: "symbol", source: "pins", filter: ["has", "point_count"],
                    layout: { "text-field": ["get", "point_count_abbreviated"], "text-font": ["Noto Sans Bold"], "text-size": 13 },
                    paint: { "text-color": "white" },
                });
                m.addLayer({
                    id: "pins", type: "symbol", source: "pins", filter: ["!", ["has", "point_count"]],
                    layout: {
                        "icon-image": ["concat", "pin:", ["get", "color"]],
                        "icon-anchor": "bottom",
                        "icon-allow-overlap": true,
                        "text-field": ["get", "title"],
                        "text-font": ["Noto Sans Bold"],
                        "text-size": 12,
                        "text-anchor": "top",
                        "text-offset": [0, 0.3],
                        "text-optional": true,
                    },
                    paint: { "text-color": "#262626", "text-halo-color": "white", "text-halo-width": 1.6 },
                });
                loaded.current = true;
                if (selected != null) show(selected);
            });

            m.on("click", "groups", async (e) => {
                const feature = e.features[0];
                const z = await m.getSource("pins").getClusterExpansionZoom(feature.properties.cluster_id);
                m.easeTo({ center: feature.geometry.coordinates, zoom: z + 0.3 });
            });
            m.on("click", "pins", (e) => {
                const id = e.features[0].properties.id;
                show(id);
                latest.current.onSelect?.(latest.current.pins.find((p) => String(p.id) === id));
            });
            for (const layer of ["groups", "pins"]) {
                m.on("mouseenter", layer, () => { m.getCanvas().style.cursor = "pointer"; });
                m.on("mouseleave", layer, () => { m.getCanvas().style.cursor = ""; });
            }
        })();
        return () => {
            cancelled = true;
            loaded.current = false;
            popup.current?.remove();
            m?.remove();
            map.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mapStyle]);

    // new pins or color: update the data and the group color on the live map
    useEffect(() => {
        const m = map.current;
        if (!m || !loaded.current) return;
        m.getSource("pins")?.setData(toGeoJSON(pins, color));
        m.setPaintProperty("groups", "circle-color", color);
    }, [pins, color]);

    // selected from outside: fly there and open the popup
    useEffect(() => {
        const pin = pins.find((p) => String(p.id) === String(selected));
        if (pin && map.current) map.current.flyTo({ center: [pin.lng, pin.lat], zoom: Math.max(map.current.getZoom(), 12) });
        show(selected);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selected]);

    // MapLibre makes its own container position: relative; the size goes on this wrapper
    return (
        <div className={`overflow-hidden rounded-xl ${className}`}>
            <div ref={box} className="h-full w-full" />
        </div>
    );
}
