import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What areas do you service?",
      answer: "We primarily service Vreed en Hoop and surrounding areas in Guyana. Contact us if you are unsure if we cover your specific location."
    },
    {
      question: "Do you offer warranties on your air conditioning units?",
      answer: "Yes, we offer up to a 3-year extended compressor warranty on selected models when installed by our professional team."
    },
    {
      question: "How often should I service my AC unit?",
      answer: "We recommend servicing your residential AC unit at least once every 6 months to ensure optimal performance and longevity. Commercial units may require more frequent servicing depending on usage."
    },
    {
      question: "Do you sell replacement parts?",
      answer: "Yes, we keep a large inventory of 100% in-stock parts for most major brands, allowing us to perform quick repairs."
    },
    {
      question: "What brands of AC units do you carry?",
      answer: "We carry top premium brands including TCL, Westpoint, Milexus, and more, offering a wide range of sizes and capacities."
    }
  ];

  return (
    <div className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-slate-600">Everything you need to know about our services and products.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl border transition-colors ${openIndex === index ? 'border-[#194b88]' : 'border-slate-200'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left focus:outline-none"
              >
                <span className={`text-lg font-semibold ${openIndex === index ? 'text-[#194b88]' : 'text-slate-900'}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-[#194b88]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-400" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
