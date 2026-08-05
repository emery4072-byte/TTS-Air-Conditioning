import { Camera } from 'lucide-react';
import multiSplit from '../assets/images/multi_split_system_1785944060324.jpg';
import indoorAir from '../assets/images/indoor_air_quality_1785944050269.jpg';
import windowAc from '../assets/images/window_ac_installation_1785944039131.jpg';

export default function Gallery() {
  const projects = [
    {
      title: "Residential Split System",
      desc: "Clean installation in a modern living room.",
      img: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWk3RspoRi-VHTRChdfep9wMYvZASa5secZf8ZvXHNZnP__1OSqIXgSWxH8q6jiwvgLu5t2eq9UrAe6gwzd1t6X1KeGEfQ2IDMhunx91SrH0eQY0G1L42JsCA69-DLA8m7cfUpnc1966iGxH=w224-h398-k-no"
    },
    {
      title: "Commercial Rooftop Unit",
      desc: "Heavy-duty HVAC system for a large office building.",
      img: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWn3UuTPzJxn_cltEM4_jhQYCA9AM5ohCetD__4VCUz-haoIwQD4bwHVTe9TfC_4m6CVhR_sAci1ZLsO0s-1qOBH6KfPwWjSd-ZpO-58q3n_emXacxH619dlN8V1xmmV3X5N3sYQL39wt70=w203-h152-k-no"
    },
    {
      title: "Routine Maintenance",
      desc: "Thorough cleaning and inspection of an outdoor condenser.",
      img: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWl2jb6yDYvm1XlDI5Dblv-w750haBhojy9ezWR33_v6hfJ3PhHt5txC-VMclli8AGFl6OLGUMeXdCZCLgWAzyFV9MWH4A-3kncHMKZvLEQxEf2Omzv3eCuD5Ftnsn_s0001w7KveeIaWDWg=w203-h270-k-no"
    },
    {
      title: "Ductwork Installation",
      desc: "Custom ductwork layout for efficient airflow.",
      img: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWne2Q0mbJbs-EhwMwPHLH2ITjJRri394owJ_sQzsi-m8jNoRXfTFNL55xXB8l1r6RaAVkcX2DWAC5_-Gc2Ha-JsUfbECnmz6ylRfUeXVN4XUIsgkrMpVqxhNH1-dt4wtCPk6LGcqjJfa3I=w203-h152-k-no"
    },
    {
      title: "Smart Thermostat Setup",
      desc: "Integrating modern climate control solutions.",
      img: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWnX6kTobFROB66D5SvWblUF1avPGj0k2XRqqhe3rLlFsqS-gT5I6BQWhR5PQLtJmp2Q5O33dN2LqRHHJPcvwzH8g2NUsVsEPexr6QsbtaR1LFVCp1hXxMn35HKROegSc_2dXCNfQQaW9Tk=w203-h152-k-no"
    },
    {
      title: "Ceiling Cassette Unit",
      desc: "Discreet cooling for high-traffic commercial spaces.",
      img: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkWUBCMLQ_w6KjYdUqNAA5RMqrZVrmeXsKwvtSBaZR019NA-bD-jwRu0sYd3vguXBxqGvGz5ySc2w21aKl5pDwZX7hnMx1gALrqo-v0JpxYpL7Uz61X4TWVA2L6FNu95ao7GpE5z5dsKiI=w203-h270-k-no"
    },
    {
      title: "Outdoor Unit Repair",
      desc: "Fast and reliable fixes for failing compressors.",
      img: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWl4-sIb9kKfjR16ul5lmBbs5f-1JMD4hcoHslR5Q9A3RXJ1u5GNaN9GUCeI2zgH9uQMbvjEnkunrOceB7ECgs5ioFVtnNaXbik9k0ns_jN716IlzYsLEhthZlX0ftMpbq-ICCzxasn4322e=w203-h270-k-no"
    },
    {
      title: "Multi-Split System",
      desc: "Connecting multiple indoor units to a single outdoor condenser.",
      img: multiSplit
    },
    {
      title: "Indoor Air Quality",
      desc: "Installing advanced filtration systems for a healthier home.",
      img: indoorAir
    },
    {
      title: "Window AC Installation",
      desc: "Quick and secure setup for smaller rooms and apartments.",
      img: windowAc
    }
  ];

  return (
    <div className="bg-white py-16 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10 border-l-4 border-[#fc6b16] pl-6 py-2">
          <div>
            <h2 className="text-4xl font-black text-[#194b88] uppercase tracking-tight mb-2">Project Gallery</h2>
            <p className="text-slate-600 text-lg">A look at 10 of our recent installations and services.</p>
          </div>
          <div className="hidden sm:block">
            <div className="bg-blue-50 p-4 rounded-2xl">
              <Camera className="text-[#194b88] w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 auto-rows-[300px] grid-flow-dense">
          {projects.map((proj, i) => {
            // Make some items span multiple rows/columns for an interesting bento grid
            const sizeClass = 
               i === 0 ? "md:col-span-2 md:row-span-2" : 
               i === 1 ? "md:col-span-2 md:row-span-1" : 
               i === 6 ? "md:col-span-2 md:row-span-1" :
               "col-span-1 row-span-1";
            
            return (
              <div key={i} className={`relative group overflow-hidden rounded-3xl bg-slate-200 shadow-sm border border-slate-200 ${sizeClass}`}>
                <img 
                  src={proj.img} 
                  alt={proj.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#194b88]/90 via-[#194b88]/30 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{proj.title}</h3>
                  <p className="text-blue-100 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">{proj.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
