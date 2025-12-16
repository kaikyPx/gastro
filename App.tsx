import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { Menu } from './pages/Menu';
import { Orders } from './pages/Orders';
import { Finance } from './pages/Finance';
import { PublicMenu } from './pages/PublicMenu';
import { AuthService } from './services/api';
import { ChefHat, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await AuthService.login(email, password);
      onLogin(); // Update state in parent
    } catch (err) {
      setError('Falha no login. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-50 p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white relative z-10 animate-slide-up">
        <div className="text-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-700 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-brand-500/30 rotate-3">
                <ChefHat className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-extrabold text-brand-900 tracking-tight">GastroFlow</h1>
            <p className="text-gray-500 mt-2 font-medium">Acesse sua cozinha digital</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm text-center border border-red-100 font-medium animate-fade-in">{error}</div>}
          <div className="space-y-1">
            <label className="block text-sm font-bold text-gray-700 ml-1">Email</label>
            <input 
              type="email" 
              required
              className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all bg-white text-gray-900 shadow-sm" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@restaurante.com"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-bold text-gray-700 ml-1">Senha</label>
            <input 
              type="password" 
              required
              className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all bg-white text-gray-900 shadow-sm" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••"
            />
          </div>
          <button 
            disabled={isLoading}
            className="group w-full bg-brand-600 hover:bg-brand-500 text-white py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-brand-500/40 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
                <>
                <span>Acessar Sistema</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
                </>
            )}
          </button>
        </form>
        <div className="mt-8 text-center bg-gray-50 p-4 rounded-xl border border-gray-100">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Credenciais de Teste</span>
            <p className="text-xs text-gray-500 mt-1">Qualquer email & senha {'>'} 3 caracteres</p>
        </div>
      </div>
    </div>
  );
};

// Protected Route Wrapper
const ProtectedLayout = () => {
  const user = AuthService.getCurrentUser();
  if (!user) return <Navigate to="/login" />;
  
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!AuthService.getCurrentUser());

  return (
    <HashRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={!isAuthenticated ? <LandingPage /> : <Navigate to="/dashboard" />} />
        <Route 
          path="/login" 
          element={!isAuthenticated ? <Login onLogin={() => setIsAuthenticated(true)} /> : <Navigate to="/dashboard" />} 
        />
        <Route path="/public/menu" element={<PublicMenu />} />

        {/* Protected Routes */}
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/finance" element={<Finance />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}