import React, { useState } from 'react';
import { Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="text-white px-4 pt-20 pb-8" style={{
      backgroundImage: 'url(/assets/footerbg.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
      <div className="max-w-7xl mx-auto">
        {/* CTA Section */}
        <div className="py-20 text-center space-y-10 mb-16">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Ready to turn intelligence into action?
          </h2>

          <div className="flex justify-center pt-4">
            <button className="bg-[#004b8d] hover:bg-[#10b981] text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-emerald-500/50 transition-all transform hover:scale-105 border border-white/10 hover:border-white/30">
              Request demo
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 my-16"></div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Left Column - Logo & Description */}
          <div className="col-span-1 md:col-span-4">
            <div className="flex items-center space-x-2 mb-6">
              <img src="/assets/webicon.png" alt="Aktionable AI" className="w-8 h-8" />
              <span className="text-2xl font-bold tracking-tight">
                aktionable.<span className="text-teal-400">ai</span>
              </span>
            </div>
            <p className="text-slate-300 font-light leading-relaxed text-sm">
              Empowering businesses with actionable insights, intelligent automation, and real-world impact. Discover how our AI platform transforms data into decisive action.
            </p>
          </div>

          {/* Center Columns - Navigation Links */}
          <div className="col-span-1 md:col-span-3">
            <ul className="space-y-4 text-slate-300 font-light">
              <li><a href="#" className="hover:text-teal-400 transition-colors duration-200">Pricing</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors duration-200">Solutions</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors duration-200">Blogs</a></li>
            </ul>
          </div>

          {/* Right Column - Newsletter Subscription */}
          <div className="col-span-1 md:col-span-5">
            <h4 className="font-semibold text-white mb-4">Subscribe to Our Smart Insights</h4>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-teal-500 text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-teal-50 transition-colors duration-200"
              >
                Send
              </button>
            </form>

            {/* Social Media Icons */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full border border-teal-400 flex items-center justify-center hover:bg-teal-400 hover:text-slate-900 transition-all duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-teal-400 flex items-center justify-center hover:bg-teal-400 hover:text-slate-900 transition-all duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-teal-400 flex items-center justify-center hover:bg-teal-400 hover:text-slate-900 transition-all duration-200">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-teal-400 flex items-center justify-center hover:bg-teal-400 hover:text-slate-900 transition-all duration-200">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm font-light">
            <p>
              © 2025 aktionable.ai. A KT2i (Kanchi Technologies) Company | All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-teal-400 transition-colors">Terms of Use</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
