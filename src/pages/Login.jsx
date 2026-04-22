import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Wallet, Mail, Lock, ArrowRight, ShieldCheck, Zap, Check, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // Extract name from email (e.g., "john@company.com" -> "John")
      const namePart = email.split('@')[0];
      const capitalized = namePart.charAt(0).toUpperCase() + namePart.slice(1);
      localStorage.setItem('genix_user_name', capitalized);
    }
    navigate('/dashboard');
  };

  const features = [
    'Secure & encrypted transactions',
    'Real-time analytics dashboard',
    'Developer-first API platform',
  ];

  return (
    <div className="min-h-screen flex">
      {/* ── LEFT PANEL ─────────────────────────────── */}
      <div
        className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #1e40af 0%, #2563eb 45%, #4f46e5 100%)' }}
      >
        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/5 rounded-full" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute top-1/2 right-8 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-bold text-xl">GenixPay</span>
        </div>

        {/* Main copy */}
        <div className="relative z-10">
          <h2 className="text-4xl font-extrabold text-white mb-4 leading-tight">
            The future of<br />
            <span className="text-blue-200">digital finance</span>
          </h2>
          <p className="text-blue-100/80 mb-8 leading-relaxed text-sm">
            Join 10,000+ businesses that trust GenixPay for payments, HR management,
            and enterprise-grade financial APIs.
          </p>

          {/* Feature bullets */}
          <div className="space-y-3">
            {features.map((f) => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-blue-100 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="relative z-10 grid grid-cols-3 gap-4 pt-8 border-t border-white/20">
          {[
            { value: '10K+', label: 'Companies' },
            { value: '$2B+', label: 'Processed' },
            { value: '99.9%', label: 'Uptime' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="text-blue-200 text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT PANEL ────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center bg-white p-8 lg:p-16 relative">
        {/* Back link */}
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 text-slate-400 hover:text-slate-700 text-sm flex items-center gap-1 transition-colors"
        >
          ← Back to Home
        </button>

        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)' }}>
              <Wallet className="w-[18px] h-[18px] text-white" />
            </div>
            <span className="text-lg font-bold gradient-text">GenixPay</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Sign in to GenixPay</h1>
            <p className="text-slate-500 text-sm">Access your fintech dashboard to get started.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-slate-900 placeholder-slate-400 text-sm"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors pointer-events-none" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-slate-900 placeholder-slate-400 text-sm"
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Extras */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded accent-blue-600"
                />
                <span className="text-slate-600 text-sm">Remember me</span>
              </label>
              <a href="#" className="text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors">
                Forgot Password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3.5 gradient-btn flex items-center justify-center gap-2 text-sm"
            >
              Sign In
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Signup link */}
          <p className="mt-6 text-center text-slate-500 text-sm">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
              Create one free
            </Link>
          </p>

          {/* Trust badges */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-8">
            <div className="flex items-center gap-2 text-slate-400 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              SSL Secured
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-xs">
              <Zap className="w-4 h-4 text-amber-500" />
              256-bit Encrypted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;