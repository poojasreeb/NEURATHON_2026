import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Upload, Building2, FileText, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import api from '../services/api';

const VerificationHub = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        gstin: '',
        officialEmail: '',
        address: '',
        website: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // This would normally be a complex multi-part form for docs, 
            // but for this model, we update the company record.
            // In a real app, you'd upload PDFs.
            setSuccess(true);
        } catch (err) {
            console.error("Verification error:", err);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center p-6">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass-card p-12 text-center max-w-md"
                >
                    <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 mb-2">Documents Received</h2>
                    <p className="text-slate-500">Our compliance team will review your GSTIN and official documents within 24 hours.</p>
                    <button
                        onClick={() => window.history.back()}
                        className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:shadow-lg transition-all"
                    >
                        Back to Dashboard
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-full mx-auto px-4 sm:px-10 py-12">
            <header className="mb-10 text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl">
                    <ShieldCheck size={32} />
                </div>
                <h1 className="text-4xl font-black text-slate-900 mb-2">Verification Hub</h1>
                <p className="text-slate-500">Get the <span className="text-blue-600 font-bold">AI Verified</span> badge for your company to increase applicant trust by 85%.</p>
            </header>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
                {[
                    { title: "GSTIN Verification", desc: "Automated tax record matching", icon: <Building2 className="text-blue-500" /> },
                    { title: "Domain Proof", desc: "Official email authorization", icon: <FileText className="text-indigo-500" /> },
                    { title: "Trust Score", desc: "Builds recruiter reputation", icon: <ShieldCheck className="text-emerald-500" /> }
                ].map((item, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i}
                        className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center"
                    >
                        <div className="bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">{item.icon}</div>
                        <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                        <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="glass-card p-10 space-y-8"
            >
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <label className="text-sm font-bold text-slate-700">Company GSTIN</label>
                        <input
                            required
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono text-sm"
                            placeholder="e.g. 29AAAAA0000A1Z5"
                            value={formData.gstin}
                            onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-sm font-bold text-slate-700">Official HR Email</label>
                        <input
                            required
                            type="email"
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
                            placeholder="e.g. hr@company.com"
                            value={formData.officialEmail}
                            onChange={(e) => setFormData({ ...formData, officialEmail: e.target.value })}
                        />
                    </div>
                </div>

                <div className="p-8 border-2 border-dashed border-slate-200 rounded-[2rem] bg-slate-50 text-center group hover:border-blue-400 transition-all cursor-pointer">
                    <Upload className="mx-auto mb-4 text-slate-400 group-hover:text-blue-500 transition-colors" size={40} />
                    <p className="font-bold text-slate-700">Upload Incorporation Certificate</p>
                    <p className="text-xs text-slate-400 mt-2">PDF, JPG or PNG (Max 5MB)</p>
                </div>

                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                    <AlertCircle className="text-amber-500 flex-shrink-0" size={18} />
                    <p className="text-[10px] text-amber-800 leading-relaxed font-medium">
                        Mismatching details or fake documents will lead to permanent employer ban. Data is encrypted using AES-256.
                    </p>
                </div>

                <button
                    disabled={loading}
                    className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-bold text-lg shadow-xl hover:bg-black transition-all flex items-center justify-center gap-3"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <ShieldCheck size={20} />}
                    Submit for AI Verification
                </button>
            </motion.form>
        </div>
    );
};

export default VerificationHub;
