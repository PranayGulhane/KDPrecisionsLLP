import React, { useState } from 'react';
import { Menu, X, Hexagon, Phone } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: Page.HOME },
    { name: 'About Us', path: Page.ABOUT },
    { name: 'Products', path: Page.PRODUCTS },
    { name: 'Contact', path: Page.CONTACT },
  ];

  return (
    <nav className="bg-slate-900/90 backdrop-blur-md text-white sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate(Page.HOME)}>
            <div className="relative">
              <Hexagon className="h-9 w-9 text-blue-600 group-hover:text-blue-500 transition-colors" strokeWidth={2.5} />
              <div className="absolute inset-0 bg-blue-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <div className="flex flex-col ml-3">
              <span className="font-bold text-xl tracking-wider font-['Oswald'] uppercase">K D Precision</span>
              <span className="text-[10px] text-slate-400 tracking-[0.3em] uppercase group-hover:text-blue-400 transition-colors">LLP</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => onNavigate(item.path)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  currentPage === item.path 
                    ? 'text-white bg-slate-800' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {item.name}
              </button>
            ))}
            
            <div className="w-px h-6 bg-slate-700 mx-4"></div>

            <button
              onClick={() => onNavigate(Page.CONTACT)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-all text-sm flex items-center shadow-lg shadow-blue-900/20 hover:shadow-blue-600/30"
            >
              <Phone className="w-4 h-4 mr-2" />
              Request Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 animate-fade-in-down">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  onNavigate(item.path);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium ${
                  currentPage === item.path 
                    ? 'bg-blue-600/10 text-blue-400' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button 
               onClick={() => { onNavigate(Page.LOGIN); setIsOpen(false); }}
               className="block w-full text-left px-4 py-3 text-xs text-slate-500 hover:text-slate-300 mt-4 border-t border-slate-800 pt-4"
            >
              Admin Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;