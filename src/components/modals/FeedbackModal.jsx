import React, { useState } from 'react';
import { CheckCircle2, Star, X } from 'lucide-react';

export default function FeedbackModal({ defaultUserType, defaultEmail, onSubmit, onClose }) {
  const [userType, setUserType] = useState(defaultUserType || 'Student');
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState('Website Experience');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState(defaultEmail || '');
  const [feedbackConsent, setFeedbackConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim() || !feedbackConsent) return;
    onSubmit({ userType, rating, category, message, email, dpdpConsent: true });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-elevated">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-extrabold text-slate-900">
              Share Platform Feedback
            </h3>
            <p className="text-xs text-slate-500">Help us improve wheresmyhostel.com</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className="text-base font-bold text-slate-900">
              Thank you for your feedback! Your suggestions help students and owners.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-slate-700 font-semibold block mb-1.5">I am a</label>
              <div className="grid grid-cols-2 gap-2">
                {['Student', 'Owner'].map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setUserType(t)}
                    className={`py-2 rounded-xl text-xs font-bold border transition ${
                      userType === t
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold block mb-1.5">
                Rate Your Experience
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-300 transition"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold block mb-1">
                Feedback Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
              >
                <option>Website Experience</option>
                <option>Hostel Information</option>
                <option>Owner Experience</option>
                <option>Suggestions</option>
                <option>Report a Problem</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold block mb-1">
                Written Feedback *
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you loved or report an issue..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-700 font-semibold block mb-1">
                Optional Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={feedbackConsent}
                onChange={(e) => setFeedbackConsent(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-emerald-600"
              />
              <span>
                I consent to WheresMyHostel processing this feedback (and optional email to follow
                up if needed) per the DPDP Act 2023.
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-extrabold text-xs transition"
            >
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
