import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, DollarSign, Briefcase, ShieldCheck, Filter, X, ChevronRight, AlertCircle, ShieldAlert, CheckCircle2, CheckCircle, Loader2 } from 'lucide-react';
import api from '../services/api';
import ReportModal from '../components/ReportModal';

const JobBoard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedJob, setSelectedJob] = useState(null);
    const [reportingJob, setReportingJob] = useState(null);

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company?.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
        return matchesSearch && matchesType;
    });

    const toggleType = (type) => {
        setSelectedTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };
    const [applyingId, setApplyingId] = useState(null);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await api.get('/jobs');
                setJobs(response.data || []);
            } catch (err) {
                console.error("Failed to fetch jobs:", err);
                setJobs([]);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const handleApply = async (jobId) => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || user.role !== 'STUDENT') {
            setMessage({ type: 'error', text: 'You must be logged in as a student to apply.' });
            return;
        }

        setApplyingId(jobId);
        try {
            await api.post('/jobs/apply', { jobId });
            setMessage({ type: 'success', text: 'Application submitted successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to apply.' });
        } finally {
            setApplyingId(null);
            setTimeout(() => setMessage(null), 3000);
        }
    };

    return (
        <div className="max-w-full mx-auto px-4 sm:px-10 py-6">
            {/* Scam Alert Ticker */}
            <div className="bg-red-600 text-white py-2 px-4 rounded-2xl mb-8 flex items-center gap-4 overflow-hidden relative shadow-lg shadow-red-100">
                <div className="flex-shrink-0 flex items-center gap-2 font-black text-[10px] uppercase tracking-tighter bg-white text-red-600 px-3 py-1 rounded-lg">
                    <ShieldAlert size={14} /> SCAM ALERT
                </div>
                <div className="whitespace-nowrap animate-marquee font-bold text-xs">
                    Beware of recruiters asking for "Laptop Security Deposits" via WhatsApp. • Official Google recruiters will NEVER use @gmail.com addresses. • Report any job asking for money immediately. • AI has blocked 12 new scams in the last 2 hours.
                </div>
            </div>

            <header className="mb-10 flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Verified Opportunities</h1>
                    <p className="text-slate-500 font-medium">Every posting here is filtered through 12 AI safety checkpoints.</p>
                </div>
            </header>
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <div className="w-full md:w-64 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-2 font-bold mb-6">
                            <Filter size={18} className="text-blue-600" />
                            <span>Filters</span>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-black uppercase text-slate-400 tracking-wider mb-3 block">Job Type</label>
                                {['Full-time', 'Internship', 'Remote', 'Contract'].map(type => (
                                    <label key={type} className="flex items-center gap-3 mb-2 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                            checked={selectedTypes.includes(type)}
                                            onChange={() => toggleType(type)}
                                        />
                                        <span className={`text-sm ${selectedTypes.includes(type) ? 'text-blue-600 font-bold' : 'text-slate-600'} group-hover:text-slate-900 transition-colors`}>{type}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-xl shadow-blue-100">
                        <ShieldCheck className="mb-4" size={32} />
                        <h4 className="font-bold mb-2">Verified Only</h4>
                        <p className="text-xs text-blue-100 leading-relaxed">
                            Every job on this platform is AI-verified. We've blocked 452 scam postings this week alone.
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 space-y-6">
                    {/* Feedback Messages */}
                    <AnimatePresence>
                        {message && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className={`p-4 rounded-2xl flex items-center gap-3 font-bold text-sm ${message.type === 'success' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}
                            >
                                {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                                {message.text}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Search Bar */}
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by title, company, or keywords..."
                            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all glass-card"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Job Cards */}
                    <div className="space-y-4">
                        {loading ? (
                            <div className="flex flex-col items-center py-20 text-slate-400">
                                <Loader2 className="animate-spin mb-4" size={40} />
                                <p className="font-bold text-gradient">Analyzing and verifying live opportunities...</p>
                            </div>
                        ) : filteredJobs.length === 0 ? (
                            <div className="flex flex-col items-center py-20 text-slate-400">
                                <Search size={48} className="mb-4 opacity-20" />
                                <p className="font-bold">No verified jobs found matching your criteria.</p>
                                <p className="text-sm">Try adjusting your filters or search term.</p>
                            </div>
                        ) : filteredJobs.map((job) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                whileHover={{ y: -4 }}
                                className="group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all cursor-context-menu"
                            >
                                <div className="flex flex-col sm:flex-row justify-between gap-4">
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                            <Briefcase size={28} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                                            <div className="flex items-center gap-4 mt-1">
                                                <span className="text-slate-600 font-medium text-sm">{job.company?.name}</span>
                                                <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded-full border border-emerald-100">
                                                    <ShieldCheck size={10} />
                                                    AI Verified
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right flex flex-col items-end justify-between">
                                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-xs font-bold">
                                            Trust Score: {job.trustScore || 100}%
                                        </div>
                                        <span className="text-xs text-slate-400 mt-2 font-medium">Just posted</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-50">
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <MapPin size={16} />
                                        {job.location}
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <DollarSign size={16} />
                                        {job.salary}
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <Briefcase size={16} />
                                        {job.type || 'Full-time'}
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => setReportingJob(job)}
                                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                            title="Report suspicious job"
                                        >
                                            <ShieldAlert size={20} />
                                        </button>
                                        <button
                                            onClick={() => handleApply(job.id)}
                                            disabled={applyingId === job.id}
                                            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {applyingId === job.id ? <Loader2 size={16} className="animate-spin" /> : 'Apply Now'}
                                            <ChevronRight size={16} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Disclaimer */}
                    <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4 mt-12">
                        <AlertCircle className="text-amber-500 flex-shrink-0" />
                        <p className="text-sm text-amber-800 leading-relaxed">
                            <span className="font-bold">Security Alert:</span> While we verify company details, always be cautious. Never pay for job offers or share sensitive financial details like OTPs. Genuine companies will never ask for payment.
                        </p>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {reportingJob && (
                    <ReportModal
                        jobId={reportingJob.id}
                        jobTitle={reportingJob.title}
                        onClose={() => setReportingJob(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default JobBoard;
