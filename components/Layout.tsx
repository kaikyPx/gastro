import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Coffee, ShoppingCart, PieChart, LogOut, Menu as MenuIcon, X, ChefHat } from 'lucide-react';
import { AuthService } from '../services/api';

const NavItem = ({ to, icon: Icon, label, active, onClick }: any) => (
  <Link
    to={to}
    onClick={onClick}
    className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 relative overflow-hidden ${
      active 
        ? 'bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-lg shadow-brand-500/30 translate-x-1' 
        : 'text-gray-500 hover:bg-white hover:text-brand-600 hover:shadow-md'
    }`}
  >
    <Icon className={`w-5 h-5 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110 group-hover:rotate-6'}`} />
    <span className="font-medium">{label}</span>
    {active && <div className="absolute right-0 top-0 h-full w-1 bg-white/20"></div>}
  </Link>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = AuthService.getCurrentUser();

  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };

  const menuItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Visão Geral' },
    { to: '/orders', icon: ShoppingCart, label: 'Registrar Pedido' },
    { to: '/menu', icon: Coffee, label: 'Cardápio Digital' },
    { to: '/finance', icon: PieChart, label: 'Financeiro' },
  ];

  return (
    <div className="min-h-screen bg-brand-50 flex font-sans">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-white/80 backdrop-blur-xl border-r border-white/50 shadow-xl fixed h-full z-10">
        <div className="p-8 pb-4">
          <div className="flex items-center gap-2 mb-1">
             <div className="bg-gradient-to-br from-brand-600 to-brand-800 text-white p-2 rounded-lg shadow-lg shadow-brand-500/30">
                <ChefHat className="w-6 h-6" />
             </div>
             <h1 className="text-2xl font-extrabold text-brand-900 tracking-tight">GastroFlow</h1>
          </div>
          <p className="text-xs font-semibold text-gray-400 pl-11 uppercase tracking-wider">{user?.restaurantName}</p>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavItem 
              key={item.to} 
              {...item} 
              active={location.pathname === item.to} 
            />
          ))}
        </nav>
        
        <div className="p-4 m-4 border-t border-gray-100">
          <button 
            onClick={handleLogout}
            className="group flex items-center space-x-3 px-4 py-3 w-full text-left text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Sair da conta</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed w-full bg-white/90 backdrop-blur-md border-b border-gray-200 z-20 px-4 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
            <div className="bg-brand-600 text-white p-1.5 rounded-lg">
                <ChefHat className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-brand-900">GastroFlow</h1>
        </div>
        <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg active:scale-95 transition-transform"
        >
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-brand-900/40 backdrop-blur-sm z-30 md:hidden animate-fade-in" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-2xl p-6 flex flex-col animate-slide-left" onClick={e => e.stopPropagation()}>
             <div className="flex justify-between items-center mb-8">
                <span className="font-bold text-brand-900 text-lg">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 hover:bg-gray-100 rounded-full"><X className="text-gray-500"/></button>
             </div>
             <nav className="space-y-2 flex-1">
                {menuItems.map((item) => (
                  <NavItem 
                    key={item.to} 
                    {...item} 
                    active={location.pathname === item.to} 
                    onClick={() => setIsMobileMenuOpen(false)}
                  />
                ))}
             </nav>
             <button onClick={handleLogout} className="flex items-center space-x-3 px-4 py-3 text-red-600 mt-auto bg-red-50 rounded-xl font-medium">
                <LogOut className="w-5 h-5" />
                <span>Sair</span>
             </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-72 p-4 md:p-8 pt-24 md:pt-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto animate-slide-up">
          {children}
        </div>
      </main>
    </div>
  );
};