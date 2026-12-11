import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck2,
  IndianRupee,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  OWNER_OFFER_CONFIG,
  PAID_PLAN_INCLUSIONS,
  getOwnerFaqs,
} from '../config/ownerOfferConfig';
import { CONTACT_INFO } from '../data/mockData';
import { sanitizeNumericInput } from '../utils/formatters';
import { loadStoredState, saveStoredState } from '../utils/storage';

const PROBLEM_POINTS = [
  {
    icon: Clock,
    title: 'Empty seats cost money every month',
    description:
      'Rent, electricity, cleaning, and staff salaries stay fixed even when beds stay empty. Leaving even 3 or 4 seats vacant eats straight into your season profit.',
  },
  {
    icon: IndianRupee,
    title: "Brokers take a month's rent and send poor leads",
    description:
      'Agents ask for a full month of rent as commission and still bring casual enquiries who do not match your hostel rules, budget, or mess setup.',
  },
  {
    icon: BarChart3,
    title: 'No way to measure which marketing works',
    description:
      'With street banners, pamphlets, or WhatsApp forwards, you never know how many students actually viewed your hostel versus how many called you.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    icon: Building2,
    title: 'List your hostel',
    description:
      'Share your room rent, mess options, electricity policy, photos, and live vacant beds in a few minutes.',
  },
  {
    step: '02',
    icon: FileCheck2,
    title: 'Get verified',
    description:
      'Complete quick Govt ID and PAN verification so students and parents trust your listing immediately.',
  },
  {
    step: '03',
    icon: Users,
    title: 'Receive student enquiries in your dashboard',
    description:
      'Track views vs enquiries and receive direct student contact details—zero brokerage, zero middlemen.',
  },
];

const PLAN_OPTIONS = [
  {
    value: 'Founding Partner',
    title: 'Founding Partner (₹999 first year)',
    hint: 'Includes Verified badge, Lead dashboard, Analytics & 60-day enquiry refund guarantee.',
  },
  {
    value: 'Free Listing',
    title: 'Free Listing (₹0)',
    hint: 'Basic directory listing only. No lead dashboard or priority placement.',
  },
];

const INITIAL_FORM = {
  ownerName: '',
  hostelName: '',
  city: '',
  nearestCollege: '',
  totalSeats: '',
  vacantSeats: '',
  phone: '',
  email: '',
  plan: 'Founding Partner',
};

