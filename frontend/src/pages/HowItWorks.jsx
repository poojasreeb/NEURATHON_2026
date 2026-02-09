import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, Search, FileCheck, Building2, Gavel, Cpu, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
    const steps = [
        {
            icon: <Building2 className="text-blue-600" size={32} />,
            title: "Employer Verification",
            description: "Every employer must provide a valid GSTIN and official company email. We verify these details against government records before they can post."
        },
        {
            icon: <Cpu className="text-purple-600" size={32} />,
            title: "AI Fraud Scanning",
            description: "Our proprietary AI scans job descriptions for suspicious language, unusual salary offers, and known scam patterns in real-time."
        },
        {
            icon: <FileCheck className="text-cyan-600" size={32} />,
            title: "Domain Matching",
            description: "We ensure recruiters use official company domains. No @gmail.com or @outlook.com addresses are allowed for official hiring."
        },
        {
            icon: <Gavel className="text-amber-600" size={32} />,
            title: "Active Moderation",
            description: "A human admin team reviews flagged posts that fall in the 'suspicious' range of our AI scoring system."
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-6xl mx-auto px-4 py-20">
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-black text-slate-900 mb-6"
                    >
                        Our Security <span className="text-blue-600">Infrastructure</span>
                    </motion.h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        We've replaced the "trust but verify" model with an "AI verifies first" system.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 mb-20">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-10 hover:shadow-2xl transition-all"
                        >
                            <div className="p-4 bg-slate-50 w-fit rounded-2xl mb-6 shadow-sm">
                                {step.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px]"></div>
                    <div className="relative z-10 flex flex-col items-center text-center">
                        <ShieldCheck size={64} className="text-cyan-400 mb-8" />
                        <h2 className="text-3xl font-bold mb-4">Zero Tolerance Policy</h2>
                        <p className="max-w-2xl text-slate-300 mb-10 text-lg leading-relaxed">
                            Companies found engaging in deceptive practices are permanently blacklisted using their GSTIN and official domains, ensuring they can never return to the platform.
                        </p>
                        <Link to="/register" className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-lg hover:scale-105 transition-transform">
                            Join Securely Today
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
