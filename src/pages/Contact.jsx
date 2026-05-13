import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold mb-6">Let's Create Something <span className="text-gradient">Extraordinary</span></h1>
            <p className="text-slate-600 text-xl mb-12 leading-relaxed">
              Have a vision for your next event? We're here to bring it to life. Contact us for a free consultation and let's start planning.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-primary-50 p-4 rounded-2xl text-primary-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email Us</h3>
                  <p className="text-slate-500">hello@eventvibe.com</p>
                  <p className="text-slate-500">support@eventvibe.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-accent-50 p-4 rounded-2xl text-accent-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Call Us</h3>
                  <p className="text-slate-500">+1 (555) 000-0000</p>
                  <p className="text-slate-500">Mon - Fri, 9am - 6pm EST</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-green-50 p-4 rounded-2xl text-green-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Visit Our Office</h3>
                  <p className="text-slate-500">123 Event St, Celebration City, NY 10001</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 p-10 md:p-14 rounded-[3rem] shadow-sm border border-slate-100"
          >
            <div className="flex items-center gap-3 mb-8">
               <div className="bg-primary-600 w-10 h-10 rounded-full flex items-center justify-center text-white">
                  <MessageSquare size={20} />
               </div>
               <h2 className="text-2xl font-bold text-slate-900">Send us a Message</h2>
            </div>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Event Type</label>
                <select className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none">
                  <option>Corporate Event</option>
                  <option>Wedding</option>
                  <option>Social Gathering</option>
                  <option>Music Festival</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Your Message</label>
                <textarea 
                  rows="5"
                  placeholder="Tell us more about your event ideas..."
                  className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                ></textarea>
              </div>

              <button className="button-primary w-full flex items-center justify-center gap-3 py-5 text-lg">
                <Send size={20} />
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
