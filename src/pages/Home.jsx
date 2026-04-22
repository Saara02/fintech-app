import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CreditCard,
  Zap,
  BarChart3,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const slides = [
  {
    title: 'Secure Payments',
    description: 'Industry-leading encryption for all your transactions.',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Powerful APIs',
    description: 'Integrate our finance stack into your own apps in minutes.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Real-time Dashboard',
    description: 'Monitor every dollar with sub-second precision.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
  },
];

const serviceItems = [
  {
    title: 'HRMS',
    Icon: BarChart3,
    desc: 'Comprehensive employee management and payroll automation.',
  },
  {
    title: 'E UPI',
    Icon: CreditCard,
    desc: 'Seamless and secure E-UPI payment integration for digital services.',
  },
  {
    title: 'GenixPay Collection',
    Icon: ShieldCheck,
    desc: 'Smart recovery and collection systems with AI insights.',
  },
  {
    title: 'API Services',
    Icon: Zap,
    desc: 'Extensible endpoints for custom fintech integrations.',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-36 pb-32 lg:pt-44 lg:pb-40">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left copy */}
            <div className="flex-1 text-center lg:text-left relative z-20">
              <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-blue-600 text-sm font-semibold mb-8 border border-blue-100 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
                </span>
                Trusted by 10k+ businesses globally
              </div>

              <h1 className="animate-fade-up-delay-1 text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8 tracking-tight">
                Modern Fintech <br className="hidden sm:block" />
                <span className="gradient-text">
                  Digital Services
                </span>
              </h1>

              <p className="animate-fade-up-delay-2 text-lg sm:text-xl text-slate-500 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Empower your business with a unified platform for payments, HR
                management, and developer-first financial APIs.
              </p>

              <div className="animate-fade-up-delay-2 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => navigate('/login')}
                  className="w-full sm:w-auto px-8 py-4 gradient-btn flex items-center justify-center gap-2 text-base"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              

            </div>

            {/* Right illustration */}
            <div className="flex-1 relative w-full max-w-lg mx-auto lg:max-w-none">
              {/* Decorative blobs */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob pointer-events-none" />
              <div className="absolute -bottom-8 left-0 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000 pointer-events-none" />
              <div className="absolute -left-12 top-1/2 w-48 h-48 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000 pointer-events-none" />

              <div className="relative z-10 rounded-2xl overflow-hidden glass p-3 border border-white/40 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=1000&auto=format&fit=crop"
                  alt="Fintech Interface"
                  className="w-full object-cover rounded-xl shadow-inner"
                />
              </div>
              
              {/* Floating elements */}
              <div className="absolute -left-8 top-12 z-20 glass p-4 rounded-2xl shadow-xl animate-fade-up-delay-1 hidden sm:block">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                     <ArrowRight className="w-5 h-5 text-emerald-600 -rotate-45" />
                   </div>
                   <div>
                     <p className="text-xs text-slate-500 font-medium">Payment Received</p>
                     <p className="text-sm font-bold text-slate-900">+$2,450.00</p>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Carousel / Slider ────────────────────────────────── */}
      <section className="py-24 bg-slate-900 relative border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything you need to <span className="text-blue-400">scale</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Built for speed, reliability, and unparalleled developer experience.
            </p>
          </div>

          <div className="relative h-96 sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-slate-700/50">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 flex items-center ${
                  index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <div className="absolute inset-0">
                  <img
                    src={slide.image}
                    className="w-full h-full object-cover opacity-30 transform scale-105 transition-transform duration-[10000ms] ease-out"
                    alt={slide.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
                </div>

                <div className="relative z-20 px-8 sm:px-16 lg:px-24 max-w-2xl">
                  <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full mb-4 border border-blue-500/30">
                    Feature {index + 1}
                  </div>
                  <h3 className="text-3xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                    {slide.title}
                  </h3>
                  <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
                    {slide.description}
                  </p>
                  <button className="px-8 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-blue-50 transition-colors shadow-lg shadow-white/10 hover:shadow-white/20 hover:-translate-y-0.5">
                    Explore Feature
                  </button>
                </div>
              </div>
            ))}

            {/* Dot indicators */}
            <div className="absolute bottom-6 right-10 z-30 flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === currentSlide ? 'w-10 bg-blue-500' : 'w-4 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Subtle background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-sm font-semibold rounded-full mb-4 border border-indigo-100">
            Solutions
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Unified Financial Stack
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-16 font-medium">
            Explore our specialized suites designed to scale your business operations seamlessly from day one.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceItems.map(({ title, Icon, desc }) => (
              <div
                key={title}
                className="group relative p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 text-left hover:-translate-y-2 overflow-hidden"
              >
                {/* Hover gradient background effect */}
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl mb-6 flex items-center justify-center transition-colors duration-300 bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-200">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                    {desc}
                  </p>
                  <div className="flex items-center text-blue-600 text-sm font-bold mt-auto opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Learn more <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ─────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600" style={{ background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #4f46e5 100%)' }} />
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full translate-x-1/3 -translate-y-1/2 blur-3xl mix-blend-overlay" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/30 rounded-full -translate-x-1/3 translate-y-1/2 blur-3xl mix-blend-overlay" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to supercharge your business?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of forward-thinking companies already building their future on GenixPay.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <button
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-xl hover:shadow-blue-900/50 hover:-translate-y-1 hover:bg-slate-50 transition-all text-base"
              >
                Create Free Account
              </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;