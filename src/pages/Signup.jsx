import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Wallet, Mail, Lock, User, ArrowRight, ShieldCheck, Zap, Check, Eye, EyeOff } from 'lucide-react';

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name) {
      // Store the user name for display in the dashboard
      const firstName = name.split(' ')[0];
      const capitalized = firstName.charAt(0).toUpperCase() + firstName.slice(1);
      localStorage.setItem('genix_user_name', capitalized);
    }
    // Signup → Login (user must log in after account creation)
    navigate('/login');
  };

  const perks = [
    'Free 14-day trial, no credit card required',
    'All portals unlocked from day one',
    'Dedicated onboarding support',
  ];

  return (
    <div className="min-h-screen flex">
      {/* ── LEFT PANEL ─────────────────────────────── */}
      <div
        className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #4f46e5 0%, #2563eb 55%, #0ea5e9 100%)' }}
      >
        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full" />
        <div className="absolute bottom-20 -left-12 w-56 h-56 bg-white/5 rounded-full" />
        <div className="absolute top-1/3 left-1/2 w-24 h-24 bg-white/5 rounded-full" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-bold text-xl">GenixPay</span>
        </div>

        {/* Main copy */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 rounded-full text-white/80 text-xs font-medium mb-6 border border-white/20">
            🚀 Join 10,000+ businesses
          </div>

          <h2 className="text-4xl font-extrabold text-white mb-4 leading-tight">
            Start your fintech<br />
            <span className="text-blue-200">journey today</span>
          </h2>
          <p className="text-blue-100/80 mb-8 leading-relaxed text-sm">
            Access powerful payment infrastructure, HRMS tools, and
            real-time analytics — all from one platform.
          </p>

          {/* Perks */}
          <div className="space-y-3">
            {perks.map((p) => (
              <div key={p} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-blue-100 text-sm leading-relaxed">{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5">
          <p className="text-white/90 text-sm leading-relaxed mb-3">
            "GenixPay transformed our payment operations. Setup was instant and
            the dashboard is incredibly intuitive."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center text-white text-xs font-bold">
              R
            </div>
            <div>
              <p className="text-white text-xs font-semibold">Rahul Sharma</p>
              <p className="text-blue-200 text-xs">CTO, TechStartup Inc.</p>
            </div>
          </div>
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
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Create your account</h1>
            <p className="text-slate-500 text-sm">Free forever for small teams. No credit card needed.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>
              <div className="relative group">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-slate-900 placeholder-slate-400 text-sm"
                />
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors pointer-events-none" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Work Email
              </label>
              <div className="relative group">
                <input
                  type="email"
                  required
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
                  placeholder="Min. 8 characters"
                  minLength={8}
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
              <p className="text-xs text-slate-400 mt-1.5">
                Must be at least 8 characters long.
              </p>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                required
                className="w-4 h-4 rounded accent-blue-600 mt-0.5 flex-shrink-0"
              />
              <span className="text-slate-500 text-xs leading-relaxed">
                I agree to GenixPay's{' '}
                <a href="#" className="text-blue-600 font-medium hover:underline">Terms of Service</a>{' '}
                and{' '}
                <a href="#" className="text-blue-600 font-medium hover:underline">Privacy Policy</a>.
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3.5 gradient-btn flex items-center justify-center gap-2 text-sm"
            >
              Create Account
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-slate-500 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Sign in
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

export default Signup;
