import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Calendar, MapPin, Users, Star } from 'lucide-react';
import { CATEGORIES } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const Events = () => {
  const { localEvents } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = localEvents.filter(event => {
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Discover Events</h1>
          <p className="text-slate-600">Explore the most exciting events happening around the world.</p>
        </header>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by title or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all shadow-sm"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-6 py-4 rounded-2xl font-medium transition-all whitespace-nowrap border shadow-sm",
                  selectedCategory === category
                    ? "bg-primary-600 border-primary-600 text-white shadow-primary-500/20"
                    : "bg-white border-slate-200 text-slate-600 hover:border-primary-300"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Event Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-primary-600">
                      {event.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                     <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-900/50 backdrop-blur-md text-white text-sm font-medium">
                        <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        {event.rating}
                     </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary-600 transition-colors">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-slate-500">
                      <Calendar size={18} className="text-primary-500" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500">
                      <MapPin size={18} className="text-primary-500" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500">
                      <Users size={18} className="text-primary-500" />
                      <span className="text-sm">{event.attendees.toLocaleString()} Attendees</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <div>
                      <span className="text-xs text-slate-400 block mb-1">Starting from</span>
                      <span className="text-xl font-bold text-slate-900">{event.price}</span>
                    </div>
                    <Link to={`/events/${event.id}`} className="button-primary !py-2.5 !px-6 text-sm">
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
               <Search size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No events found</h3>
            <p className="text-slate-500">Try adjusting your search or filter to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
