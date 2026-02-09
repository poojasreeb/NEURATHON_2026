import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserCircle, Briefcase, GraduationCap, ChevronRight, AlertCircle, Loader2 } from 'lucide-react';
import { authService } from '../services/api';

const RegisterPage = () => {
    const [role, setRole] = useState('STUDENT'); // STUDENT, EMPLOYER
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const navigate = useNavigate();

    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError(null);

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await authService.register({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role
            });

            const { user, token } = response.data;

            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('token', token);

            const redirectPath = role === 'STUDENT' ? '/student/dashboard' : '/employer/dashboard';
            window.location.href = redirectPath;
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-12 flex items-center justify-center p-4 bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl glass-card overflow-hidden grid md:grid-cols-5"
            >
                {/* Left Side - Info */}
                <div className="hidden md:flex md:col-span-2 bg-slate-900 p-8 flex-col justify-between text-white relative">
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Join the Safe Zone</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Experience the future of recruitment where every job is verified by AI and every company is GSTIN checked.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-xs bg-white/10 p-3 rounded-lg backdrop-blur-sm border border-white/10">
                            <Briefcase size={16} className="text-cyan-400" />
                            <span>For Employers: Access top verified talent</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs bg-white/10 p-3 rounded-lg backdrop-blur-sm border border-white/10">
                            <GraduationCap size={16} className="text-purple-400" />
                            <span>For Students: Apply with zero scam risk</span>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="md:col-span-3 p-8">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
                        <div className="flex gap-2 mt-4 p-1 bg-slate-100 rounded-xl">
                            <button
                                onClick={() => setRole('STUDENT')}
                                className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all ${role === 'STUDENT' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                Student
                            </button>
                            <button
                                onClick={() => setRole('EMPLOYER')}
                                className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all ${role === 'EMPLOYER' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                Employer
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-4">
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-xs font-bold animate-shake">
                                <AlertCircle size={16} />
                                {error}
                            </div>
                        )}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input
                                    type="text" required
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input
                                    type="email" required
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input
                                        type="password" required
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="••••••"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Confirm</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input
                                        type="password" required
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="••••••"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
                        >
                            {isLoading ? <Loader2 className="animate-spin" size={18} /> : null}
                            {isLoading ? 'Creating Account...' : 'Sign Up Now'}
                            {!isLoading && <ChevronRight size={18} />}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-slate-500">
                        Already have an account? {' '}
                        <Link to="/login" className="text-blue-600 font-bold hover:underline">
                            Log in here
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default RegisterPage;
