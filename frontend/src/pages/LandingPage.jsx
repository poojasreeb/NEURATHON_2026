import { motion } from 'framer-motion';
import { ShieldCheck, Search, Building2, UserCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 flex flex-col items-center">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-blue-100/50 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-purple-100/50 rounded-full blur-3xl animate-pulse delay-700"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-center px-4 max-w-[95%]"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-medium mb-6 border border-blue-100">
                        <ShieldCheck size={18} />
                        <span>AI-Driven Fraud Detection</span>
                    </div>

                    <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8">
                        Find Your Dream Job, <br />
                        <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                            Without the Scams.
                        </span>
                    </h1>

                    <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                        The first job platform that uses advanced AI to verify every listing,
                        protecting students from fraudulent offer letters and fake job postings.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/register" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group">
                            Get Started Now
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/jobs" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm flex items-center justify-center gap-2">
                            <Search size={20} className="text-blue-600" />
                            Browse Verified Jobs
                        </Link>
                    </div>
                </motion.div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 px-4 w-full max-w-[95%] relative z-10"
                >
                    {[
                        { icon: <Search className="text-blue-600" />, label: 'Verified Jobs', value: '1,200+' },
                        { icon: <Building2 className="text-purple-600" />, label: 'Real Companies', value: '450+' },
                        { icon: <UserCheck className="text-cyan-600" />, label: 'Safe Placements', value: '8,000+' }
                    ].map((stat, i) => (
                        <div key={i} className="glass-card p-8 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
                            <div className="p-3 bg-slate-50 rounded-xl mb-4">{stat.icon}</div>
                            <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                            <div className="text-slate-500 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </section>

            {/* Feature Section */}
            <section className="py-24 bg-slate-900 text-white relative">
                <div className="max-w-[95%] mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Why Trust Us?</h2>
                        <p className="text-slate-400 max-w-xl mx-auto">We've built a multi-layered security system to ensure your career starts on a genuine path.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            "GSTIN Verified Employers",
                            "AI Fraud Probability Scoring",
                            "Verified Interview Tracking",
                            "Blocked Scam Reports",
                            "Domain Matched Emails",
                            "Official Internship Proofs",
                            "No-Fee Guarantee",
                            "24/7 AI Career Support"
                        ].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <CheckCircle2 className="text-cyan-400 flex-shrink-0" size={20} />
                                <span className="font-medium text-slate-200">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
