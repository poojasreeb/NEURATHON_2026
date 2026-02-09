import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center"
            >
                <div className="inline-flex p-6 bg-red-50 text-red-600 rounded-full mb-8">
                    <ShieldAlert size={64} />
                </div>
                <h1 className="text-8xl font-black text-slate-900 mb-4">404</h1>
                <h2 className="text-2xl font-bold text-slate-600 mb-8">Destination Unreachable or Forbidden</h2>
                <p className="text-slate-500 max-w-sm mx-auto mb-10 leading-relaxed">
                    The requested signal was lost in our anti-fraud perimeter. Ensure the URL is correct or return to safe ground.
                </p>
                <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all shadow-xl shadow-slate-200">
                    <ArrowLeft size={20} />
                    Back to Safety
                </Link>
            </motion.div>
        </div>
    );
};

export default NotFound;
