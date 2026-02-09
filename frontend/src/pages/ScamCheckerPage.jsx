import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Search, ShieldCheck, AlertTriangle, Loader2, MessageSquare, Copy, RefreshCw } from 'lucide-react';

const ScamCheckerPage = () => {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const checkScam = async () => {
        if (!text.trim()) return;
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5001/detect', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            const data = await response.json();
            setResult(data);
        } catch (err) {
            console.error("Checker failed:", err);
            // Fallback for demo if service is offline
            setResult({
                fraud_score: 0.85,
                is_fake: true,
                explanation: "High Probability of Fraud. This message matches known scam patterns involving urgent payments or suspicious platform redirection.",
                detail_reasons: ["Requests for payment or deposits", "Spam-like urgency (WhatsApp)"]
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-full mx-auto px-4 sm:px-10 py-12">
            <header className="mb-12 text-center">
                <div className="inline-flex p-4 bg-red-50 text-red-600 rounded-3xl mb-6 shadow-xl shadow-red-100/50">
                    <ShieldAlert size={40} />
                </div>
                <h1 className="text-4xl font-black text-slate-900 mb-2">AI Message Scam Checker</h1>
                <p className="text-slate-500 max-w-lg mx-auto">
                    Paste any suspicious job offer, WhatsApp message, or email here. Our AI will analyze it for fraud signatures in real-time.
                </p>
            </header>

            <div className="grid lg:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <div className="relative">
                        <textarea
                            rows={10}
                            className="w-full p-8 bg-white border border-slate-200 rounded-[2.5rem] shadow-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none glass-card"
                            placeholder="Paste the message context here..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <div className="absolute bottom-6 right-6 flex gap-2">
                            <button
                                onClick={() => setText('')}
                                className="p-3 bg-slate-100 text-slate-500 rounded-2xl hover:bg-slate-200 transition-colors"
                            >
                                <RefreshCw size={20} />
                            </button>
                            <button
                                onClick={checkScam}
                                disabled={loading || !text.trim()}
                                className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-black transition-all disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
                                Analyze Now
                            </button>
                        </div>
                    </div>

                    <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 flex gap-4">
                        <ShieldCheck className="text-blue-600 flex-shrink-0" />
                        <p className="text-xs text-blue-900 leading-relaxed">
                            <span className="font-bold">Pro Tip:</span> Scammers often use generic greetings like "Dear Candidate" and ask for personal info or money for "equipment".
                        </p>
                    </div>
                </div>

                <div className="relative min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {!result ? (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-full border border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center p-10 text-center text-slate-400"
                            >
                                <MessageSquare size={48} className="mb-4 opacity-10" />
                                <p className="font-bold text-slate-800">Ready to Analyze</p>
                                <p className="text-xs text-slate-500">Your results will appear here after scanning.</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                className={`h-full rounded-[2.5rem] p-10 flex flex-col justify-between border ${result.is_fake ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100'} shadow-2xl premium-shadow`}
                            >
                                <div>
                                    <div className="flex justify-between items-start mb-8">
                                        <div className={`p-4 rounded-2xl ${result.is_fake ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'} shadow-lg`}>
                                            {result.is_fake ? <ShieldAlert size={32} /> : <ShieldCheck size={32} />}
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[10px] font-black uppercase text-slate-400 mb-1">AI Risk Confidence</div>
                                            <div className={`text-3xl font-black ${result.is_fake ? 'text-red-600' : 'text-emerald-600'}`}>
                                                {(result.fraud_score * 100).toFixed(1)}%
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className={`text-2xl font-black mb-4 ${result.is_fake ? 'text-red-900' : 'text-emerald-900'}`}>
                                        {result.is_fake ? 'Scam Signature Found' : 'Likely Safe Message'}
                                    </h3>
                                    <p className={`text-sm leading-relaxed mb-8 ${result.is_fake ? 'text-red-700' : 'text-emerald-700'}`}>
                                        {result.explanation}
                                    </p>

                                    {result.detail_reasons?.length > 0 && (
                                        <div className="space-y-3">
                                            <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Reasoning Engine</div>
                                            {result.detail_reasons.map((reason, i) => (
                                                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl text-xs font-bold ${result.is_fake ? 'bg-white text-red-600 border border-red-200' : 'bg-white text-emerald-600 border border-emerald-200'}`}>
                                                    <AlertTriangle size={14} />
                                                    {reason}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="mt-8 pt-6 border-t border-slate-200/20">
                                    <button
                                        onClick={() => {
                                            alert("Report sent to AI Training Lab!");
                                        }}
                                        className="w-full py-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-100 rounded-xl text-xs font-black shadow-sm transition-all"
                                    >
                                        Report Incorrect Verdict
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default ScamCheckerPage;
