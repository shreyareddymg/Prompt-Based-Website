
import React from 'react';
import { useAppContext } from '../context/AppContext';

const FAQ: React.FC = () => {
  const { faqs } = useAppContext();
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-slate-900 text-center mb-4">Frequently Asked Questions</h1>
        <p className="text-slate-500 text-center mb-16 text-lg">Everything you need to know about Uttsava.</p>
        
        <div className="space-y-8">
          {faqs.map(faq => (
            <div key={faq.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-4">{faq.question}</h3>
              <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
