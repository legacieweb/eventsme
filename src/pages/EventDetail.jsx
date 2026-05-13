import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Star, ArrowLeft, Share2, Heart, Ticket, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { cn } from '../utils/cn';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { bookEvent, user, favorites, toggleFavorite, localEvents } = useAuth();
  const [isBooked, setIsBooked] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  
  const event = localEvents.find(e => e.id === parseInt(id));

  const isFavorite = favorites.includes(parseInt(id));

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: `Check out this event: ${event.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 2000);
    }
  };

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold mb-4">Event not found</h2>
        <Link to="/events" className="button-primary">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px]">
        <img 
          src={event.image} 
          alt={event.title}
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
              <Link to="/events" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
                <ArrowLeft size={20} /> Back to Events
              </Link>
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-1 rounded-full bg-primary-600 text-white text-sm font-bold uppercase tracking-wider">
                  {event.category}
                </span>
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-medium">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  {event.rating}
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {event.title}
              </h1>
              <div className="flex flex-wrap gap-6 text-white/90">
                <div className="flex items-center gap-2">
                  <Calendar size={20} className="text-primary-400" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-primary-400" />
                  <span>{event.location}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6">About this event</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Experience the magic of {event.title} in the heart of {event.location}. This event brings together enthusiasts and experts for an unforgettable day of inspiration and celebration.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-slate-50 p-6 rounded-3xl">
                  <Users size={32} className="text-primary-600 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Networking</h4>
                  <p className="text-slate-500">Connect with {event.attendees.toLocaleString()}+ like-minded individuals during the event.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-3xl">
                  <Ticket size={32} className="text-primary-600 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Premium Access</h4>
                  <p className="text-slate-500">All-inclusive access to all sessions, workshops, and exclusive networking areas.</p>
                </div>
              </div>
            </section>

            <section>
               <h2 className="text-3xl font-bold mb-6">Venue Location</h2>
               <div className="aspect-video bg-slate-100 rounded-[2rem] overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium">
                     Map Placeholder
                  </div>
               </div>
               <p className="mt-4 text-slate-500 flex items-center gap-2">
                  <MapPin size={18} /> {event.location}
               </p>
            </section>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="mb-8">
                <span className="text-slate-500 block mb-1">Ticket Price</span>
                <span className="text-4xl font-bold text-slate-900">{event.price}</span>
              </div>
              
              <div className="space-y-4">
                {isBooked ? (
                  <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center">
                    <CheckCircle className="mx-auto text-green-600 mb-2" size={32} />
                    <h4 className="font-bold text-green-900">Ticket Booked!</h4>
                    <p className="text-sm text-green-700 mb-4">View details in your dashboard</p>
                    <Link to="/dashboard" className="text-primary-600 font-bold hover:underline">Go to Dashboard</Link>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      if (!user) {
                        navigate('/login', { state: { from: { pathname: `/events/${id}` } } });
                        return;
                      }
                      const res = bookEvent(event);
                      if (res.success) setIsBooked(true);
                    }}
                    className="button-primary w-full py-4 text-lg flex items-center justify-center gap-2"
                  >
                    <Ticket size={20} /> Get Tickets
                  </button>
                )}
                <div className="flex gap-4">
                  <button 
                    onClick={() => toggleFavorite(event.id)}
                    className={cn(
                      "flex-1 py-4 px-6 rounded-2xl border font-bold flex items-center justify-center gap-2 transition-all",
                      isFavorite 
                        ? "bg-red-50 border-red-100 text-red-600" 
                        : "border-slate-200 hover:bg-slate-50"
                    )}
                  >
                    <Heart size={20} className={isFavorite ? "fill-red-600" : ""} /> {isFavorite ? 'Saved' : 'Save'}
                  </button>
                  <button 
                    onClick={handleShare}
                    className="flex-1 py-4 px-6 rounded-2xl border border-slate-200 font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
                  >
                    <Share2 size={20} /> Share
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

              <div className="mt-8 pt-8 border-t border-slate-50 text-sm text-slate-500">
                <p className="mb-2">✓ Instant Confirmation</p>
                <p>✓ Secure Payment System</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
