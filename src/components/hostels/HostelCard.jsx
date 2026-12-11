import React from 'react';
import {
  Heart,
  MapPin,
  ShieldCheck,
  Star,
  Scale,
  ArrowUpRight,
  Video,
  Zap,
  Utensils,
} from 'lucide-react';
import {
  assetUrl,
  formatINR,
  getElectricitySummary,
  getMessSummary,
  getOccupancyStats,
} from '../../utils/formatters';
import { CategoryBadge } from '../common/Badge';

export default function HostelCard({
  hostel,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onOpenHostel,
}) {
  const { available, total, occupiedPercent, status } = getOccupancyStats(
    hostel.totalSeats,
    hostel.availableSeats
  );
  const messLabel = getMessSummary(hostel);
  const electricityLabel = getElectricitySummary(hostel);

  return (
    <article className="group bg-white border border-slate-200 hover:border-emerald-400/80 rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 flex flex-col">
      <div
        onClick={() => onOpenHostel(hostel.id)}
        className="relative h-56 overflow-hidden bg-slate-100 cursor-pointer"
      >
        <img
          src={assetUrl(hostel.photos?.[0] || 'images/hostel-double-room.jpg')}
          alt={hostel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent pointer-events-none" />

        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {hostel.verificationStatus === 'Verified' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-emerald-700 font-bold text-[11px] shadow-sm border border-emerald-200/80">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified Owner</span>
            </span>
          )}
          <CategoryBadge type={hostel.type} />
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(hostel.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition shadow-sm ${
            isFavorite
              ? 'bg-rose-500 border-rose-400 text-white'
              : 'bg-white/90 border-slate-200 text-slate-600 hover:text-rose-500'
          }`}
          title="Save to Favourites"
          aria-label="Save to Favourites"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-sm">
            <div className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums leading-tight">
              {formatINR(hostel.monthlyRent)}
              <span className="text-[11px] font-medium text-slate-500">/mo room</span>
            </div>
            <div className="text-[10px] text-emerald-700 font-semibold">{messLabel}</div>
          </div>

          <div
            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border shadow-sm backdrop-blur-md tabular-nums ${
              status === 'full'
                ? 'bg-rose-50/95 border-rose-200 text-rose-700'
                : status === 'filling-fast'
                ? 'bg-amber-50/95 border-amber-200 text-amber-800'
                : 'bg-emerald-50/95 border-emerald-200 text-emerald-800'
            }`}
          >
            {available > 0 ? `${available} Beds Left` : 'Full'}
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <h3
              onClick={() => onOpenHostel(hostel.id)}
              className="font-display font-bold text-base text-slate-900 group-hover:text-emerald-700 transition cursor-pointer line-clamp-1"
            >
              {hostel.name}
            </h3>
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-lg shrink-0">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold text-slate-900 tabular-nums">{hostel.rating}</span>
            </div>
          </div>

          <div className="flex items-start gap-1.5 text-xs text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span className="line-clamp-2 leading-snug">
              {hostel.city}
              {hostel.pincode ? ` (${hostel.pincode})` : ''}
              {hostel.district ? `, ${hostel.district}` : ''} •{' '}
              <strong className="text-slate-800 font-semibold">{hostel.distanceKm} km</strong> from{' '}
              {hostel.nearbyCollege}
            </span>
          </div>

          {/* Transparent Electricity & Mess Info Strip */}
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/80 font-semibold">
              <Zap className="w-3 h-3 text-amber-600" />
              <span>{electricityLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
              <Utensils className="w-3 h-3 text-emerald-600" />
              <span>{hostel.messPlanType || 'Room + Food Included'}</span>
            </span>
          </div>

          <div className="pt-0.5 space-y-1">
            <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
              <span>Live Bed Occupancy</span>
              <span className="font-semibold text-slate-700">
                {available}/{total} vacant
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  status === 'full'
                    ? 'bg-rose-500'
                    : status === 'filling-fast'
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${occupiedPercent}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {hostel.sharingTypes?.map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-lg bg-slate-50 text-slate-700 text-[11px] font-medium border border-slate-200"
              >
                {s}
              </span>
            ))}
            {hostel.videoTourAvailable && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                <Video className="w-3 h-3" />
                <span>Video Tour</span>
              </span>
            )}
          </div>
        </div>

        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isCompared}
              onChange={() => onToggleCompare(hostel.id)}
              className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            <Scale className="w-3.5 h-3.5 text-slate-400" />
            <span>Compare</span>
          </label>

          <button
            type="button"
            onClick={() => onOpenHostel(hostel.id)}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs transition shadow-sm"
          >
            <span>View Rooms &amp; Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
