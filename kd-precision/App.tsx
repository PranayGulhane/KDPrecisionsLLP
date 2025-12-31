import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import ChatWidget from './components/ChatWidget';
import { Page, SiteConfig } from './types';
import { getSiteConfig, incrementVisits } from './services/storageService';
import { Lock } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>(Page.HOME);
  const [isAdmin, setIsAdmin] = useState(false);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(getSiteConfig());

  // Handle hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || Page.HOME;
      setCurrentPage(hash);
      
      // Track visit on route change (simple analytic)
      if (hash === Page.HOME) {
        incrementVisits();
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: string) => {
    window.location.hash = page;
    window.scrollTo(0, 0);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock auth - in real app use proper auth
    setIsAdmin(true);
    navigate(Page.ADMIN);
  };

  // Render Logic
  if (currentPage === Page.ADMIN) {
    return isAdmin ? (
      <Admin onNavigate={navigate} onConfigUpdate={setSiteConfig} />
    ) : (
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
            <button type="button" onClick={() => navigate(Page.HOME)} className="w-full text-sm text-slate-500 hover:text-slate-800 py-2">
              Return to Website
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (currentPage === Page.LOGIN) {
      navigate(Page.ADMIN); // Redirect login route to admin check
      return null;
  }

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Home onNavigate={navigate} config={siteConfig} />;
      case Page.ABOUT:
        return <About />;
      case Page.PRODUCTS:
        return <Products />;
      case Page.CONTACT:
        return <Contact config={siteConfig} />;
      default:
        return <Home onNavigate={navigate} config={siteConfig} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <ChatWidget />
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;