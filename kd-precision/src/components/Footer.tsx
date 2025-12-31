import React from 'react';
import Link from 'next/link';
import { Hexagon, Mail, MapPin, Linkedin, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-20 pb-10 border-t border-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 items-start">
          
          {/* Brand - Spans 4 columns */}
          <div className="lg:col-span-4">
             <Link href="/" className="flex items-center mb-6 group">
                <Hexagon className="h-8 w-8 text-blue-600 group-hover:text-blue-500 transition-colors mr-3" strokeWidth={2.5} />
                <div className="flex flex-col">
                  <span className="font-bold text-xl text-white tracking-wider font-oswald uppercase">K D Precision</span>
                  <span className="text-[10px] text-slate-500 tracking-[0.3em] uppercase group-hover:text-blue-400 transition-colors">LLP</span>
                </div>
              </Link>
              <p className="text-sm leading-relaxed mb-8 max-w-sm text-slate-400">
                A Limited Liability Partnership based in Pune, Maharashtra. Classified as a Small enterprise under MSME, specializing in CNC manufacturing and industrial components since 2018.
              </p>
              <div className="flex space-x-5">
                <a href="#" className="text-slate-500 hover:text-white transition-colors transform hover:scale-110"><Linkedin size={22} /></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors transform hover:scale-110"><Facebook size={22} /></a>
              </div>
          </div>
          
          {/* Quick Links - Spans 2 columns */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-8 font-oswald border-l-2 border-blue-600 pl-3">Navigation</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-blue-500 transition-colors hover:translate-x-1 inline-block">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-500 transition-colors hover:translate-x-1 inline-block">About Us</Link></li>
              <li><Link href="/products" className="hover:text-blue-500 transition-colors hover:translate-x-1 inline-block">Products</Link></li>
              <li><Link href="/contact" className="hover:text-blue-500 transition-colors hover:translate-x-1 inline-block">Contact</Link></li>
            </ul>
          </div>

          {/* Company Facts - Spans 3 columns */}
          <div className="lg:col-span-3">
             <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-8 font-oswald border-l-2 border-blue-600 pl-3">Company Details</h3>
             <ul className="space-y-4 text-sm">
              <li className="flex flex-col">
                <span className="text-slate-600 text-xs uppercase mb-1 font-semibold">LLPIN/CIN</span>
                <span className="text-slate-300">AAM‑0432</span>
              </li>
              <li className="flex flex-col">
                <span className="text-slate-600 text-xs uppercase mb-1 font-semibold">GSTIN</span>
                <span className="text-slate-300">27AATFK1697E1ZU</span>
              </li>
              <li className="flex flex-col">
                <span className="text-slate-600 text-xs uppercase mb-1 font-semibold">Legal Status</span>
                <span className="text-slate-300">Limited Liability Partnership</span>
              </li>
             </ul>
          </div>

          {/* Contact - Spans 3 columns */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-8 font-oswald border-l-2 border-blue-600 pl-3">Contact Us</h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start group">
                <MapPin className="w-5 h-5 mr-3 text-blue-600 group-hover:text-blue-500 mt-0.5 flex-shrink-0" />
                <span className="group-hover:text-slate-300 transition-colors leading-relaxed">Damodar Nagar, S. No. 28/2,<br/>Old Mundhwa–Kharadi Road,<br/>Kharadi, Pune – 411014</span>
              </li>
              <li className="flex items-center group">
                <Mail className="w-5 h-5 mr-3 text-blue-600 group-hover:text-blue-500 flex-shrink-0" />
                <span className="break-all group-hover:text-slate-300 transition-colors">kd.enterprisespune@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-slate-800/50 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} K D Precision LLP. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <span>Small Enterprise (MSME)</span>
             <span className="w-1 h-1 bg-slate-700 rounded-full self-center"></span>
             <span>Pune, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;