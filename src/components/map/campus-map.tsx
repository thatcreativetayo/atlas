"use client";

import { useEffect, useRef } from "react";
import maplibregl, { type Map as MapLibreMap, type Marker } from "maplibre-gl";
import { HugeiconsIcon } from "@hugeicons/react";
import { Compass01Icon } from "@hugeicons/core-free-icons";
import "maplibre-gl/dist/maplibre-gl.css";
import type { AtlasPlace } from "@/lib/api";

type Props = {
  places: AtlasPlace[];
  selectedPlace: AtlasPlace | null;
  theme: "dark" | "light";
  onSelect: (place: AtlasPlace) => void;
};

export function CampusMap({ places, selectedPlace, theme, onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const selectedRef = useRef(selectedPlace);
  selectedRef.current = selectedPlace;

  useEffect(() => {
    const style = process.env.NEXT_PUBLIC_MAP_STYLE_URL;
    if (!containerRef.current || !style || !places.length) return;
    const first = selectedRef.current ?? places[0]!;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style,
      center: first.location.coordinates,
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
  }, [places.length]);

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

  if (!process.env.NEXT_PUBLIC_MAP_STYLE_URL) {
    return (
      <div className="grid h-full min-h-[420px] place-items-center bg-[var(--map-ground)] px-6 text-center">
        <div className="max-w-sm">
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-surface text-accent"><HugeiconsIcon icon={Compass01Icon} size={23} /></div>
          <p className="text-sm font-medium">Map provider not configured</p>
          <p className="mt-2 text-xs leading-5 text-ink-muted">Add a licensed MapLibre style URL to enable the map. Place search remains available.</p>
        </div>
      </div>
    );
  }
  if (!places.length) {
    return (
      <div className="grid h-full min-h-[420px] place-items-center bg-[var(--map-ground)] px-6 text-center">
        <div className="max-w-sm">
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-surface text-accent"><HugeiconsIcon icon={Compass01Icon} size={23} /></div>
          <p className="text-sm font-medium">Campus map is being prepared</p>
          <p className="mt-2 text-xs leading-5 text-ink-muted">Verified campus places will appear here when the dataset is published.</p>
        </div>
      </div>
    );
  }
  return <div ref={containerRef} className={`h-full min-h-[420px] w-full overflow-hidden ${theme === "dark" ? "atlas-map-dark" : ""}`} aria-label="Interactive campus map" role="region" />;
}
