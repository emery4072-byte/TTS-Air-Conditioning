import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-[#194b88] uppercase tracking-tight mb-4">Get In Touch</h1>
          <p className="text-slate-600 max-w-xl mx-auto text-lg">
            Ready to upgrade your cooling? Contact us for a free quotation, schedule a site inspection, or ask about our inventory.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
               <div className="bg-orange-50 p-3 rounded-xl shrink-0">
                  <MapPin className="text-[#fc6b16] w-6 h-6" />
               </div>
               <div>
                  <h3 className="font-bold text-slate-800 text-lg mb-1">Visit Us</h3>
                  <p className="text-slate-600 leading-relaxed">
                     Vreed-en-Hoop Stelling<br/>
                     At the 32 MiniBus Park<br/>
                     Look out for our sign!
                  </p>
               </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
               <div className="bg-blue-50 p-3 rounded-xl shrink-0">
                  <Phone className="text-[#194b88] w-6 h-6" />
               </div>
               <div>
                  <h3 className="font-bold text-slate-800 text-lg mb-1">Call or WhatsApp</h3>
                  <div className="flex flex-col gap-1 mt-2 text-slate-600 font-medium">
                     <a href="tel:+5927114855" className="hover:text-[#fc6b16]">(+592) 711-4855</a>
                     <a href="tel:6424851" className="hover:text-[#fc6b16]">642-4851</a>
                     <a href="https://wa.me/5926414388" target="_blank" rel="noreferrer" className="text-[#0db34a] hover:underline flex items-center gap-1 mt-1">
                        (+592) 641-4388 (WhatsApp)
                     </a>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
               <div className="bg-green-50 p-3 rounded-xl shrink-0">
                  <Mail className="text-[#0db34a] w-6 h-6" />
               </div>
               <div>
                  <h3 className="font-bold text-slate-800 text-lg mb-1">Email Us</h3>
                  <a href="mailto:tts.hvacservices@gmail.com" className="text-slate-600 hover:text-[#fc6b16] break-all">
                     tts.hvacservices@gmail.com
                  </a>
               </div>
            </div>

            <div className="bg-[#194b88] p-6 rounded-2xl text-white shadow-sm flex items-start gap-4">
               <div className="bg-white/10 p-3 rounded-xl shrink-0">
                  <Clock className="text-white w-6 h-6" />
               </div>
               <div>
                  <h3 className="font-bold text-lg mb-1">Business Hours</h3>
                  <p className="text-blue-100">
                     Open daily until 4:30 PM
                  </p>
               </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
             <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-blue-900/5">
               <h3 className="text-2xl font-black text-slate-800 mb-6">Send us a message</h3>
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 ml-1">Full Name</label>
                        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#194b88] focus:border-transparent transition-all" placeholder="John Doe" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-600 ml-1">Phone Number</label>
                        <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#194b88] focus:border-transparent transition-all" placeholder="(+592) 123-4567" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-600 ml-1">Service Required</label>
                     <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#194b88] focus:border-transparent transition-all text-slate-700">
                        <option>Request a Free Quote</option>
                        <option>Schedule a Site Inspection</option>
                        <option>New AC Installation</option>
                        <option>AC Maintenance / Repair</option>
                        <option>General Inquiry</option>
                     </select>
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-600 ml-1">Message</label>
                     <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#194b88] focus:border-transparent transition-all resize-none" placeholder="How can we help you today?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-[#fc6b16] hover:bg-[#e05f0f] text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2 transition-colors">
                     <Send size={18} />
                     Send Message
                  </button>
               </form>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
