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
 * 2. admissionSeasonStartDate:
 *    Controls when the 60-day Verified Lead Guarantee window begins
 *    (default: '1 June').
 *
 * 3. applicationFormEndpoint:
 *    Paste your free Formspree URL (e.g. 'https://formspree.io/f/your_form_id')
 *    or Google Forms / webhook URL here so owner applications land directly
 *    in your inbox.
 * ============================================================================
 */
export const OWNER_OFFER_CONFIG = {
  foundingPartnerSpotsRemaining: 50,
  foundingPartnerTotalSpots: 50,
  admissionSeasonStartDate: '1 June',
  guaranteeWindowDays: 60,
  applicationFormEndpoint: '',
};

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

export function getOwnerFaqs(admissionSeasonStartDate, contactInfo) {
  return [
    {
      q: 'I already get students through other ways',
      a: 'Most hostel owners use word of mouth, banners, or local contacts during peak weeks—and still end up with empty beds when students join late or drop out. WheresMyHostel runs alongside what you already do with zero commission per student, lets you show live vacant seats, and tracks exact profile views vs enquiries. If you do not receive even one verified student enquiry in the first 60 days of the admission season, we refund your full payment.',
    },
    {
      q: 'Is it safe to pay online',
      a: `Yes—and in fact, you do not pay anything on this website right now. Submitting the form below only registers your interest. Our team contacts you directly by phone/WhatsApp (${contactInfo.phoneDisplay}), checks your hostel & KYC details, answers your questions, and only then shares official WheresMyHostel payment details with a written receipt. Your payment is also covered by our 60-day enquiry refund guarantee.`,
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
      a: `If your listing is complete (with photos, monthly rent, mess details, updated vacant seats, and seats actually available) and receives zero verified student enquiries in the first 60 days from the later of your go-live date or ${admissionSeasonStartDate}, contact us at ${contactInfo.email} or WhatsApp ${contactInfo.phoneDisplay}. Once we verify the enquiry log for your listing, we refund 100% of your plan payment.`,
    },
  ];
}