export default function ForOwnersView({
  showToast,
  onSubmitOwnerApplication,
  onOpenOwnerPortal,
  onOpenLegal,
}) {
  const {
    foundingPartnerSpotsRemaining,
    foundingPartnerTotalSpots,
    admissionSeasonStartDate,
    admissionSeasonDurationMonths,
    guaranteeWindowDays,
    applicationFormEndpoint,
  } = OWNER_OFFER_CONFIG;

  const faqs = getOwnerFaqs(
    admissionSeasonStartDate,
    CONTACT_INFO,
    admissionSeasonDurationMonths
  );

  const [guaranteeOpen, setGuaranteeOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savedApplication, setSavedApplication] = useState(() =>
    loadStoredState('ownerApplication', null)
  );
  const [showNewForm, setShowNewForm] = useState(() => !loadStoredState('ownerApplication', null));

  const selectPlanAndScroll = (planName) => {
    setForm((prev) => ({ ...prev, plan: planName }));
    setShowNewForm(true);
    const target = document.getElementById('owner-apply-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const totalSeatsNum = Number(form.totalSeats);
    const vacantSeatsNum = Number(form.vacantSeats);
    const cleanPhoneDigits = form.phone.replace(/\D/g, '');

    if (!Number.isFinite(totalSeatsNum) || totalSeatsNum < 1) {
      showToast('Please enter total seats (at least 1).', 'error');
      return;
    }
    if (form.vacantSeats === '' || !Number.isFinite(vacantSeatsNum) || vacantSeatsNum < 0) {
      showToast('Please enter valid vacant seats (0 or more).', 'error');
      return;
    }
    if (vacantSeatsNum > totalSeatsNum) {
      showToast('Vacant seats cannot be more than total seats.', 'error');
      return;
    }
    if (cleanPhoneDigits.length < 10) {
      showToast('Please enter a valid 10-digit phone or WhatsApp number.', 'error');
      return;
    }
    if (!dpdpConsent) {
      showToast('Please accept the privacy consent to submit your application.', 'error');
      return;
    }

    const payload = {
      ownerName: form.ownerName.trim(),
      hostelName: form.hostelName.trim(),
      city: form.city.trim(),
      nearestCollege: form.nearestCollege.trim(),
      totalSeats: totalSeatsNum,
      vacantSeats: vacantSeatsNum,
      phone: form.phone.trim(),
      email: form.email.trim(),
      plan: form.plan,
      submittedAt: new Date().toISOString(),
    };

    const endpoint = String(applicationFormEndpoint || '').trim();
    setSubmitting(true);

    try {
      let sentRemotely = false;

      if (endpoint) {
        if (endpoint.includes('docs.google.com/forms')) {
          const bodyData = new FormData();
          Object.entries(payload).forEach(([key, val]) => bodyData.append(key, String(val)));
          await fetch(endpoint, { method: 'POST', mode: 'no-cors', body: bodyData });
          sentRemotely = true;
        } else {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(payload),
          });
          if (!res.ok) {
            throw new Error('Could not send form to the backend endpoint.');
          }
          sentRemotely = true;
        }
      }

      const applicationId = `WMH-APP-${String(Date.now()).slice(-6)}`;
      if (onSubmitOwnerApplication) {
        await onSubmitOwnerApplication({
          name: payload.ownerName,
          email: payload.email,
          locationInfo: `${payload.hostelName} — ${payload.city} (Near ${payload.nearestCollege})`,
          message: `Owner Application [${applicationId}] (${payload.plan}) | Seats: ${payload.vacantSeats}/${payload.totalSeats} vacant | Phone: ${payload.phone}`,
          dpdpConsent: true,
        });
      }

      const storedRecord = {
        applicationId,
        ...payload,
        status: 'Application Submitted — Under Review',
        sentRemotely,
      };
      saveStoredState('ownerApplication', storedRecord);
      setSavedApplication(storedRecord);
      setShowNewForm(false);
      setForm(INITIAL_FORM);
      setDpdpConsent(false);
      showToast(`Application submitted! Reference ID: ${applicationId}`);
    } catch (err) {
      showToast(
        err.message ||
          `Could not submit form. Please try again or email ${CONTACT_INFO.email}.`,
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-10">
      {/* 1. HERO SECTION */}
      <section
        aria-labelledby="owner-hero-heading"
        className="bg-white-grid border-b border-slate-100 pt-10 pb-14 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>For Hostel & PG Owners • {CONTACT_INFO.domain}</span>
            </div>

            <h1
              id="owner-hero-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]"
            >
              Fill Your Empty Hostel Seats With Direct Student Enquiries,{' '}
              <span className="text-emerald-600">Zero Brokerage.</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              Show parents and students a Govt ID &amp; PAN verified listing, update vacant beds in
              real time, and get student enquiries straight in your dashboard—without paying brokers
              a month’s rent.
            </p>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => selectPlanAndScroll('Founding Partner')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-emerald-600 text-white font-extrabold text-sm sm:text-base shadow-sm transition"
              >
                <span>Become a Founding Partner</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-xs sm:text-sm font-medium text-slate-600">
                Pehle {foundingPartnerTotalSpots} owners ke liye sirf ₹999 (Year 1) — abhi koi
                online payment nahi karni hai.
              </p>
            </div>
          </div>

          {/* Founding Partner Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-elevated space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Founding Partner Offer</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold tabular-nums">
                  Only {foundingPartnerSpotsRemaining} of {foundingPartnerTotalSpots} spots left
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums">
                    ₹999
                  </span>
                  <span className="text-sm font-semibold text-slate-600">for the first year</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  Regular price: <strong className="text-slate-900">₹5,999/year</strong> (same rate
                  on Year 2 renewal). First {foundingPartnerTotalSpots} owners only.
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                {PAID_PLAN_INCLUSIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-semibold leading-relaxed space-y-1">
                <div>
                  {guaranteeWindowDays}-day refund guarantee: no verified student enquiry in the
                  first {guaranteeWindowDays} days of the admission season* = 100% full refund.
                </div>
                <div className="text-[11px] font-medium text-emerald-800">
                  *Admission season is not fixed — valid for {admissionSeasonDurationMonths} months
                  from when admissions start.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM SECTION */}
      <section
        aria-labelledby="owner-problems-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            The Problem
          </span>
          <h2
            id="owner-problems-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900"
          >
            Why Good Hostels Still Lose Money Every Admission Season
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROBLEM_POINTS.map((item) => (
            <article
              key={item.title}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft space-y-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section
        aria-labelledby="owner-how-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              How It Works
            </span>
            <h2
              id="owner-how-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900"
            >
              Start Receiving Direct Student Enquiries in 3 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold text-slate-400 tracking-wider tabular-nums">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRICING SECTION */}
      <section
        id="owner-pricing"
        aria-labelledby="owner-pricing-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Transparent Owner Plans • 0% Commission
            </span>
            <h2
              id="owner-pricing-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900"
            >
              Simple Annual Pricing Without Renewal Surprises
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Founding Partners lock ₹999 for the first year and renew at our standard ₹5,999/year
              rate afterwards.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-extrabold self-start md:self-auto tabular-nums">
            <span>
              Only {foundingPartnerSpotsRemaining} of {foundingPartnerTotalSpots} spots left
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: Free Listing */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-soft flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-extrabold text-slate-900">Free Listing</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Basic hostel presence at zero cost.
                </p>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                  ₹0
                </span>
                <span className="text-xs font-semibold text-slate-500">Zero cost</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                <li className="flex items-start gap-2.5 text-slate-700">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Basic hostel listing</span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-700">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Zero cost &amp; zero brokerage</span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-500">
                  <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>No lead dashboard (no enquiry &amp; contact log)</span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-500">
                  <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>No analytics (views vs enquiries)</span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-500">
                  <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>No priority placement in search results</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => selectPlanAndScroll('Free Listing')}
              className="w-full py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 font-bold text-sm transition"
            >
              Choose Free Listing
            </button>
          </div>

          {/* Card 2: Founding Partner (Highlighted) */}
          <div className="order-first lg:order-none bg-white border-2 border-emerald-600 rounded-3xl p-6 sm:p-7 shadow-elevated flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold">
                  Founding Partner Offer, first {foundingPartnerTotalSpots} owners only
                </span>
              </div>

              <div className="inline-flex items-center px-3 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold tabular-nums">
                Only {foundingPartnerSpotsRemaining} of {foundingPartnerTotalSpots} spots left
              </div>

              <div>
                <h3 className="font-display text-xl font-extrabold text-slate-900">
                  Founding Partner
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Includes everything in Standard plus Year-1 Founding rate.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display text-4xl font-extrabold text-slate-900 tabular-nums">
                    ₹999
                  </span>
                  <span className="text-sm font-semibold text-slate-600">for the first year</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                  <strong>Standard price: ₹5,999/year.</strong> Founding Partners renew at the
                  regular ₹5,999/year price after the first year.
                </div>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-slate-100 text-sm text-slate-700">
                {PAID_PLAN_INCLUSIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2.5 font-semibold text-emerald-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{guaranteeWindowDays}-day verified enquiry refund guarantee</span>
                </li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => selectPlanAndScroll('Founding Partner')}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-sm transition flex items-center justify-center gap-2"
              >
                <span>Become a Founding Partner</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-center text-slate-500">
                Pehle apply karein — Razorpay online payment link jald activate hoga
              </p>
            </div>
          </div>

          {/* Card 3: Standard */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-soft flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-extrabold text-slate-900">Standard</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Regular plan — also the Year 2+ renewal rate for Founding Partners.
                </p>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                  ₹5,999
                </span>
                <span className="text-xs font-semibold text-slate-500">per year</span>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-sm text-slate-700">
                {PAID_PLAN_INCLUSIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>First 50 spots open:</strong> Apply as a Founding Partner today to pay ₹999
                for Year 1 instead of ₹5,999.
              </p>
              <button
                type="button"
                onClick={() => selectPlanAndScroll('Founding Partner')}
                className="text-xs font-extrabold text-emerald-700 hover:underline inline-flex items-center gap-1"
              >
                <span>Apply for Founding Partner spot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEAD GUARANTEE SECTION */}
      <section
        id="owner-guarantee"
        aria-labelledby="owner-guarantee-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-6 sm:p-10 shadow-soft space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-800 text-xs font-extrabold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{guaranteeWindowDays}-Day Student Enquiry Refund Guarantee</span>
          </div>

          <h2
            id="owner-guarantee-heading"
            className="font-display text-xl sm:text-3xl font-extrabold text-slate-900 leading-snug max-w-4xl"
          >
            “If you do not receive even one verified student enquiry in the first 60 days of the
            admission season*, we refund your full payment.”
          </h2>

          <p className="text-xs sm:text-sm font-semibold text-emerald-950 bg-white/85 border border-emerald-200 rounded-2xl px-4 py-3 max-w-3xl leading-relaxed">
            *Admission season is not a fixed date — once admissions start in your city or near your
            college, the admission season stays valid for {admissionSeasonDurationMonths} months
            (default reference start: {admissionSeasonStartDate}).
          </p>

          <p className="text-sm text-slate-700 max-w-3xl leading-relaxed">
            Simple promise: Aapki risk zero hai. We stand behind genuine student enquiry volume
            rather than empty promises.
          </p>

          <div>
            <button
              type="button"
              aria-expanded={guaranteeOpen}
              aria-controls="guarantee-terms-panel"
              onClick={() => setGuaranteeOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-100/60 border border-emerald-300 text-slate-900 font-bold text-xs sm:text-sm transition shadow-sm"
            >
              <span>Guarantee terms</span>
              {guaranteeOpen ? (
                <ChevronUp className="w-4 h-4 text-emerald-700" />
              ) : (
                <ChevronDown className="w-4 h-4 text-emerald-700" />
              )}
            </button>

            {guaranteeOpen && (
              <div
                id="guarantee-terms-panel"
                className="mt-4 bg-white border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed"
              >
                <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">
                  Guarantee Terms &amp; Conditions
                </h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>
                      *Admission season start ({admissionSeasonStartDate}) &amp;{' '}
                      {admissionSeasonDurationMonths}-month validity:
                    </strong>{' '}
                    Because admission dates vary by college and city, the admission season is not
                    fixed — it stays valid for {admissionSeasonDurationMonths} months from when
                    admissions begin (editable reference date: {admissionSeasonStartDate}). The{' '}
                    {guaranteeWindowDays}-day guarantee window starts on the later of: the day your
                    listing goes live, or the admission season start date (
                    {admissionSeasonStartDate}).
                  </li>
                  <li>
                    <strong>What a “lead” means:</strong> A “lead” means a real student enquiry
                    made through the platform whose contact details reach the owner. Profile views
                    alone do not count.
                  </li>
                  <li>
                    <strong>Complete &amp; updated listing:</strong> Your hostel listing must be
                    complete (photos, rent, mess details, vacancy kept updated) and have seats
                    actually available during the {guaranteeWindowDays}-day window.
                  </li>
                  <li>
                    <strong>Scope of guarantee:</strong> The guarantee covers verified student
                    enquiries, not confirmed bookings.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. FAQ + 7. APPLICATION FORM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* FAQ Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Owner Questions Answered
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-soft"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-sm text-slate-900 hover:text-emerald-700 transition"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Application Form Column */}
        <div
          id="owner-apply-form"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-elevated space-y-6 scroll-mt-20"
        >
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Apply Now • Online Razorpay Checkout Coming Soon
            </span>
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              Apply for Founding Partner or Free Listing
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Submit your hostel details below. Direct Razorpay payment will be linked shortly—until
              then, reserve your Free or Founding Partner choice and track your live application
              status right here.
            </p>
          </div>

          {savedApplication && showNewForm && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-700">
                Latest Application: <strong>{savedApplication.applicationId}</strong> (
                <span className="text-emerald-700 font-bold">{savedApplication.status}</span>)
              </span>
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="font-bold text-emerald-700 hover:underline"
              >
                View Application Status →
              </button>
            </div>
          )}

          {savedApplication && !showNewForm ? (
            <div className="p-6 sm:p-7 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-emerald-200 text-emerald-800 text-[11px] font-extrabold">
                        {savedApplication.applicationId}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold">
                        {savedApplication.status}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-slate-900">
                      Application Status — {savedApplication.hostelName}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Owner: <strong>{savedApplication.ownerName}</strong> • {savedApplication.city}{' '}
                      (Near {savedApplication.nearestCollege}) •{' '}
                      <strong>
                        {savedApplication.vacantSeats}/{savedApplication.totalSeats}
                      </strong>{' '}
                      vacant seats • Plan: <strong>{savedApplication.plan}</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-emerald-200 rounded-xl p-4 space-y-3 text-xs text-slate-700">
                <div className="font-bold text-slate-900">Application Progress Tracker:</div>
                <ol className="space-y-2">
                  <li className="flex items-start gap-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] shrink-0 mt-0.5">
                      DONE
                    </span>
                    <span>
                      <strong>1. Application Submitted:</strong> Details &amp;{' '}
                      <strong>{savedApplication.plan}</strong> preference recorded
                      {savedApplication.sentRemotely ? ' on our backend.' : '.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px] shrink-0 mt-0.5">
                      IN REVIEW
                    </span>
                    <span>
                      <strong>2. Property &amp; KYC Review:</strong> Under verification review. You
                      can also upload your Residence Certificate &amp; Govt ID PDF directly inside the
                      Owner Portal.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px] shrink-0 mt-0.5">
                      NEXT
                    </span>
                    <span>
                      <strong>3. Plan Activation:</strong>{' '}
                      {savedApplication.plan === 'Founding Partner'
                        ? 'Razorpay online payment integration is launching soon (₹999 first year; zero payment collected now).'
                        : 'Free Listing activates at ₹0 once document verification is approved.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px] shrink-0 mt-0.5">
                      PENDING
                    </span>
                    <span>
                      <strong>4. Live Listing:</strong> Hostel appears publicly to students with
                      verified status.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                {onOpenOwnerPortal && (
                  <button
                    type="button"
                    onClick={onOpenOwnerPortal}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold transition shadow-sm"
                  >
                    <span>Open Owner Portal (KYC &amp; Setup)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowNewForm(true)}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition"
                >
                  Submit Another Hostel
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="owner-name" className="block text-xs font-semibold text-slate-700">
                    Owner Name *
                  </label>
                  <input
                    id="owner-name"
                    required
                    type="text"
                    value={form.ownerName}
                    onChange={(e) => setForm((prev) => ({ ...prev, ownerName: e.target.value }))}
                    placeholder="e.g. Rajesh Kumar"
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="owner-hostel-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Hostel / PG Name *
                  </label>
                  <input
                    id="owner-hostel-name"
                    required
                    type="text"
                    value={form.hostelName}
                    onChange={(e) => setForm((prev) => ({ ...prev, hostelName: e.target.value }))}
                    placeholder="e.g. Vidya Residency Boys Hostel"
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="owner-city" className="block text-xs font-semibold text-slate-700">
                    City *
                  </label>
                  <input
                    id="owner-city"
                    required
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                    placeholder="e.g. Kota, Pune, Greater Noida"
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="owner-college"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Nearest College / Coaching *
                  </label>
                  <input
                    id="owner-college"
                    required
                    type="text"
                    value={form.nearestCollege}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, nearestCollege: e.target.value }))
                    }
                    placeholder="e.g. Allen, DU North Campus, MIT-WPU"
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="owner-total-seats"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Number of Seats (Total) *
                  </label>
                  <input
                    id="owner-total-seats"
                    required
                    type="text"
                    inputMode="numeric"
                    value={form.totalSeats}
                    onFocus={(e) => {
                      if (String(e.target.value) === '0') e.target.select();
                    }}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        totalSeats: sanitizeNumericInput(e.target.value),
                      }))
                    }
                    placeholder="e.g. 50"
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="owner-vacant-seats"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Number of Vacant Seats *
                  </label>
                  <input
                    id="owner-vacant-seats"
                    required
                    type="text"
                    inputMode="numeric"
                    value={form.vacantSeats}
                    onFocus={(e) => {
                      if (String(e.target.value) === '0') e.target.select();
                    }}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        vacantSeats: sanitizeNumericInput(e.target.value),
                      }))
                    }
                    placeholder="e.g. 12"
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="owner-phone"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="owner-phone"
                    required
                    type="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="e.g. +91 98XXXXXXXX"
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="owner-email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Email Address *
                  </label>
                  <input
                    id="owner-email"
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="owner@example.com"
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <fieldset className="space-y-2 pt-1">
                <legend className="text-xs font-semibold text-slate-700">
                  Plan Interested In *
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PLAN_OPTIONS.map((option) => {
                    const selected = form.plan === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`cursor-pointer rounded-2xl p-3.5 border transition flex items-start gap-2.5 ${
                          selected
                            ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500'
                            : 'bg-slate-50 border-slate-200 hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="owner-plan"
                          value={option.value}
                          checked={selected}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, plan: e.target.value }))
                          }
                          className="mt-0.5 text-emerald-600 focus:ring-emerald-500"
                        />
                        <div className="space-y-0.5">
                          <div className="text-xs sm:text-sm font-bold text-slate-900">
                            {option.title}
                          </div>
                          <div className="text-[11px] text-slate-600 leading-snug">
                            {option.hint}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  required
                  checked={dpdpConsent}
                  onChange={(e) => setDpdpConsent(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-600"
                />
                <span>
                  I consent to WheresMyHostel contacting me on phone/WhatsApp/email regarding this
                  hostel listing application (
                  {onOpenLegal ? (
                    <button
                      type="button"
                      onClick={onOpenLegal}
                      className="text-emerald-700 font-semibold hover:underline"
                    >
                      DPDP Privacy Notice
                    </button>
                  ) : (
                    'DPDP Act 2023'
                  )}
                  ).
                </span>
              </label>

              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-emerald-600 disabled:opacity-60 text-white font-extrabold text-sm shadow-sm transition flex items-center justify-center gap-2"
                >
                  <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-center text-slate-500">
                  Abhi koi payment nahi kat-egi — Razorpay online payment link jald activate hoga.
                  Submit karne ke baad aap apna Application Status yahin dekh sakte hain.
                </p>
              </div>
            </form>
          )}

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold hover:text-emerald-700"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-1.5 font-semibold hover:text-emerald-700"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-600" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>

            {onOpenOwnerPortal && (
              <button
                type="button"
                onClick={onOpenOwnerPortal}
                className="font-bold text-emerald-700 hover:underline text-left sm:text-right"
              >
                Already verified? Open Owner Portal →
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
