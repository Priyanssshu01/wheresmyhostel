import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.type === 'error';
  const isInfo = toast.type === 'info';

  return (
    <div className="fixed top-20 right-4 z-50 max-w-sm w-[calc(100vw-2rem)] sm:w-auto">
      <div
        className={`flex items-start gap-3 px-4 py-3.5 rounded-2xl border shadow-elevated backdrop-blur-xl bg-white/95 ${
          isError
            ? 'border-rose-200 text-slate-900'
            : isInfo
            ? 'border-slate-200 text-slate-900'
            : 'border-emerald-200 text-slate-900'
        }`}
      >
        <div
          className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
            isError
              ? 'bg-rose-50 text-rose-600'
              : isInfo
              ? 'bg-slate-100 text-slate-700'
              : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {isError ? (
            <AlertCircle className="w-4 h-4" />
          ) : isInfo ? (
            <Info className="w-4 h-4" />
          ) : (
            <CheckCircle2 className="w-4 h-4" />
          )}
        </div>
        <span className="text-xs sm:text-sm font-semibold leading-snug pt-0.5 flex-1">
          {toast.message}
        </span>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="text-slate-400 hover:text-slate-600 p-0.5"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
