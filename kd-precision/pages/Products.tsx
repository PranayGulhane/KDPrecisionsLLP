import React, { useState } from 'react';
import { Filter, Search, X, ChevronRight, Info } from 'lucide-react';
import { Product } from '../types';

const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const categories = ['All', 'CNC Components', 'Job Work', 'Industrial Bolts', 'Flanges'];

  // Data using local images
  const products: Product[] = [
    {
      id: '1',
      name: 'CNC Turned Components',
      category: 'CNC Components',
      description: 'Manufacturer of precision CNC Turned Components in Pune, Maharashtra.',
      image: '/images/prod-cnc-turned.jpg',
      specs: ['Precision Turning', 'High Accuracy'],
    },
    {
      id: '2',
      name: 'CNC Job Work',
      category: 'Job Work',
      description: 'Providing CNC precision components job work services.',
      image: '/images/prod-job-work.jpg',
      specs: ['Custom Machining', 'Job Work Services'],
    },
    {
      id: '3',
      name: 'Industrial Bolts',
      category: 'Industrial Bolts',
      description: 'Manufacturer of reliable Industrial Bolts for various applications.',
      image: '/images/prod-bolts.jpg',
      specs: ['Industrial Grade', 'High Strength'],
    },
    {
      id: '4',
      name: 'Shear Bolt',
      category: 'Industrial Bolts',
      description: 'Manufacturer of Shear Bolts.',
      image: '/images/prod-shear-bolt.jpg',
      specs: ['Fasteners', 'Safety Components'],
    },
    {
      id: '5',
      name: 'Blind Flanges',
      category: 'Flanges',
      description: 'Manufacturer of Blind Flanges in Pune, Maharashtra.',
      image: '/images/prod-flanges.jpg',
      specs: ['Pipeline Components', 'Industrial Standard'],
    },
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="bg-slate-50 min-h-screen relative">
       <div className="bg-slate-900 py-16 relative overflow-hidden">
        <img 
          src="/images/products-hero.jpg" 
          alt="Products" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl font-bold text-white mb-4 uppercase tracking-wider">Products & Services</h1>
          <p className="text-slate-400">Quality manufacturing solutions from K D Precision LLP.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-64 hidden md:block">
            <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search components..." 
              className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col">
              <div className="h-48 overflow-hidden relative bg-slate-200">
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded font-medium uppercase tracking-wider z-10">
                  {product.category}
                </div>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{product.name}</h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Category</div>
                  <div className="flex flex-wrap gap-2">
                    {product.specs.map((spec, i) => (
                      <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                   <button 
                     onClick={() => setSelectedProduct(product)}
                     className="w-full py-2 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition-colors text-sm font-semibold flex items-center justify-center"
                   >
                     <Info className="w-4 h-4 mr-2" />
                     View Details
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden animate-fade-in-up">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-white/50 rounded-full p-1 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-full bg-slate-100">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="p-8">
                <div className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded font-bold uppercase tracking-wide mb-3">
                  {selectedProduct.category}
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">{selectedProduct.name}</h2>
                <p className="text-slate-600 mb-8 leading-relaxed text-sm">
                  {selectedProduct.description}
                </p>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <button onClick={() => { setSelectedProduct(null); window.location.hash = '/contact'; }} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center">
                    Contact Us for Quote <ChevronRight className="ml-1 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;