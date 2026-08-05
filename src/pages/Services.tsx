import { Link } from 'react-router-dom';
import { ShieldCheck, Snowflake, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Services() {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-l-4 border-[#fc6b16] pl-6 py-2">
          <h1 className="text-4xl font-black text-[#194b88] uppercase tracking-tight">Our Services</h1>
          <p className="text-slate-600 mt-2 text-lg">Comprehensive HVAC solutions for your home or business.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            
            <div className="flex gap-6">
               <div className="shrink-0 w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-[#194b88]" />
               </div>
               <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">Site Inspections</h3>
                  <p className="text-slate-600 leading-relaxed">
                     Not sure what unit size you need or where it should go? Our experts conduct thorough site inspections to recommend the perfect cooling solution tailored to your space's layout and thermal requirements.
                  </p>
               </div>
            </div>

            <div className="flex gap-6">
               <div className="shrink-0 w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center">
                  <Snowflake className="w-8 h-8 text-[#fc6b16]" />
               </div>
               <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">Free Quotations</h3>
                  <p className="text-slate-600 leading-relaxed">
                     We provide transparent, no-obligation pricing upfront. Our free quotations cover everything from the unit cost to installation materials, ensuring no hidden surprises.
                  </p>
               </div>
            </div>

            <div className="flex gap-6">
               <div className="shrink-0 w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center">
                  <Wrench className="w-8 h-8 text-[#0db34a]" />
               </div>
               <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">Professional Installation</h3>
                  <p className="text-slate-600 leading-relaxed">
                     Our trained technicians handle the complete installation process safely and efficiently. We provide free brackets with certain units and ensure optimal placement for maximum cooling efficiency.
                  </p>
               </div>
            </div>

          </div>

          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 sticky top-28 shadow-sm">
            <h3 className="text-2xl font-black text-[#194b88] mb-6">Installation Costs</h3>
            
            <div className="space-y-8">
              <div>
                <h4 className="flex items-center justify-between text-lg font-bold text-white bg-[#fc6b16] px-4 py-2 rounded-t-lg">
                  <span>Ground Flat</span>
                </h4>
                <div className="bg-white border-x border-b border-slate-200 rounded-b-lg p-4 space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="font-bold text-slate-700">9,000 - 18,000 BTU</span>
                    <span className="font-mono font-bold text-[#fc6b16] text-xl">$20,000</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="font-bold text-slate-700">24,000 BTU</span>
                    <span className="font-mono font-bold text-[#fc6b16] text-xl">$25,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-700">36,000 BTU</span>
                    <span className="font-mono font-bold text-[#fc6b16] text-xl">$30,000</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="flex items-center justify-between text-lg font-bold text-white bg-[#194b88] px-4 py-2 rounded-t-lg">
                  <span>2nd Flat & Up</span>
                </h4>
                <div className="bg-white border-x border-b border-slate-200 rounded-b-lg p-4 space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="font-bold text-slate-700">9,000 - 18,000 BTU</span>
                    <span className="font-mono font-bold text-[#194b88] text-xl">$25,000</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="font-bold text-slate-700">24,000 BTU</span>
                    <span className="font-mono font-bold text-[#194b88] text-xl">$30,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-700">36,000 BTU</span>
                    <span className="font-mono font-bold text-[#194b88] text-xl">$35,000</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 text-green-800 p-4 rounded-lg flex items-start gap-3 border border-green-200">
                <ShieldCheck className="shrink-0 mt-0.5 text-[#0db34a]" />
                <p className="font-medium text-sm leading-relaxed">
                  **Up to 3 years extended compressor warranty available if the unit is installed by TTS.** All parts in stock for durable & reliable service.
                </p>
              </div>

              <a href="#contact" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }} className="block w-full text-center bg-[#194b88] hover:bg-[#123866] text-white px-6 py-4 rounded-xl font-bold transition-colors">
                Book Installation
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
