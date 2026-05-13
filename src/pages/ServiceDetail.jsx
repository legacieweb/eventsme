import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowLeft, Share2, Heart, CheckCircle, ShieldCheck, Clock, MapPin, Calendar } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../utils/cn';
import { SERVICES } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { bookService, user, favorites, toggleFavorite } = useAuth();
  const [showShareToast, setShowShareToast] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  
  const service = SERVICES.find(s => s.id === parseInt(id));
  const isSaved = favorites.some(fav => 
    (typeof fav === 'object' ? fav.id === service?.id && fav.type === 'service' : false)
  );

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: service.name,
        text: `Check out this service: ${service.name}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 2000);
    }
  };

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold mb-4">Service not found</h2>
        <Link to="/services" className="button-primary">Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px]">
        <img 
          src={service.image} 
          alt={service.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link to="/services" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
                <ArrowLeft size={20} /> Back to Services
              </Link>
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-1 rounded-full bg-primary-600 text-white text-sm font-bold uppercase tracking-wider">
                  {service.category}
                </span>
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-medium">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  {service.rating} ({service.reviews} reviews)
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">
                {service.name}
              </h1>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <section className="mb-12">
              <h2 className="text-3xl font-black mb-6 tracking-tight">About this service</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8 font-medium">
                {service.description}
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-slate-50 p-6 rounded-[2rem]">
                  <ShieldCheck size={32} className="text-primary-600 mb-4" />
                  <h4 className="font-black text-lg mb-2">Verified</h4>
                  <p className="text-slate-500 text-sm font-medium">Top-rated professional service.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-[2rem]">
                  <Clock size={32} className="text-primary-600 mb-4" />
                  <h4 className="font-black text-lg mb-2">Flexible</h4>
                  <p className="text-slate-500 text-sm font-medium">Tailored to your schedule.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-[2rem]">
                  <CheckCircle size={32} className="text-primary-600 mb-4" />
                  <h4 className="font-black text-lg mb-2">Quality</h4>
                  <p className="text-slate-500 text-sm font-medium">Guaranteed excellence.</p>
                </div>
              </div>

              <h3 className="text-2xl font-black mb-6 tracking-tight">What's Included</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
                    <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                      <CheckCircle size={20} />
                    </div>
                    <span className="font-bold text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 p-8 rounded-[3rem] bg-white border border-slate-100 shadow-2xl shadow-slate-200/50">
              <div className="mb-8">
                <span className="text-slate-500 font-bold block mb-1 uppercase tracking-widest text-xs">Starting from</span>
                <span className="text-4xl font-black text-slate-900">{service.price}</span>
              </div>
              
              <div className="space-y-4">
                {isBooked ? (
                  <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center">
                    <CheckCircle className="mx-auto text-green-600 mb-2" size={32} />
                    <h4 className="font-bold text-green-900">Service Booked!</h4>
                    <p className="text-sm text-green-700 mb-4">Check your dashboard for details</p>
                    <Link to="/dashboard" className="text-primary-600 font-bold hover:underline">Go to Dashboard</Link>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      if (!user) {
                        navigate('/login', { state: { from: { pathname: `/services/${id}` } } });
                        return;
                      }
                      const res = bookService(service);
                      if (res.success) setIsBooked(true);
                    }}
                    className="w-full bg-slate-900 text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-sm hover:bg-primary-600 transition-all duration-300"
                  >
                    Book Service Now
                  </button>
                )}
                
                <div className="flex gap-4">
                  <button 
                    onClick={() => toggleFavorite(service.id, 'service')}
                    className={cn(
                      "flex-1 py-4 px-6 rounded-[1.5rem] border-2 font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all",
                      isSaved 
                        ? "bg-red-50 border-red-100 text-red-600" 
                        : "border-slate-100 hover:border-slate-200 text-slate-600"
                    )}
                  >
                    <Heart size={16} className={isSaved ? "fill-red-600" : ""} /> {isSaved ? 'Saved' : 'Save'}
                  </button>
                  <button 
                    onClick={handleShare}
                    className="flex-1 py-4 px-6 rounded-[1.5rem] border-2 border-slate-100 font-black uppercase tracking-widest text-[10px] text-slate-600 flex items-center justify-center gap-2 hover:border-slate-200 transition-colors"
                  >
                    <Share2 size={16} /> Share
                  </button>
                </div>
              </div>

              {showShareToast && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 rounded-xl bg-slate-900 text-white text-xs font-bold text-center"
                >
                  Link copied to clipboard!
                </motion.div>
              )}

              <div className="mt-8 pt-8 border-t border-slate-50">
                <h4 className="font-black text-sm uppercase tracking-widest mb-4">Vendor Info</h4>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl overflow-hidden">
                    <img src="https://i.pravatar.cc/150?u=vendor" alt="Vendor" />
                  </div>
                  <div>
                    <p className="font-black text-slate-900 text-sm">Elite Events Co.</p>
                    <p className="text-slate-500 text-xs font-bold flex items-center gap-1">
                      <MapPin size={12} /> New York, NY
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
