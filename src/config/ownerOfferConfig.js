/**
 * ============================================================================
 * WheresMyHostel.com — Owner Pricing, Guarantee & Application Form Config
 * ============================================================================
 * Update the values inside OWNER_OFFER_CONFIG below whenever needed:
 *
 * 1. foundingPartnerSpotsRemaining:
 *    Starts at 50. Reduce this number as Founding Partner owners onboard
 *    (e.g. 50 -> 49 -> 48). Controls the "Only X of 50 spots left" counter.
 *
 * 2. admissionSeasonStartDate & admissionSeasonDurationMonths:
 *    Reference start date (default: '1 June') and duration (default: 5 months)
 *    for the flexible Admission Season* window.
 *
 * 3. applicationFormEndpoint:
 *    Paste your free Formspree URL (e.g. 'https://formspree.io/f/your_form_id')
 *    or Google Forms / webhook URL here so owner applications land directly
 *    in your inbox.
 *
 * 4. merchantUpiId (Option 1 — Free Business UPI QR / UPI ID workflow):
 *    Optional: Paste your Business UPI ID (e.g. 'wheresmyhostel@okicici')
 *    so Admin Portal can include a ready ₹999 UPI pay link in WhatsApp replies
 *    after verifying the owner's KYC documents. Keep '' to send your UPI QR image
 *    manually on WhatsApp instead.
 * ============================================================================
 */
export const OWNER_OFFER_CONFIG = {
  foundingPartnerSpotsRemaining: 50,
  foundingPartnerTotalSpots: 50,
  admissionSeasonStartDate: '1 June',
  admissionSeasonDurationMonths: 5,
  guaranteeWindowDays: 60,
  applicationFormEndpoint: '',
  paymentMethod: 'whatsapp-upi',
  merchantUpiId: '',
  merchantPayeeName: 'WheresMyHostel',
  foundingPartnerAmountInr: 999,
  standardAmountInr: 5999,
};

export function buildOwnerUpiPaymentLink(
  hostelName = '',
  amountInr = OWNER_OFFER_CONFIG.foundingPartnerAmountInr
) {
  const upiId = String(OWNER_OFFER_CONFIG.merchantUpiId || '').trim();
  if (!upiId) return '';
  const payee = encodeURIComponent(OWNER_OFFER_CONFIG.merchantPayeeName || 'WheresMyHostel');
  const note = encodeURIComponent(
    hostelName
      ? `WheresMyHostel Founding Partner - ${hostelName}`
      : 'WheresMyHostel Founding Partner Plan'
  );
  return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${payee}&am=${Number(amountInr) || 999}&cu=INR&tn=${note}`;
}

export const PAID_PLAN_INCLUSIONS = [
  'Verified badge (Govt ID + PAN verified)',
  'Live vacancy listing the owner can update themselves',
  'Lead dashboard: profile views, student enquiries, student contact details',
  'Analytics: views vs enquiries',
  'Priority placement in search results',
];

export const OWNER_PAGE_SEO = {
  title: 'For Hostel Owners — Zero Brokerage & Founding Partner Offer | WheresMyHostel.com',
  description:
    'Fill empty student hostel and PG seats directly with zero brokerage. Founding Partner offer at ₹999 for the first year (first 50 owners only; regular price ₹5,999/yr), backed by a 60-day verified student enquiry refund guarantee.',
  ogTitle: 'For Hostel & PG Owners — Zero-Brokerage Student Enquiries | WheresMyHostel.com',
  ogDescription:
    'Get a Govt ID & PAN verified hostel listing, live vacancy control, views vs enquiries analytics, and a 60-day verified student enquiry refund guarantee.',
  ogUrl: 'https://priyanssshu01.github.io/wheresmyhostel/#/for-owners',
};

export function getOwnerFaqs(
  admissionSeasonStartDate,
  contactInfo,
  admissionSeasonDurationMonths = 5
) {
  return [
    {
      q: 'I already get students through other ways',
      a: `Most hostel owners use word of mouth, banners, or local contacts during peak weeks—and still end up with empty beds when students join late or drop out. WheresMyHostel runs alongside what you already do with zero commission per student, lets you show live vacant seats, and tracks exact profile views vs enquiries. If you do not receive even one verified student enquiry in the first 60 days of the admission season*, we refund your full payment. (*Admission season is not fixed and stays valid for ${admissionSeasonDurationMonths} months from when admissions start.)`,
    },
    {
      q: 'Is it safe to pay online',
      a: `Yes—and you do not pay anything on this website right now. Submitting the form below only registers your hostel. Our team reaches out to you directly on WhatsApp (${contactInfo.phoneDisplay}), confirms your hostel & KYC details, and only then sends our official UPI scanner on WhatsApp (${contactInfo.phoneDisplay}) so you can pay with zero gateway charges. For your safety, please only pay via the UPI scanner sent from ${contactInfo.phoneDisplay}. Your payment is also covered by our 60-day enquiry refund guarantee.`,
    },
    {
      q: 'What counts as a lead',
      a: 'A "lead" means a real student enquiry submitted through WheresMyHostel whose student contact details reach you. Simply having someone view your hostel profile page does not count as a lead. Please note the guarantee covers verified student enquiries, not confirmed bookings.',
    },
    {
      q: 'What happens after the first year',
      a: 'There are no surprise charges or auto-debits. Founding Partners pay ₹999 for the first year. From Year 2 onward, renewal is at our regular Standard plan rate of ₹5,999 per year—and only if you choose to continue. If you prefer not to renew the paid plan, your hostel stays on the Free basic listing.',
    },
    {
      q: 'How do I get the refund',
      a: `If your listing is complete (with photos, monthly rent, mess details, updated vacant seats, and seats actually available) and receives zero verified student enquiries in the first 60 days from the later of your go-live date or the admission season* start (${admissionSeasonStartDate}; active for ${admissionSeasonDurationMonths} months once admissions start), contact us at ${contactInfo.email} or WhatsApp ${contactInfo.phoneDisplay}. Once we verify the enquiry log for your listing, we refund 100% of your plan payment.`,
    },
  ];
}
