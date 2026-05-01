import { Link, Outlet, useLocation } from 'react-router-dom';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { openWhatsApp } from '../utils/whatsapp';
import { Phone, MapPin, Clock, Menu, X, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import clsx from 'clsx';

export function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Braces', path: '/braces-in-islamabad' },
    { name: 'Root Canal', path: '/root-canal-treatment-islamabad' },
    { name: 'Implants', path: '/dental-implants-islamabad' },
    { name: 'Whitening', path: '/teeth-whitening-near-me' },
  ];

  return (
    <div className="min-h-screen font-sans bg-white selection:bg-teal-100 selection:text-teal-900 flex flex-col">
      {/* Top Banner */}
      <div className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] uppercase tracking-widest font-semibold py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a href="tel:+923158229738" className="flex items-center hover:text-teal-400 transition-colors">
              <Phone size={14} className="mr-2 text-teal-400" />
              +92 315 8229738
            </a>
            <div className="flex items-center">
              <Clock size={14} className="mr-2 text-teal-400" />
              Mon-Sat: 9:00 AM - 9:00 PM
            </div>
          </div>
          <div className="flex items-center">
            <MapPin size={14} className="mr-2 text-teal-400" />
            West View Arcade, G13/3, Islamabad
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={clsx(
          "sticky top-0 z-40 transition-all duration-300 w-full",
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-white py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M12,2A7,7,0,0,0,5,9c0,5.25,7,13,7,13s7-7.75,7-13A7,7,0,0,0,12,2Zm0,9.5a2.5,2.5,0,1,1,2.5-2.5A2.5,2.5,0,0,1,12,11.5Z"/></svg>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-slate-800 leading-none">Denta Plus Oasis</span>
              <span className="text-[10px] uppercase tracking-widest text-teal-600 font-semibold mt-1">G-13/3 Islamabad</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx(
                  "text-sm font-medium transition-colors hover:text-teal-600",
                  location.pathname === link.path ? "text-teal-600" : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <button
              onClick={() => openWhatsApp()}
              className="bg-[#25D366] text-white px-6 py-2.5 rounded-full font-bold text-sm hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.474.875 3.129 1.338 4.815 1.339h.005c5.344 0 9.694-4.35 9.696-9.693 0-2.589-1.008-5.023-2.841-6.855-1.831-1.833-4.264-2.842-6.853-2.842-5.345 0-9.694 4.35-9.697 9.694-.001 1.761.477 3.481 1.385 4.975l-1.011 3.7 3.791-.994c1.233.183 1.22.183 1.22.183z"/></svg>
              Book in 30s
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 pt-24 bg-white px-4">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-xl text-slate-900 font-medium"
              >
                {link.name}
                <ChevronRight size={18} className="text-slate-400" />
              </Link>
            ))}
            <button
              onClick={() => openWhatsApp()}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white p-4 rounded-xl font-medium mt-4 flex justify-center items-center gap-2 shadow-lg shadow-teal-600/20"
            >
              Book Appointment on WhatsApp
            </button>
            <a
              href="tel:+923158229738"
              className="w-full bg-slate-100 text-slate-800 p-4 rounded-xl font-medium mt-3 flex justify-center items-center gap-2 border border-slate-200"
            >
              <Phone size={18} className="text-slate-600" />
              Call Now: +92 315 8229738
            </a>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12,2A7,7,0,0,0,5,9c0,5.25,7,13,7,13s7-7.75,7-13A7,7,0,0,0,12,2Zm0,9.5a2.5,2.5,0,1,1,2.5-2.5A2.5,2.5,0,0,1,12,11.5Z"/></svg>
                </div>
                <span className="text-xl font-bold text-white tracking-tight">Denta Plus Oasis</span>
              </Link>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                Islamabad's premium dental clinic. We combine advanced technology with a gentle touch to create your perfect smile.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">5.0</div>
                <div>
                  <div className="text-white font-medium">Google Reviews</div>
                  <div className="text-yellow-400 text-xs">★★★★★ 200+ Reviews</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Our Services</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/braces-in-islamabad" className="hover:text-teal-400 transition-colors">Braces & Aligners</Link></li>
                <li><Link to="/dental-implants-islamabad" className="hover:text-teal-400 transition-colors">Dental Implants</Link></li>
                <li><Link to="/root-canal-treatment-islamabad" className="hover:text-teal-400 transition-colors">Root Canal Treatment</Link></li>
                <li><Link to="/teeth-whitening-near-me" className="hover:text-teal-400 transition-colors">Teeth Whitening</Link></li>
                <li><Link to="/scaling-polishing-islamabad" className="hover:text-teal-400 transition-colors">Scaling & Polishing</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start">
                  <MapPin size={18} className="mr-3 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span>West View Arcade, G13/3<br />Islamabad</span>
                </li>
                <li className="flex items-center">
                  <Phone size={18} className="mr-3 text-teal-400" />
                  <a href="tel:+923158229738" className="hover:text-teal-400 transition-colors">+92 315 8229738</a>
                </li>
                <li className="flex items-start">
                  <Clock size={18} className="mr-3 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span>Mon-Sat: 9am - 9pm<br/>Sunday: Emergency Only</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Emergency Appointments</h3>
              <p className="text-sm text-slate-400 mb-4">
                Experiencing severe tooth pain? Don't wait. We offer priority emergency treatment.
              </p>
              <button 
                onClick={() => openWhatsApp('Emergency')}
                className="w-full bg-rose-600 hover:bg-rose-500 text-white px-4 py-3 rounded-lg font-medium text-sm transition-colors text-center"
              >
                Emergency WhatsApp Booking
              </button>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
             &copy; {new Date().getFullYear()} Denta Plus Oasis. All rights reserved. | Best Dentist in G-13 Islamabad
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
