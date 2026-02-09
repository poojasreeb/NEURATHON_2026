import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Loader2, Minimize2, ExternalLink, ShieldCheck } from 'lucide-react';
import api from '../services/api';

const AIChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', text: "Hello! I'm your Career Safety Assistant. How can I help you today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (customText = null) => {
        const textToSend = customText || input;
        if (!textToSend.trim()) return;

        const userMessage = { role: 'user', text: textToSend };
        setMessages(prev => [...prev, userMessage]);
        if (!customText) setInput('');
        setIsLoading(true);

        try {
            // Check if input looks like a job post or message to analyze
            if (textToSend.length > 20 || textToSend.toLowerCase().includes('job') || textToSend.toLowerCase().includes('offer')) {
                const response = await api.post('/ai/detect', { text: textToSend });
                const { fraud_score, is_fake, explanation, detail_reasons } = response.data;

                let aiText = `🔍 **Analysis Result:** ${explanation}\n\n`;
                aiText += `**Trust Percentage:** ${Math.round((1 - fraud_score) * 100)}%\n`;

                if (detail_reasons && detail_reasons.length > 0) {
                    aiText += `\n**Red Flags Identified:**\n` + detail_reasons.map(r => `• ${r}`).join('\n');
                }

                if (is_fake) {
                    aiText += `\n\n⚠️ **Verdict:** This appears to be a scam. Do not proceed or share any personal info.`;
                } else {
                    aiText += `\n\n✅ **Verdict:** This looks relatively safe, but always verify on official company websites.`;
                }

                setMessages(prev => [...prev, { role: 'assistant', text: aiText }]);
            } else {
                // Heuristic-based dynamic responses for better personality
                const lowerInput = textToSend.toLowerCase();
                let response = "I'm here to help you identify job scams. You can paste a suspicious message or ask about our verification process!";

                const dynamicResponses = {
                    greetings: [
                        "Hi there! I'm your Career Safety Assistant. How can I help secure your job search today?",
                        "Hello! Ready to verify some job offers? Paste them here!",
                        "Hey! I'm online and ready to hunt down some recruitment scams. What's on your mind?"
                    ],
                    howItWorks: [
                        "Our AI engine uses TF-IDF vectorization and Logistic Regression to spot linguistic patterns common in fraud (like 'laptop security deposits').",
                        "We cross-reference company details against our database of verified employers and scan for high-risk keywords like 'registration fee'.",
                        "Every job posted here undergoes an automated 12-point AI safety check before it goes live."
                    ],
                    redFlags: [
                        "🚩 Red Flag #1: Asking for money for 'processing' or 'laptop security'.",
                        "🚩 Red Flag #2: Job offers without an interview or formal application.",
                        "🚩 Red Flag #3: Recruiting solely through WhatsApp or Telegram with generic emails.",
                        "🚩 Red Flag #4: Salaries that are 2-3x the market reality for the role."
                    ]
                };

                const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

                if (lowerInput.match(/(hello|hi|hey|greetings)/)) {
                    response = getRandom(dynamicResponses.greetings);
                } else if (lowerInput.match(/(how|work|process|verify)/)) {
                    response = getRandom(dynamicResponses.howItWorks);
                } else if (lowerInput.match(/(red flag|scam|fake|suspicious)/)) {
                    response = getRandom(dynamicResponses.redFlags);
                } else if (lowerInput.match(/(report|help|contact)/)) {
                    response = "If you've encountered a scam, please report it to our Human Moderation team through the 'Report' button on the job card, or email safety@fakefree.com.";
                }

                setMessages(prev => [...prev, { role: 'assistant', text: response }]);
            }
        } catch (error) {
            console.error("AI Chat Error:", error);
            setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I'm having trouble connecting to the analysis engine. Please try again later." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100]">
            <AnimatePresence>
                {!isOpen ? (
                    <motion.button
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 45 }}
                        onClick={() => setIsOpen(true)}
                        className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-blue-700 transition-all group"
                    >
                        <MessageSquare size={28} />
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></div>
                    </motion.button>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        className="w-96 h-[550px] bg-white rounded-[2rem] shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                                    <Bot size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold">Career Assistant</h3>
                                    <div className="flex items-center gap-1.5 ">
                                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">AI Online</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            >
                                <Minimize2 size={20} />
                            </button>
                        </div>

                        {/* Chat Content */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50"
                        >
                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-white text-indigo-600 shadow-sm border border-slate-100'}`}>
                                            {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                                        </div>
                                        <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none shadow-md' : 'bg-white text-slate-700 rounded-tl-none border border-slate-100 shadow-sm'}`}>
                                            {msg.text}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                                        <Loader2 className="animate-spin text-blue-600" size={16} />
                                        <span className="text-xs text-slate-400 font-medium">Assistant is thinking...</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Quick Suggestions */}
                        <div className="px-6 pb-2 overflow-x-auto flex gap-2 no-scrollbar">
                            {[
                                "Is this job offer fake?",
                                "How do you verify companies?",
                                "What are red flags?",
                                "Can I report a scam?"
                            ].map((suggestion, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(suggestion)}
                                    className="whitespace-nowrap px-4 py-1.5 bg-white border border-slate-200 rounded-full text-[11px] font-bold text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-all shadow-sm"
                                >
                                    {suggestion}
                                </button>
                            ))}
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-white border-t border-slate-100">
                            <div className="flex items-center gap-2 bg-slate-50 rounded-xl p-2 border border-slate-200 focus-within:ring-2 focus:ring-blue-500 transition-all">
                                <input
                                    type="text"
                                    placeholder="Ask about job safety..."
                                    className="flex-1 bg-transparent border-none outline-none px-3 text-sm text-slate-700"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim()}
                                    className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                            <div className="mt-4 flex gap-4 text-[11px] text-slate-400 justify-center">
                                <button className="hover:text-blue-600 flex items-center gap-1">
                                    <ExternalLink size={12} /> Help Center
                                </button>
                                <button className="hover:text-blue-600 flex items-center gap-1">
                                    <ShieldCheck size={12} /> Privacy Policy
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AIChatWidget;
