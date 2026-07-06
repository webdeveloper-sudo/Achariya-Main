"use client";

import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Import SVGs as static assets from the src/assets/images folder
import schoolPin from "@/assets/images/school-pin.svg";
import collegePin from "@/assets/images/clg-pin.svg";

// ─── Campus data ──────────────────────────────────────────────────────────────
// All Achariya campuses in South India with verified GPS coordinates
const CAMPUSES = [
  // Chennai
  { name: "ASM Alapakkam",           lat: 13.0490, lng: 80.1673, type: "school",  district: "Chennai" },
  { name: "ABSM KK Nagar",           lat: 13.0404, lng: 80.2122, type: "school",  district: "Chennai" },
  { name: "ABSM Adyar",              lat: 12.9987, lng: 80.2538, type: "school",  district: "Chennai" },
  { name: "ABSM Nolambur",           lat: 13.0678, lng: 80.1658, type: "school",  district: "Chennai" },
  { name: "ABSM Valasaravakkam",     lat: 13.0436, lng: 80.1742, type: "school",  district: "Chennai" },
  { name: "ABSM RK Nagar",           lat: 13.0570, lng: 80.1820, type: "school",  district: "Chennai" },
  { name: "ABSM Maduravoyal",        lat: 13.0660, lng: 80.1580, type: "school",  district: "Chennai" },
  { name: "ABSM Saligramam",         lat: 13.0451, lng: 80.1938, type: "school",  district: "Chennai" },
  { name: "ABSM Virugambakkam",      lat: 13.0468, lng: 80.1990, type: "school",  district: "Chennai" },
  { name: "ABSM Thirunagar",         lat: 13.0436, lng: 80.1760, type: "school",  district: "Chennai" },
  { name: "ABSM Padmanab Nagar",     lat: 12.9995, lng: 80.2540, type: "school",  district: "Chennai" },
  // Puducherry
  { name: "ABSM Kalapet",            lat: 11.9660, lng: 79.9080, type: "school",  district: "Puducherry" },
  { name: "ASM Puducherry",          lat: 11.9430, lng: 79.8110, type: "school",  district: "Puducherry" },
  { name: "ABSM Puducherry Main",    lat: 11.9350, lng: 79.8330, type: "school",  district: "Puducherry" },
  { name: "ACET Puducherry",         lat: 11.9760, lng: 79.8750, type: "college", district: "Puducherry" },
  // Villupuram
  { name: "ASM Villupuram",          lat: 11.9390, lng: 79.4910, type: "school",  district: "Villupuram" },
  { name: "ABSM Villupuram",         lat: 11.9450, lng: 79.4850, type: "school",  district: "Villupuram" },
  // Cuddalore
  { name: "ASM Cuddalore",           lat: 11.7480, lng: 79.7690, type: "school",  district: "Cuddalore" },
  { name: "ABSM Cuddalore",          lat: 11.7520, lng: 79.7740, type: "school",  district: "Cuddalore" },
  // Trichy
  { name: "ASM Trichy",              lat: 10.8040, lng: 78.6870, type: "school",  district: "Trichy" },
  // Erode
  { name: "ASM Erode",               lat: 11.3410, lng: 77.7270, type: "school",  district: "Erode" },
  // Coimbatore
  { name: "ASM Coimbatore",          lat: 11.0168, lng: 76.9558, type: "school",  district: "Coimbatore" },
  // Karaikal
  { name: "ABSM Karaikal",           lat: 10.9254, lng: 79.8380, type: "school",  district: "Karaikal" },
];

// ─── Map auto-fit component ───────────────────────────────────────────────────
function FitBounds() {
  const map = useMap();
  useEffect(() => {
    const bounds = L.latLngBounds(CAMPUSES.map((c) => [c.lat, c.lng]));
    map.fitBounds(bounds, { padding: [10, 10] });
  }, [map]);
  return null;
}

// ─── Map Component ────────────────────────────────────────────────────────────
export default function AchariyaMap() {
  const [mounted, setMounted] = useState(false);
  const [mapKey, setMapKey] = useState(0);

  useEffect(() => {
    setMounted(true);
    setMapKey((k) => k + 1);
  }, []);

  const schoolIcon = useMemo(() => {
    if (typeof window === "undefined") return undefined;
    return L.icon({
      iconUrl: schoolPin.src,
      iconSize: [40, 40],
      iconAnchor: [20, 40], // anchor at bottom-center of the pin
      popupAnchor: [0, -40],
    });
  }, []);

  const collegeIcon = useMemo(() => {
    if (typeof window === "undefined") return undefined;
    return L.icon({
      iconUrl: collegePin.src,
      iconSize: [40, 40],
      iconAnchor: [20, 40], // anchor at bottom-center of the pin
      popupAnchor: [0, -40],
    });
  }, []);

  // South India center: Tamil Nadu + Puducherry
  const CENTER: [number, number] = [11.1271, 78.6569];

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[450px] bg-brand-dark/10 rounded-[16px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-brand-dark/40">
          <svg className="w-8 h-8 animate-spin text-brand-red" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <span className="text-sm font-sans font-medium">Loading map…</span>
        </div>
      </div>
    );
  }

  return (
    <MapContainer
      key={mapKey}
      center={CENTER}
      zoom={7}
      scrollWheelZoom={true}
      className="w-full h-full min-h-[450px]"
      style={{ height: "100%", minHeight: "450px", zIndex: 0 }}
    >
      {/* OpenStreetMap tiles — free, no API key, clean political map */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Auto-fit to all campus pins */}
      <FitBounds />

      {/* Campus pins */}
      {CAMPUSES.map((campus, i) => (
        <Marker
          key={i}
          position={[campus.lat, campus.lng]}
          icon={campus.type === "college" ? collegeIcon : schoolIcon}
        >
          <Popup
            closeButton={false}
            className="achariya-popup"
          >
            <div className="p-1 min-w-[160px]">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: campus.type === "college" ? "#ec4899" : "#e21a22" }}
                />
                <span className="font-bold text-[13px] text-brand-dark/80 leading-snug font-sans">
                  {campus.name}
                </span>
              </div>
              <p className="text-[11px] text-brand-dark/50 font-sans font-medium pl-4">
                {campus.district}, {campus.type === "college" ? "College" : "School"}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
