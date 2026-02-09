import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, User, LogOut, Search, Bell } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100">
            <div className="max-w-full mx-auto px-4 sm:px-10">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="bg-blue-600 p-1.5 rounded-lg text-white">
                            <ShieldCheck size={24} />
                        </div>
                        <span className="text-xl font-black text-slate-900 tracking-tight">Fake<span className="text-blue-600">Free</span></span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/jobs" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Browse Jobs</Link>
                        <Link to="/check-fraud" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Fraud Checker</Link>
                        <Link to="/how-it-works" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">How it Works</Link>
                        {user?.role === 'ADMIN' && (
                            <Link to="/admin/dashboard" className="text-red-600 hover:text-red-700 font-bold transition-colors flex items-center gap-1">
                                <ShieldCheck size={16} />
                                Admin Panel
                            </Link>
                        )}
                        {user?.role === 'STUDENT' && (
                            <Link to="/student/dashboard" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Dashboard</Link>
                        )}
                        {user?.role === 'EMPLOYER' && (
                            <Link to="/employer/dashboard" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Dashboard</Link>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                                    <Bell size={20} />
                                </button>
                                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                                    <div className="text-right hidden sm:block">
                                        <div className="text-sm font-bold text-slate-900">{user.name}</div>
                                        <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{user.role}</div>
                                    </div>
                                    <button onClick={handleLogout} className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all">
                                        <LogOut size={20} />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link to="/login" className="px-5 py-2 text-slate-600 font-bold hover:text-blue-600 transition-colors">Login</Link>
                                <Link to="/register" className="px-5 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100">Join</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
