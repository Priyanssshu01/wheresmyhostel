import React from 'react';
import { ShieldCheck, Lock, X } from 'lucide-react';
import { CONTACT_INFO } from '../../data/mockData';

export default function LegalModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-elevated my-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                KYC Privacy & Zero-Brokerage Policy
              </h2>
              <p className="text-xs text-slate-500">{CONTACT_INFO.domain} Compliance Charter</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>1. Two-Stage Owner KYC (Residence Certificate + Single Gov ID PDF)</span>
            </h3>
            <p>
              Owners submit a <strong>Residence Certificate</strong> (with Owner Photo and PDF) as
              temporary residency proof, plus any <strong>ONE Government ID</strong> (Aadhaar Card,
              PAN Card, Driving Licence, or Voter ID Card) uploaded strictly in PDF format. These
              files are visible only to authorized Platform Admins and never shown publicly.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900">2. Transparent Billing & Zero Brokerage</h3>
            <p>
              Room rent, mess plans (Room Only, Room + Food, or Optional Mess), and separate
              electricity meter billing are disclosed upfront. Students pay ₹0 brokerage.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900">3. Support & Grievance Contact</h3>
            <p>
              For data removal or support requests, email{' '}
              <strong>{CONTACT_INFO.email}</strong> or call{' '}
              <strong>{CONTACT_INFO.phoneDisplay}</strong>.
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs transition"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
