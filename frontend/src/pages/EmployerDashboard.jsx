import { motion, AnimatePresence } from 'framer-motion';
import {
    Building2,
    Users,
    PlusCircle,
    BarChart3,
    ShieldCheck,
    ArrowUpRight,
    Briefcase,
    AlertCircle,
    Loader2
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../services/api';
import ApplicationModal from '../components/ApplicationModal';

const EmployerDashboard = () => {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedJob, setSelectedJob] = useState(null);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchEmployerJobs = async () => {
            try {
                const response = await api.get('/jobs/employer');
                setJobs(response.data || []);
            } catch (err) {
                console.error("Failed to fetch employer jobs:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchEmployerJobs();
    }, []);

    const stats = [
        { label: "Active Jobs", value: jobs.filter(j => j.status === 'APPROVED').length, icon: <Briefcase className="text-blue-600" /> },
        { label: "Applicants", value: jobs.reduce((acc, curr) => acc + (curr._count?.applications || 0), 0), icon: <Users className="text-cyan-600" /> },
        { label: "Fraud Score Avg", value: "0.02", icon: <ShieldCheck className="text-emerald-600" /> }
    ];

    return (
        <div className="max-w-full mx-auto px-4 sm:px-10 py-10">
            <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-3xl font-black text-slate-900">Employer Center</h1>
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded-full border border-emerald-100 flex items-center gap-1">
                            <ShieldCheck size={12} /> GSTIN Verified
                        </span>
                    </div>
                    <p className="text-slate-500 font-medium">Manage your hiring pipeline and job authenticity.</p>
                </div>
                <div className="flex gap-4">
                    <Link to="/employer/verification-hub" className="px-6 py-3 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm">
                        Verification Hub
                    </Link>
                    <Link to="/employer/post-job" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-2">
                        <PlusCircle size={20} />
                        Post New Job
                    </Link>
                </div>
            </header>

            {/* Verification Status Banner */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-50 border border-blue-100 p-6 rounded-[2rem] mb-10 flex items-center justify-between gap-6"
            >
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                        <ShieldCheck size={28} />
                    </div>
                    <div>
                        <h4 className="font-bold text-blue-900">Your Company is Fully Verified</h4>
                        <p className="text-sm text-blue-700 opacity-80">All your postings will now receive the "AI Verified" trust badge automatically.</p>
                    </div>
                </div>
                <Link to="/employer/certification" className="text-blue-600 font-bold text-sm bg-white px-6 py-2 rounded-xl shadow-sm hover:shadow-md transition-all">View Certificate</Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {stats.map((stat, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i}
                        className="glass-card p-8"
                    >
                        <div className="p-3 bg-slate-50 rounded-2xl w-fit mb-4">{stat.icon}</div>
                        <div className="text-4xl font-black text-slate-900 mb-1">{stat.value}</div>
                        <div className="text-slate-500 font-bold text-sm tracking-tight">{stat.label}</div>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-900">Your Postings</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Click to view applicants</p>
                    </div>
                    <div className="space-y-4">
                        {loading ? (
                            <div className="flex justify-center py-10">
                                <Loader2 className="animate-spin text-blue-600" />
                            </div>
                        ) : jobs.length === 0 ? (
                            <div className="p-10 bg-white rounded-3xl border border-dashed border-slate-200 text-center text-slate-400">
                                <PlusCircle className="mx-auto mb-2 opacity-50" size={32} />
                                <p className="font-bold">No jobs posted yet.</p>
                                <p className="text-sm">Start your hiring journey today!</p>
                            </div>
                        ) : jobs.map((job, i) => (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                key={job.id}
                                onClick={() => setSelectedJob(job)}
                                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer group"
                            >
                                <div>
                                    <h4 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-blue-600 transition-colors">{job.title}</h4>
                                    <div className="flex items-center gap-3 text-sm text-slate-500">
                                        <span className="flex items-center gap-1 font-bold"><Users size={14} className="text-blue-600" /> {job._count?.applications || 0} Applicants</span>
                                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                        <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6 mt-4 sm:mt-0">
                                    <span className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase ${job.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : job.status === 'CLOSED' ? 'bg-slate-50 text-slate-400' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                                        {job.status}
                                    </span>
                                    <button className="p-2 hover:bg-white rounded-xl shadow-sm border border-slate-100 transition-all group-hover:bg-blue-600 group-hover:text-white">
                                        <ArrowUpRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900">AI Trust Insights</h3>
                    <div className="glass-card p-8 bg-slate-900 text-white relative overflow-hidden premium-shadow">
                        <BarChart3 className="absolute bottom-[-20px] right-[-20px] text-white/5 w-40 h-40" />
                        <h4 className="text-lg font-bold mb-4">Hiring Reputation</h4>
                        <div className="flex items-end gap-1 mb-6">
                            <span className="text-5xl font-black">9.8</span>
                            <span className="text-slate-400 font-bold mb-1">/ 10</span>
                        </div>
                        <div className="space-y-3">
                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-cyan-400 w-[98%]"></div>
                            </div>
                            <p className="text-xs text-slate-400 font-medium leading-relaxed">Your company's hiring practices are in the top 1% for authenticity.</p>
                        </div>
                    </div>

                    <div className="p-6 rounded-3xl border border-amber-100 bg-amber-50/50 flex gap-4">
                        <AlertCircle className="text-amber-500 flex-shrink-0" />
                        <div>
                            <h5 className="font-bold text-amber-900 text-sm">AI Recommendation</h5>
                            <p className="text-xs text-amber-800 leading-relaxed mt-1">Your recent job post is being scanned for salary reality benchmarking.</p>
                        </div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {selectedJob && (
                    <ApplicationModal
                        jobId={selectedJob.id}
                        jobTitle={selectedJob.title}
                        onClose={() => setSelectedJob(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default EmployerDashboard;
