import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AIChatWidget from './components/AIChatWidget';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HowItWorks from './pages/HowItWorks';
import JobBoard from './pages/JobBoard';
import StudentDashboard from './pages/StudentDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import PostJobPage from './pages/PostJobPage';
import CertificationPage from './pages/CertificationPage';
import VerificationHub from './pages/VerificationHub';
import ScamCheckerPage from './pages/ScamCheckerPage';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
// More imports will be added later

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <AIChatWidget />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/jobs" element={<JobBoard />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/employer/dashboard" element={<EmployerDashboard />} />
          <Route path="/employer/post-job" element={<PostJobPage />} />
          <Route path="/employer/certification" element={<CertificationPage />} />
          <Route path="/employer/verification-hub" element={<VerificationHub />} />
          <Route path="/check-fraud" element={<ScamCheckerPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
          {/* Dashboard routes will be added here */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
