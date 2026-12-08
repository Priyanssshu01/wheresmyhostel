import React from 'react';
import { ShieldCheck, Clock } from 'lucide-react';

export function VerificationBadge({ status, size = 'sm' }) {
  const padding = size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-[11px]';

  if (status === 'Verified') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold ${padding}`}
      >
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span>Verified Owner</span>
      </span>
    );
  }

  if (status === 'Temporary Verified') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 font-bold ${padding}`}
      >
        <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" />
        <span>Temporary (Residence Verified)</span>
      </span>
    );
  }

  if (status === 'Rejected') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-bold ${padding}`}
      >
        <span>Rejected</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-bold ${padding}`}
    >
      <span>Pending Verification</span>
    </span>
  );
}

export function CategoryBadge({ type }) {
  const styles =
    type === 'Girls'
      ? 'bg-rose-50 text-rose-700 border-rose-200'
      : type === 'Boys'
      ? 'bg-sky-50 text-sky-700 border-sky-200'
      : 'bg-teal-50 text-teal-700 border-teal-200';

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${styles}`}>
      {type}
    </span>
  );
}
