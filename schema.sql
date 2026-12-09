-- Cloudflare D1 (SQLite) Schema for WheresMyHostel.com
-- Run via: wrangler d1 execute wheresmyhostel_db --file=./schema.sql

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('student', 'owner', 'admin')),
  college TEXT,
  phone_verified INTEGER DEFAULT 1,
  is_manager INTEGER DEFAULT 0,
  verification_status TEXT DEFAULT 'Pending',
  admin_feedback TEXT DEFAULT '',
  favorites_json TEXT DEFAULT '[]',
  documents_json TEXT DEFAULT '{}',
  dpdp_consent INTEGER DEFAULT 0,
  dpdp_consent_at TEXT DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS hostels (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  email TEXT,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  state TEXT NOT NULL,
  district TEXT,
  city TEXT NOT NULL,
  pincode TEXT DEFAULT '',
  address TEXT NOT NULL,
  maps_url TEXT,
  coords_json TEXT,
  nearby_college TEXT NOT NULL,
  distance_km REAL DEFAULT 0.5,
  total_seats INTEGER NOT NULL,
  available_seats INTEGER NOT NULL,
  monthly_rent INTEGER NOT NULL,
  security_deposit INTEGER NOT NULL,
  mess_plan_type TEXT NOT NULL DEFAULT 'Room + Food Included',
  food_charges INTEGER DEFAULT 0,
  meal_type TEXT,
  electricity_billing TEXT NOT NULL DEFAULT 'Separate Sub-Meter (Actual Units)',
  electricity_unit_rate REAL DEFAULT 8,
  electricity_fixed_charge INTEGER DEFAULT 0,
  curfew TEXT,
  video_tour_available INTEGER DEFAULT 1,
  sharing_types_json TEXT NOT NULL,
  facilities_json TEXT NOT NULL,
  rules TEXT,
  description TEXT,
  photos_json TEXT NOT NULL,
  verification_status TEXT DEFAULT 'Pending',
  admin_rejection_reason TEXT DEFAULT '',
  rating REAL DEFAULT 5.0,
  review_count INTEGER DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  hostel_id TEXT NOT NULL,
  hostel_name TEXT NOT NULL,
  owner_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  student_phone TEXT NOT NULL,
  sharing_preference TEXT NOT NULL,
  visit_type TEXT,
  move_in_date TEXT,
  message TEXT,
  status TEXT DEFAULT 'Pending',
  owner_reply TEXT DEFAULT '',
  dpdp_consent INTEGER DEFAULT 1,
  dpdp_consent_at TEXT DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  hostel_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  college TEXT,
  rating INTEGER NOT NULL,
  comment TEXT NOT NULL,
  date TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS feedbacks (
  id TEXT PRIMARY KEY,
  user_type TEXT NOT NULL,
  rating INTEGER NOT NULL,
  category TEXT NOT NULL,
  message TEXT NOT NULL,
  email TEXT,
  status TEXT DEFAULT 'New',
  dpdp_consent INTEGER DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  location_info TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'New',
  dpdp_consent INTEGER DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  action TEXT NOT NULL,
  admin TEXT NOT NULL,
  timestamp TEXT NOT NULL
);
