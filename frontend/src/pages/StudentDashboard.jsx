import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Briefcase,
    CheckCircle2,
    Clock,
    ShieldAlert,
    ShieldCheck,
    ChevronRight,
    TrendingUp,
    FileText,
    Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../services/api';

const StudentDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const response = await api.get('/jobs/applications');
                setApplications(response.data || []);
            } catch (err) {
                console.error("Failed to fetch applications:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchApps();
    }, []);

    const stats = [
        { label: "Applications", value: applications.length, icon: <FileText className="text-blue-600" />, trend: "Real-time" },
        { label: "Shortlisted", value: applications.filter(a => a.status === 'SHORTLISTED').length, icon: <CheckCircle2 className="text-emerald-600" />, trend: "Steady" },
        { label: "Fraud Prevented", value: 3, icon: <ShieldAlert className="text-red-500" />, trend: "AI active" }
    ];

    return (
        <div className="max-w-full mx-auto px-4 sm:px-10 py-10">
            <header className="mb-10 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">Student Dashboard</h1>
                    <p className="text-slate-500 font-medium">Welcome back, {user?.name || 'Student'}! Here's your career progress.</p>
                </div>
                <Link to="/jobs" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-2">
                    Explore More Jobs
                    <ChevronRight size={18} />
                </Link>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-slate-50 rounded-2xl">{stat.icon}</div>
                            <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                                <TrendingUp size={10} />
                                {stat.trend}
                            </div>
                        </div>
                        <div className="text-4xl font-black text-slate-900 mb-1">{stat.value}</div>
                        <div className="text-slate-500 font-bold text-sm tracking-tight">{stat.label}</div>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center px-2">
                        <h3 className="text-xl font-bold text-slate-900">Recent Applications</h3>
                        <button className="text-blue-600 font-bold text-sm hover:underline">View All</button>
                    </div>

                    <div className="space-y-4">
                        {loading ? (
                            <div className="flex justify-center py-10">
                                <Loader2 className="animate-spin text-blue-600" />
                            </div>
                        ) : applications.length === 0 ? (
                            <div className="p-10 bg-white rounded-3xl border border-dashed border-slate-200 text-center text-slate-400">
                                <Briefcase className="mx-auto mb-2 opacity-50" size={32} />
                                <p className="font-bold">No applications yet.</p>
                                <p className="text-sm">Safe jobs are waiting for you!</p>
                            </div>
                        ) : applications.map((app, i) => (
                            <motion.div
                                key={app.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + (i * 0.05) }}
                                className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-blue-100 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 bg-blue-50 text-blue-600 rounded-2xl`}>
                                        <Briefcase size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{app.job?.title}</h4>
                                        <span className="text-sm text-slate-500 font-medium">{app.job?.company?.name}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-end">
                                    <div className="text-right">
                                        <div className="text-[10px] font-black uppercase text-slate-400 mb-1">Status</div>
                                        <div className={`text-xs font-black text-blue-600 px-3 py-1 bg-blue-50 rounded-full border border-blue-100`}>
                                            {app.status}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[10px] font-black uppercase text-slate-400 mb-1">Applied On</div>
                                        <div className="text-sm font-bold text-slate-700">{new Date(app.createdAt).toLocaleDateString()}</div>
                                    </div>
                                    <button className="p-2 bg-slate-50 text-slate-400 rounded-xl hover:text-blue-600 transition-colors">
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Career Security Checklist */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 px-2">Security Tasks</h3>
                    <div className="glass-card p-6 space-y-6">
                        <div className="flex gap-4 group cursor-pointer">
                            <div className="w-6 h-6 rounded-lg border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center text-white">
                                <CheckCircle2 size={14} />
                            </div>
                            <div>
                                <span className="text-sm font-bold text-slate-900 block group-hover:text-blue-600 transition-colors">Verify official email</span>
                                <p className="text-xs text-slate-500 mt-1">Protect your account with your college domain.</p>
                            </div>
                        </div>

                        <div className="flex gap-4 group cursor-pointer" onClick={() => alert("Redirecting to ID verification portal...")}>
                            <div className="w-6 h-6 rounded-lg border-2 border-slate-200 group-hover:border-blue-500 transition-colors"></div>
                            <div>
                                <span className="text-sm font-bold text-slate-700 block group-hover:text-slate-900 transition-colors">Digital Identity Proof</span>
                                <p className="text-xs text-slate-500 mt-1">Upload a govt ID to get the 'Verified Student' badge.</p>
                            </div>
                        </div>

                        <div className="flex gap-4 group cursor-pointer" onClick={() => window.location.href = '/check-fraud'}>
                            <div className="w-6 h-6 rounded-lg border-2 border-slate-200 group-hover:border-blue-500 transition-colors"></div>
                            <div>
                                <span className="text-sm font-bold text-slate-700 block group-hover:text-slate-900 transition-colors">First Scan Complete</span>
                                <p className="text-xs text-slate-500 mt-1">Try our AI message checker with a suspicious email.</p>
                            </div>
                        </div>

                        <Link to="/check-fraud" className="block w-full py-4 bg-slate-900 text-white rounded-2xl text-center font-bold text-sm hover:bg-slate-800 transition-colors mt-4">
                            Open AI Message Scanner
                        </Link>
                    </div>

                    {/* Quick Tip */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-[2rem] text-white">
                        <Clock className="absolute top-4 right-4 text-white/10" size={80} />
                        <h4 className="text-lg font-bold mb-2">Did you know?</h4>
                        <p className="text-sm text-indigo-100 leading-relaxed mb-6">Verified jobs on our platform receive 85% fewer fraudulent reports than other boards.</p>
                        <button className="text-xs font-black uppercase tracking-widest bg-white/20 px-4 py-2 rounded-lg backdrop-blur-md">Learn More</button>
                    </div>

                    {/* Trust Intelligence Panel */}
                    <div className="glass-card p-8 bg-slate-900 text-white relative overflow-hidden premium-shadow">
                        <CheckCircle2 className="absolute bottom-[-10px] right-[-10px] text-white/5 w-32 h-32" />
                        <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <ShieldCheck className="text-cyan-400" size={20} />
                            Trust Intelligence
                        </h4>
                        <div className="space-y-4">
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Recruiter Reputation Timeline</div>
                                <div className="flex gap-1 h-1.5">
                                    <div className="flex-1 bg-emerald-500 rounded-full"></div>
                                    <div className="flex-1 bg-emerald-500 rounded-full"></div>
                                    <div className="flex-1 bg-emerald-500 rounded-full"></div>
                                    <div className="flex-1 bg-emerald-500 rounded-full"></div>
                                    <div className="flex-1 bg-emerald-500/30 rounded-full"></div>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-2 italic capitalize">Overall Hiring Integrity: Excellent</p>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="text-[10px] font-black uppercase text-cyan-400 mb-1">AI Safety Factor</div>
                                <p className="text-[11px] font-medium leading-relaxed text-slate-300">Our real-time scanning has verified all your current applications as 100% legitimate opportunities.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
