import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import About from './pages/About'; 
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import { Toaster } from 'react-hot-toast';

function App() {
  const { user, loading } = useContext(AuthContext);

  // --- PREMIUM LOADING SCREEN ---
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0F1115]">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-primary/30 rounded-full animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      {/* --- TOASTER STYLING (GLASS LOOK) --- */}
      <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 3000,
          style: {
            background: 'rgba(26, 29, 33, 0.9)',
            color: '#fff',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '16px',
            fontWeight: 'bold'
          }
        }} 
      />

      <Routes>
        {/* 1. PUBLIC LANDING PAGE (SABSE PEHLE YAHI DIKHEGA) */}
        <Route path="/" element={<LandingPage />} />

        {/* 2. DEDICATED ABOUT PAGE */}
        <Route path="/about" element={<About />} />

        {/* 3. AUTH ROUTES (AGAR LOGGED IN HAI TO DASHBOARD BHEJ DO) */}
        <Route 
          path="/login" 
          element={!user ? <Login /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/signup" 
          element={!user ? <Signup /> : <Navigate to="/dashboard" />} 
        />

        {/* 4. PROTECTED DASHBOARD (SIRF LOGIN USERS KE LIYE) */}
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard /> : <Navigate to="/login" />} 
        />

        {/* 5. 404 FALLBACK (GALAT URL DALA TO LANDING PE BHEJ DO) */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;