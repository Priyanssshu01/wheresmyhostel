import React from 'react';
import { Scale, X } from 'lucide-react';

export default function CompareFloatingBar({ count, onOpenCompare, onClear }) {
  if (count === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40">
      <div className="bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl p-3 shadow-elevated flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-900 tabular-nums">
              Compare Hostels ({count}/3)
            </div>
            <div className="text-[11px] text-slate-500 hidden sm:block">
              Rent, deposit & facilities side-by-side
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenCompare}
          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs transition"
        >
          Compare Now
        </button>
        <button
          type="button"
          onClick={onClear}
          className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition"
          title="Clear comparison"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
