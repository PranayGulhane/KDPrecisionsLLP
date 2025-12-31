'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { QuoteRequest, SiteConfig } from '../../types';
import { getQuotes, getVisits, updateQuoteStatus, getSiteConfig, updateSiteConfig } from '../../services/storageService';
import { BarChart, Users, FileText, Settings, LogOut, Check, Save, MessageSquareQuote, Lock } from 'lucide-react';

export default function Admin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'quotes' | 'cms'>('dashboard');
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [visits, setVisits] = useState(0);
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Simple session check
    const session = sessionStorage.getItem('apex_admin');
    if (session === 'true') {
      setIsAdmin(true);
      setQuotes(getQuotes());
      setVisits(getVisits());
      setConfig(getSiteConfig());
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem('apex_admin', 'true');
    setIsAdmin(true);
    setQuotes(getQuotes());
    setVisits(getVisits());
    setConfig(getSiteConfig());
  };

  const handleStatusUpdate = (id: string, status: QuoteRequest['status']) => {
    const updated = updateQuoteStatus(id, status);
    setQuotes(updated);
  };

  const handleConfigSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (config) {
      updateSiteConfig(config);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
        activeTab === id
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
          : 'text-slate-400 hover:text-white hover:bg-slate-800'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  // Login View
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Admin Access</h2>
            <p className="text-slate-500">Please verify your identity</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
               <input 
                 type="password" 
                 className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                 placeholder="Enter admin password (any)"
               />
            </div>
            <button className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
              Login to Dashboard
            </button>
            <Link href="/" className="block w-full text-center text-sm text-slate-500 hover:text-slate-800 py-2">
              Return to Website
            </Link>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 p-6 flex flex-col">
        <div className="mb-10">
          <h2 className="text-2xl font-bold font-oswald tracking-wide">APEX <span className="text-blue-500">ADMIN</span></h2>
        </div>
        
        <nav className="flex-1 space-y-2">
          <TabButton id="dashboard" label="Overview" icon={BarChart} />
          <TabButton id="quotes" label="Quote Requests" icon={FileText} />
          <TabButton id="cms" label="Site Content" icon={Settings} />
        </nav>

        <Link 
          href="/"
          className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors mt-auto pt-6 border-t border-slate-800"
        >
          <LogOut size={18} />
          <span>Exit to Site</span>
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-950 p-8">
        
        {/* Dashboard View */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in-up">
            <h1 className="text-3xl font-bold">Dashboard Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Stat Cards */}
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 font-medium">Total Site Visits</h3>
                  <Users className="text-blue-500" />
                </div>
                <p className="text-4xl font-bold text-white">{visits}</p>
                <p className="text-xs text-green-400 mt-2">+12% from last week</p>
              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 font-medium">New Quotes</h3>
                  <FileText className="text-purple-500" />
                </div>
                <p className="text-4xl font-bold text-white">
                  {quotes.filter(q => q.status === 'New').length}
                </p>
                <p className="text-xs text-slate-500 mt-2">Requires attention</p>
              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-400 font-medium">Conversion Rate</h3>
                  <BarChart className="text-emerald-500" />
                </div>
                <p className="text-4xl font-bold text-white">
                  {visits > 0 ? ((quotes.length / visits) * 100).toFixed(1) : 0}%
                </p>
                <p className="text-xs text-slate-500 mt-2">Quotes per visit</p>
              </div>
            </div>
          </div>
        )}

        {/* Quotes View */}
        {activeTab === 'quotes' && (
          <div className="space-y-6 animate-fade-in-up">
            <h1 className="text-3xl font-bold">Quote Requests</h1>
            <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800/50 text-slate-400 text-sm uppercase tracking-wider">
                    <th className="p-4">Date</th>
                    <th className="p-4">Client</th>
                    <th className="p-4">Project</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {quotes.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-500">No quotes received yet.</td>
                    </tr>
                  ) : (
                    quotes.map(quote => (
                      <tr key={quote.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4 text-sm text-slate-400">
                          {new Date(quote.date).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-white">{quote.firstName} {quote.lastName}</div>
                          <div className="text-xs text-slate-500">{quote.email}</div>
                        </td>
                        <td className="p-4 text-sm text-slate-300 max-w-xs truncate">
                          {quote.projectDetails}
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                            quote.status === 'New' ? 'bg-blue-500/20 text-blue-400' :
                            quote.status === 'Reviewed' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {quote.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <select
                            value={quote.status}
                            onChange={(e) => handleStatusUpdate(quote.id, e.target.value as any)}
                            className="bg-slate-950 border border-slate-700 text-xs text-slate-300 rounded p-1 focus:outline-none focus:border-blue-500"
                          >
                            <option value="New">New</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Contacted">Contacted</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CMS View */}
        {activeTab === 'cms' && config && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold">Content Management</h1>
              {isSaved && (
                <span className="flex items-center text-green-400 text-sm font-bold bg-green-400/10 px-3 py-1 rounded-full">
                  <Check size={14} className="mr-1" /> Saved Successfully
                </span>
              )}
            </div>

            <form onSubmit={handleConfigSave} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Left Column */}
              <div className="space-y-8">
                {/* Hero Section Config */}
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
                  <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2 mb-4">Hero Section</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Headline</label>
                    <input
                      type="text"
                      value={config.heroTitle}
                      onChange={(e) => setConfig({...config, heroTitle: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Subheadline</label>
                    <textarea
                      rows={3}
                      value={config.heroSubtitle}
                      onChange={(e) => setConfig({...config, heroSubtitle: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Background Image URL</label>
                    <input
                      type="text"
                      value={config.heroImage}
                      onChange={(e) => setConfig({...config, heroImage: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                    />
                    <div className="mt-2 h-32 w-full rounded-lg overflow-hidden border border-slate-800">
                      <img src={config.heroImage} className="w-full h-full object-cover opacity-50" alt="Preview" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                {/* Offer Bar Config */}
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
                  <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2 mb-4">Announcements</h3>
                  
                  <div className="flex items-center space-x-3 mb-4">
                    <input
                      type="checkbox"
                      id="showOffer"
                      checked={config.showOfferBar}
                      onChange={(e) => setConfig({...config, showOfferBar: e.target.checked})}
                      className="w-5 h-5 text-blue-600 rounded bg-slate-950 border-slate-700 focus:ring-blue-600 focus:ring-offset-slate-900"
                    />
                    <label htmlFor="showOffer" className="text-white font-medium">Show Announcement Bar</label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Announcement Text</label>
                    <input
                      type="text"
                      value={config.offerText}
                      onChange={(e) => setConfig({...config, offerText: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Review/Testimonial Config */}
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-4">
                     <h3 className="text-xl font-bold text-white">Contact Page Review</h3>
                     <MessageSquareQuote className="text-blue-500" />
                  </div>
                  
                  <div className="flex items-center space-x-3 mb-4">
                    <input
                      type="checkbox"
                      id="showReview"
                      checked={config.showReview}
                      onChange={(e) => setConfig({...config, showReview: e.target.checked})}
                      className="w-5 h-5 text-blue-600 rounded bg-slate-950 border-slate-700 focus:ring-blue-600 focus:ring-offset-slate-900"
                    />
                    <label htmlFor="showReview" className="text-white font-medium">Show Customer Review</label>
                  </div>

                  {config.showReview && (
                    <div className="space-y-4 animate-fade-in-down">
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Review Text</label>
                        <textarea
                          rows={3}
                          value={config.reviewText}
                          onChange={(e) => setConfig({...config, reviewText: e.target.value})}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-2">Author Name</label>
                          <input
                            type="text"
                            value={config.reviewAuthor}
                            onChange={(e) => setConfig({...config, reviewAuthor: e.target.value})}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-2">Role/Company</label>
                          <input
                            type="text"
                            value={config.reviewRole}
                            onChange={(e) => setConfig({...config, reviewRole: e.target.value})}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="pt-4">
                   <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-lg shadow-blue-500/20"
                   >
                     <Save size={20} />
                     <span>Save Changes</span>
                   </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}