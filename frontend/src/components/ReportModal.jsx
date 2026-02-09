import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, AlertCircle, ShieldAlert, Loader2, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

const ReportModal = ({ jobId, jobTitle, onClose }) => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        reason: 'Suspicious Job Details',
        description: '',
        anonymous: true
    });

    const reasons = [
        "Suspicious Job Details",
        "Asking for money/fee",
        "Redirection to generic platforms",
        "Inaccurate company info",
        "Other"
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/jobs/report', { ...formData, jobId });
            setSuccess(true);
            setTimeout(onClose, 2000);
        } catch (err) {
            console.error("Report failed:", err);
            alert("Failed to submit report. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
                {success ? (
                    <div className="p-12 text-center">
                        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 size={40} />
                        </div>
                        <h2 className="text-2xl font-black text-slate-900 mb-2">Report Submitted</h2>
                        <p className="text-slate-500">Thank you for keeping the community safe. Our AI and manual moderators will review this immediately.</p>
                    </div>
                ) : (
                    <div className="p-8 sm:p-10">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-red-100 text-red-600 rounded-2xl shadow-sm">
                                    <ShieldAlert size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-slate-900 leading-tight">Report Scam</h2>
                                    <p className="text-xs text-slate-500 font-medium">Flagging: {jobTitle}</p>
                                </div>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                                <X size={24} className="text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase text-slate-400 tracking-wider">Primary Reason</label>
                                <select
                                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
                                    value={formData.reason}
                                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                >
                                    {reasons.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase text-slate-400 tracking-wider">Additional Context</label>
                                <textarea
                                    required
                                    rows={4}
                                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none text-sm"
                                    placeholder="Please provide details about what felt suspicious..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 rounded-lg border-slate-300 text-blue-600 focus:ring-blue-500"
                                    checked={formData.anonymous}
                                    onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                                />
                                <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">Submit anonymously</span>
                            </label>

                            <div className="flex gap-2 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                                <AlertCircle className="text-amber-500 flex-shrink-0" size={18} />
                                <p className="text-[10px] text-amber-800 leading-relaxed font-medium">
                                    Intentional false reporting may result in account suspension. Be accurate.
                                </p>
                            </div>

                            <button
                                disabled={loading || !formData.description.trim()}
                                className="w-full py-4 bg-red-600 text-white rounded-[2rem] font-bold text-lg shadow-xl shadow-red-100 hover:bg-red-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : <ShieldAlert size={20} />}
                                Flag Opportunity
                            </button>
                        </form>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default ReportModal;
