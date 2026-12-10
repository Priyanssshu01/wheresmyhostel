import React, { useState } from 'react';
import { Download, Lock, MessageCircle, RotateCcw } from 'lucide-react';
import {
  cloudHostelAction,
  cloudInteractionAction,
  cloudKycAction,
} from '../services/cloudflareSync';
import { VerificationBadge } from '../components/common/Badge';
import EmptyState from '../components/common/EmptyState';
import { OWNER_OFFER_CONFIG, buildOwnerUpiPaymentLink } from '../config/ownerOfferConfig';
import { CONTACT_INFO, DPDP_INFO } from '../data/mockData';
import { formatINR } from '../utils/formatters';

export default function AdminDashboardView({
  currentUser,
  users,
  setUsers,
  hostels,
  setHostels,
  enquiries,
  feedbacks,
  setFeedbacks,
  contactMessages = [],
  setContactMessages,
  auditLogs,
  setAuditLogs,
  showToast,
  onOpenAuth,
  isCloudSync,
  onClearAllLocalData,
}) {
  const [adminTab, setAdminTab] = useState('verification');
  const [rejectionReasons, setRejectionReasons] = useState({});
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20">
        <EmptyState
          icon={Lock}
          title="Restricted Admin Control Panel"
          description="Only authorized Platform Admins can access encrypted owner verification documents and approve hostel listings."
          actionLabel="Admin Sign In"
          onAction={onOpenAuth}
        />
      </div>
    );
  }

  const students = users.filter((u) => u.role === 'student');
  const owners = users.filter((u) => u.role === 'owner');
  const verifiedHostels = hostels.filter((h) => h.verificationStatus === 'Verified');
  const pendingHostels = hostels.filter((h) => h.verificationStatus === 'Pending');
  const rejectedHostels = hostels.filter((h) => h.verificationStatus === 'Rejected');

  const logAudit = (action) => {
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        action,
        admin: currentUser.name,
        timestamp: new Date().toLocaleString(),
      },
      ...prev,
    ]);
  };

  const handleApproveOwner = async (ownerId, temporaryApproved = false) => {
    const status = temporaryApproved ? 'Temporary Verified' : 'Verified';
    const feedback = temporaryApproved
      ? 'Residence Certificate (Temporary) verified by Admin.'
      : 'Residence Certificate & Government ID PDF approved by Admin.';

    if (isCloudSync) {
      try {
        await cloudKycAction({
          action: 'approve',
          ownerId,
          adminName: currentUser.name,
          temporaryApproved,
        });
      } catch (err) {
        showToast(err.message || 'Failed to approve owner in cloud DB.', 'error');
        return;
      }
    }

    setUsers((prev) =>
      prev.map((u) =>
        u.id === ownerId ? { ...u, verificationStatus: status, adminFeedback: feedback } : u
      )
    );
    setHostels((prev) =>
      prev.map((h) =>
        h.ownerId === ownerId
          ? { ...h, verificationStatus: 'Verified', adminRejectionReason: '' }
          : h
      )
    );
    logAudit(`Approved Owner (${ownerId}) [${status}] and published listings.`);
    showToast(
      temporaryApproved
        ? 'Temporary Residence Verification approved — owner listings are live!'
        : 'Full KYC Verified & listings published live with Verified Owner badge!'
    );
  };

  const handleRejectOwner = async (ownerId) => {
    const reason =
      rejectionReasons[ownerId] ||
      'Please upload a clear Residence Certificate (Photo + PDF) and valid Gov ID PDF.';

    if (isCloudSync) {
      try {
        await cloudKycAction({
          action: 'reject',
          ownerId,
          adminName: currentUser.name,
          reason,
        });
      } catch (err) {
        showToast(err.message || 'Failed to reject owner in cloud DB.', 'error');
        return;
      }
    }

    setUsers((prev) =>
      prev.map((u) =>
        u.id === ownerId ? { ...u, verificationStatus: 'Rejected', adminFeedback: reason } : u
      )
    );
    setHostels((prev) =>
      prev.map((h) =>
        h.ownerId === ownerId
          ? { ...h, verificationStatus: 'Rejected', adminRejectionReason: reason }
          : h
      )
    );
    logAudit(`Rejected Owner (${ownerId}) verification. Reason: ${reason}`);
    showToast('Owner verification rejected with feedback sent to owner.');
  };

  const handlePurgeOwnerDocs = async (ownerId) => {
    if (isCloudSync) {
      try {
        await cloudKycAction({
          action: 'purge',
          ownerId,
          adminName: currentUser.name,
        });
      } catch (err) {
        showToast(err.message || 'Failed to purge KYC files.', 'error');
        return;
      }
    }

    setUsers((prev) =>
      prev.map((u) =>
        u.id === ownerId
          ? {
              ...u,
              documents: {
                ...u.documents,
                ownerPhotoDataUrl: '',
                ownerPhotoName: '[PURGED PER RETENTION POLICY]',
                residencePdfDataUrl: '',
                residencePdfName: '[PURGED PER RETENTION POLICY]',
                idPdfDataUrl: '',
                idPdfName: '[PURGED PER RETENTION POLICY]',
                managerAuthDataUrl: '',
              },
            }
          : u
      )
    );
    logAudit(`Purged raw KYC files for Owner (${ownerId}) per retention policy.`);
    showToast('Sensitive document files purged per privacy retention policy.');
  };

  const handleModerateHostel = async (hostel, action) => {
    if (action === 'approve') {
      if (isCloudSync) {
        try {
          await cloudHostelAction({
            action: 'moderate',
            hostelId: hostel.id,
            verificationStatus: 'Verified',
            adminName: currentUser.name,
          });
        } catch (err) {
          showToast(err.message || 'Failed to approve hostel.', 'error');
          return;
        }
      }
      setHostels((prev) =>
        prev.map((item) =>
          item.id === hostel.id ? { ...item, verificationStatus: 'Verified' } : item
        )
      );
      logAudit(`Approved hostel listing: ${hostel.name}`);
      showToast('Hostel listing approved!');
      return;
    }

    if (isCloudSync) {
      try {
        await cloudHostelAction({ action: 'delete', hostelId: hostel.id });
      } catch (err) {
        showToast(err.message || 'Failed to delete listing.', 'error');
        return;
      }
    }
    setHostels((prev) => prev.filter((item) => item.id !== hostel.id));
    logAudit(`Removed suspended listing: ${hostel.name}`);
    showToast('Listing removed.');
  };

  const handleResolveFeedback = async (feedbackId) => {
    if (isCloudSync) {
      try {
        await cloudInteractionAction({ type: 'feedback-resolve', feedbackId });
      } catch (err) {
        showToast(err.message || 'Failed to resolve feedback.', 'error');
        return;
      }
    }
    setFeedbacks((prev) =>
      prev.map((item) => (item.id === feedbackId ? { ...item, status: 'Resolved' } : item))
    );
    showToast('Marked as resolved.');
  };

  const handleResolveContact = async (contactId) => {
    if (isCloudSync) {
      try {
        await cloudInteractionAction({ type: 'contact-resolve', contactId });
      } catch (err) {
        showToast(err.message || 'Failed to mark message resolved.', 'error');
        return;
      }
    }
    if (setContactMessages) {
      setContactMessages((prev) =>
        prev.map((item) => (item.id === contactId ? { ...item, status: 'Resolved' } : item))
      );
    }
    logAudit(`Resolved helpdesk / DPDP grievance message (${contactId}).`);
    showToast('Contact / DPDP grievance marked resolved.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
            Platform Governance &amp; DPDP Compliance
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Admin Dashboard &amp; Owner Document Verification
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 max-w-md">
            <strong>DPDP Rules Safeguards:</strong> {DPDP_INFO.auditLogRetention} • Breach notice{' '}
            {DPDP_INFO.breachNoticeWindow}.
          </div>
          {!isCloudSync && onClearAllLocalData && (
            <div>
              {!confirmResetAll ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetAll(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Local Data</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-rose-300 shadow-sm">
                  <span className="text-[11px] font-bold text-rose-800 px-1">Delete all data?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllLocalData();
                      setConfirmResetAll(false);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold"
                  >
                    Yes, Clear All
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetAll(false)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: 'Total Students', val: students.length, color: 'text-slate-900' },
          { label: 'Total Owners', val: owners.length, color: 'text-slate-900' },
          { label: 'Total Hostels', val: hostels.length, color: 'text-slate-900' },
          { label: 'Verified Live', val: verifiedHostels.length, color: 'text-emerald-600' },
          { label: 'Pending Review', val: pendingHostels.length, color: 'text-amber-600' },
          { label: 'Rejected', val: rejectedHostels.length, color: 'text-rose-600' },
          { label: 'Total Enquiries', val: enquiries.length, color: 'text-teal-700' },
        ].map((k) => (
          <div
            key={k.label}
            className="bg-white border border-slate-200 rounded-2xl p-4 text-center shadow-soft"
          >
            <div className={`text-2xl font-extrabold tabular-nums ${k.color}`}>{k.val}</div>
            <div className="text-[11px] font-medium text-slate-500 mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {[
          { id: 'verification', label: `Document Verification (${owners.length})` },
          { id: 'hostels', label: `All Hostels / PGs (${hostels.length})` },
          { id: 'users', label: `Accounts (${users.length})` },
          { id: 'feedback', label: `Feedback & Reports (${feedbacks.length})` },
          { id: 'contacts', label: `Applications & Contacts (${contactMessages.length})` },
          { id: 'audit', label: `Audit Log (${auditLogs.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setAdminTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              adminTab === t.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {adminTab === 'verification' && (
        <div className="space-y-5">
          {owners.length === 0 ? (
            <p className="text-sm text-slate-500 bg-white p-8 rounded-2xl border border-slate-200">
              No hostel owners registered yet.
            </p>
          ) : (
            owners.map((owner) => (
              <div
                key={owner.id}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-soft space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-slate-900 text-base">{owner.name}</h3>
                      <VerificationBadge status={owner.verificationStatus} />
                      {owner.isManager && (
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[11px] font-bold">
                          Hostel Manager
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {owner.email} • {owner.phone} • Submitted:{' '}
                      {owner.documents?.submittedAt || 'Not yet'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePurgeOwnerDocs(owner.id)}
                    className="text-[11px] font-semibold text-slate-500 hover:text-rose-600 underline self-start"
                  >
                    Retention Policy: Purge Raw Files
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
                  <div className="space-y-2">
                    <div className="text-slate-400 font-semibold">
                      1. Residence Certificate (Photo + PDF)
                    </div>
                    {owner.documents?.ownerPhotoDataUrl && (
                      <img
                        src={owner.documents.ownerPhotoDataUrl}
                        alt={`${owner.name} KYC`}
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                      />
                    )}
                    <div className="text-slate-700 font-medium">
                      Photo: {owner.documents?.ownerPhotoName || 'Missing'}
                    </div>
                    <div className="text-emerald-700 font-semibold flex items-center gap-2 flex-wrap">
                      <span>PDF: {owner.documents?.residencePdfName || 'Missing'}</span>
                      {owner.documents?.residencePdfDataUrl && (
                        <a
                          href={owner.documents.residencePdfDataUrl}
                          download={owner.documents.residencePdfName || 'residence-certificate.pdf'}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        >
                          <Download className="w-3 h-3" />
                          <span>Open</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-slate-400 font-semibold">2. Government ID PDF</div>
                    <div className="text-slate-900 font-bold">
                      {owner.documents?.idProofType || 'Not Submitted'}{' '}
                      {owner.documents?.idProofNumber ? `(${owner.documents.idProofNumber})` : ''}
                    </div>
                    <div className="text-emerald-700 font-semibold flex items-center gap-2 flex-wrap">
                      <span>PDF: {owner.documents?.idPdfName || 'Pending / Not uploaded'}</span>
                      {owner.documents?.idPdfDataUrl && (
                        <a
                          href={owner.documents.idPdfDataUrl}
                          download={owner.documents.idPdfName || 'government-id.pdf'}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        >
                          <Download className="w-3 h-3" />
                          <span>Open</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-slate-400 font-semibold">3. Manager Auth / Consent</div>
                    <div className="text-slate-900 font-bold">
                      Consent: {owner.documents?.consentGiven ? 'Signed ✓' : 'Pending'}
                    </div>
                    <div className="text-slate-600 flex items-center gap-2 flex-wrap">
                      <span>
                        {owner.isManager
                          ? `Auth Letter: ${owner.documents?.managerAuthFileName || 'Missing'}`
                          : 'Direct Property Owner'}
                      </span>
                      {owner.isManager && owner.documents?.managerAuthDataUrl && (
                        <a
                          href={owner.documents.managerAuthDataUrl}
                          download={
                            owner.documents.managerAuthFileName || 'manager-authorization.pdf'
                          }
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                        >
                          <Download className="w-3 h-3" />
                          <span>Open</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 pt-1">
                  <input
                    type="text"
                    value={rejectionReasons[owner.id] || ''}
                    onChange={(e) =>
                      setRejectionReasons({ ...rejectionReasons, [owner.id]: e.target.value })
                    }
                    placeholder="Optional rejection reason / request additional docs..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleApproveOwner(owner.id, true)}
                      className="px-3.5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition"
                    >
                      Approve Temporary (Residence)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApproveOwner(owner.id, false)}
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition"
                    >
                      Approve Full Verified Badge
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRejectOwner(owner.id)}
                      className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {adminTab === 'hostels' && (
        <div className="space-y-3">
          {hostels.length === 0 ? (
            <p className="text-sm text-slate-500 bg-white p-8 rounded-2xl border border-slate-200">
              No hostels submitted yet.
            </p>
          ) : (
            hostels.map((h) => (
              <div
                key={h.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">{h.name}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        h.verificationStatus === 'Verified'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {h.verificationStatus}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Owner: {h.ownerName} • {h.city}
                    {h.pincode ? ` (${h.pincode})` : ''}
                    {h.district ? `, ${h.district}` : ''}, {h.state} • {formatINR(h.monthlyRent)}/mo
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {h.verificationStatus !== 'Verified' && (
                    <button
                      type="button"
                      onClick={() => handleModerateHostel(h, 'approve')}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition"
                    >
                      Approve Listing
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleModerateHostel(h, 'delete')}
                    className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold text-xs transition"
                  >
                    Suspend / Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {adminTab === 'users' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-soft overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3.5 font-bold">Name</th>
                <th className="p-3.5 font-bold">Role</th>
                <th className="p-3.5 font-bold">Email & Phone</th>
                <th className="p-3.5 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="p-3.5 font-bold text-slate-900">{u.name}</td>
                  <td className="p-3.5 uppercase text-emerald-700 font-bold">{u.role}</td>
                  <td className="p-3.5 text-slate-600">
                    {u.email} • {u.phone}
                  </td>
                  <td className="p-3.5 text-slate-700 font-medium">
                    {u.verificationStatus || 'Active'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {adminTab === 'feedback' && (
        <div className="space-y-3">
          {feedbacks.length === 0 ? (
            <p className="text-sm text-slate-500 bg-white p-8 rounded-2xl border border-slate-200">
              No feedback submitted yet.
            </p>
          ) : (
            feedbacks.map((fb) => (
              <div
                key={fb.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                      {fb.userType}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{fb.category}</span>
                    <span className="text-xs font-bold text-amber-500">{fb.rating} ★</span>
                  </div>
                  <p className="text-xs text-slate-700">{fb.message}</p>
                  <div className="text-[11px] text-slate-400">
                    {fb.email || 'Anonymous'} • {fb.createdAt}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleResolveFeedback(fb.id)}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 border border-slate-200 text-xs font-bold shrink-0 transition"
                >
                  {fb.status === 'Resolved' ? '✓ Resolved' : 'Mark Resolved'}
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {adminTab === 'contacts' && (
        <div className="space-y-3">
          {contactMessages.length === 0 ? (
            <p className="text-sm text-slate-500 bg-white p-8 rounded-2xl border border-slate-200">
              No contact helpdesk or DPDP grievance messages yet.
            </p>
          ) : (
            contactMessages.map((msg) => {
              const isDpdp = String(msg.locationInfo || '').includes('[DPDP Grievance]');
              const isOwnerApp =
                msg.status === 'Owner Application' ||
                String(msg.message || '').includes('Owner Application');
              const phoneMatch = String(msg.message || '').match(
                /Phone\/WhatsApp:\s*([+\d\s-]{8,})/
              );
              const rawDigits = phoneMatch ? phoneMatch[1].replace(/\D/g, '') : '';
              const waPhone =
                rawDigits.length === 10
                  ? `91${rawDigits}`
                  : rawDigits.length >= 11
                  ? rawDigits
                  : '';
              const isFounding = String(msg.message || '').includes('Founding Partner');
              const upiPayUrl = buildOwnerUpiPaymentLink(
                msg.locationInfo || msg.name,
                OWNER_OFFER_CONFIG.foundingPartnerAmountInr
              );
              const waText = [
                `Hello ${msg.name}, thank you for applying on ${CONTACT_INFO.domain} (${msg.locationInfo}).`,
                `This is our official team message from ${CONTACT_INFO.phoneDisplay}. Please confirm your hostel details and share your Residence Certificate + Govt ID / PAN photo or PDF here.`,
                isFounding
                  ? OWNER_OFFER_CONFIG.merchantUpiId
                    ? `Once details are confirmed, we will send our UPI scanner (or you can pay ₹${OWNER_OFFER_CONFIG.foundingPartnerAmountInr} at ${OWNER_OFFER_CONFIG.merchantUpiId}: ${upiPayUrl}).`
                    : `Once details are confirmed, we will send our official UPI scanner here on WhatsApp for your ₹${OWNER_OFFER_CONFIG.foundingPartnerAmountInr} Founding Partner payment (0% fee).`
                  : `Once confirmed, we will activate your Free Listing right away.`,
              ].join(' ');
              const waUrl = waPhone
                ? `https://wa.me/${waPhone}?text=${encodeURIComponent(waText)}`
                : '';

              return (
                <div
                  key={msg.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {isDpdp && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                          DPDP Grievance
                        </span>
                      )}
                      {isOwnerApp && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                          Owner Application
                        </span>
                      )}
                      <span className="text-sm font-bold text-slate-900">{msg.name}</span>
                      <span className="text-xs text-slate-500">({msg.email})</span>
                      <span className="text-[11px] text-slate-400">• {msg.createdAt}</span>
                    </div>
                    <div className="text-xs font-semibold text-emerald-700">
                      {msg.locationInfo}
                    </div>
                    <p className="text-xs text-slate-700">{msg.message}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isOwnerApp && waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp KYC / UPI</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleResolveContact(msg.id)}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 border border-slate-200 text-xs font-bold transition"
                    >
                      {msg.status === 'Resolved' ? '✓ Resolved' : 'Mark Resolved'}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {adminTab === 'audit' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-soft space-y-2.5">
          {auditLogs.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-4">No audit entries yet.</p>
          ) : (
            auditLogs.map((log) => (
              <div
                key={log.id}
                className="text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2.5 border-b border-slate-100 last:border-b-0"
              >
                <span className="text-slate-800 font-medium">{log.action}</span>
                <span className="text-slate-400 shrink-0">
                  {log.admin} • {log.timestamp}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
