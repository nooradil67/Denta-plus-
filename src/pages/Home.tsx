import { SEOHead } from '../components/SEOHead';
import { openWhatsApp } from '../utils/whatsapp';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, ShieldCheck, Gem, Activity, Smile, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Home() {
  const services = [
    { 
      title: "Braces & Orthodontics", 
      desc: "Straighten your teeth perfectly.", 
      price: "Consultation Free", 
      path: "/braces-in-islamabad",
      icon: <Smile className="w-6 h-6 text-teal-600" />
    },
    { 
      title: "Root Canal Treatment", 
      desc: "Painless decay removal & sealing.", 
      price: "PKR 15k - 25k", 
      path: "/root-canal-treatment-islamabad",
      icon: <Activity className="w-6 h-6 text-teal-600" />
    },
    { 
      title: "Dental Implants", 
      desc: "Permanent tooth replacement.", 
      price: "From PKR 60k", 
      path: "/dental-implants-islamabad",
      icon: <ShieldCheck className="w-6 h-6 text-teal-600" />
    },
    { 
      title: "Teeth Whitening", 
      desc: "Instantly brighter confident smile.", 
      price: "PKR 20k", 
      path: "/teeth-whitening-near-me",
      icon: <Gem className="w-6 h-6 text-teal-600" />
    }
  ];

  const testimonials = [
    { name: "Ahmed K.", text: "Best dentist in G13! Got my root canal done, completely painless. Dr. is very professional.", rating: 5 },
    { name: "Sara M.", text: "Highly recommend for braces. Transparent pricing and amazing results after just 6 months.", rating: 5 },
    { name: "Usman A.", text: "Clean clinic, premium aesthetic, and zero wait time. The WhatsApp booking is super convenient.", rating: 5 },
  ];

  return (
    <>
      <SEOHead 
        title="Denta Plus Oasis | Best Dentist in G13, Islamabad"
        description="Top-rated dental clinic in Islamabad (G13/3). We specialize in braces, painless root canals, implants, and teeth whitening. Book via WhatsApp easily."
        url="https://app.url"
        faqs={[
          {
            "question": "Where is Denta Plus Oasis located?",
            "answer": "We are located at West View Arcade, G13/3, Islamabad."
          },
          {
            "question": "How can I book an appointment?",
            "answer": "You can book instantly via WhatsApp by clicking our Book Appointment button."
          }
        ]}
      />

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 overflow-hidden bg-slate-50">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-200 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-[55%] space-y-8"
            >
              <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full text-teal-700 text-xs font-bold uppercase tracking-wider mb-6">
                 <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                 Accepting New Patients in Islamabad
              </div>
              
              <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
                Your Perfect Smile, <br />
                <span className="text-teal-600 block mt-2">Zero Pain Guaranteed.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed mb-8">
                Islamabad's premium dental clinic specializing in pain-free root canals, braces, and implants. Rated 5.0★ on Google.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2 items-center">
                <button
                  onClick={() => openWhatsApp()}
                  className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center w-full sm:w-auto"
                >
                  Book Appointment
                </button>
                <div className="flex flex-col items-center sm:items-start ml-2 hidden sm:flex">
                  <div className="flex gap-1 text-yellow-400 mb-1 text-sm">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  </div>
                  <span className="text-xs text-slate-500 font-medium tracking-tight uppercase">5.0 Rating • 200+ Reviews</span>
                </div>
              </div>
            </motion.div>

            <div className="w-full lg:w-[45%] relative">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                 className="relative"
               >
                 <img 
                   src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" 
                   alt="Modern Dental Clinic" 
                   className="rounded-3xl w-full h-[500px] object-cover shadow-xl border border-slate-200"
                 />
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Stats Bar */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white py-10 border-y border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100 text-center">
            <div>
              <div className="text-3xl font-extrabold text-teal-600 mb-1">5,000+</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Patients Treated</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-teal-600 mb-1">10+</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-teal-600 mb-1">Top 3</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Clinic in G-13</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-teal-600 mb-1">0%</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Hidden Fees</div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Price Transparency & Services Section */}
      <section id="services" className="py-24 bg-slate-50 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-4">Our Treatments</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Premium Care. Transparent Pricing.</h3>
            <p className="text-lg text-slate-600">No hidden costs. Know what you're paying before you sit in the chair. Check our most popular high-ticket treatments below.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all group flex flex-col h-full">
                <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-4 text-teal-600">
                  {svc.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{svc.title}</h4>
                <p className="text-slate-500 mb-6 flex-grow text-sm leading-relaxed">{svc.desc}</p>
                <div className="pt-4 border-t border-slate-50 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">Starting</span>
                    <span className="font-bold text-teal-700 text-sm">{svc.price}</span>
                  </div>
                </div>
                <Link to={svc.path} className="flex items-center text-sm font-bold text-slate-700 hover:text-teal-600 group/link">
                  View Details
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <button onClick={() => openWhatsApp('General Inquiry')} className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-slate-800 transition-colors">
               Inquire full price list on WhatsApp
             </button>
          </div>
        </motion.div>
      </section>

      {/* Before / After Gallery (CSS styled for MVP) */}
      <section className="py-24 bg-white overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
           <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Real Results. Real Smiles.</h2>
            <p className="text-lg text-slate-600">Swipe through our recent braces and whitening transformations.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             {/* Transformation Card 1 */}
             <div className="group relative rounded-3xl overflow-hidden bg-slate-100 aspect-video shadow-md">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 bg-[url('https://images.unsplash.com/photo-1590680426917-a006ef89ab10?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center border-r-[3px] border-white" />
                  <div className="w-1/2 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center" />
                </div>
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Before</div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">After (Braces + Whitening)</div>
             </div>

             {/* Transformation Card 2 */}
             <div className="group relative rounded-3xl overflow-hidden bg-slate-100 aspect-video shadow-md">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 bg-[url('https://images.unsplash.com/photo-1555239105-0210e75a6c0c?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center border-r-[3px] border-white" />
                  <div className="w-1/2 bg-[url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center" />
                </div>
                <div className="absolute top-4 left-4 bg-black/60 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Before</div>
                <div className="absolute top-4 right-4 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">After (Veneers)</div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-slate-900 text-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                 <h2 className="text-4xl font-extrabold mb-4 tracking-tight">Don't just take our word for it.</h2>
                 <p className="text-slate-400 text-lg">Join hundreds of happy patients in Islamabad who trust Denta Plus Oasis with their smile.</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">
                 <div className="text-4xl font-bold text-white">4.8</div>
                 <div>
                    <div className="flex text-yellow-500 mb-1">
                      {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <div className="text-sm font-medium text-slate-400">Based on Google Reviews</div>
                 </div>
              </div>
           </div>

           <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, idx) => (
                <div key={idx} className="bg-slate-800 rounded-3xl p-8 border border-white/5">
                   <div className="flex text-yellow-500 mb-6">
                      {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                   </div>
                   <p className="text-slate-300 text-lg mb-8 italic">"{t.text}"</p>
                   <div className="font-bold text-white">{t.name}</div>
                   <div className="text-sm text-slate-500">Verified Patient</div>
                </div>
              ))}
           </div>
        </motion.div>
      </section>

      {/* Emergency CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-rose-50 py-16 border-y border-rose-100"
      >
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-rose-900 mb-4">Dental Emergency in Islamabad?</h2>
            <p className="text-rose-700 mb-8 text-lg">Severe toothache, broken tooth, or swelling? We offer priority immediate bookings for emergencies.</p>
            <button 
              onClick={() => openWhatsApp('Emergency')}
              className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-rose-600/20 hover:scale-105 transition-all"
            >
              Contact Emergency Doctor Now
            </button>
         </div>
      </motion.section>

      {/* Maps & No-Show Reduction (Info) */}
      <section className="py-24 bg-white relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
           <div className="grid lg:grid-cols-2 gap-16 items-center">
             
             {/* Content */}
             <div>
                <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Find Us in G-13, Islamabad</h2>
                <p className="text-lg text-slate-600 mb-8">
                  Conveniently located at West View Arcade. We offer a seamless booking experience. Once booked, our automated system sends you a confirmation, map pin, and a reminder to ensure you never miss your slot.
                </p>

                <div className="space-y-6">
                   <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 flex-shrink-0">
                         <MapPin />
                      </div>
                      <div>
                         <div className="font-bold text-slate-900 text-lg">Location</div>
                         <div className="text-slate-600">West View Arcade, G13/3, Islamabad</div>
                         <div className="text-slate-600 text-sm mt-1">Free parking available.</div>
                      </div>
                   </div>
                   <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 flex-shrink-0">
                         <Clock />
                      </div>
                      <div>
                         <div className="font-bold text-slate-900 text-lg">Opening Hours</div>
                         <div className="text-slate-600">Monday - Saturday: 9:00 AM - 9:00 PM</div>
                         <div className="text-slate-600 text-sm mt-1">Sunday: Emergency Appointments Only</div>
                      </div>
                   </div>
                </div>

                <div className="mt-10">
                   <a 
                     href="https://maps.google.com/?q=West+View+Arcade,G13/3,Islamabad" 
                     target="_blank" 
                     rel="noreferrer"
                     className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                   >
                     Get Directions on Google Maps <ArrowRight size={18} />
                   </a>
                </div>
             </div>

             <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm h-[500px] flex flex-col">
                <div className="h-64 bg-slate-200 relative grayscale contrast-125 flex-1">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13280.95724584218!2d72.9566!3d33.6450!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM4JzQyLjAiTiA3MsKwNTcnMjMuOCJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy"
                    title="Denta Plus Oasis Map"
                  ></iframe>
                </div>
             </div>

           </div>
        </motion.div>
      </section>

    </>
  );
}
