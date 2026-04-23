import React from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductListItem from '../components/ProductListItem';
import { User, ChevronRight, LogOut, Bell } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('genix_user_name') || 'Qaazi';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* ── Compact Header ──────────────────────────────────── */}
      <header 
        className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm"
      >
        <div 
          className="w-full py-3 sm:py-4"
          style={{ background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #4f46e5 100%)' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              {/* Left Side: Greeting */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-blue-200 text-xs font-medium hidden sm:inline">👋 Good morning,</span>
                  <h1 className="text-lg sm:text-xl font-bold text-white leading-tight">
                    Welcome back, {userName}
                  </h1>
                </div>
                <p className="text-blue-100/70 text-[10px] sm:text-xs font-medium">
                  Monitor your business activities in real-time.
                </p>
              </div>

              {/* Right Side: Profile + Logout */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button className="p-2 text-blue-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors hidden sm:block">
                  <Bell className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg pl-2 pr-3 py-1.5 sm:py-2">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-500/30 flex items-center justify-center border border-white/30">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="hidden md:block">
                    <p className="text-white text-xs font-bold leading-none">{userName}</p>
                    <p className="text-blue-200 text-[10px] mt-0.5">Admin Account</p>
                  </div>
                </div>

                <div className="h-8 w-[1px] bg-white/20 mx-1 hidden sm:block"></div>

                <button
                  onClick={() => navigate('/')}
                  className="flex items-center gap-2 px-3 py-1.5 sm:py-2 bg-white/10 hover:bg-red-500/20 border border-white/20 hover:border-red-500/50 rounded-lg text-white text-xs sm:text-sm font-semibold transition-all group"
                  title="Logout"
                >
                  <span className="hidden sm:inline">Logout</span>
                  <LogOut className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content ──────────────────────────────────── */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-1.5 w-8 bg-blue-600 rounded-full"></div>
              <span className="text-blue-600 text-xs font-bold uppercase tracking-wider">Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Connected Portals
            </h2>
            <p className="text-slate-500 text-sm mt-2 max-w-md">
              Access your integrated fintech tools and manage your workflows from a single unified interface.
            </p>
          </div>
          
          <button className="inline-flex items-center gap-2 text-blue-600 text-sm font-bold hover:text-blue-700 transition-colors bg-blue-50 px-4 py-2 rounded-lg border border-blue-100">
            View All Activities <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Product List Layout (Vertical Stack) */}
        <div className="flex flex-col gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductListItem key={product.id} product={product} />
          ))}
        </div>

        {/* Empty state / More services */}
        <div className="mt-12 p-8 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
            <span className="text-2xl">✨</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800">Need more features?</h3>
          <p className="text-slate-500 text-sm mt-1 max-w-xs">
            Connect more portals to your dashboard or explore our API marketplace.
          </p>
          <button className="mt-6 px-6 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-all">
            Explore Marketplace
          </button>
        </div>
      </main>

      <footer className="py-8 text-center bg-white border-t border-slate-100">
        <p className="text-slate-400 text-xs font-medium">
          © 2026 GenixPay Fintech Solutions Pvt. Ltd. • Securely encrypted
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;