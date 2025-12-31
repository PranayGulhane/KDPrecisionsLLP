'use client';

import React, { useState, useEffect } from 'react';
import { Mail, MapPin, CheckCircle, Loader2, ArrowRight, Star, Quote } from 'lucide-react';
import { addQuote, getSiteConfig } from '../../services/storageService';
import { SiteConfig } from '../../types';

export default function Contact() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    projectDetails: ''
  });

  useEffect(() => {
    setConfig(getSiteConfig());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // "Save" to backend
    addQuote({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      projectDetails: formData.projectDetails,
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ firstName: '', lastName: '', email: '', projectDetails: '' });
  };

  if (!config) return <div className="min-h-screen bg-slate-50"></div>;

  return (
    <div className="min-h-screen bg-slate-50 relative font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-200/50 skew-x-12 origin-top-right z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4 uppercase tracking-tight font-oswald">Contact Us</h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto font-sans">
            Reach out to K D Precision LLP for quotes, job work inquiries, or product information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Form Section - Spans 7 cols */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-slate-100">
              {isSubmitted ? (
                 <div className="flex flex-col items-center justify-center text-center py-20 animate-fade-in-up">
                   <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                   </div>
                   <h2 className="text-3xl font-bold text-slate-900 mb-4 font-oswald">Request Received!</h2>
                   <p className="text-slate-600 mb-8 max-w-sm font-sans">Thank you. We will review your inquiry and get back to you shortly.</p>
                   <button onClick={() => setIsSubmitted(false)} className="px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-semibold font-sans">Submit Another Request</button>
                 </div>
              ) : (
                <div className="animate-fade-in-up">
                  <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4 font-oswald">Inquiry Form</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="relative group">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block font-sans">First Name</label>
                        <input 
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          type="text" 
                          required 
                          className="w-full bg-slate-50 border-b-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 transition-colors rounded-t-lg font-sans" 
                        />
                      </div>
                      <div className="relative group">
                         <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block font-sans">Last Name</label>
                        <input 
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          type="text" 
                          required 
                          className="w-full bg-slate-50 border-b-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 transition-colors rounded-t-lg font-sans" 
                        />
                      </div>
                    </div>
                    
                    <div className="relative group">
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block font-sans">Email Address</label>
                      <input 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email" 
                        required 
                        className="w-full bg-slate-50 border-b-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 transition-colors rounded-t-lg font-sans" 
                      />
                    </div>

                    <div className="relative group">
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block font-sans">Requirements</label>
                      <textarea 
                        name="projectDetails"
                        value={formData.projectDetails}
                        onChange={handleChange}
                        rows={5} 
                        required 
                        placeholder="Please describe the products or services you are interested in..."
                        className="w-full bg-slate-50 border-b-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 transition-colors rounded-t-lg resize-none font-sans"
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center hover:scale-[1.01] font-sans"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin mr-2" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Request <ArrowRight className="ml-2 w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Info & Review - Spans 5 cols */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
             
             {/* Contact Card */}
             <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -translate-y-10 translate-x-10"></div>
                <h3 className="text-xl font-bold mb-8 font-oswald uppercase tracking-wider flex items-center">
                  <span className="w-1 h-6 bg-blue-500 mr-3 rounded-full"></span>
                  Address
                </h3>
                
                <div className="space-y-6 relative z-10 font-sans">
                   <div className="flex">
                     <MapPin className="w-6 h-6 text-blue-400 mr-4 flex-shrink-0" />
                     <div>
                       <p className="font-bold">Registered Office</p>
                       <p className="text-slate-300 text-sm mt-1">
                         Damodar Nagar, S. No. 28/2,<br/>
                         Old Mundhwa–Kharadi Road,<br/>
                         Kharadi, Pune – 411014<br/>
                         Maharashtra, India
                       </p>
                     </div>
                   </div>
                   <div className="flex">
                     <Mail className="w-6 h-6 text-blue-400 mr-4 flex-shrink-0" />
                     <div>
                       <p className="font-bold">Email</p>
                       <p className="text-slate-300 text-sm mt-1 break-all">kd.enterprisespune@gmail.com</p>
                     </div>
                   </div>
                </div>
             </div>

             {/* Customer Review Section (Conditional) */}
             {config.showReview && (
               <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-lg relative font-sans">
                  <Quote className="absolute top-6 left-6 w-8 h-8 text-blue-100" />
                  <div className="relative z-10">
                    <div className="flex items-center space-x-1 mb-4 text-amber-400">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <p className="text-slate-700 italic mb-6 leading-relaxed">
                      "{config.reviewText}"
                    </p>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500 mr-3">
                        {config.reviewAuthor.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{config.reviewAuthor}</p>
                        <p className="text-xs text-slate-500 uppercase tracking-wide">{config.reviewRole}</p>
                      </div>
                    </div>
                  </div>
               </div>
             )}

             {/* Map Card */}
             <div className="flex-1 bg-slate-200 rounded-2xl min-h-[200px] relative overflow-hidden group shadow-inner">
                {/* Optimized Map Background - Local Image */}
                <img 
                    src="/images/contact-map.jpg"
                    alt="Map Preview"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity"
                    loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <a href="#" className="bg-white/90 backdrop-blur text-slate-900 px-5 py-2 rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-transform flex items-center font-sans z-10">
                    <MapPin className="w-4 h-4 mr-2 text-red-500" />
                    Open Maps
                  </a>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}