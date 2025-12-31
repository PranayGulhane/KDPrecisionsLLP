'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, X, ChevronRight, Info, Ruler, Settings2 } from 'lucide-react';
import { Product } from '../../types';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const categories = ['All', 'CNC Components', 'Job Work', 'Industrial Bolts', 'Flanges'];

  // Data using local images
  const products: Product[] = [
    {
      id: '1',
      name: 'CNC Turned Components',
      category: 'CNC Components',
      description: 'Manufacturer of precision CNC Turned Components in Pune, Maharashtra. High-accuracy machining for automotive and industrial applications.',
      image: '/images/prod-cnc-turned.jpg',
      specs: ['Precision Turning', 'High Accuracy'],
      detailedSpecs: [
        { label: 'Materials', value: 'Stainless Steel (304/316), Mild Steel, Brass, Aluminum' },
        { label: 'Tolerance', value: '+/- 0.01 mm' },
        { label: 'Diameter Range', value: '5mm to 150mm' },
        { label: 'Surface Finish', value: 'Ra 0.8 - 1.6' },
        { label: 'Batch Size', value: 'Small to Large Volume Production' }
      ]
    },
    {
      id: '2',
      name: 'CNC Job Work',
      category: 'Job Work',
      description: 'Providing CNC precision components job work services. We utilize advanced turning centers to deliver consistent quality based on customer drawings.',
      image: '/images/prod-job-work.jpg',
      specs: ['Custom Machining', 'Job Work Services'],
      detailedSpecs: [
        { label: 'Machinery', value: 'CNC Turning Centers' },
        { label: 'Max Turning Dia', value: '300 mm' },
        { label: 'Max Turning Length', value: '500 mm' },
        { label: 'Industry Served', value: 'Automotive, General Engineering, Textile' }
      ]
    },
    {
      id: '3',
      name: 'Industrial Bolts',
      category: 'Industrial Bolts',
      description: 'Manufacturer of reliable Industrial Bolts for various heavy-duty applications.',
      image: '/images/prod-bolts.jpg',
      specs: ['Industrial Grade', 'High Strength'],
      detailedSpecs: [
        { label: 'Standards', value: 'DIN, ISO, ANSI, IS' },
        { label: 'Grades', value: '4.6, 8.8, 10.9, 12.9' },
        { label: 'Thread Type', value: 'Metric Coarse / Fine, UNC, UNF' },
        { label: 'Coating', value: 'Black Phosphate, Zinc Plated (Blue/Yellow), Hot Dip Galvanized' }
      ]
    },
    {
      id: '4',
      name: 'Shear Bolt',
      category: 'Industrial Bolts',
      description: 'Manufacturer of specialized Shear Bolts designed to break under specific loads for safety mechanisms.',
      image: '/images/prod-shear-bolt.jpg',
      specs: ['Fasteners', 'Safety Components'],
      detailedSpecs: [
        { label: 'Application', value: 'Agricultural Machinery, Safety Couplings' },
        { label: 'Material', value: 'High Carbon Steel, Alloy Steel' },
        { label: 'Breaking Load', value: 'Customized as per requirement' },
        { label: 'Finish', value: 'Plain, Oiled, Zinc Plated' }
      ]
    },
    {
      id: '5',
      name: 'Blind Flanges',
      category: 'Flanges',
      description: 'Manufacturer of Blind Flanges in Pune, Maharashtra. Used to seal the end of piping systems.',
      image: '/images/prod-flanges.jpg',
      specs: ['Pipeline Components', 'Industrial Standard'],
      detailedSpecs: [
        { label: 'Standards', value: 'ANSI B16.5, BS 10, DIN' },
        { label: 'Pressure Class', value: '150#, 300#, 600#' },
        { label: 'Size Range', value: '1/2" to 24"' },
        { label: 'Material', value: 'Carbon Steel (A105), Stainless Steel (304/316)' },
        { label: 'Face Type', value: 'Raised Face (RF), Flat Face (FF)' }
      ]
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
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-white/80 rounded-full p-2 transition-colors z-20"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-auto bg-slate-100 relative">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              </div>
              
              <div className="p-8 md:p-10 flex flex-col">
                <div className="mb-6">
                  <div className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded font-bold uppercase tracking-wide mb-3">
                    {selectedProduct.category}
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">{selectedProduct.name}</h2>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                    {selectedProduct.description}
                  </p>
                </div>

                {/* Conditional Specifications Table */}
                {selectedProduct.detailedSpecs && selectedProduct.detailedSpecs.length > 0 && (
                  <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-100">
                    <div className="flex items-center space-x-2 mb-4">
                      <Settings2 className="w-5 h-5 text-blue-600" />
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Technical Specifications</h3>
                    </div>
                    
                    <div className="overflow-hidden rounded-lg border border-slate-200">
                      <table className="w-full text-sm text-left">
                        <tbody className="divide-y divide-slate-200">
                          {selectedProduct.detailedSpecs.map((spec, idx) => (
                            <tr key={idx} className="bg-white hover:bg-slate-50 transition-colors">
                              <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50/50 w-2/5 border-r border-slate-100">
                                {spec.label}
                              </td>
                              <td className="py-3 px-4 text-slate-800 font-medium">
                                {spec.value}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div className="mt-auto pt-6 border-t border-slate-100">
                  <p className="text-xs text-slate-500 mb-4 italic">Need a custom specification? We handle custom job work.</p>
                  <Link href="/contact" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 flex items-center justify-center group">
                    Request Quote for this Item <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}