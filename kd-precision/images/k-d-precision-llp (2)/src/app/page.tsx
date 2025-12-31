'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Settings, Wrench, Disc, ArrowUpRight } from 'lucide-react';
import { SiteConfig } from '../types';
import { getSiteConfig, incrementVisits } from '../services/storageService';

export default function Home() {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    // Increment visits on mount
    incrementVisits();
    // Load config from localStorage
    setConfig(getSiteConfig());
  }, []);

  if (!config) return <div className="min-h-screen bg-slate-900"></div>; // Loading state

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] bg-slate-900 flex items-center overflow-hidden">
        {/* Dynamic Background with Modern Overlay */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{ backgroundImage: `url('${config.heroImage}')` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/30"></div>
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-4xl">
            {/* Dynamic Announcement Pill */}
            {config.showOfferBar && (
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-8 backdrop-blur-md animate-fade-in-up">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.7)]"></span>
                <span className="text-blue-300 text-xs font-bold tracking-widest uppercase">{config.offerText}</span>
              </div>
            )}
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight tracking-tight font-oswald drop-shadow-2xl">
              {config.heroTitle}
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl font-light leading-relaxed border-l-4 border-blue-500 pl-6 bg-gradient-to-r from-blue-900/20 to-transparent py-2 rounded-r-lg">
              {config.heroSubtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                href="/products" 
                className="group relative bg-blue-600 hover:bg-blue-500 text-white px-8 py-5 rounded-lg font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] overflow-hidden inline-flex items-center justify-center"
              >
                <span className="relative z-10 flex items-center">
                  Our Products <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
              <Link 
                href="/contact" 
                className="group px-8 py-5 rounded-lg font-bold tracking-wide transition-all border border-slate-600 text-slate-300 hover:text-white hover:border-slate-400 hover:bg-white/5 backdrop-blur-sm inline-flex items-center justify-center"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Stats Section */}
      <section className="bg-slate-950 py-16 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: "2018", label: "Incorporated" },
              { val: "Pune", label: "Based In" },
              { val: "MSME", label: "Small Enterprise" },
              { val: "Mfg", label: "Core Activity" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center group p-6 rounded-2xl hover:bg-slate-900/50 transition-colors">
                <div className="text-4xl md:text-5xl font-bold mb-2 font-oswald text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 group-hover:from-blue-400 group-hover:to-blue-600 transition-all">
                  {stat.val}
                </div>
                <div className="text-xs md:text-sm text-slate-500 uppercase tracking-[0.2em] group-hover:text-slate-300 transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services/What We Do */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 font-oswald">WHAT WE DO</h2>
              <p className="text-slate-600 max-w-xl text-lg">Specialized manufacturing and job work services.</p>
            </div>
            <Link href="/products" className="hidden md:flex items-center text-blue-600 font-bold hover:text-blue-700 transition-colors group">
              VIEW CATALOG <ArrowUpRight className="ml-2 w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "CNC Turned Components", 
                icon: Settings, 
                desc: "Manufacturer of high-precision CNC turned components.", 
                img: "/images/service-cnc.jpg" 
              },
              { 
                title: "CNC Job Work", 
                icon: Wrench, 
                desc: "CNC precision components job work services in Pune.", 
                img: "/images/service-jobwork.jpg" 
              },
              { 
                title: "Industrial Bolts", 
                icon: Disc, 
                desc: "Manufacturer of Industrial Bolts, Shear Bolts, and Blind Flanges.", 
                img: "/images/service-bolts.jpg" 
              },
            ].map((service, idx) => (
              <div key={idx} className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-100">
                <div className="h-48 overflow-hidden bg-slate-200">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 relative">
                   <div className="absolute -top-8 right-8 w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <service.icon size={32} />
                   </div>
                   <h3 className="text-2xl font-bold text-slate-900 mb-4 font-oswald">{service.title}</h3>
                   <p className="text-slate-600 leading-relaxed mb-6">{service.desc}</p>
                   <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-0 h-full bg-blue-600 group-hover:w-full transition-all duration-700 ease-out"></div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
         <img 
            src="/images/home-cta.jpg"
            alt="CTA Background"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            loading="lazy"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
         
         <div className="relative z-10 text-center max-w-4xl px-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-oswald tracking-wide">PARTNER WITH K D PRECISION</h2>
            <p className="text-xl text-slate-300 mb-12">
              Reliable manufacturing services based in Kharadi, Pune.
            </p>
            <Link href="/contact" className="bg-white text-slate-900 hover:bg-blue-50 px-12 py-5 rounded-full font-bold uppercase tracking-wider transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)] inline-block">
              Get in Touch
            </Link>
         </div>
      </section>
    </div>
  );
}