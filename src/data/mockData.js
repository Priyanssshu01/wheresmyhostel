export const CONTACT_INFO = {
  brandName: 'WheresMyHostel',
  domain: 'wheresmyhostel.com',
  email: 'wheresmyhostel@gmail.com',
  phoneDisplay: '+91 6291798411',
  phoneHref: 'tel:+916291798411',
  whatsappNumber: '916291798411',
};

export const DPDP_INFO = {
  actName: 'Digital Personal Data Protection (DPDP) Act, 2023 & Rules',
  fiduciaryName: 'WheresMyHostel.com',
  grievanceOfficerTitle: 'Grievance & Data Protection Officer',
  grievanceOfficerEmail: CONTACT_INFO.email,
  grievanceOfficerPhone: CONTACT_INFO.phoneDisplay,
  grievanceTimeline: 'Acknowledged within 48 hours; resolved within 30–90 days',
  boardName: 'Data Protection Board of India (DPBI)',
  breachNoticeWindow: 'Within 72 hours to DPBI and affected users',
  auditLogRetention: 'Minimum 1 year for security & compliance audit logs',
};

export const ALL_FACILITIES = [
  'Wi-Fi',
  'Food',
  'AC',
  'Non-AC',
  'Laundry',
  'Parking',
  'CCTV',
  'RO Water',
  '24×7 Security',
];

export const SHARING_TYPES = ['Single', 'Double', 'Triple', 'Four Sharing'];

export const MESS_PLAN_TYPES = [
  'Room + Food Included',
  'Room + Optional Mess',
  'Room Only (No Food)',
];

export const ELECTRICITY_BILLING_MODES = [
  'Separate Sub-Meter (Actual Units)',
  'Fixed Monthly Charge (Extra)',
  'Shared Room Meter Split',
];

export const SECONDARY_ID_TYPES = [
  'Aadhaar Card',
  'PAN Card',
  'Driving Licence',
  'Voter ID Card',
];

export const POPULAR_CITIES = [
  {
    city: 'New Delhi',
    district: 'North Delhi',
    state: 'Delhi',
    hub: 'North Campus, DU',
  },
  {
    city: 'Kota',
    district: 'Kota',
    state: 'Rajasthan',
    hub: 'Talwandi & Landmark City',
  },
  {
    city: 'Pune',
    district: 'Pune',
    state: 'Maharashtra',
    hub: 'Kothrud & Viman Nagar',
  },
  {
    city: 'Bengaluru',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    hub: 'Koramangala & Electronic City',
  },
  {
    city: 'Greater Noida',
    district: 'Gautam Buddha Nagar',
    state: 'Uttar Pradesh',
    hub: 'Knowledge Park II & III',
  },
  {
    city: 'Kalyani',
    district: 'Nadia',
    state: 'West Bengal',
    hub: 'IISER & Kalyani University',
  },
];

export const QUICK_CAMPUS_PILLS = [
  { label: 'North Campus DU', city: 'New Delhi', district: 'North Delhi', state: 'Delhi' },
  { label: 'Allen Kota', city: 'Kota', district: 'Kota', state: 'Rajasthan' },
  { label: 'Christ Koramangala', city: 'Bengaluru', district: 'Bengaluru Urban', state: 'Karnataka' },
  { label: 'MIT-WPU Pune', city: 'Pune', district: 'Pune', state: 'Maharashtra' },
  {
    label: 'Knowledge Park III',
    city: 'Greater Noida',
    district: 'Gautam Buddha Nagar',
    state: 'Uttar Pradesh',
  },
  { label: 'IISER Kalyani', city: 'Kalyani', district: 'Nadia', state: 'West Bengal' },
];

export const FAQS = [
  {
    q: 'How does WheresMyHostel verify hostel & PG owners?',
    a: 'Owners start by submitting a Residence Certificate (with their Photo + PDF scan) as temporary verification, followed by any ONE Government ID (Aadhaar Card, PAN Card, Driving Licence, or Voter ID Card) uploaded strictly in PDF format. Our Admin team verifies these documents before granting the Verified Owner badge.',
  },
  {
    q: 'Are electricity bills included in the monthly room rent?',
    a: 'No — electricity bills are charged separately from room rent based on each hostel’s meter policy (separate room sub-meter per unit, shared room meter split, or fixed monthly surcharge), which is clearly shown upfront on every listing.',
  },
  {
    q: 'Can I find both Room-Only hostels (without food) and Room + Food PGs?',
    a: 'Yes! Different hostels offer different mess setups: Room Only (No Food), Room + Food Included, or Room + Optional Mess where students decide whether to add the mess plan.',
  },
  {
    q: 'Are owner identity PDFs visible to students or the public?',
    a: 'Never. Owner Residence Certificates, photos, and Government ID PDFs are strictly confidential under the DPDP Act 2023, accessible only to authorized WheresMyHostel Admins for KYC compliance, and purged upon retention limits or consent withdrawal.',
  },
  {
    q: 'How can I download, correct, or delete my personal data under the DPDP Act?',
    a: `Sign in to your Student or Owner Portal and open the DPDP Privacy & Data Rights panel to export your data (JSON), correct profile details, withdraw consent, or permanently erase your account. You can also contact our Grievance Officer at ${CONTACT_INFO.email} or ${CONTACT_INFO.phoneDisplay}.`,
  },
  {
    q: 'How do I contact WheresMyHostel support?',
    a: `Reach our support & Grievance desk directly at ${CONTACT_INFO.email} or call ${CONTACT_INFO.phoneDisplay}.`,
  },
];
