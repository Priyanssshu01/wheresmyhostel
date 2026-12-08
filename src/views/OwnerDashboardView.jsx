import React, { useState } from 'react';
import {
  Building2,
  Edit3,
  FileCheck2,
  FileText,
  Lock,
  Plus,
  Star,
  Trash2,
  Upload,
  Users,
  Image as ImageIcon,
} from 'lucide-react';
import { setCloudRecord } from '../services/firebase';
import { ALL_FACILITIES, SHARING_TYPES } from '../data/mockData';
import { assetUrl, formatINR, getOccupancyStats } from '../utils/formatters';
import EmptyState from '../components/common/EmptyState';

const PRESET_PHOTOS = [
  { label: 'Single Studio', path: 'images/hostel-single-studio.jpg' },
  { label: 'Twin Sharing Room', path: 'images/hostel-double-room.jpg' },
  { label: 'Co-Living Study Lounge', path: 'images/hostel-study-lounge.jpg' },
  { label: 'Girls Hostel Suite', path: 'images/hostel-girls-residency.jpg' },
];

export default function OwnerDashboardView({
  currentUser,
  setCurrentUser,
  setUsers,
  hostels,
  setHostels,
  enquiries,
  setEnquiries,
  reviews,
  showToast,
  onOpenAuth,
}) {
  const [tab, setTab] = useState('listings');
  const [editingHostelId, setEditingHostelId] = useState(null);
  const [customReplies, setCustomReplies] = useState({});

  const blankHostelForm = {
    name: '',
    type: 'Boys',
    state: '',
    district: '',
    city: '',
    address: '',
    mapsUrl: 'https://maps.google.com',
    nearbyCollege: '',
    distanceKm: 0.5,
    totalSeats: 40,
    availableSeats: 10,
    monthlyRent: 8500,
    securityDeposit: 8500,
    foodCharges: 2800,
    mealType: 'Veg & Non-Veg Options',
    curfew: '10:30 PM',
    videoTourAvailable: true,
    sharingTypes: ['Double', 'Triple'],
    facilities: ['Wi-Fi', 'Food', 'CCTV', 'RO Water', '24×7 Security'],
    rules: 'Gate closes at 10:30 PM. Visitors in reception area only.',
    description: '',
    photoUrl: 'images/hostel-double-room.jpg',
  };
  const [form, setForm] = useState(blankHostelForm);

  const [docForm, setDocForm] = useState({
    idProofType: currentUser?.documents?.idProofType || 'Aadhaar Card',
    idProofNumber: currentUser?.documents?.idProofNumber || '',
    idFileName: currentUser?.documents?.idFileName || '',
    panNumber: currentUser?.documents?.panNumber || '',
    panFileName: currentUser?.documents?.panFileName || '',
    isManager: currentUser?.isManager || false,
    managerAuthFileName: currentUser?.documents?.managerAuthFileName || '',
    consentGiven: currentUser?.documents?.consentGiven || false,
  });

  if (!currentUser || currentUser.role !== 'owner') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20">
        <EmptyState
          icon={Building2}
          title="Hostel & PG Owner Portal"
          description="Sign in or register as a Hostel Owner to verify your property documents, manage live seat availability, and receive student enquiries."
          actionLabel="Owner Login / Register"
          onAction={onOpenAuth}
        />
      </div>
    );
  }

  const ownerHostels = hostels.filter((h) => h.ownerId === currentUser.id);
  const ownerEnquiries = enquiries.filter((e) => e.ownerId === currentUser.id);
  const ownerHostelIds = new Set(ownerHostels.map((h) => h.id));
  const ownerReviews = reviews.filter((r) => ownerHostelIds.has(r.hostelId));

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Please select an image under 2 MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, photoUrl: reader.result }));
        showToast('Room photo uploaded!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveHostel = async (e) => {
    e.preventDefault();
    if (Number(form.availableSeats) > Number(form.totalSeats)) {
      showToast('Available seats cannot exceed Total seats.', 'error');
      return;
    }

    const isOwnerVerified = currentUser.verificationStatus === 'Verified';
    const hostelData = {
      id: editingHostelId || `h-${Date.now()}`,
      isDemo: false,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      phone: currentUser.phone,
      whatsapp: String(currentUser.whatsapp || currentUser.phone).replace(/\D/g, ''),
      email: currentUser.email,
      name: form.name,
      type: form.type,
      state: form.state,
      district: form.district,
      city: form.city,
      address: form.address,
      mapsUrl: form.mapsUrl,
      coords: { x: 50, y: 48 },
      nearbyCollege: form.nearbyCollege,
      distanceKm: Number(form.distanceKm),
      totalSeats: Number(form.totalSeats),
      availableSeats: Number(form.availableSeats),
      monthlyRent: Number(form.monthlyRent),
      securityDeposit: Number(form.securityDeposit),
      foodCharges: Number(form.foodCharges),
      mealType: form.mealType,
      curfew: form.curfew,
      videoTourAvailable: Boolean(form.videoTourAvailable),
      sharingTypes: form.sharingTypes,
      facilities: form.facilities,
      rules: form.rules,
      description: form.description,
      verificationStatus: isOwnerVerified ? 'Verified' : 'Pending',
      adminRejectionReason: '',
      rating: 5.0,
      reviewCount: 0,
      photos: [form.photoUrl || 'images/hostel-double-room.jpg'],
    };

    if (editingHostelId) {
      setHostels((prev) =>
        prev.map((h) => (h.id === editingHostelId ? { ...h, ...hostelData } : h))
      );
      showToast('Hostel listing updated successfully!');
    } else {
      setHostels((prev) => [hostelData, ...prev]);
      showToast(
        isOwnerVerified
          ? 'New Verified Hostel published live!'
          : 'Hostel saved! Complete Document Verification to publish publicly.'
      );
    }

    await setCloudRecord('hostels', hostelData.id, hostelData);

    setEditingHostelId(null);
    setForm(blankHostelForm);
    setTab('listings');
  };

  const handleQuickSeatUpdate = (hostelId, deltaAvailable) => {
    setHostels((prev) =>
      prev.map((h) => {
        if (h.id !== hostelId) return h;
        const nextAvail = Math.min(h.totalSeats, Math.max(0, h.availableSeats + deltaAvailable));
        return { ...h, availableSeats: nextAvail };
      })
    );
    showToast('Live seat availability updated!');
  };

  const handleMarkFull = (hostelId) => {
    setHostels((prev) =>
      prev.map((h) => (h.id === hostelId ? { ...h, availableSeats: 0 } : h))
    );
    showToast('Hostel marked as FULL (0 vacant beds).');
  };

  const handleDeleteHostel = (hostelId) => {
    setHostels((prev) => prev.filter((h) => h.id !== hostelId));
    showToast('Hostel listing removed.');
  };

  const handleDocSubmit = (e) => {
    e.preventDefault();
    if (!docForm.consentGiven) {
      showToast('Please provide consent for secure identity & PAN verification.', 'error');
      return;
    }
    if (!docForm.idFileName || !docForm.panFileName) {
      showToast('Please upload both Government Identity Proof and PAN Card.', 'error');
      return;
    }
    if (docForm.isManager && !docForm.managerAuthFileName) {
      showToast('Managers must upload an Owner Authorization Letter.', 'error');
      return;
    }

    const updatedOwner = {
      ...currentUser,
      isManager: docForm.isManager,
      verificationStatus: 'Pending',
      adminFeedback: '',
      documents: {
        idProofType: docForm.idProofType,
        idProofNumber: docForm.idProofNumber
          ? `XXXX-XXXX-${docForm.idProofNumber.slice(-4)}`
          : 'XXXX-XXXX-0000',
        idFileName: docForm.idFileName,
        panNumber: docForm.panNumber ? docForm.panNumber.toUpperCase() : 'XXXXX0000X',
        panFileName: docForm.panFileName,
        managerAuthFileName: docForm.isManager ? docForm.managerAuthFileName : '',
        consentGiven: true,
        submittedAt: new Date().toISOString().split('T')[0],
      },
    };
    setCurrentUser(updatedOwner);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedOwner : u)));
    showToast('Government ID & PAN Card submitted securely! Status: Pending Admin Review.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Owner KYC Verification Status Banner */}
      <div
        className={`rounded-3xl p-5 sm:p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-soft ${
          currentUser.verificationStatus === 'Verified'
            ? 'bg-emerald-50 border-emerald-200'
            : currentUser.verificationStatus === 'Rejected'
            ? 'bg-rose-50 border-rose-200'
            : 'bg-amber-50 border-amber-200'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Owner KYC & Property Verification:
            </span>
            <span
              className={`px-3 py-0.5 rounded-full text-xs font-extrabold ${
                currentUser.verificationStatus === 'Verified'
                  ? 'bg-emerald-600 text-white'
                  : currentUser.verificationStatus === 'Rejected'
                  ? 'bg-rose-600 text-white'
                  : 'bg-amber-500 text-white'
              }`}
            >
              {currentUser.verificationStatus || 'Pending'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700">
            {currentUser.verificationStatus === 'Verified'
              ? 'Your Verified Owner badge is active. Your approved listings are publicly visible to students across India.'
              : currentUser.verificationStatus === 'Rejected'
              ? `Admin Feedback: ${
                  currentUser.adminFeedback ||
                  'Please re-upload clear Government ID Proof and PAN Card.'
                }`
              : 'Mandatory KYC required before listings go live publicly. Upload your Government ID & PAN Card in Document Verification.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setTab('verification')}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 shrink-0 shadow-sm transition"
        >
          {currentUser.verificationStatus === 'Verified'
            ? 'View Verification Record'
            : 'Upload / Manage Documents'}
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {[
          { id: 'listings', label: `My Hostels (${ownerHostels.length})`, icon: Building2 },
          {
            id: 'add-hostel',
            label: editingHostelId ? 'Edit Hostel' : '+ Add New Hostel / PG',
            icon: Plus,
          },
          { id: 'verification', label: 'Document Verification', icon: FileCheck2 },
          { id: 'enquiries', label: `Student Requests (${ownerEnquiries.length})`, icon: Users },
          { id: 'profile', label: 'Reviews & Profile', icon: Star },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              if (t.id === 'add-hostel' && !editingHostelId) setForm(blankHostelForm);
              setTab(t.id);
            }}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition ${
              tab === t.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <t.icon className="w-4 h-4" />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {tab === 'listings' && (
        <div className="space-y-6">
          {ownerHostels.length === 0 ? (
            <EmptyState
              icon={Building2}
              title="No Hostels or PGs Listed Yet"
              description="Add your hostel details, rent, and vacant seats to connect directly with verified students."
              actionLabel="+ Add Your First Hostel / PG"
              onAction={() => setTab('add-hostel')}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {ownerHostels.map((h) => {
                const { occupied, occupiedPercent } = getOccupancyStats(
                  h.totalSeats,
                  h.availableSeats
                );
                return (
                  <div
                    key={h.id}
                    className="bg-white border border-slate-200 rounded-3xl p-5 shadow-soft space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex gap-3.5 min-w-0">
                        <img
                          src={assetUrl(h.photos?.[0])}
                          alt={h.name}
                          className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-100"
                        />
                        <div className="min-w-0">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-1 border ${
                              h.verificationStatus === 'Verified'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : h.verificationStatus === 'Rejected'
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}
                          >
                            {h.verificationStatus}
                          </span>
                          <h3 className="font-bold text-slate-900 text-base truncate">{h.name}</h3>
                          <p className="text-xs text-slate-500">
                            {h.city}
                            {h.district ? `, ${h.district}` : ''}, {h.state} •{' '}
                            {formatINR(h.monthlyRent)}/mo
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingHostelId(h.id);
                            setForm({
                              name: h.name,
                              type: h.type,
                              state: h.state,
                              district: h.district || '',
                              city: h.city,
                              address: h.address,
                              mapsUrl: h.mapsUrl,
                              nearbyCollege: h.nearbyCollege,
                              distanceKm: h.distanceKm,
                              totalSeats: h.totalSeats,
                              availableSeats: h.availableSeats,
                              monthlyRent: h.monthlyRent,
                              securityDeposit: h.securityDeposit,
                              foodCharges: h.foodCharges,
                              mealType: h.mealType || 'Veg & Non-Veg Options',
                              curfew: h.curfew || '10:30 PM',
                              videoTourAvailable: h.videoTourAvailable ?? true,
                              sharingTypes: h.sharingTypes || ['Double'],
                              facilities: h.facilities || [],
                              rules: h.rules,
                              description: h.description,
                              photoUrl: h.photos?.[0] || 'images/hostel-double-room.jpg',
                            });
                            setTab('add-hostel');
                          }}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                          title="Edit Listing"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteHostel(h.id)}
                          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {h.adminRejectionReason && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                        <strong>Admin Reason:</strong> {h.adminRejectionReason}
                      </div>
                    )}

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                      <div className="grid grid-cols-3 text-center text-xs">
                        <div>
                          <div className="text-slate-500">Total Beds</div>
                          <div className="text-base font-extrabold text-slate-900 tabular-nums">
                            {h.totalSeats}
                          </div>
                        </div>
                        <div className="border-x border-slate-200">
                          <div className="text-slate-500">Occupied (Auto)</div>
                          <div className="text-base font-extrabold text-amber-600 tabular-nums">
                            {occupied}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-500">Available Vacant</div>
                          <div className="text-base font-extrabold text-emerald-700 tabular-nums">
                            {h.availableSeats}
                          </div>
                        </div>
                      </div>

                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full transition-all"
                          style={{ width: `${occupiedPercent}%` }}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleQuickSeatUpdate(h.id, -1)}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 transition"
                          >
                            -1 Vacant Seat
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickSeatUpdate(h.id, 1)}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 transition"
                          >
                            +1 Vacant Seat
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleMarkFull(h.id)}
                          className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold transition"
                        >
                          Mark Full
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'add-hostel' && (
        <form
          onSubmit={handleSaveHostel}
          className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-soft space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              {editingHostelId ? 'Edit Hostel / PG Listing' : 'Add New Hostel / PG'}
            </h2>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Occupied Seats = Total Seats − Available Seats (Auto)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-slate-700 font-semibold">Hostel / PG Name *</label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Green Valley Scholars PG"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Hostel Type *</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              >
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
                <option value="Unisex">Unisex</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Nearby College *</label>
              <input
                required
                type="text"
                value={form.nearbyCollege}
                onChange={(e) => setForm({ ...form, nearbyCollege: e.target.value })}
                placeholder="e.g. IIT Kharagpur / NIT Trichy"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">State *</label>
              <input
                required
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                placeholder="e.g. West Bengal"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">District *</label>
              <input
                required
                type="text"
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                placeholder="e.g. Nadia"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">City *</label>
              <input
                required
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="e.g. Kalyani"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">
                Distance from College (km) *
              </label>
              <input
                required
                type="number"
                step="0.1"
                min="0.1"
                value={form.distanceKm}
                onChange={(e) => setForm({ ...form, distanceKm: e.target.value })}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs text-slate-700 font-semibold">Full Hostel Address *</label>
              <input
                required
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="House/Plot No, Street, Landmark, PIN Code"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Google Maps Link</label>
              <input
                type="url"
                value={form.mapsUrl}
                onChange={(e) => setForm({ ...form, mapsUrl: e.target.value })}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Total Seats *</label>
              <input
                required
                type="number"
                min="1"
                value={form.totalSeats}
                onChange={(e) => setForm({ ...form, totalSeats: Number(e.target.value) })}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">
                Available Vacant Seats *
              </label>
              <input
                required
                type="number"
                min="0"
                max={form.totalSeats}
                value={form.availableSeats}
                onChange={(e) => setForm({ ...form, availableSeats: Number(e.target.value) })}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">
                Occupied Seats (Auto)
              </label>
              <input
                disabled
                type="number"
                value={Math.max(0, Number(form.totalSeats) - Number(form.availableSeats))}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm text-emerald-700 font-bold"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Monthly Rent (₹) *</label>
              <input
                required
                type="number"
                min="1000"
                value={form.monthlyRent}
                onChange={(e) => setForm({ ...form, monthlyRent: Number(e.target.value) })}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Security Deposit (₹) *</label>
              <input
                required
                type="number"
                min="0"
                value={form.securityDeposit}
                onChange={(e) => setForm({ ...form, securityDeposit: Number(e.target.value) })}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">
                Food / Mess Charges (₹/mo) *
              </label>
              <input
                required
                type="number"
                min="0"
                value={form.foodCharges}
                onChange={(e) => setForm({ ...form, foodCharges: Number(e.target.value) })}
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Food Menu Type</label>
              <input
                type="text"
                value={form.mealType}
                onChange={(e) => setForm({ ...form, mealType: e.target.value })}
                placeholder="e.g. Pure Veg / Both"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold">Curfew / Gate Timing</label>
              <input
                type="text"
                value={form.curfew}
                onChange={(e) => setForm({ ...form, curfew: e.target.value })}
                placeholder="e.g. 10:30 PM"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-sm text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Photo Picker + Local File Upload */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs text-slate-700 font-bold flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-emerald-600" />
                <span>Property Cover Photo (Select preset, paste URL, or upload image)</span>
              </label>
              <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 text-xs font-bold text-emerald-700 transition">
                <span>Upload Local Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PRESET_PHOTOS.map((preset) => (
                <button
                  key={preset.path}
                  type="button"
                  onClick={() => setForm({ ...form, photoUrl: preset.path })}
                  className={`p-1.5 rounded-xl border text-left transition ${
                    form.photoUrl === preset.path
                      ? 'border-emerald-600 bg-emerald-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <img
                    src={assetUrl(preset.path)}
                    alt={preset.label}
                    className="w-full h-16 object-cover rounded-lg mb-1"
                  />
                  <div className="text-[11px] font-bold text-slate-700 truncate">
                    {preset.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-xs text-slate-700 font-semibold block mb-2">
                Room Sharing Types
              </label>
              <div className="flex flex-wrap gap-2">
                {SHARING_TYPES.map((s) => {
                  const active = form.sharingTypes.includes(s);
                  return (
                    <button
                      type="button"
                      key={s}
                      onClick={() =>
                        setForm({
                          ...form,
                          sharingTypes: active
                            ? form.sharingTypes.filter((item) => item !== s)
                            : [...form.sharingTypes, s],
                        })
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        active
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {s} Sharing
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold block mb-2">
                Facilities & Amenities
              </label>
              <div className="flex flex-wrap gap-2">
                {ALL_FACILITIES.map((f) => {
                  const active = form.facilities.includes(f);
                  return (
                    <button
                      type="button"
                      key={f}
                      onClick={() =>
                        setForm({
                          ...form,
                          facilities: active
                            ? form.facilities.filter((item) => item !== f)
                            : [...form.facilities, f],
                        })
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        active
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-700 font-semibold">Hostel Rules</label>
              <textarea
                rows={2}
                value={form.rules}
                onChange={(e) => setForm({ ...form, rules: e.target.value })}
                className="mt-1 w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-slate-700 font-semibold">Hostel Description *</label>
              <textarea
                rows={2}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Highlight room ventilation, mess menu, security, and study atmosphere..."
                className="mt-1 w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setEditingHostelId(null);
                setTab('listings');
              }}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-extrabold text-xs transition shadow-sm"
            >
              {editingHostelId ? 'Save Changes' : 'Publish Hostel / PG'}
            </button>
          </div>
        </form>
      )}

      {tab === 'verification' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-3xl shadow-soft space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Encrypted Admin-Only KYC Verification Vault</span>
            </div>
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              Mandatory Owner Identity & PAN Card Verification
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To protect students from fake listings, every owner must submit a valid Government
              Identity Proof and PAN Card. Your documents are strictly confidential, never shown to
              students, and accessible only to authorized Platform Admins.
            </p>
          </div>

          <form onSubmit={handleDocSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-700 font-semibold">
                  1. Government Identity Proof Type *
                </label>
                <select
                  value={docForm.idProofType}
                  onChange={(e) => setDocForm({ ...docForm, idProofType: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                >
                  <option>Aadhaar Card</option>
                  <option>Voter ID</option>
                  <option>Driving Licence</option>
                  <option>Passport</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-slate-700 font-semibold">
                  ID Document Number (Auto-masked) *
                </label>
                <input
                  required
                  type="text"
                  value={docForm.idProofNumber}
                  onChange={(e) => setDocForm({ ...docForm, idProofNumber: e.target.value })}
                  placeholder="Enter ID Number"
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold block mb-1.5">
                Upload Government ID Proof (PDF/JPG/PNG) *
              </label>
              <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-dashed border-slate-300">
                <Upload className="w-5 h-5 text-emerald-600 shrink-0" />
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) =>
                    setDocForm({
                      ...docForm,
                      idFileName: e.target.files?.[0]?.name || 'owner_id_proof.pdf',
                    })
                  }
                  className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-emerald-200 file:bg-emerald-50 file:text-emerald-700 file:font-bold"
                />
                {docForm.idFileName && (
                  <span className="text-xs font-semibold text-emerald-700 truncate">
                    ✓ {docForm.idFileName}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-700 font-semibold">
                  2. Owner PAN Card Number *
                </label>
                <input
                  required
                  type="text"
                  maxLength={10}
                  value={docForm.panNumber}
                  onChange={(e) =>
                    setDocForm({ ...docForm, panNumber: e.target.value.toUpperCase() })
                  }
                  placeholder="e.g. ABCDE1234F"
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 uppercase tracking-wider focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-slate-700 font-semibold block mb-1.5">
                  Upload PAN Card Copy (PDF/JPG/PNG) *
                </label>
                <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-dashed border-slate-300">
                  <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) =>
                      setDocForm({
                        ...docForm,
                        panFileName: e.target.files?.[0]?.name || 'owner_pan_card.pdf',
                      })
                    }
                    className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-emerald-200 file:bg-emerald-50 file:text-emerald-700 file:font-bold"
                  />
                  {docForm.panFileName && (
                    <span className="text-xs font-semibold text-emerald-700 truncate">
                      ✓ {docForm.panFileName}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <label className="flex items-center gap-2.5 text-xs text-slate-800 font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={docForm.isManager}
                  onChange={(e) => setDocForm({ ...docForm, isManager: e.target.checked })}
                  className="rounded border-slate-300 text-emerald-600"
                />
                <span>
                  I am registering as a Hostel Manager (Requires Owner Authorization Letter)
                </span>
              </label>

              {docForm.isManager && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) =>
                      setDocForm({
                        ...docForm,
                        managerAuthFileName:
                          e.target.files?.[0]?.name || 'manager_authorization_letter.pdf',
                      })
                    }
                    className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-amber-200 file:bg-amber-50 file:text-amber-800 file:font-bold"
                  />
                  {docForm.managerAuthFileName && (
                    <span className="text-xs font-semibold text-emerald-700">
                      ✓ {docForm.managerAuthFileName}
                    </span>
                  )}
                </div>
              )}
            </div>

            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={docForm.consentGiven}
                onChange={(e) => setDocForm({ ...docForm, consentGiven: e.target.checked })}
                className="mt-0.5 rounded border-slate-300 text-emerald-600"
              />
              <span>
                I consent to WheresMyHostel.com securely storing and verifying my Government ID
                Proof and PAN Card strictly for owner KYC compliance auditing.
              </span>
            </label>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-extrabold text-sm transition"
            >
              Submit Documents for Admin Verification
            </button>
          </form>
        </div>
      )}

      {tab === 'enquiries' && (
        <div className="space-y-4">
          <h2 className="font-display text-lg font-extrabold text-slate-900">
            Student Enquiries & Seat Requests ({ownerEnquiries.length})
          </h2>
          {ownerEnquiries.length === 0 ? (
            <p className="text-sm text-slate-500 bg-white p-8 rounded-2xl border border-slate-200">
              No student enquiries received yet.
            </p>
          ) : (
            ownerEnquiries.map((enq) => (
              <div
                key={enq.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{enq.studentName}</span>
                    <span className="text-xs text-emerald-700 font-semibold">
                      ({enq.studentPhone})
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        enq.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : enq.status === 'Declined'
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {enq.status}
                    </span>
                    {enq.visitType && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        {enq.visitType}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500">
                    Hostel: <strong className="text-slate-800">{enq.hostelName}</strong> •{' '}
                    {enq.sharingPreference} Sharing • Move-in: {enq.moveInDate}
                  </div>
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    “{enq.message}”
                  </p>
                  <input
                    type="text"
                    value={customReplies[enq.id] ?? enq.ownerReply ?? ''}
                    onChange={(e) =>
                      setCustomReplies({ ...customReplies, [enq.id]: e.target.value })
                    }
                    placeholder="Optional message to student (e.g. visit timing or floor info)..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const replyText =
                        customReplies[enq.id] ||
                        'Seat available! Please call or visit to confirm.';
                      setEnquiries((prev) =>
                        prev.map((item) =>
                          item.id === enq.id
                            ? { ...item, status: 'Approved', ownerReply: replyText }
                            : item
                        )
                      );
                      showToast('Student seat request approved!');
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition"
                  >
                    Approve Seat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const replyText =
                        customReplies[enq.id] ||
                        'Requested sharing category is currently full.';
                      setEnquiries((prev) =>
                        prev.map((item) =>
                          item.id === enq.id
                            ? { ...item, status: 'Declined', ownerReply: replyText }
                            : item
                        )
                      );
                      showToast('Request marked declined.');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-700 hover:text-rose-700 font-bold text-xs transition"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-soft space-y-3">
            <h3 className="font-display font-bold text-slate-900 text-base">
              Owner Account Profile
            </h3>
            <div className="text-xs sm:text-sm space-y-2.5 text-slate-700">
              <div>
                <span className="text-slate-400">Full Name:</span>{' '}
                <strong className="text-slate-900">{currentUser.name}</strong>
              </div>
              <div>
                <span className="text-slate-400">Email:</span> {currentUser.email}
              </div>
              <div>
                <span className="text-slate-400">Mobile (OTP Verified):</span> {currentUser.phone}
              </div>
              <div>
                <span className="text-slate-400">Verification Status:</span>{' '}
                <strong className="text-emerald-700">{currentUser.verificationStatus}</strong>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-soft space-y-3">
            <h3 className="font-display font-bold text-slate-900 text-base">
              Student Reviews on Your Hostels ({ownerReviews.length})
            </h3>
            {ownerReviews.length === 0 ? (
              <p className="text-xs text-slate-500">No student reviews yet.</p>
            ) : (
              ownerReviews.map((r) => (
                <div key={r.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="flex justify-between text-xs font-bold text-slate-900">
                    <span>{r.studentName}</span>
                    <span className="text-amber-500">{r.rating} ★</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{r.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
