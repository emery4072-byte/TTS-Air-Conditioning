import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-slate-50 py-16 border-b border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-black text-[#194b88] uppercase tracking-tight mb-4">About TTS HVAC</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
               Your premier destination for high-quality air conditioning solutions in Vreed-en-Hoop and beyond.
            </p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
               <p>
                  At <strong className="text-[#194b88]">TTS Air Conditioning and Service's</strong>, we are dedicated to keeping your residential and commercial spaces cool and comfortable year-round. We specialize in the sales, installation, and maintenance of premium AC units.
               </p>
               <p>
                  We stock top brands including <strong className="text-slate-800">TCL, Westpoint, Milexus, Adina, and Star Premium</strong>. Whether you need a simple 9,000 BTU window unit or heavy-duty 60,000 BTU commercial floor ceiling inverters, we have all sizes and voltages restocked and ready for installation.
               </p>
               <p>
                  Our commitment to quality is backed by our professional installation service, offering up to <strong className="text-[#fc6b16]">3 years of extended compressor warranty</strong> on selected models when installed by our expert team.
               </p>
               <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
                  <div className="bg-blue-50 p-4 rounded-xl flex-1 text-center">
                     <div className="text-3xl font-black text-[#194b88]">100%</div>
                     <div className="text-sm font-bold text-slate-500 uppercase">Parts in Stock</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-xl flex-1 text-center">
                     <div className="text-3xl font-black text-[#0db34a]">Free</div>
                     <div className="text-sm font-bold text-slate-500 uppercase">Site Inspections</div>
                  </div>
               </div>
            </div>

            <div className="relative">
               <div className="absolute inset-0 bg-[#fc6b16] rounded-3xl rotate-3 scale-105 opacity-10"></div>
               <div className="bg-white border-2 border-slate-100 p-8 rounded-3xl relative shadow-xl">
                  <h3 className="text-2xl font-black text-[#194b88] mb-6 flex items-center gap-3">
                     <MapPin className="text-[#fc6b16]" size={32} />
                     Our Location
                  </h3>
                  
                  <div className="space-y-4 mb-8">
                     <p className="text-xl font-bold text-slate-800">Vreed-en-Hoop Stelling</p>
                     <p className="text-slate-600">
                        At the 32 MiniBus Park.<br/>
                        Look out for our sign!
                     </p>
                     <div className="inline-flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full text-sm font-bold text-slate-600">
                        <span className="w-2 h-2 rounded-full bg-[#0db34a] animate-pulse"></span>
                        Open • Closes 4:30 pm
                     </div>
                  </div>

                  <div className="space-y-3">
                     <a href="tel:+5927114855" className="flex items-center gap-4 bg-slate-50 hover:bg-[#194b88] hover:text-white transition-colors p-4 rounded-xl text-slate-700 font-bold group border border-slate-100">
                        <Phone className="text-[#194b88] group-hover:text-white" />
                        (+592) 711-4855
                     </a>
                     <a href="tel:6424851" className="flex items-center gap-4 bg-slate-50 hover:bg-[#194b88] hover:text-white transition-colors p-4 rounded-xl text-slate-700 font-bold group border border-slate-100">
                        <Phone className="text-[#194b88] group-hover:text-white" />
                        642-4851
                     </a>
                     <a href="https://wa.me/5926414388" target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-[#0db34a]/10 hover:bg-[#0db34a] hover:text-white transition-colors p-4 rounded-xl text-[#0db34a] font-bold group border border-[#0db34a]/20">
                        <MessageCircle className="text-[#0db34a] group-hover:text-white" />
                        WhatsApp: (+592) 641-4388
                     </a>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
