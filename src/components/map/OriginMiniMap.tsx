"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface OriginMiniMapProps {
  name: string;
  lat: number;
  lon: number;
  province: string;
}

export function OriginMiniMap({ name, lat, lon, province }: OriginMiniMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [lat, lon],
      zoom: 6,
      minZoom: 4,
      maxZoom: 8,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
      dragging: true,
    });
    mapRef.current = map;

    let cancelled = false;

    fetch("/maps/indonesia-provinces.geojson")
      .then((res) => (res.ok ? res.json() : null))
      .then((geojsonData) => {
        if (cancelled || !geojsonData || !mapRef.current) return;

        L.geoJSON(geojsonData, {
          style: () => ({
            fillColor: "#FAF6EE",
            fillOpacity: 1,
            color: "#C4B093",
            weight: 1,
          }),
        }).addTo(map);

        const icon = L.divIcon({
          className: "koffiea-mini-marker",
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          html: `<span style="display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:9999px;background:#241810;border:2.5px solid #A66B43;box-shadow:0 3px 10px rgba(36,24,16,0.25);">
            <span style="width:6px;height:6px;border-radius:9999px;background:#FCFAF6;"></span>
          </span>`,
        });

        L.marker([lat, lon], { icon, title: name })
          .bindTooltip(`${name} (${province})`, { direction: "top", offset: [0, -10] })
          .addTo(map);
      })
      .catch(() => {
        // Non-fatal: textual geography and coordinates remain visible alongside
      });

    return () => {
      cancelled = true;
      map.remove();
      mapRef.current = null;
    };
  }, [lat, lon, name, province]);

  return (
    <div className="overflow-hidden rounded-sm border border-deep-coffee/20 bg-soft-white">
      <div
        ref={containerRef}
        className="koffiea-atlas-container h-[220px] w-full sm:h-[250px]"
        role="img"
        aria-label={`${name} — ${province}`}
      />
      <div className="flex items-center justify-between border-t editorial-rule bg-soft-white px-3.5 py-2 text-[11px] text-ink-muted">
        <span className="font-mono">
          {lat.toFixed(3)}°, {lon.toFixed(3)}°
        </span>
        <span>geoBoundaries / OSM (ODbL 1.0)</span>
      </div>
    </div>
  );
}
