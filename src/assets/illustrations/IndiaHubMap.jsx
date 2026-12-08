import React, { useState } from 'react';
import { ExternalLink, MapPin, ShieldCheck, Navigation } from 'lucide-react';
import { assetUrl, formatINR } from '../../utils/formatters';

export default function IndiaHubMap({ hostels, onOpenHostel }) {
  const [activePin, setActivePin] = useState(hostels[0] || null);
  const selected = hostels.find((h) => h.id === activePin?.id) || hostels[0] || null;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-card">
      <div className="px-5 py-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-semibold">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <Navigation className="w-4 h-4" />
          </div>
          <div>
            <div className="text-slate-900 font-bold">Interactive India Student Hubs Map</div>
            <div className="text-[11px] text-slate-500 font-normal">
              Click any price pin to inspect campus distance & live vacant seats
            </div>
          </div>
        </div>

        {selected && (
          <a
            href={selected.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 text-xs font-bold text-emerald-700 shadow-sm transition"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      <div className="relative h-[470px] bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 overflow-hidden">
        {/* Crisp architectural cartographic grid & India silhouette */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="wmh-map-grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="0.18"
                strokeOpacity="0.65"
              />
            </pattern>
            <radialGradient id="wmh-map-glow" cx="50%" cy="48%" r="45%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#wmh-map-grid)" />
          <rect width="100" height="100" fill="url(#wmh-map-glow)" />

          {/* Stylized India Geographic Silhouette */}
          <path
            d="M44,10 L50,12 L54,18 L52,24 L58,28 L66,31 L73,34 L82,36 L86,40 L81,46 L77,51 L71,55 L64,61 L58,70 L53,82 L49,88 L45,84 L40,72 L34,61 L30,51 L24,45 L28,39 L34,34 L38,25 L41,17 Z"
            fill="#ECFDF5"
            stroke="#10B981"
            strokeWidth="0.45"
            strokeLinejoin="round"
          />

          {/* Subtle Latitude/Longitude Reference Arcs */}
          <line x1="0" y1="50" x2="100" y2="50" stroke="#94A3B8" strokeWidth="0.15" strokeDasharray="1 1" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="#94A3B8" strokeWidth="0.15" strokeDasharray="1 1" />
        </svg>

        {hostels.map((h) => {
          const x = h.coords?.x ?? 50;
          const y = h.coords?.y ?? 48;
          const isSelected = selected?.id === h.id;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => setActivePin(h)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
                isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
              }`}
            >
              {isSelected && (
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-ring" />
              )}
              <div
                className={`relative px-3 py-1.5 rounded-full text-xs font-extrabold shadow-card border flex items-center gap-1.5 whitespace-nowrap ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-500'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    h.availableSeats > 0 ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                />
                <span>
                  {h.city} • {formatINR(h.monthlyRent)}
                </span>
              </div>
            </button>
          );
        })}

        {selected && (
          <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-[390px] bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl p-4 shadow-elevated">
            <div className="flex gap-3.5">
              <img
                src={assetUrl(selected.photos?.[0])}
                alt={selected.name}
                className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-100"
              />
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    Verified • {selected.distanceKm} km from campus
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 truncate">{selected.name}</h4>
                <p className="text-xs text-slate-500 truncate flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                  <span>{selected.nearbyCollege}</span>
                </p>
                <div className="flex items-center justify-between pt-1.5">
                  <div>
                    <span className="text-sm font-extrabold text-slate-900 tabular-nums">
                      {formatINR(selected.monthlyRent)}
                    </span>
                    <span className="text-[11px] text-slate-500">/mo</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenHostel(selected.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition"
                  >
                    Inspect Room
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
