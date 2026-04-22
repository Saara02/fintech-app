import React from 'react';
import { Wallet, Globe, Share2, Link2, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Top gradient line */}
      <div className="h-1" style={{ background: 'linear-gradient(90deg, #2563eb, #4f46e5, #2563eb)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)' }}>
                <Wallet className="w-[18px] h-[18px] text-white" />
              </div>
              <span className="text-xl font-bold text-white">GenixPay</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering digital businesses with next-generation financial tools,
              seamless payment infrastructure, and developer-first APIs.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[Globe, Share2, Link2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-3">
              {['HRMS Portal', 'E UPI', 'GenixPay Collection', 'API Reference', 'Production Suite'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-400 text-sm hover:text-white transition-colors hover:pl-1 duration-200 block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-400 text-sm hover:text-white transition-colors hover:pl-1 duration-200 block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-4">
              <a href="mailto:hello@genix.com" className="flex items-center gap-3 text-slate-400 text-sm hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                hello@genix.com
              </a>
              <a href="tel:+911234567890" className="flex items-center gap-3 text-slate-400 text-sm hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                +91 12345 67890
              </a>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-slate-400 text-xs mb-3">Stay updated</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-xs placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button className="px-3 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © {currentYear} GenixPay Fintech Solutions Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-slate-500 text-xs hover:text-slate-300 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
