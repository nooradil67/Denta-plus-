import { SEOHead } from '../components/SEOHead';
import { openWhatsApp } from '../utils/whatsapp';
import { CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export interface ServiceData {
  title: string;
  seoTitle: string;
  seoDescription: string;
  url: string;
  slug: string;
  heroImg: string;
  problem: string;
  solution: string;
  procedure: string[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
  priceEst?: string;
}

export function ServicePage({ data }: { data: ServiceData }) {
  return (
    <>
      <SEOHead 
        title={data.seoTitle}
        description={data.seoDescription}
        url={data.url}
        faqs={data.faqs}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-white -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2 space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full text-teal-700 text-xs font-bold uppercase tracking-wider mb-6">
                 <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                 Premium Dental Care
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
                {data.title} <br/><span className="text-teal-600">in Islamabad</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed mb-6">
                {data.problem} We offer pain-free, advanced {data.title.toLowerCase()} tailored to your smile.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => openWhatsApp(data.title)}
                  className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                >
                  Book Free Consultation <ChevronRight size={20} />
                </button>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" className="w-full h-full object-cover"/>
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <div className="text-slate-600 font-medium">5.0 from 200+ patients</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-1/2"
            >
               <div className="relative border border-slate-200 rounded-3xl overflow-hidden shadow-xl">
                 <img 
                   src={data.heroImg} 
                   alt={data.title} 
                   className="w-full h-[400px] object-cover"
                 />
                 {data.priceEst && (
                   <div className="absolute bottom-6 left-6 bg-white p-4 rounded-xl shadow-lg border border-slate-100 flex items-center gap-3">
                     <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center text-teal-600 font-bold">
                       PKR
                     </div>
                     <div>
                       <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Starting From</div>
                       <div className="text-xl font-bold text-slate-900">{data.priceEst}</div>
                     </div>
                   </div>
                 )}
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content: Problem & Solution */}
      <section className="py-20 bg-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Why You Need {data.title}</h2>
            <p className="text-lg text-slate-600">{data.solution}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">The Procedure</h3>
              <ul className="space-y-4">
                {data.procedure.map((step, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <span className="text-slate-700 pt-1">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-teal-900 rounded-3xl p-8 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-teal-800 rounded-full blur-3xl opacity-50" />
               <h3 className="text-2xl font-bold mb-6 relative z-10">Key Benefits</h3>
               <ul className="space-y-4 relative z-10">
                {data.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-teal-400 flex-shrink-0 mt-0.5" />
                    <span className="text-teal-50">{benefit}</span>
                  </li>
                ))}
               </ul>
               <div className="mt-8 relative z-10">
                 <button 
                   onClick={() => openWhatsApp(data.title)}
                   className="w-full bg-white text-teal-900 py-3 rounded-lg font-bold hover:bg-slate-100 transition-colors"
                 >
                   Discuss Details on WhatsApp
                 </button>
               </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {data.faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-3">{faq.question}</h3>
                <p className="text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Final CTA Strip */}
      <section className="bg-teal-600 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Don't Delay Your Dental Health</h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Book your {data.title.toLowerCase()} appointment today at Denta Plus Oasis, G13/3 Islamabad. Fast, painless, and affordable.
          </p>
          <button 
             onClick={() => openWhatsApp(data.title)}
             className="bg-white text-teal-700 px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-transform"
          >
            Book Appointment on WhatsApp
          </button>
        </motion.div>
      </section>
    </>
  );
}
