import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, Calendar, MapPin, Zap, CheckCircle, Sparkles, ShieldCheck, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary-100/40 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-accent-100/30 rounded-full blur-[120px] animate-pulse delay-700" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.15]" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-black uppercase tracking-[0.3em] mb-10 shadow-xl shadow-slate-200"
            >
              <Sparkles size={14} className="text-accent-400" />
              <span>Next-Gen Event Planning</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter text-slate-900">
              Events <br />
              <span className="text-primary-600">Reimagined.</span>
            </h1>
            
            <p className="text-xl text-slate-500 mb-12 max-w-lg leading-relaxed font-medium">
              Create legendary experiences with professional tools and premium services. We turn your vision into an iconic reality.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <Link to="/events" className="button-primary !px-10 !py-6 text-lg flex items-center gap-3 group">
                Find Events 
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="px-10 py-6 rounded-[1.5rem] border-2 border-slate-100 font-black uppercase tracking-widest text-sm text-slate-900 hover:bg-slate-50 transition-all flex items-center gap-3">
                Our Services
              </Link>
            </div>
            
            <div className="mt-20 flex items-center gap-12">
              <div className="group cursor-default">
                <div className="text-4xl font-black text-slate-900 group-hover:text-primary-600 transition-colors">1.2k+</div>
                <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Events Hosted</div>
              </div>
              <div className="w-px h-12 bg-slate-100" />
              <div className="group cursor-default">
                <div className="text-4xl font-black text-slate-900 group-hover:text-accent-600 transition-colors">98%</div>
                <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Success Rate</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] transform hover:scale-[1.02] transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Event" 
                className="w-full h-auto object-cover aspect-[4/5] lg:aspect-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>

            {/* Floating Interaction Cards */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200 z-20 flex items-center gap-5 border border-slate-50"
            >
              <div className="bg-green-50 p-4 rounded-2xl text-green-600">
                <CheckCircle size={32} />
              </div>
              <div>
                <div className="font-black text-slate-900 text-xl">Payment Secure</div>
                <div className="text-slate-400 text-sm font-bold">Booking confirmed instantly</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-10 -right-10 bg-white p-6 rounded-[2rem] shadow-2xl shadow-slate-200 z-20 flex items-center gap-4 border border-slate-50"
            >
              <div className="flex -space-x-3">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                   </div>
                 ))}
              </div>
              <div className="text-sm font-black text-slate-900">+45 Attending</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services/Features Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <div className="text-primary-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4">Core Ecosystem</div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Everything you need to <span className="text-primary-600">execute.</span></h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 font-black text-sm uppercase tracking-widest text-slate-900 hover:text-primary-600 transition-colors">
              View All Features <ArrowRight size={20} />
            </Link>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {[
              { icon: Zap, title: "Pro Planning Tools", desc: "Interactive budget trackers, guest lists, and task managers at your fingertips.", color: "text-amber-600", bg: "bg-amber-50" },
              { icon: ShieldCheck, title: "Verified Vendors", desc: "Direct access to top-tier catering, photography, and music professionals.", color: "text-blue-600", bg: "bg-blue-50" },
              { icon: MapPin, title: "Premium Venues", desc: "Discover exclusive locations from rooftop ballrooms to hidden garden gems.", color: "text-purple-600", bg: "bg-purple-50" },
              { icon: Heart, title: "Personalized Feed", desc: "Get recommendations based on your style, favorites, and past experiences.", color: "text-red-600", bg: "bg-red-50" },
              { icon: Users, title: "Seamless Invites", desc: "Manage RSVPs and communicate with guests through our unified dashboard.", color: "text-green-600", bg: "bg-green-50" },
              { icon: Calendar, title: "Live Management", desc: "Real-time updates and scheduling to keep your event on track perfectly.", color: "text-primary-600", bg: "bg-primary-50" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="group p-10 rounded-[3rem] border border-slate-50 hover:border-primary-100 hover:bg-white hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110", feature.bg, feature.color)}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-900">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Visual Quote Section */}
      <section className="py-32 px-6 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-20 grayscale" />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
           <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
           >
             <Star className="text-accent-400 mx-auto mb-12" size={48} fill="currentColor" />
             <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-12 leading-[1.1]">
               "Planning an event used to be a nightmare. EvantsMe turned it into a creative <span className="text-primary-500">masterpiece.</span>"
             </h2>
             <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full border-2 border-primary-500 p-1 mb-4">
                   <img src="https://i.pravatar.cc/150?u=sarah" alt="Sarah" className="w-full h-full rounded-full" />
                </div>
                <div className="font-black text-xl">Sarah Jenkins</div>
                <div className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] mt-1">Founder, Creative Minds</div>
             </div>
           </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto relative">
           <div className="absolute inset-0 bg-primary-600 rounded-[4rem] rotate-1 scale-[1.02] opacity-5" />
           <div className="bg-white border-4 border-slate-900 rounded-[4rem] p-12 md:p-32 text-center relative z-10 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.1)]">
              <h2 className="text-5xl md:text-8xl font-black text-slate-900 mb-10 tracking-tighter">
                 Start your <br />
                 <span className="text-primary-600">story now.</span>
              </h2>
              <p className="text-xl text-slate-500 mb-16 max-w-2xl mx-auto font-medium">
                 Join over 10,000 organizers who trust EvantsMe to power their most important moments.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                 <Link to="/auth" className="button-primary !px-12 !py-7 text-xl shadow-2xl shadow-primary-500/40">Get Started Free</Link>
                 <Link to="/events" className="px-12 py-7 rounded-[2rem] bg-slate-100 text-slate-900 font-black uppercase tracking-widest text-sm hover:bg-slate-200 transition-all">Explore Events</Link>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

// Helper component for class names
const cn = (...classes) => classes.filter(Boolean).join(' ');

export default Home;
