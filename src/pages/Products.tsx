import { useState } from 'react';

type Product = {
  btu: string;
  voltage: string;
  price: string;
};

type BrandCategory = {
  name: string;
  tagline?: string;
  badge?: string;
  regular: Product[];
  inverter: Product[];
  special?: { title: string; desc: string; price: string };
  window?: Product[];
  notes?: string;
};

export default function Products() {
  const brands: BrandCategory[] = [
    {
      name: 'Star Premium A/C',
      tagline: 'The First Premium Split A/C Unit With 2 Remotes!',
      badge: 'BACK IN STOCK',
      regular: [
        { btu: '9,000', voltage: '220V', price: '$48,000' },
        { btu: '12,000', voltage: '110V', price: '$58,000' },
        { btu: '12,000', voltage: '220V', price: '$54,000' },
        { btu: '18,000', voltage: '220V', price: '$79,000' },
        { btu: '24,000', voltage: '220V', price: '$104,000' },
        { btu: '30,000', voltage: '220V', price: '$154,000' },
      ],
      inverter: [
        { btu: '12,000', voltage: '110V', price: '$69,000' },
        { btu: '12,000', voltage: '220V', price: '$64,000' },
        { btu: '18,000', voltage: '220V', price: '$94,000' },
        { btu: '24,000', voltage: '220V', price: '$119,000' },
      ],
      window: [
        { btu: '9,000', voltage: '110V', price: '$43,000' },
      ]
    },
    {
      name: 'TCL A/C Units',
      notes: 'FREE BRACKETS WITH EVERY TCL UNIT',
      regular: [
        { btu: '12,000', voltage: '110V', price: '$68,000' },
        { btu: '12,000', voltage: '220V', price: '$59,000' },
        { btu: '18,000', voltage: '220V', price: '$92,000' },
        { btu: '24,000', voltage: '220V', price: '$113,000' },
        { btu: '36,000', voltage: '220V', price: '$180,000' },
      ],
      inverter: [
        { btu: '12,000', voltage: '110V', price: '$73,000' },
        { btu: '12,000', voltage: '220V', price: '$71,000' },
        { btu: '18,000', voltage: '220V', price: '$100,000' },
        { btu: '24,000', voltage: '220V', price: '$118,000' },
        { btu: '36,000', voltage: '220V', price: '$205,000' },
      ]
    },
    {
      name: 'Westpoint Split Units',
      tagline: 'Create emotions',
      regular: [
        { btu: '12,000', voltage: '110V', price: '$65,000' },
        { btu: '12,000', voltage: '220V', price: '$61,000' },
        { btu: '18,000', voltage: '220V', price: '$89,000' },
        { btu: '24,000', voltage: '220V', price: '$115,000' },
        { btu: '36,000', voltage: '220V', price: '$168,000' },
      ],
      inverter: [
        { btu: '12,000', voltage: '110V', price: '$73,000' },
        { btu: '12,000', voltage: '220V', price: '$71,000' },
        { btu: '18,000', voltage: '220V', price: '$100,000' },
        { btu: '24,000', voltage: '220V', price: '$123,000' },
        { btu: '36,000', voltage: '220V', price: '$184,000' },
      ],
      special: {
         title: '36K BTU 220V',
         desc: 'Special Rotary Compressor (Professional Model)',
         price: '$180,000'
      }
    }
  ];

  const commercial = [
      {
         title: 'Westpoint Floor Ceiling Commercial',
         tagline: 'Ideal for Commercial, Industrial, High Traffic Zones, Large Residential Spaces',
         badges: ['Heavy Duty', 'Inverter Units', '240V | 50-60Hz | Phase', 'Includes 5M Copper Tubing', 'Rotary Compressor'],
         products: [
            { btu: '36,000', price: '$360,000' },
            { btu: '48,000', price: '$455,000' },
            { btu: '60,000', price: '$509,000' },
         ]
      },
      {
         title: "Berklay's Units",
         tagline: 'Cassette & Floor Ceiling Inverters',
         badges: [],
         sections: [
            {
               name: 'Cassette Units',
               products: [
                  { btu: '36,000', price: '$335,000' },
                  { btu: '55,000', price: '$435,000' },
               ]
            },
            {
               name: 'Floor Ceiling Inverters',
               products: [
                  { btu: '36,000', price: '$309,000' },
                  { btu: '55,000', price: '$409,000' },
               ]
            }
         ]
      }
  ];

  const [activeTab, setActiveTab] = useState<'residential' | 'commercial'>('residential');

  return (
    <div className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-[#194b88] uppercase tracking-tight mb-4">Products & Pricing</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Explore our wide range of premium air conditioning units. All sizes, voltages, and capacities available.</p>
          
          <div className="inline-flex flex-col sm:flex-row mt-8 bg-slate-200 rounded-2xl sm:rounded-full p-1 gap-1 sm:gap-0">
             <button 
               onClick={() => setActiveTab('residential')}
               className={`px-8 py-3 rounded-xl sm:rounded-full font-bold transition-all ${activeTab === 'residential' ? 'bg-white shadow-sm text-[#194b88]' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Residential Split Units
             </button>
             <button 
               onClick={() => setActiveTab('commercial')}
               className={`px-8 py-3 rounded-xl sm:rounded-full font-bold transition-all ${activeTab === 'commercial' ? 'bg-white shadow-sm text-[#fc6b16]' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Commercial Units
             </button>
          </div>
        </div>

        {activeTab === 'residential' && (
         <div className="space-y-16">
            {brands.map((brand, idx) => (
               <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#194b88] to-[#0db34a]"></div>
                  
                  <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-slate-100">
                     <div>
                        {brand.badge && (
                           <span className="inline-block bg-[#0db34a] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-3">
                              {brand.badge}
                           </span>
                        )}
                        <h2 className="text-3xl font-black text-[#2b333a]">{brand.name}</h2>
                        {brand.tagline && <p className="text-slate-500 italic mt-1">{brand.tagline}</p>}
                        {brand.notes && <p className="text-[#fc6b16] font-bold uppercase mt-2 text-sm tracking-wide">{brand.notes}</p>}
                     </div>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-12">
                     {/* Regular Column */}
                     <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-6 text-center uppercase tracking-wider bg-slate-100 py-2 rounded-lg">Regular</h3>
                        <div className="space-y-3">
                           {brand.regular.map((prod, i) => (
                              <div key={i} className="flex justify-between items-center group hover:bg-slate-50 p-2 rounded-lg transition-colors">
                                 <div className="flex gap-4">
                                    <span className="font-bold text-[#fc6b16] w-24">{prod.btu} BTU</span>
                                    <span className="text-slate-500 font-medium">{prod.voltage}</span>
                                 </div>
                                 <span className="font-mono text-xl font-bold text-[#0db34a]">{prod.price}</span>
                              </div>
                           ))}
                        </div>
                     </div>

                     {/* Inverter Column */}
                     <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-6 text-center uppercase tracking-wider bg-slate-100 py-2 rounded-lg">Inverter</h3>
                        <div className="space-y-3">
                           {brand.inverter.map((prod, i) => (
                              <div key={i} className="flex justify-between items-center group hover:bg-slate-50 p-2 rounded-lg transition-colors">
                                 <div className="flex gap-4">
                                    <span className="font-bold text-[#fc6b16] w-24">{prod.btu} BTU</span>
                                    <span className="text-slate-500 font-medium">{prod.voltage}</span>
                                 </div>
                                 <span className="font-mono text-xl font-bold text-[#0db34a]">{prod.price}</span>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  {/* Special / Window row */}
                  {(brand.special || brand.window) && (
                     <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-end gap-4 md:gap-8">
                        {brand.window && (
                           <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                              <h4 className="font-bold uppercase tracking-wider text-slate-600 mb-3 text-sm text-center">Window Unit</h4>
                              {brand.window.map((prod, i) => (
                                 <div key={i} className="flex justify-between items-center gap-8">
                                    <span className="font-bold text-[#fc6b16]">{prod.btu} BTU, {prod.voltage}</span>
                                    <span className="font-mono text-xl font-bold text-[#0db34a]">{prod.price}</span>
                                 </div>
                              ))}
                           </div>
                        )}

                        {brand.special && (
                           <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                              <div className="flex justify-between items-center gap-8 mb-1">
                                 <h4 className="font-bold text-[#194b88] text-lg">{brand.special.title}</h4>
                                 <span className="font-mono text-2xl font-black text-[#0db34a]">{brand.special.price}</span>
                              </div>
                              <p className="text-sm text-[#0db34a] italic max-w-xs">{brand.special.desc}</p>
                           </div>
                        )}
                     </div>
                  )}

               </div>
            ))}
         </div>
        )}

        {activeTab === 'commercial' && (
         <div className="space-y-8 max-w-4xl mx-auto">
            {commercial.map((category, idx) => (
               <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-[#fc6b16]"></div>
                  
                  <div className="text-center mb-8 pb-8 border-b border-slate-100">
                     <h2 className="text-3xl font-black text-[#194b88] mb-2 uppercase">{category.title}</h2>
                     <p className="text-[#0db34a] font-bold">{category.tagline}</p>
                     
                     {category.badges && category.badges.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-2 mt-4">
                           {category.badges.map((badge, i) => (
                              <span key={i} className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-600 rounded">
                                 {badge}
                              </span>
                           ))}
                        </div>
                     )}
                  </div>

                  {category.products && (
                     <div className="max-w-md mx-auto space-y-4">
                        {category.products.map((prod, i) => (
                           <div key={i} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg">
                              <span className="font-bold text-xl text-[#fc6b16]">{prod.btu} BTU</span>
                              <div className="flex-grow border-t-2 border-dotted border-slate-200 mx-4"></div>
                              <span className="font-mono text-2xl font-black text-slate-800">{prod.price}</span>
                           </div>
                        ))}
                     </div>
                  )}

                  {category.sections && (
                     <div className="grid sm:grid-cols-2 gap-12">
                        {category.sections.map((sec, i) => (
                           <div key={i}>
                              <h3 className="text-xl font-black text-slate-800 mb-6 text-center uppercase tracking-widest">{sec.name}</h3>
                              <div className="space-y-4">
                                 {sec.products.map((prod, j) => (
                                    <div key={j} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg">
                                       <span className="font-bold text-[#fc6b16]">{prod.btu} BTU</span>
                                       <div className="flex-grow border-t-2 border-dotted border-slate-200 mx-3"></div>
                                       <span className="font-mono text-xl font-black text-[#0db34a]">{prod.price}</span>
                                    </div>
                                 ))}
                              </div>
                           </div>
                        ))}
                     </div>
                  )}
               </div>
            ))}
         </div>
        )}
      </div>
    </div>
  );
}
