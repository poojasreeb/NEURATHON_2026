import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Download, Award, Building2, User2, Calendar } from 'lucide-react';

const CertificationPage = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const certRef = useRef();

    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                ref={certRef}
                className="bg-white p-12 rounded-[3rem] border-[12px] border-blue-50 relative overflow-hidden shadow-2xl"
            >
                {/* Background Decorations */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-50 rounded-full -ml-32 -mb-32 opacity-50"></div>

                <div className="relative z-10 text-center">
                    <div className="flex justify-center mb-8">
                        <div className="bg-blue-600 p-4 rounded-3xl text-white shadow-xl shadow-blue-200">
                            <ShieldCheck size={48} />
                        </div>
                    </div>

                    <h1 className="text-sm font-black uppercase tracking-[0.5em] text-blue-600 mb-6">Certificate of Trust</h1>
                    <h2 className="text-4xl font-black text-slate-900 mb-8 font-serif italic">Employer Verification Verified</h2>

                    <p className="max-w-lg mx-auto text-slate-500 mb-12 text-lg">
                        This is to certify that the organization associated with <span className="font-bold text-slate-900">{user?.name}</span> has undergone rigorous AI verification and manual background checks.
                    </p>

                    <div className="grid grid-cols-3 gap-8 mb-16 px-12">
                        <div className="text-center">
                            <Award className="mx-auto text-blue-600 mb-2" size={24} />
                            <div className="text-xs font-black uppercase text-slate-400">Status</div>
                            <div className="text-sm font-bold text-slate-900">Premium Verified</div>
                        </div>
                        <div className="text-center">
                            <Calendar className="mx-auto text-blue-600 mb-2" size={24} />
                            <div className="text-xs font-black uppercase text-slate-400">Issued On</div>
                            <div className="text-sm font-bold text-slate-900">{new Date().toLocaleDateString()}</div>
                        </div>
                        <div className="text-center">
                            <ShieldCheck className="mx-auto text-blue-600 mb-2" size={24} />
                            <div className="text-xs font-black uppercase text-slate-400">Trust Level</div>
                            <div className="text-sm font-bold text-slate-900">Level 5 (Max)</div>
                        </div>
                    </div>

                    <div className="flex justify-between items-end px-12">
                        <div className="text-left">
                            <div className="h-px w-32 bg-slate-200 mb-2"></div>
                            <div className="text-[10px] font-black uppercase text-slate-400">Head of Verification</div>
                            <div className="text-sm font-bold text-slate-900">FakeFree AI Ops</div>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-dashed border-slate-200">
                            <div className="text-[10px] font-black uppercase text-slate-400 mb-1">Fingerprint ID</div>
                            <div className="text-[10px] font-mono text-slate-500 truncate w-32">FF-CERT-9823-XLS-Z</div>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className="mt-12 flex justify-center gap-4">
                <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-all"
                >
                    <Download size={20} /> Download PDF
                </button>
                <button
                    onClick={() => window.history.back()}
                    className="flex items-center gap-2 px-8 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold shadow-sm hover:bg-slate-50 transition-all"
                >
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
};

export default CertificationPage;
