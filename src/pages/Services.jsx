import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Camera, 
  Utensils, 
  Music, 
  Flower2, 
  MapPin, 
  Star, 
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
  Search,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../utils/cn';
import { SERVICES } from '../utils/mockData';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Catering', 'Photography', 'Music', 'Decoration', 'Venues'];

  const filteredServices = selectedCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80" 
            alt="Hero" 
            className="w-full h-full object-cover"
           />
        </div>
        <div className="relative z-10 text-center px-6">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-black uppercase tracking-[0.3em] mb-8"
           >
             <Sparkles size={14} className="text-accent-400" />
             Premium Event Services
           </motion.div>
           <motion.h1 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter"
           >
             Elevate Your <span className="text-primary-500">Event.</span>
           </motion.h1>
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="max-w-2xl mx-auto relative"
           >
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" size={24} />
              <input 
                type="text" 
                placeholder="Search for any service..."
                className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] py-8 pl-16 pr-8 text-white text-xl outline-none focus:bg-white/20 transition-all placeholder:text-white/30"
              />
           </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all duration-300 border-2",
                selectedCategory === cat
                  ? "bg-slate-900 border-slate-900 text-white shadow-xl scale-105"
                  : "bg-white border-slate-100 text-slate-400 hover:border-slate-300 hover:text-slate-600"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group flex flex-col bg-white rounded-[3rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
              >
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                    {service.category}
                  </div>
                  <div className="absolute bottom-6 right-6 bg-primary-600 text-white px-5 py-2 rounded-2xl font-black shadow-lg shadow-primary-500/30">
                    {service.price}
                  </div>
                </div>

                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-amber-500 mb-4">
                    <Star size={16} fill="currentColor" />
                    <span className="font-black text-sm">{service.rating}</span>
                    <span className="text-slate-400 font-medium">({service.reviews} reviews)</span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-primary-600 transition-colors">
                    {service.name}
                  </h3>
                  
                  <p className="text-slate-500 mb-8 font-medium line-clamp-2">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-10 flex-grow">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-slate-600 text-sm font-bold">
                        <CheckCircle2 size={16} className="text-primary-500" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link 
                    to={`/services/${service.id}`}
                    className="w-full bg-slate-50 text-slate-900 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-slate-900 hover:text-white transition-all duration-300"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Benefits Section */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-slate-100 pt-24">
          <div className="text-center group">
            <div className="w-20 h-20 bg-primary-50 rounded-[2rem] flex items-center justify-center text-primary-600 mx-auto mb-8 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
              <ShieldCheck size={32} />
            </div>
            <h4 className="text-xl font-black mb-4">Verified Vendors</h4>
            <p className="text-slate-500 font-medium">All our partners undergo a rigorous vetting process to ensure quality and reliability.</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-accent-50 rounded-[2rem] flex items-center justify-center text-accent-600 mx-auto mb-8 group-hover:scale-110 group-hover:bg-accent-600 group-hover:text-white transition-all duration-500">
              <Clock size={32} />
            </div>
            <h4 className="text-xl font-black mb-4">Instant Booking</h4>
            <p className="text-slate-500 font-medium">Book your essential services in minutes with our streamlined checkout and secure payments.</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-green-50 rounded-[2rem] flex items-center justify-center text-green-600 mx-auto mb-8 group-hover:scale-110 group-hover:bg-green-600 group-hover:text-white transition-all duration-500">
              <Utensils size={32} />
            </div>
            <h4 className="text-xl font-black mb-4">Custom Packages</h4>
            <p className="text-slate-500 font-medium">Get personalized quotes and tailor-made service packages that fit your specific needs.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
            Ready to make your <br />
            <span className="text-primary-500">event iconic?</span>
          </h2>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            Join thousands of event planners who trust EvantsMe for their premium service needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="button-primary !py-6 !px-12 text-lg">Browse All Services</button>
            <button className="px-12 py-6 rounded-[1.5rem] border-2 border-white/20 text-white font-black uppercase tracking-widest text-sm hover:bg-white hover:text-slate-900 transition-all">
              Become a Vendor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
