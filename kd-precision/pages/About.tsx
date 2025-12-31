import React from 'react';
import { Target, Users, MapPin, Building2, FileCheck, Trophy } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white font-sans">
      {/* Hero Header */}
      <div className="bg-slate-900 py-24 relative overflow-hidden">
        <img 
            src="/images/about-hero.jpg"
            alt="Factory"
            className="absolute inset-0 w-full h-full object-cover opacity-10"
            loading="eager"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-['Oswald'] uppercase tracking-widest">About Us</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
            Precision Manufacturing Excellence Since 2018
          </p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="flex items-center space-x-4 mb-8">
              <span className="h-0.5 w-12 bg-blue-600"></span>
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Our Story</h2>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 font-['Oswald'] leading-tight">
              Driven by Precision, Defined by Quality.
            </h3>
            
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Founded in <strong>2018</strong> by <strong>Datta Damodar Wagaskar</strong> in Pune, Maharashtra, K D Precision LLP started with a clear vision: to provide high-quality machined components with exceptional speed and accuracy.
              </p>
              <p>
                Today, we occupy a specialized manufacturing facility in <strong>Kharadi</strong>, equipped with advanced CNC machinery and turning centers. We have grown into a recognized Small Enterprise under MSME, manufacturing CNC Turned Components, Industrial Bolts, and Blind Flanges for clients across the region.
              </p>
              <p>
                Despite our growth, we remain a business that values every client relationship as a partnership, ensuring personal attention to detail in every job work order we fulfill.
              </p>
            </div>

            <div className="mt-12 flex flex-row items-start gap-12 border-t border-slate-100 pt-8">
               <div>
                  <span className="block text-5xl font-bold text-slate-900 font-['Oswald'] mb-1">2018</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Established</span>
               </div>
               <div>
                  <span className="block text-5xl font-bold text-slate-900 font-['Oswald'] mb-1">Pune</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Headquarters</span>
               </div>
            </div>
          </div>
          
          {/* Image Content */}
          <div className="order-1 lg:order-2 relative">
             <div className="relative rounded-lg shadow-2xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[600px] group bg-slate-100">
                <img 
                  src="/images/about-facility.jpg" 
                  alt="K D Precision Facility" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60"></div>
                
                {/* Floating Badge */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6 rounded-lg shadow-lg border-l-4 border-blue-600">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-blue-50 rounded-full">
                      <Trophy className="text-blue-600 w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-lg mb-1 font-['Oswald']">MSME Certified</p>
                      <p className="text-sm text-slate-600 leading-snug">Registered Small Enterprise committed to industrial manufacturing standards.</p>
                    </div>
                  </div>
                </div>
             </div>
             
             {/* Decorative pattern behind */}
             <div className="absolute -z-10 top-10 -right-10 w-full h-full border-2 border-slate-100 rounded-lg hidden lg:block"></div>
          </div>
        </div>
      </div>

      {/* Facts Grid */}
      <div className="bg-slate-50 py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: "Legal Status", value: "LLP", sub: "Limited Liability Partnership", icon: Building2 },
                { label: "Registration", value: "MSME", sub: "Small Enterprise", icon: Target },
                { label: "GSTIN", value: "Verified", sub: "27AATFK1697E1ZU", icon: FileCheck },
                { label: "Location", value: "Pune", sub: "Maharashtra, India", icon: MapPin },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 group text-center lg:text-left">
                   <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center mb-6 mx-auto lg:mx-0 group-hover:bg-blue-50 transition-colors">
                      <item.icon className="w-7 h-7 text-slate-400 group-hover:text-blue-600 transition-colors" />
                   </div>
                   <h4 className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">{item.label}</h4>
                   <p className="text-2xl font-bold text-slate-900 font-['Oswald'] mb-1">{item.value}</p>
                   <p className="text-sm text-slate-500">{item.sub}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Leadership */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 font-['Oswald'] uppercase">Leadership</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-slate-500 max-w-2xl mx-auto">The dedicated team behind K D Precision LLP.</p>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
             {[
               { name: "Datta Damodar Wagaskar", role: "Designated Partner", initials: "DW" },
               { name: "Kalpana Datta Wagaskar", role: "Designated Partner", initials: "KW" },
               { name: "Shweta", role: "CEO (Contact)", initials: "S" }
             ].map((person, i) => (
               <div key={i} className="group bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-slate-100 text-center flex flex-col items-center">
                 <div className="w-24 h-24 bg-slate-100 rounded-full mb-6 flex items-center justify-center text-2xl font-bold text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all font-['Oswald'] tracking-wider border-4 border-white shadow-lg">
                    {person.initials}
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-2">{person.name}</h3>
                 <div className="w-10 h-0.5 bg-slate-200 my-3 group-hover:bg-blue-400 transition-colors"></div>
                 <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">{person.role}</p>
               </div>
             ))}
         </div>
      </div>
    </div>
  );
};

export default About;