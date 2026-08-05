import { Link } from 'react-router-dom';
import { ShieldCheck, Snowflake, Wrench, ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import Services from './Services';
import Products from './Products';
import Gallery from './Gallery';
import About from './About';
import Contact from './Contact';
import FAQ from './FAQ';

export default function Home() {
  return (
    <>
      <div id="home" className="bg-slate-50 min-h-full py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 auto-rows-[minmax(200px,auto)] md:auto-rows-fr">
            
            {/* Main Hero Card */}
            <div className="col-span-1 md:col-span-2 md:row-span-2 bg-[#194b88] rounded-3xl p-8 sm:p-10 flex flex-col justify-end relative overflow-hidden group">
              <div className="absolute inset-0 z-0">
                 <img 
                   src="https://lh3.googleusercontent.com/gps-cs-s/AHRPTWn3UuTPzJxn_cltEM4_jhQYCA9AM5ohCetD__4VCUz-haoIwQD4bwHVTe9TfC_4m6CVhR_sAci1ZLsO0s-1qOBH6KfPwWjSd-ZpO-58q3n_emXacxH619dlN8V1xmmV3X5N3sYQL39wt70=w203-h152-k-no" 
                   alt="HVAC Service" 
                   className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                   referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#194b88] via-[#194b88]/80 to-transparent"></div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4 relative z-10">
                Expert Climate <br/>Solutions in <br/>Vreed en Hoop.
              </h1>
              <p className="text-blue-100 text-lg max-w-md mb-6 relative z-10">
                Professional HVAC installation, maintenance, and repair for residential and commercial clients.
              </p>
              <div className="flex flex-wrap gap-3 relative z-10">
                <span className="bg-blue-500/50 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">Professional</span>
                <span className="bg-[#0db34a] text-white px-4 py-2 rounded-full text-sm font-medium">Free Quotes</span>
                <span className="bg-[#fc6b16] text-white px-4 py-2 rounded-full text-sm font-medium">In-Stock Parts</span>
              </div>
            </div>

            {/* Status Card */}
            <div className="col-span-1 row-span-1 bg-white rounded-3xl p-6 border border-slate-200 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Current Status</span>
                <span className="h-3 w-3 bg-[#0db34a] rounded-full animate-pulse"></span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Open Now</h3>
                <p className="text-slate-500 text-sm">Closing at 4:30 PM today</p>
              </div>
            </div>

            {/* Contact Info Card */}
            <a href="#contact" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="col-span-1 row-span-1 bg-white rounded-3xl p-6 border border-slate-200 flex flex-col justify-between group cursor-pointer hover:border-[#194b88] transition-colors">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Direct Line</span>
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-[#194b88] transition-colors">
                   <Phone className="w-4 h-4 text-[#194b88] group-hover:text-white transition-colors" />
                </div>
              </div>
              <div>
                 <h3 className="text-2xl font-bold text-[#194b88]">642 4851</h3>
                 <p className="text-slate-500 text-sm">Call for a free quote</p>
              </div>
            </a>

            {/* Address Card */}
            <div className="col-span-1 md:col-span-2 row-span-1 bg-slate-900 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center space-x-3 text-slate-400">
                <MapPin className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Main Headquarters</span>
              </div>
              <h4 className="text-xl sm:text-2xl text-white font-medium mt-4">
                Vreed-en-Hoop Stelling,<br/>Vreed en Hoop, Guyana
              </h4>
            </div>

            {/* Service Card: Installation */}
            <a href="#services" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="col-span-1 row-span-1 bg-orange-50 rounded-3xl p-6 border border-orange-100 block hover:shadow-md transition-shadow group">
              <div className="text-[#fc6b16] mb-4 group-hover:scale-110 transition-transform origin-left">
                <Wrench className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg text-slate-900">HVAC Installation</h4>
              <p className="text-sm text-slate-600 mt-2">Professional installation services with 3-year warranty.</p>
            </a>

            {/* Service Card: Units */}
            <a href="#products" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="col-span-1 row-span-1 bg-blue-50 rounded-3xl p-6 border border-blue-100 block hover:shadow-md transition-shadow group">
              <div className="text-[#194b88] mb-4 group-hover:scale-110 transition-transform origin-left">
                <Snowflake className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg text-slate-900">Premium AC Units</h4>
              <p className="text-sm text-slate-600 mt-2">TCL, Westpoint, Milexus, and more top brands.</p>
            </a>

            {/* CTA / Rating Card */}
            <div className="col-span-1 md:col-span-2 row-span-1 bg-white rounded-3xl p-6 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-[#194b88] border-2 border-white flex items-center justify-center text-white text-xs font-bold z-30">JD</div>
                  <div className="w-10 h-10 rounded-full bg-[#fc6b16] border-2 border-white flex items-center justify-center text-white text-xs font-bold z-20">MS</div>
                  <div className="w-10 h-10 rounded-full bg-[#0db34a] border-2 border-white flex items-center justify-center text-white text-xs font-bold z-10">+5</div>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 underline cursor-pointer">Read our 5-star reviews</p>
                  <p className="text-xs text-slate-500">Rated highly by Vreed en Hoop locals</p>
                </div>
              </div>
              <a href="#contact" onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }} 
                className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold text-sm w-full sm:w-auto text-center hover:bg-slate-800 transition-colors">
                Contact Now
              </a>
            </div>

          </div>
        </div>
      </div>
      
      <div id="services">
        <Services />
      </div>
      <div id="products">
        <Products />
      </div>
      <div id="gallery">
        <Gallery />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="faq">
        <FAQ />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </>
  );
}
