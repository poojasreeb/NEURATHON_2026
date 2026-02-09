import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Search, ShieldCheck, AlertTriangle, Loader2, MessageSquare, Copy, RefreshCw } from 'lucide-react';
import api from '../services/api';

const ScamCheckerPage = () => {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const checkScam = async () => {
        if (!text.trim()) return;
        setLoading(true);
        try {
            // Call the AI service via our backend proxy or direct if CORS is ok
            // For this design, we'll call the AI service port 5001 directly as handled by the python agent
            const response = await fetch('http://localhost:5001/detect', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            const data = await response.json();
            setResult(data);
        } catch (err) {
            console.error("Checker failed:", err);
            alert("AI Service is offline. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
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
                                <p className="font-bold">Wait for Analysis</p>
                                <p className="text-xs">Your result will appear here with detailed scoring.</p>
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
                                            <div className="text-[10px] font-black uppercase text-slate-400 mb-1">AI Confidence Score</div>
                                            <div className={`text-3xl font-black ${result.is_fake ? 'text-red-600' : 'text-emerald-600'}`}>
                                                {(result.fraud_score * 100).toFixed(1)}%
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className={`text-2xl font-black mb-4 ${result.is_fake ? 'text-red-900' : 'text-emerald-900'}`}>
                                        {result.is_fake ? 'High Risk Detected!' : 'Likely Legitimate'}
                                    </h3>
                                    <p className={`text-sm leading-relaxed mb-8 ${result.is_fake ? 'text-red-700' : 'text-emerald-700'}`}>
                                        {result.explanation}
                                    </p>

                                    {result.detail_reasons?.length > 0 && (
                                        <div className="space-y-3">
                                            <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Detected Red Flags</div>
                                            {result.detail_reasons.map((reason, i) => (
                                                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl text-xs font-bold ${result.is_fake ? 'bg-white/50 text-red-600 border border-red-200' : 'bg-white/50 text-emerald-600 border border-emerald-200'}`}>
                                                    <AlertTriangle size={14} />
                                                    {reason}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="mt-8 pt-6 border-t border-slate-200/20 flex gap-4">
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(JSON.stringify(result, null, 2));
                                            alert("Report ID copied to clipboard!");
                                        }}
                                        className="flex-1 py-3 bg-white/60 hover:bg-white text-slate-700 rounded-xl text-xs font-black shadow-sm transition-all flex items-center justify-center gap-2"
                                    >
                                        <Copy size={14} /> Copy Report ID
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
