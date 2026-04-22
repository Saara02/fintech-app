import React from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { User, ChevronRight, LogOut } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('genix_user_name') || 'User';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* ── Hero Header ──────────────────────────────────── */}
      <div
        className="pt-16"
        style={{ background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #4f46e5 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            {/* Welcome text */}
            <div>
              <p className="text-blue-200 text-sm mb-1 font-medium">
                👋 Good morning
              </p>
              <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">
                Welcome back, {userName}
              </h1>
              <p className="text-blue-200 text-sm">
                Here's what's happening with your business today.
              </p>
            </div>

            {/* User info + bell */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-white text-sm font-semibold leading-none">{userName}</p>
                  <p className="text-blue-200 text-xs mt-0.5">Member</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/')}
                className="p-2.5 bg-white/10 hover:bg-red-500/80 border border-white/20 hover:border-red-500 rounded-xl text-white transition-all group"
                title="Logout"
              >
                <LogOut className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Product Portals ──────────────────────────────── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {/* Section header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Your Connected Portals</h2>
            <p className="text-slate-500 text-sm mt-1">
              Click "Open Portal" to launch any service in a new tab.
            </p>
          </div>
          <button className="hidden sm:flex items-center gap-1 text-blue-600 text-sm font-semibold hover:text-blue-700 transition-colors">
            View All Activities <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <footer className="py-6 text-center text-slate-500 text-sm border-t border-slate-200 bg-white">
        © 2026 GenixPay Fintech Solutions Pvt. Ltd. All rights reserved.
      </footer>
    </div>
  );
};

export default Dashboard;