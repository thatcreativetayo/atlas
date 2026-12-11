"use client";

import { useEffect, useRef } from "react";
import maplibregl, { type GeoJSONSource, type Map as MapLibreMap, type Marker } from "maplibre-gl";
import { HugeiconsIcon } from "@hugeicons/react";
import { Compass01Icon } from "@hugeicons/core-free-icons";
import "maplibre-gl/dist/maplibre-gl.css";
import type { AtlasPlace } from "@/lib/api";

type Props = {
  places: AtlasPlace[];
  selectedPlace: AtlasPlace | null;
  theme: "dark" | "light";
  onSelect: (place: AtlasPlace) => void;
  routeGeometry?: { type: "LineString"; coordinates: [number, number][] } | null;
};

const DEFAULT_STYLE = "https://tiles.openfreemap.org/styles/liberty";

export function CampusMap({ places, selectedPlace, theme, onSelect, routeGeometry = null }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const style = process.env.NEXT_PUBLIC_MAP_STYLE_URL || DEFAULT_STYLE;
  const initialCenterLng = places[0]?.location.coordinates[0];
  const initialCenterLat = places[0]?.location.coordinates[1];

  useEffect(() => {
    if (!containerRef.current || initialCenterLng === undefined || initialCenterLat === undefined) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style,
      center: [initialCenterLng, initialCenterLat],
      zoom: 16,
      attributionControl: { compact: true },
      cooperativeGestures: true,
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
    mapRef.current = map;
    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, [style, initialCenterLng, initialCenterLat]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = places.map((place) => {
      const element = document.createElement("button");
      element.type = "button";
      element.className = "atlas-map-marker";
      element.setAttribute("aria-label", `Show ${place.name}`);
      element.title = place.name;
      element.innerHTML = '<span></span>';
      element.addEventListener("click", () => onSelect(place));
      return new maplibregl.Marker({ element, anchor: "bottom" })
        .setLngLat(place.location.coordinates)
        .addTo(map);
    });
    if (selectedPlace) map.flyTo({ center: selectedPlace.location.coordinates, zoom: 17, duration: 550 });
  }, [places, selectedPlace, onSelect]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const data = {
      type: "FeatureCollection" as const,
      features: routeGeometry ? [{
        type: "Feature" as const,
        properties: {},
        geometry: routeGeometry,
      }] : [],
    };
    const syncRoute = () => {
      if (!map.isStyleLoaded()) return;
      const source = map.getSource("atlas-route") as GeoJSONSource | undefined;
      if (source) source.setData(data);
      else {
        map.addSource("atlas-route", { type: "geojson", data });
        map.addLayer({
          id: "atlas-route-line",
          type: "line",
          source: "atlas-route",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": "#fb7185",
            "line-width": ["interpolate", ["linear"], ["zoom"], 12, 3, 18, 6],
            "line-opacity": 0.94,
          },
        });
      }
    };
    if (map.isStyleLoaded()) syncRoute();
    else map.once("load", syncRoute);
    return () => { map.off("load", syncRoute); };
  }, [routeGeometry]);

  if (!places.length) {
    return (
      <div className="grid h-full min-h-[420px] place-items-center bg-[var(--map-ground)] px-6 text-center">
        <div className="max-w-sm">
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-surface text-accent"><HugeiconsIcon icon={Compass01Icon} size={23} /></div>
          <p className="text-sm font-medium">Verified campus places will appear here</p>
          <p className="mt-2 text-xs leading-5 text-ink-muted">The map provider is ready. Atlas will show campus markers and walking paths when verified campus data is published.</p>
        </div>
      </div>
    );
  }
  return <div ref={containerRef} className={`h-full min-h-[420px] w-full overflow-hidden ${theme === "dark" ? "atlas-map-dark" : ""}`} aria-label="Interactive campus map" role="region" />;
}
