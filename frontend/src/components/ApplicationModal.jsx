import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User2, Mail, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import api from '../services/api';

const ApplicationModal = ({ jobId, jobTitle, onClose }) => {
    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await api.get(`/employers/jobs/${jobId}/applicants`);
                setApplicants(response.data);
            } catch (err) {
                console.error("Failed to fetch applicants:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchApplicants();
    }, [jobId]);

    const handleAction = async (applicationId, status) => {
        setActionLoading(applicationId);
        try {
            await api.patch(`/employers/applications/${applicationId}/status`, { status });
            setApplicants(prev => prev.map(app =>
                app.id === applicationId ? { ...app, status } : app
            ));
        } catch (err) {
            console.error("Action failed:", err);
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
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
                className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900">Applicants</h2>
                        <p className="text-sm text-slate-500 font-medium">{jobTitle}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-xl transition-colors">
                        <X size={24} className="text-slate-500" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-4">
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <Loader2 className="animate-spin text-blue-600" size={40} />
                        </div>
                    ) : applicants.length === 0 ? (
                        <div className="text-center py-20 text-slate-400">
                            <User2 className="mx-auto mb-4 opacity-20" size={48} />
                            <p className="font-bold text-lg text-slate-600">No applicants yet</p>
                            <p className="text-sm">Wait for verified candidates to apply.</p>
                        </div>
                    ) : applicants.map((app) => (
                        <div key={app.id} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-slate-100">
                                    <User2 size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">{app.student.name}</h4>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Mail size={12} /> {app.student.email}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                {app.status === 'APPLIED' ? (
                                    <>
                                        <button
                                            onClick={() => handleAction(app.id, 'SHORTLISTED')}
                                            disabled={actionLoading}
                                            className="flex-1 sm:flex-none px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl text-xs font-bold hover:bg-emerald-200 transition-all flex items-center justify-center gap-2"
                                        >
                                            {actionLoading === app.id ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle size={14} />}
                                            Shortlist
                                        </button>
                                        <button
                                            onClick={() => handleAction(app.id, 'REJECTED')}
                                            disabled={actionLoading}
                                            className="flex-1 sm:flex-none px-4 py-2 bg-red-100 text-red-700 rounded-xl text-xs font-bold hover:bg-red-200 transition-all flex items-center justify-center gap-2"
                                        >
                                            {actionLoading === app.id ? <Loader2 size={14} className="animate-spin" /> : <XCircle size={14} />}
                                            Reject
                                        </button>
                                    </>
                                ) : (
                                    <span className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider ${app.status === 'SHORTLISTED' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
                                        {app.status}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default ApplicationModal;
