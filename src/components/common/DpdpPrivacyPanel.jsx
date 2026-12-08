import React, { useState } from 'react';
import {
  AlertTriangle,
  Download,
  FileWarning,
  Lock,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { CONTACT_INFO, DPDP_INFO } from '../../data/mockData';

export default function DpdpPrivacyPanel({
  currentUser,
  userEnquiries = [],
  ownerHostels = [],
  onUpdateProfile,
  onWithdrawKyc,
  onEraseAccount,
  onSubmitGrievance,
  onOpenLegal,
  showToast,
}) {
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [college, setCollege] = useState(currentUser?.college || '');
  const [savingProfile, setSavingProfile] = useState(false);

  const [confirmWithdrawKyc, setConfirmWithdrawKyc] = useState(false);
  const [confirmErase, setConfirmErase] = useState(false);
  const [erasing, setErasing] = useState(false);

  const [grievanceSubject, setGrievanceSubject] = useState('');
  const [grievanceMessage, setGrievanceMessage] = useState('');
  const [grievanceSent, setGrievanceSent] = useState(false);

  const hasKycFiles = Boolean(
    currentUser?.documents?.ownerPhotoDataUrl ||
      currentUser?.documents?.residencePdfDataUrl ||
      currentUser?.documents?.idPdfDataUrl ||
      currentUser?.documents?.managerAuthDataUrl
  );

  const handleExportMyData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      act: DPDP_INFO.actName,
      profile: {
        id: currentUser.id,
        name: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone,
        role: currentUser.role,
        college: currentUser.college || '',
        verificationStatus: currentUser.verificationStatus,
        dpdpConsent: Boolean(currentUser.dpdpConsent),
        dpdpConsentAt: currentUser.dpdpConsentAt || currentUser.createdAt || '',
        createdAt: currentUser.createdAt || '',
        favorites: currentUser.favorites || [],
      },
      kycMetadata:
        currentUser.role === 'owner'
          ? {
              ownerPhotoName: currentUser.documents?.ownerPhotoName || '',
              residencePdfName: currentUser.documents?.residencePdfName || '',
              idProofType: currentUser.documents?.idProofType || '',
              idProofNumber: currentUser.documents?.idProofNumber || '',
              idPdfName: currentUser.documents?.idPdfName || '',
              submittedAt: currentUser.documents?.submittedAt || '',
            }
          : undefined,
      enquiries: userEnquiries,
      hostels: currentUser.role === 'owner' ? ownerHostels : undefined,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `wheresmyhostel-dpdp-data-${currentUser.id}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Your personal data export (JSON) has been downloaded.');
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) {
      showToast('Enter your full name and a valid 10-digit mobile number.', 'error');
      return;
    }
    setSavingProfile(true);
    try {
      await onUpdateProfile({ name: name.trim(), phone: phone.trim(), college: college.trim() });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleGrievanceSubmit = async (e) => {
    e.preventDefault();
    if (!grievanceSubject.trim() || !grievanceMessage.trim()) return;
    await onSubmitGrievance({
      name: currentUser.name,
      email: currentUser.email,
      locationInfo: `[DPDP Grievance] ${grievanceSubject.trim()}`,
      message: grievanceMessage.trim(),
      dpdpConsent: true,
    });
    setGrievanceSubject('');
    setGrievanceMessage('');
    setGrievanceSent(true);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-soft space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
            <span>DPDP Act 2023 • Your Data Rights</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            Privacy Controls, Data Export & Consent Withdrawal
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportMyData}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download My Data (JSON)</span>
          </button>
          {onOpenLegal && (
            <button
              type="button"
              onClick={onOpenLegal}
              className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 transition"
            >
              Read Privacy Notice
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Right to Correction */}
        <form
          onSubmit={handleProfileSave}
          className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4"
        >
          <div className="space-y-0.5">
            <h3 className="font-bold text-slate-900 text-sm">
              1. Right to Correction & Profile Summary (Section 12)
            </h3>
            <p className="text-[11px] text-slate-500">
              Consent recorded:{' '}
              {currentUser.dpdpConsentAt || currentUser.createdAt || 'Active session'} • Email:{' '}
              {currentUser.email}
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-700 font-semibold">Full Name *</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Mobile Number *</label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
              />
            </div>

            {currentUser.role === 'student' && (
              <div>
                <label className="text-xs text-slate-700 font-semibold">College / Coaching</label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold transition"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{savingProfile ? 'Saving...' : 'Save Corrections'}</span>
          </button>
        </form>

        {/* Grievance Redressal */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-sm">
              2. Grievance Redressal Officer (Section 13)
            </h3>
            <p className="text-[11px] text-slate-600">
              {DPDP_INFO.grievanceOfficerTitle} • {DPDP_INFO.grievanceTimeline}
            </p>
            <div className="flex flex-wrap gap-3 text-[11px] font-bold text-emerald-700 pt-0.5">
              <a
                href={`mailto:${DPDP_INFO.grievanceOfficerEmail}`}
                className="inline-flex items-center gap-1 hover:underline"
              >
                <Mail className="w-3 h-3" />
                <span>{DPDP_INFO.grievanceOfficerEmail}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1 hover:underline"
              >
                <Phone className="w-3 h-3" />
                <span>{DPDP_INFO.grievanceOfficerPhone}</span>
              </a>
            </div>
          </div>

          {grievanceSent ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
              <strong>DPDP Grievance Logged!</strong>
              <p>Our Grievance Officer will review and reply via {currentUser.email}.</p>
              <button
                type="button"
                onClick={() => setGrievanceSent(false)}
                className="text-emerald-700 font-bold hover:underline pt-1"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleGrievanceSubmit} className="space-y-2.5">
              <input
                required
                type="text"
                value={grievanceSubject}
                onChange={(e) => setGrievanceSubject(e.target.value)}
                placeholder="Grievance topic (e.g. Data correction, KYC deletion, consent)"
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
              />
              <textarea
                required
                rows={2}
                value={grievanceMessage}
                onChange={(e) => setGrievanceMessage(e.target.value)}
                placeholder="Describe your privacy or data request..."
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold transition"
              >
                Submit DPDP Grievance
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Consent Withdrawal & Permanent Erasure */}
      <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-4">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-sm">
              3. Withdraw Consent & Right to Erasure (Section 6(4) & Section 12)
            </h3>
            <p className="text-xs text-slate-600">
              Withdrawing consent is as easy as giving it. You may purge uploaded KYC files or
              permanently erase your account, enquiries, and property listings at any time.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {currentUser.role === 'owner' && onWithdrawKyc && hasKycFiles && (
            <div>
              {!confirmWithdrawKyc ? (
                <button
                  type="button"
                  onClick={() => setConfirmWithdrawKyc(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold transition"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Withdraw KYC Consent & Purge PDFs</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-xl border border-amber-300">
                  <span className="text-[11px] font-semibold text-amber-900 px-1">
                    Purges KYC PDFs & unpublishes listings. Sure?
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      await onWithdrawKyc();
                      setConfirmWithdrawKyc(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
                  >
                    Yes, Purge KYC
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmWithdrawKyc(false)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}

          <div>
            {!confirmErase ? (
              <button
                type="button"
                onClick={() => setConfirmErase(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Withdraw Consent & Delete Account</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-xl border border-rose-300">
                <FileWarning className="w-4 h-4 text-rose-600 shrink-0 ml-1" />
                <span className="text-[11px] font-semibold text-rose-900">
                  Permanently deletes your account & personal data:
                </span>
                <button
                  type="button"
                  disabled={erasing}
                  onClick={async () => {
                    setErasing(true);
                    try {
                      await onEraseAccount();
                    } finally {
                      setErasing(false);
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-bold"
                >
                  {erasing ? 'Erasing...' : 'Confirm Erasure'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmErase(false)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
