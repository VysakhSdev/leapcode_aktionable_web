import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="bg-white/90 backdrop-blur-md rounded-full shadow-lg px-6 py-3 flex items-center justify-between border border-blue-50/50">
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <img src="/assets/webicon.png" alt="Aktionable AI" className="w-8 h-8" />
              <span className="text-xl font-bold tracking-tight text-blue-900">
                aktionable.<span className="text-teal-500">ai</span>
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">About Us</a>
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Solutions</a>
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Pricing</a>
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Contact us</a>
            <button className="text-slate-600 hover:text-blue-600 transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-600 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-xl p-4 border border-blue-50">
          <div className="flex flex-col space-y-4">
            <a href="#" className="px-4 py-2 text-slate-700 hover:bg-blue-50 rounded-lg">About Us</a>
            <a href="#" className="px-4 py-2 text-slate-700 hover:bg-blue-50 rounded-lg">Solutions</a>
            <a href="#" className="px-4 py-2 text-slate-700 hover:bg-blue-50 rounded-lg">Pricing</a>
            <a href="#" className="px-4 py-2 text-slate-700 hover:bg-blue-50 rounded-lg">Contact us</a>
          </div>
        </div>
      )}
    </nav>
  );
};
