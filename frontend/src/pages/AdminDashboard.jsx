import { motion } from 'framer-motion';
import {
    ShieldAlert,
    UserX,
    CheckCircle2,
    BarChart3,
    Search,
    Trash2,
    Eye,
    ShieldCheck,
    AlertTriangle,
    History
} from 'lucide-react';

import { useState, useEffect } from 'react';
import api from '../services/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalCompanies: 0,
        pendingVerifications: 0,
        totalJobs: 0
    });
    const [pendingCompanies, setPendingCompanies] = useState([]);
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, pendingRes, reportsRes] = await Promise.all([
                    api.get('/admin/stats'),
                    api.get('/admin/companies/pending'),
                    api.get('/admin/reports')
                ]);
                setStats(statsRes.data);
                setPendingCompanies(pendingRes.data);
                setReports(reportsRes.data);
            } catch (err) {
                console.error("Admin data fetch error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleVerify = async (companyId, status) => {
        try {
            await api.patch(`/admin/companies/${companyId}/status`, { status });
            setPendingCompanies(prev => prev.filter(c => c.id !== companyId));
            setStats(prev => ({ ...prev, pendingVerifications: prev.pendingVerifications - 1 }));
        } catch (err) {
            console.error("Verification failed:", err);
        }
    };

    const dashboardStats = [
        { label: "Pending Verification", value: stats.pendingVerifications, icon: <ShieldCheck className="text-amber-600" /> },
        { label: "Total Companies", value: stats.totalCompanies, icon: <CheckCircle2 className="text-blue-600" /> },
        { label: "Total Active Jobs", value: stats.totalJobs, icon: <BarChart3 className="text-emerald-600" /> }
    ];

    return (
        <div className="max-w-full mx-auto px-4 sm:px-10 py-10">
            <header className="mb-10">
                <h1 className="text-3xl font-black text-slate-900">System Command Center</h1>
                <p className="text-slate-500 font-medium">Monitoring platform integrity and anti-fraud signatures.</p>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {dashboardStats.map((stat, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i}
                        className="glass-card p-8"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <div className="p-3 bg-slate-50 rounded-2xl">{stat.icon}</div>
                            <span className="text-[10px] font-black uppercase text-slate-400 bg-slate-50 px-3 py-1 rounded-full">System Live</span>
                        </div>
                        <div className="text-4xl font-black text-slate-900 mb-1">{stat.value}</div>
                        <div className="text-slate-500 font-bold text-sm tracking-tight">{stat.label}</div>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                {/* Pending Verifications */}
                <div className="lg:col-span-2 space-y-12">
                    <div className="space-y-6">
                        <div className="flex justify-between items-center px-2">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                <AlertTriangle className="text-amber-500" size={20} />
                                Pending Company Verifications
                            </h3>
                            <div className="text-xs font-black uppercase tracking-widest text-slate-400">{pendingCompanies.length} Requests</div>
                        </div>

                        <div className="overflow-hidden rounded-3xl border border-slate-100 shadow-sm bg-white premium-shadow">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-black uppercase text-slate-400">Company & Founder</th>
                                        <th className="px-6 py-4 text-xs font-black uppercase text-slate-400">GSTIN / Email</th>
                                        <th className="px-6 py-4 text-xs font-black uppercase text-slate-400 text-right">Verification</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {pendingCompanies.length === 0 ? (
                                        <tr>
                                            <td colSpan="3" className="px-6 py-20 text-center text-slate-400">
                                                <ShieldCheck size={48} className="mx-auto mb-4 opacity-10" />
                                                <p className="font-bold">System Clear</p>
                                                <p className="text-sm">No pending verification requests at the moment.</p>
                                            </td>
                                        </tr>
                                    ) : pendingCompanies.map((company) => (
                                        <tr key={company.id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-6 py-5">
                                                <div className="font-bold text-slate-800">{company.name}</div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{company.employer.name}</div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="text-sm font-medium text-blue-600">{company.gstin}</div>
                                                <div className="text-[10px] text-slate-400 font-bold">{company.officialEmail}</div>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => handleVerify(company.id, 'APPROVED')}
                                                        className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl text-xs font-black hover:bg-emerald-600 hover:text-white transition-all"
                                                    >
                                                        APPROVE
                                                    </button>
                                                    <button
                                                        onClick={() => handleVerify(company.id, 'REJECTED')}
                                                        className="px-4 py-2 bg-red-100 text-red-700 rounded-xl text-xs font-black hover:bg-red-600 hover:text-white transition-all"
                                                    >
                                                        REJECT
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Community Reports */}
                    <div className="space-y-6">
                        <div className="flex justify-between items-center px-2">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                <ShieldAlert className="text-red-500" size={20} />
                                Community Fraud Reports
                            </h3>
                            <div className="text-xs font-black uppercase tracking-widest text-slate-400">{reports.length} New Reports</div>
                        </div>

                        <div className="overflow-hidden rounded-3xl border border-slate-100 shadow-sm bg-white premium-shadow">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-black uppercase text-slate-400">Report Reason</th>
                                        <th className="px-6 py-4 text-xs font-black uppercase text-slate-400">Description</th>
                                        <th className="px-6 py-4 text-xs font-black uppercase text-slate-400 text-right">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {reports.length === 0 ? (
                                        <tr>
                                            <td colSpan="3" className="px-6 py-10 text-center text-slate-400 text-sm">No community reports yet.</td>
                                        </tr>
                                    ) : reports.map((report) => (
                                        <tr key={report.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-5">
                                                <div className="font-bold text-slate-800">{report.reason}</div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">ID: {report.id.split('-')[0]}</div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <p className="text-xs text-slate-500 line-clamp-2 max-w-xs">{report.description}</p>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <div className="text-xs font-bold text-slate-400">
                                                    {new Date(report.createdAt).toLocaleDateString()}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 px-2">Integrity Tools</h3>
                    <div className="glass-card p-8 bg-slate-900 text-white relative overflow-hidden group">
                        <BarChart3 className="absolute bottom-[-10px] right-[-10px] text-white/5 w-32 h-32 group-hover:scale-110 transition-transform" />
                        <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <ShieldCheck className="text-cyan-400" size={20} />
                            Scam Prevention Rate
                        </h4>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2 text-slate-400">
                                    <span>AI Accuracy</span>
                                    <span>99.4%</span>
                                </div>
                                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-cyan-400 w-[99.4%]"></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2 text-slate-400">
                                    <span>User Rep. Safety</span>
                                    <span>82%</span>
                                </div>
                                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-purple-500 w-[82%]"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
                        <h4 className="font-bold text-slate-900 flex items-center gap-2">
                            <AlertTriangle className="text-amber-500" size={18} />
                            Pending Overrides
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">3 human decisions required for AI-flagged edge cases.</p>
                        <button className="w-full py-3 bg-slate-50 text-slate-900 rounded-xl font-bold text-xs hover:bg-slate-100 transition-colors uppercase tracking-widest">Open Queue</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
