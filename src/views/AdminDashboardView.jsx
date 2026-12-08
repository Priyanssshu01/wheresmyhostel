import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import EmptyState from '../components/common/EmptyState';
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
  auditLogs,
  setAuditLogs,
  showToast,
  onOpenAuth,
}) {
  const [adminTab, setAdminTab] = useState('verification');
  const [rejectionReasons, setRejectionReasons] = useState({});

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

  const handleApproveOwnerAndListings = (ownerId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === ownerId
          ? {
              ...u,
              verificationStatus: 'Verified',
              adminFeedback: 'Government ID Proof & PAN Card approved by Admin.',
            }
          : u
      )
    );
    setHostels((prev) =>
      prev.map((h) =>
        h.ownerId === ownerId
          ? { ...h, verificationStatus: 'Verified', adminRejectionReason: '' }
          : h
      )
    );
    logAudit(`Approved Owner (${ownerId}) Govt ID & PAN Card and published Verified listings.`);
    showToast('Owner Verified & listings published live with Verified Owner badge!');
  };

  const handleRejectOwner = (ownerId) => {
    const reason =
      rejectionReasons[ownerId] ||
      'Submitted Government ID or PAN Card scan is unclear. Please upload high-resolution documents.';
    setUsers((prev) =>
      prev.map((u) =>
        u.id === ownerId
          ? { ...u, verificationStatus: 'Rejected', adminFeedback: reason }
          : u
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

  const handlePurgeOwnerDocs = (ownerId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === ownerId
          ? {
              ...u,
              documents: {
                ...u.documents,
                idFileName: '[PURGED PER RETENTION POLICY]',
                panFileName: '[PURGED PER RETENTION POLICY]',
              },
            }
          : u
      )
    );
    logAudit(`Executed data-retention purge for Owner (${ownerId}) sensitive KYC files.`);
    showToast('Sensitive document files purged per privacy retention policy.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
          Platform Governance & Compliance
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Admin Dashboard & Owner Document Verification
        </h1>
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
          {owners.map((owner) => (
            <div
              key={owner.id}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-soft space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-slate-900 text-base">{owner.name}</h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                        owner.verificationStatus === 'Verified'
                          ? 'bg-emerald-600 text-white'
                          : owner.verificationStatus === 'Rejected'
                          ? 'bg-rose-600 text-white'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      {owner.verificationStatus}
                    </span>
                    {owner.isManager && (
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[11px] font-bold">
                        Hostel Manager
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {owner.email} • {owner.phone} • OTP Verified:{' '}
                    {owner.phoneVerified ? 'Yes' : 'No'}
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
                <div>
                  <div className="text-slate-400 font-semibold">1. Govt Identity Proof</div>
                  <div className="text-slate-900 font-bold mt-0.5">
                    {owner.documents?.idProofType || 'Not Submitted'} (
                    {owner.documents?.idProofNumber || 'N/A'})
                  </div>
                  <div className="text-emerald-700 font-medium mt-0.5">
                    File: {owner.documents?.idFileName || 'Missing'}
                  </div>
                </div>

                <div>
                  <div className="text-slate-400 font-semibold">2. Owner PAN Card</div>
                  <div className="text-slate-900 font-bold mt-0.5 uppercase">
                    PAN: {owner.documents?.panNumber || 'Not Submitted'}
                  </div>
                  <div className="text-emerald-700 font-medium mt-0.5">
                    File: {owner.documents?.panFileName || 'Missing'}
                  </div>
                </div>

                <div>
                  <div className="text-slate-400 font-semibold">3. Manager Auth / Consent</div>
                  <div className="text-slate-900 font-bold mt-0.5">
                    Consent: {owner.documents?.consentGiven ? 'Signed ✓' : 'Pending'}
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    {owner.isManager
                      ? `Auth Letter: ${owner.documents?.managerAuthFileName || 'Missing'}`
                      : 'Direct Property Owner'}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <input
                  type="text"
                  value={rejectionReasons[owner.id] || ''}
                  onChange={(e) =>
                    setRejectionReasons({ ...rejectionReasons, [owner.id]: e.target.value })
                  }
                  placeholder="Optional rejection reason / request additional docs..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 text-xs text-slate-900 focus:outline-none"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleApproveOwnerAndListings(owner.id)}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition"
                  >
                    Approve & Grant Verified Badge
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
          ))}
        </div>
      )}

      {adminTab === 'hostels' && (
        <div className="space-y-3">
          {hostels.map((h) => (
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
                  {h.district ? `, ${h.district}` : ''}, {h.state} • {formatINR(h.monthlyRent)}/mo
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {h.verificationStatus !== 'Verified' && (
                  <button
                    type="button"
                    onClick={() => {
                      setHostels((prev) =>
                        prev.map((item) =>
                          item.id === h.id ? { ...item, verificationStatus: 'Verified' } : item
                        )
                      );
                      logAudit(`Approved hostel listing: ${h.name}`);
                      showToast('Hostel listing approved!');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition"
                  >
                    Approve Listing
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setHostels((prev) => prev.filter((item) => item.id !== h.id));
                    logAudit(`Removed fake/suspended listing: ${h.name}`);
                    showToast('Listing removed.');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold text-xs transition"
                >
                  Suspend / Remove
                </button>
              </div>
            </div>
          ))}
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
          {feedbacks.map((fb) => (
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
                onClick={() => {
                  setFeedbacks((prev) =>
                    prev.map((item) =>
                      item.id === fb.id ? { ...item, status: 'Resolved' } : item
                    )
                  );
                  showToast('Marked as resolved.');
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 border border-slate-200 text-xs font-bold shrink-0 transition"
              >
                {fb.status === 'Resolved' ? '✓ Resolved' : 'Mark Resolved'}
              </button>
            </div>
          ))}
        </div>
      )}

      {adminTab === 'audit' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-soft space-y-2.5">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2.5 border-b border-slate-100 last:border-b-0"
            >
              <span className="text-slate-800 font-medium">{log.action}</span>
              <span className="text-slate-400 shrink-0">
                {log.admin} • {log.timestamp}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
