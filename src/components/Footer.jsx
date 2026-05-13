import { Link } from 'react-router-dom';
import { Calendar, Mail, Phone, MapPin, MessageCircle, Send, Camera, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-black text-white tracking-tighter">
              EvantsMe
            </span>
          </Link>
          <p className="text-slate-400 leading-relaxed">
            Crafting unforgettable experiences and managing every detail so you can enjoy your most precious moments.
          </p>
          <div className="flex gap-4">
            {[MessageCircle, Send, Camera, Globe].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'Events', 'Services', 'Planning Tools', 'About'].map((link) => (
              <li key={link}>
                <Link to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`} className="hover:text-primary-400 transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Services</h4>
          <ul className="space-y-4">
            {['Wedding Planning', 'Corporate Events', 'Social Gatherings', 'Virtual Events', 'Consultation'].map((service) => (
              <li key={service}>
                <a href="#" className="hover:text-primary-400 transition-colors">{service}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={20} className="text-primary-500 shrink-0" />
              <span>123 Event St, Celebration City, NY 10001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-primary-500 shrink-0" />
              <span>+1 (555) 000-0000</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-primary-500 shrink-0" />
              <span>hello@evantsme.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <p>© 2026 EvantsMe. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
