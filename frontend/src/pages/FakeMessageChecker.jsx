import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Send, ShieldCheck, AlertTriangle, Loader2, Info, CheckCircle2 } from 'lucide-react';
import { aiService } from '../services/api';

const FakeMessageChecker = () => {
    const [message, setMessage] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleCheck = async () => {
        if (!message.trim()) return;
        setLoading(true);
        try {
            const response = await aiService.detectFraud(message);
            setResult(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                    <ShieldAlert className="text-blue-600" />
                    AI Fraud Message Checker
                </h1>
                <p className="text-slate-500 mt-2">
                    Paste any job offer, WhatsApp message, or email content below to check for potential scams.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Input area */}
                <div className="space-y-4">
                    <div className="relative">
                        <textarea
                            className="w-full h-80 p-5 bg-white border border-slate-200 rounded-3xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none text-slate-700"
                            placeholder="Example: Congratulations! You are selected for a Remote Software Engineer role. Pay 2000 INR for laptop security deposit..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={handleCheck}
                        disabled={loading || !message}
                        className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                        Analyze Message
                    </button>
                </div>

                {/* Result area */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        {!result && !loading ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 p-8 text-center"
                            >
                                <Info size={48} className="mb-4 opacity-50" />
                                <p className="font-medium text-lg">Results will appear here</p>
                                <p className="text-sm">Our AI will analyze keywords, patterns, and market reality.</p>
                            </motion.div>
                        ) : loading ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full bg-white border border-slate-100 rounded-3xl flex flex-col items-center justify-center p-8 shadow-sm"
                            >
                                <div className="relative">
                                    <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                                    <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
                                </div>
                                <p className="mt-4 font-bold text-slate-900 animate-pulse">Running AI Analysis...</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`h-full rounded-3xl p-8 border ${result.is_fake ? 'bg-red-50 border-red-100' : result.fraud_score > 0.4 ? 'bg-amber-50 border-amber-100' : 'bg-emerald-50 border-emerald-100'} shadow-sm`}
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className={`p-3 rounded-2xl ${result.is_fake ? 'bg-red-100 text-red-600' : result.fraud_score > 0.4 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                        {result.is_fake ? <AlertTriangle size={32} /> : <ShieldCheck size={32} />}
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Fraud Score</div>
                                        <div className={`text-3xl font-black ${result.is_fake ? 'text-red-600' : result.fraud_score > 0.4 ? 'text-amber-600' : 'text-emerald-600'}`}>
                                            {Math.round(result.fraud_score * 100)}%
                                        </div>
                                    </div>
                                </div>

                                <h3 className={`text-xl font-bold mb-2 ${result.is_fake ? 'text-red-900' : result.fraud_score > 0.4 ? 'text-amber-900' : 'text-emerald-900'}`}>
                                    {result.is_fake ? 'Highly Suspicious' : result.fraud_score > 0.4 ? 'Potentially Unsafe' : 'Likely Genuine'}
                                </h3>

                                <p className="text-slate-700 leading-relaxed mb-6">
                                    {result.explanation}
                                </p>

                                <div className="space-y-3">
                                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Safety Actions</div>
                                    {result.is_fake ? (
                                        <>
                                            <div className="p-3 bg-white/50 rounded-xl text-sm flex items-center gap-2 text-red-700 border border-red-200">
                                                <CheckCircle2 size={16} /> Block this contact immediately
                                            </div>
                                            <div className="p-3 bg-white/50 rounded-xl text-sm flex items-center gap-2 text-red-700 border border-red-200">
                                                <CheckCircle2 size={16} /> Never pay for any "security deposit"
                                            </div>
                                        </>
                                    ) : (
                                        <div className="p-3 bg-white/50 rounded-xl text-sm flex items-center gap-2 text-emerald-700 border border-emerald-200">
                                            <CheckCircle2 size={16} /> Proceed with caution, verify on official site
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default FakeMessageChecker;
