"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { CoffeeOrigin } from "@/types";

interface CoffeeAtlasMapProps {
  origins: CoffeeOrigin[];
  locale: Locale;
  selectedSlug: string | null;
  onSelectOrigin: (slug: string | null) => void;
  labels: {
    resetView: string;
    zoomIn: string;
    zoomOut: string;
    loading: string;
    error: string;
    viewProfile: string;
    elevationUnit: string;
    coordinatesNote: string;
  };
}

const INDONESIA_CENTER: [number, number] = [-2.2, 117.5];
const INDONESIA_BOUNDS: L.LatLngBoundsExpression = [
  [-11.5, 94.8],
  [6.3, 141.2],
];

function createMarkerIcon(isSelected: boolean): L.DivIcon {
  const size = isSelected ? 28 : 22;
  const fill = isSelected ? "#241810" : "#A66B43";
  const ring = isSelected ? "#A66B43" : "#FCFAF6";

  return L.divIcon({
    className: "koffiea-origin-marker",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
    html: `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:9999px;background:${fill};border:2.5px solid ${ring};box-shadow:0 3px 10px rgba(36,24,16,0.28);transition:transform 160ms ease;cursor:pointer;">
      <span style="width:${isSelected ? 7 : 5}px;height:${isSelected ? 7 : 5}px;border-radius:9999px;background:#FCFAF6;"></span>
    </span>`,
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildPopupHtml(
  origin: CoffeeOrigin,
  locale: Locale,
  viewProfileLabel: string,
  elevationUnit: string
): string {
  const detailHref = localizePath(locale, `/origins/${origin.slug}`);
  const elevation = origin.altitudeMeters
    ? `${origin.altitudeMeters.min.toLocaleString()}–${origin.altitudeMeters.max.toLocaleString()} ${elevationUnit}`
    : null;

  return `<div style="padding:14px 16px;">
    <p style="margin:0;font-size:10px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#A66B43;">
      ${escapeHtml(origin.province[locale])}${elevation ? ` · ${escapeHtml(elevation)}` : ""}
    </p>
    <h3 style="margin:5px 0 0;font-family:var(--font-fraunces),Georgia,serif;font-size:16px;font-weight:600;line-height:1.25;color:#241810;">
      ${escapeHtml(origin.name[locale])}
    </h3>
    <p style="margin:8px 0 12px;font-size:12.5px;line-height:1.55;color:#624D3F;">
      ${escapeHtml(origin.summary[locale])}
    </p>
    <a href="${detailHref}" style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;background:#241810;color:#FCFAF6;font-size:12px;font-weight:500;text-decoration:none;border-radius:2px;">
      ${escapeHtml(viewProfileLabel)} &rarr;
    </a>
  </div>`;
}

export function CoffeeAtlasMap({
  origins,
  locale,
  selectedSlug,
  onSelectOrigin,
  labels,
}: CoffeeAtlasMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerBySlugRef = useRef<Map<string, L.Marker>>(new Map());

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);

  // Initialize Leaflet map and load local Indonesian GeoJSON once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: INDONESIA_CENTER,
      zoom: 5,
      minZoom: 4,
      maxZoom: 9,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
      maxBounds: [
        [-16, 88],
        [11, 148],
      ],
      maxBoundsViscosity: 0.7,
    });

    map.fitBounds(INDONESIA_BOUNDS, { padding: [18, 18] });
    mapRef.current = map;
    markersLayerRef.current = L.layerGroup().addTo(map);
    const markerMap = markerBySlugRef.current;

    let cancelled = false;

    fetch("/maps/indonesia-provinces.geojson")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((geojsonData) => {
        if (cancelled || !mapRef.current) return;

        L.geoJSON(geojsonData, {
          style: () => ({
            fillColor: "#FAF6EE",
            fillOpacity: 1,
            color: "#C4B093",
            weight: 1,
          }),
          onEachFeature: (feature, layer) => {
            const name =
              (feature.properties as { name?: string } | null)?.name ?? "";
            layer.on({
              mouseover: (e) => {
                const target = e.target as L.Path;
                target.setStyle({
                  fillColor: "#EDE2CE",
                  color: "#8E6F52",
                  weight: 1.3,
                });
                if (name) setHoveredProvince(name);
              },
              mouseout: (e) => {
                const target = e.target as L.Path;
                target.setStyle({
                  fillColor: "#FAF6EE",
                  color: "#C4B093",
                  weight: 1,
                });
                setHoveredProvince(null);
              },
            });
          },
        }).addTo(map);

        // Keep markers layer above polygons
        markersLayerRef.current?.eachLayer((layer) => {
          if ("bringToFront" in layer && typeof layer.bringToFront === "function") {
            layer.bringToFront();
          }
        });

        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      markerMap.clear();
    };
  }, []);

  // Synchronize markers whenever filtered origins, locale, or selectedSlug changes
  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();
    markerBySlugRef.current.clear();

    for (const origin of origins) {
      const isSelected = origin.slug === selectedSlug;
      const marker = L.marker([origin.coordinates.lat, origin.coordinates.lon], {
        icon: createMarkerIcon(isSelected),
        title: origin.name[locale],
        alt: origin.name[locale],
        zIndexOffset: isSelected ? 400 : 100,
      });

      marker.bindTooltip(origin.name[locale], {
        direction: "top",
        offset: [0, -10],
      });

      marker.bindPopup(
        buildPopupHtml(origin, locale, labels.viewProfile, labels.elevationUnit),
        { maxWidth: 280 }
      );

      marker.on("click", () => {
        onSelectOrigin(origin.slug);
      });

      marker.addTo(layerGroup);
      markerBySlugRef.current.set(origin.slug, marker);
    }
  }, [origins, locale, selectedSlug, onSelectOrigin, labels.viewProfile, labels.elevationUnit]);

  // Smoothly focus map when a specific origin is selected from cards or markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedSlug) return;

    const marker = markerBySlugRef.current.get(selectedSlug);
    if (!marker) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const latLng = marker.getLatLng();
    if (prefersReducedMotion) {
      map.setView(latLng, Math.max(map.getZoom(), 6), { animate: false });
    } else {
      map.flyTo(latLng, Math.max(map.getZoom(), 6), { duration: 0.6 });
    }
    marker.openPopup();
  }, [selectedSlug]);

  // Fit bounds when filtered origins subset changes (without overriding explicit single selection)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || selectedSlug || origins.length === 0) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (origins.length >= 6) {
      map.fitBounds(INDONESIA_BOUNDS, {
        padding: [18, 18],
        animate: !prefersReducedMotion,
      });
    } else if (origins.length === 1) {
      const only = origins[0]!;
      map.setView([only.coordinates.lat, only.coordinates.lon], 6, {
        animate: !prefersReducedMotion,
      });
    } else {
      const bounds = L.latLngBounds(
        origins.map((o) => [o.coordinates.lat, o.coordinates.lon] as [number, number])
      );
      map.fitBounds(bounds.pad(0.45), {
        maxZoom: 7,
        animate: !prefersReducedMotion,
      });
    }
  }, [origins, selectedSlug]);

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleReset = () => {
    onSelectOrigin(null);
    mapRef.current?.closePopup();
    mapRef.current?.fitBounds(INDONESIA_BOUNDS, { padding: [18, 18] });
  };

  if (status === "error") {
    return (
      <div className="editorial-card rounded-sm p-6 text-sm text-ink-muted">
        {labels.error}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-sm border border-deep-coffee/20 bg-soft-white">
      <div
        ref={containerRef}
        className="koffiea-atlas-container relative z-10 h-[360px] w-full sm:h-[430px] lg:h-[470px]"
        role="region"
        aria-label="Indonesian Coffee Atlas interactive map"
      />

      {status === "loading" ? (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-bg-page/75 text-sm text-ink-muted backdrop-blur-[1px]">
          {labels.loading}
        </div>
      ) : null}

      {/* Top-Left Province Hover Readout */}
      {hoveredProvince ? (
        <div className="pointer-events-none absolute left-3 top-3 z-20 rounded-sm border border-deep-coffee/20 bg-soft-white/95 px-3 py-1.5 text-xs font-medium text-espresso shadow-xs">
          {hoveredProvince}
        </div>
      ) : null}

      {/* Top-Right Accessible Map Controls */}
      <div className="absolute right-3 top-3 z-20 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label={labels.zoomIn}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-deep-coffee/25 bg-soft-white/95 text-espresso shadow-xs transition-colors hover:bg-bg-subtle"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label={labels.zoomOut}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-deep-coffee/25 bg-soft-white/95 text-espresso shadow-xs transition-colors hover:bg-bg-subtle"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label={labels.resetView}
          title={labels.resetView}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-deep-coffee/25 bg-soft-white/95 text-espresso shadow-xs transition-colors hover:bg-bg-subtle"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Attribution & Representative Coordinate Note */}
      <div className="flex flex-col gap-1 border-t editorial-rule bg-soft-white px-4 py-2.5 text-[11px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <span>{labels.coordinatesNote}</span>
        <span className="shrink-0">
          Map:{" "}
          <a
            href="https://www.geoboundaries.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-deep-coffee/30 underline-offset-2 hover:text-espresso"
          >
            geoBoundaries
          </a>{" "}
          / OpenStreetMap (ODbL 1.0)
        </span>
      </div>
    </div>
  );
}
