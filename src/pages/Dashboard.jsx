import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  Calendar, 
  Ticket, 
  Heart, 
  Settings, 
  LogOut, 
  LayoutDashboard, 
  CreditCard,
  Bell,
  Search,
  ChevronRight,
  MapPin,
  Download,
  X,
  CheckCircle,
  AlertCircle,
  Menu,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '../utils/cn';
import { Link } from 'react-router-dom';
import { SERVICES } from '../utils/mockData';

const Dashboard = () => {
  const { user, logout, bookings, favorites, toggleFavorite, localEvents, payBooking } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [payingBooking, setPayingBooking] = useState(null);
  const [showSuccessPayment, setShowSuccessSuccessPayment] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showPerks, setShowPerks] = useState(false);
  const [settingsForm, setSettingsForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    notifications: true
  });

  const notifications = [
    { id: 1, title: 'New Event!', message: 'Lumina Digital Summit is now live.', time: '2h ago' },
    { id: 2, title: 'Booking Confirmed', message: 'Your booking for Jazz Festival is confirmed.', time: '5h ago' },
    { id: 3, title: 'Payment Success', message: 'Payment for Catering service received.', time: '1d ago' },
  ];

  const userBookings = bookings.filter(b => b.userId === user?.email).map(booking => {
    if (booking.image) return booking;
    
    // Fallback for older bookings
    if (booking.type === 'service') {
      const service = SERVICES.find(s => s.id === booking.serviceId);
      return { ...booking, image: service?.image };
    } else {
      const event = localEvents.find(e => e.id === booking.eventId);
      return { ...booking, image: event?.image };
    }
  });
  const userFavorites = favorites.map(fav => {
    if (typeof fav === 'object') {
      if (fav.type === 'service') {
        return { ...SERVICES.find(s => s.id === fav.id), type: 'service' };
      }
      return { ...localEvents.find(e => e.id === fav.id), type: 'event' };
    }
    // Legacy support for pure IDs (assume events)
    return { ...localEvents.find(e => e.id === fav), type: 'event' };
  }).filter(item => item && item.id);

  const handleDownloadPDF = (booking) => {
    // Simulation of PDF generation
    const title = booking.type === 'service' ? booking.title : booking.eventTitle;
    const date = booking.type === 'service' ? booking.bookingDate : booking.eventDate;
    const location = booking.type === 'service' ? booking.category : booking.eventLocation;
    
    const content = `Booking ID: ${booking.id}\nType: ${booking.type || 'event'}\nTitle: ${title}\nDate: ${date}\nLocation/Category: ${location}\nUser: ${user.name}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `booking-${booking.id}.txt`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handlePayment = (e) => {
    e.preventDefault();
    payBooking(payingBooking.id);
    setPayingBooking(null);
    setShowSuccessSuccessPayment(true);
    setTimeout(() => setShowSuccessSuccessPayment(false), 3000);
  };

  const sidebarLinks = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'tickets', icon: Ticket, label: 'Bookings' },
    { id: 'billing', icon: CreditCard, label: 'Billing' },
    { id: 'favorites', icon: Heart, label: 'Favorites' },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'home', icon: Calendar, label: 'Back to Site', path: '/' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside 
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 flex flex-col lg:hidden"
            >
              <div className="p-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-black text-slate-900 tracking-tighter">EvantsMe</span>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              
              <nav className="flex-grow px-4 space-y-1">
                {sidebarLinks.map((link) => (
                  link.path ? (
                    <Link
                      key={link.id}
                      to={link.path}
                      className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
                    >
                      <link.icon size={20} className="text-slate-400" />
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      key={link.id}
                      onClick={() => {
                        setActiveTab(link.id);
                        setIsSidebarOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-semibold transition-all duration-200",
                        activeTab === link.id
                          ? "bg-primary-50 text-primary-600 shadow-sm shadow-primary-100"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                      )}
                    >
                      <link.icon size={20} className={activeTab === link.id ? "text-primary-600" : "text-slate-400"} />
                      {link.label}
                    </button>
                  )
                ))}
              </nav>

              <div className="p-4 border-t border-slate-100">
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-semibold text-red-500 hover:bg-red-50 transition-all duration-200"
                >
                  <LogOut size={20} />
                  Sign Out
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-8 flex items-center gap-3">
          <span className="text-2xl font-black text-slate-900 tracking-tighter">EvantsMe</span>
        </div>
        
        <nav className="flex-grow px-4 space-y-1">
          {sidebarLinks.map((link) => (
            link.path ? (
              <Link
                key={link.id}
                to={link.path}
                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
              >
                <link.icon size={20} className="text-slate-400" />
                {link.label}
              </Link>
            ) : (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-semibold transition-all duration-200",
                  activeTab === link.id
                    ? "bg-primary-50 text-primary-600 shadow-sm shadow-primary-100"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <link.icon size={20} className={activeTab === link.id ? "text-primary-600" : "text-slate-400"} />
                {link.label}
              </button>
            )
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-100">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-semibold text-red-500 hover:bg-red-50 transition-all duration-200"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow min-h-screen">
        <header className="bg-white border-b border-slate-200 px-8 py-5 sticky top-0 z-30">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all"
              >
                <Menu size={24} />
              </button>
              <div className="relative w-96 hidden md:block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search events, tickets..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none text-sm"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={cn(
                    "relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-xl",
                    showNotifications && "bg-slate-100 text-slate-900"
                  )}
                >
                  <Bell size={22} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </button>

                <AnimatePresence>
                  {showNotifications && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setShowNotifications(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="fixed inset-x-4 top-20 md:absolute md:inset-auto md:right-0 md:top-full md:mt-4 w-auto md:w-80 bg-white rounded-[2rem] border border-slate-100 shadow-2xl z-50 overflow-hidden"
                      >
                        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                          <h4 className="font-black text-slate-900">Notifications</h4>
                          <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-black uppercase">3 New</span>
                        </div>
                        <div className="max-h-[400px] overflow-y-auto">
                          {notifications.map((n) => (
                            <div key={n.id} className="p-6 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 cursor-pointer group">
                              <div className="flex justify-between items-start mb-1">
                                <h5 className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{n.title}</h5>
                                <span className="text-[10px] text-slate-400 font-medium">{n.time}</span>
                              </div>
                              <p className="text-xs text-slate-500 leading-relaxed">{n.message}</p>
                            </div>
                          ))}
                        </div>
                        <button className="w-full p-4 text-xs font-bold text-primary-600 hover:bg-primary-50 transition-colors">
                          View All Notifications
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
              <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-bold text-slate-900">{user?.name}</div>
                  <div className="text-xs text-slate-500 capitalize">{user?.role} Account</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-lg border-2 border-white shadow-sm">
                  {user?.name?.[0]}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 md:p-12 max-w-6xl mx-auto">
          {showSuccessPayment && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-6 rounded-3xl bg-green-50 border border-green-100 flex items-center gap-4 text-green-700"
            >
              <CheckCircle size={24} />
              <div>
                <div className="font-bold">Payment Successful!</div>
                <div className="text-sm">Your ticket is now confirmed and ready to download.</div>
              </div>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500">
                       <Ticket size={120} />
                    </div>
                    <div className="relative z-10">
                       <div className="text-slate-500 font-semibold text-sm uppercase tracking-wider mb-2">My Bookings</div>
                       <div className="text-4xl font-black text-slate-900 mb-4">{userBookings.length}</div>
                       <div className="text-sm text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full inline-block">
                         {userBookings.filter(b => b.status === 'confirmed').length} Active Tickets
                       </div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500">
                       <CreditCard size={120} />
                    </div>
                    <div className="relative z-10">
                       <div className="text-slate-500 font-semibold text-sm uppercase tracking-wider mb-2">Total Spent</div>
                       <div className="text-4xl font-black text-slate-900 mb-4">
                         ${userBookings.filter(b => b.status === 'confirmed').reduce((sum, b) => {
                            const p = parseFloat(b.price.replace(/[^0-9.]/g, '')) || 0;
                            return sum + p;
                         }, 0).toLocaleString()}
                       </div>
                       <div className="text-sm text-primary-600 font-bold bg-primary-50 px-3 py-1 rounded-full inline-block">Paid Invoices</div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-primary-600 to-accent-600 p-8 rounded-[2rem] shadow-lg shadow-primary-500/20 text-white relative overflow-hidden">
                    <div className="relative z-10">
                       <h3 className="text-xl font-bold mb-2">Premium Member</h3>
                       <p className="text-primary-100 text-sm mb-6 leading-relaxed opacity-80">You have access to exclusive early-bird tickets and VIP lounges.</p>
                       <button 
                         onClick={() => setShowPerks(true)}
                         className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all border border-white/20"
                       >
                         View Perks
                       </button>
                    </div>
                  </div>
                </div>

                <section>
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-black text-slate-900">Recently Booked</h3>
                    <button onClick={() => setActiveTab('tickets')} className="text-primary-600 font-bold hover:text-primary-700 flex items-center gap-1 transition-colors">
                       View All <ChevronRight size={18} />
                    </button>
                  </div>
                  
                  {userBookings.length > 0 ? (
                    <div className="grid gap-6">
                      {userBookings.slice(0, 2).map((booking) => (
                        <div key={booking.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8 hover:shadow-md transition-shadow">
                          <div className="w-full md:w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                            <img src={booking.image || "https://images.unsplash.com/photo-1540575861501-7ad060e29ad3?auto=format&fit=crop&q=80&w=500"} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow text-center md:text-left">
                             <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                               <div className="text-sm font-bold text-primary-600 uppercase tracking-widest">Booking ID: {booking.id}</div>
                               <span className={cn(
                                 "px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest inline-block w-fit mx-auto md:mx-0",
                                 booking.status === 'confirmed' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                               )}>{booking.status}</span>
                               <span className="px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-600 ml-2">
                                 {booking.type || 'event'}
                               </span>
                             </div>
                             <h4 className="text-xl font-bold text-slate-900 mb-2">{booking.type === 'service' ? booking.title : booking.eventTitle}</h4>
                             <div className="flex flex-wrap justify-center md:justify-start gap-6 text-slate-500 text-sm font-medium">
                                <div className="flex items-center gap-2">
                                  <Calendar size={16} /> {booking.type === 'service' ? booking.bookingDate : booking.eventDate}
                                </div>
                                <div className="flex items-center gap-2">
                                  <MapPin size={16} /> {booking.type === 'service' ? booking.category : booking.eventLocation}
                                </div>
                                <div className="flex items-center gap-2 font-bold text-slate-900"><CreditCard size={16} /> {booking.price}</div>
                             </div>
                          </div>
                          <div className="w-full md:w-auto space-y-3">
                             {booking.status === 'unpaid' ? (
                               <button 
                                 onClick={() => setPayingBooking(booking)}
                                 className="button-primary w-full md:w-auto !py-3 !px-8 text-sm flex items-center justify-center gap-2"
                               >
                                 <CreditCard size={18} /> Pay Now
                               </button>
                             ) : (
                               <button 
                                 onClick={() => handleDownloadPDF(booking)}
                                 className="w-full md:w-auto py-3 px-8 rounded-xl bg-slate-900 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
                               >
                                 <Download size={18} /> Download Ticket
                               </button>
                             )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white p-12 rounded-[2rem] border-2 border-dashed border-slate-200 text-center">
                       <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                          <Calendar size={32} />
                       </div>
                       <h4 className="text-xl font-bold text-slate-900 mb-2">No upcoming events</h4>
                       <p className="text-slate-500 mb-8">You haven't booked any events yet. Start exploring now!</p>
                       <Link to="/events" className="button-primary !py-4 !px-10">Explore Events</Link>
                    </div>
                  )}
                </section>
              </motion.div>
            )}

            {activeTab === 'tickets' && (
               <motion.div 
                 key="tickets"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="space-y-8"
               >
                 <div className="flex items-center justify-between mb-2">
                    <h3 className="text-3xl font-black text-slate-900">My Tickets</h3>
                    <div className="bg-white p-1.5 rounded-xl border border-slate-200 flex gap-1">
                       <button className="px-4 py-2 rounded-lg bg-primary-600 text-white text-sm font-bold">Upcoming</button>
                       <button className="px-4 py-2 rounded-lg text-slate-500 text-sm font-bold hover:bg-slate-50">Past</button>
                    </div>
                 </div>

                 {userBookings.length > 0 ? (
                    <div className="grid gap-6">
                      {userBookings.map((booking) => (
                        <div key={booking.id} className="bg-white p-1 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row group">
                           <div className="w-full md:w-72 h-48 md:h-auto bg-slate-900 relative">
                              <img src={booking.image || `https://images.unsplash.com/photo-1540575861501-7ad060e29ad3?auto=format&fit=crop&q=80&w=500`} alt="" className="w-full h-full object-cover opacity-60" />
                              <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-6">
                                 <div className="text-xs font-bold uppercase tracking-[0.2em] mb-2 text-primary-400">Gate Pass</div>
                                 <div className="text-3xl font-black tracking-tighter">{booking.type === 'service' ? 'SERVICE PASS' : 'EVENT PASS'}</div>
                                 <div className="mt-4 w-full h-px bg-white/20" />
                                 <div className="mt-4 text-xs font-mono">{booking.id.toUpperCase()}</div>
                              </div>
                           </div>
                           <div className="p-8 md:p-10 flex-grow relative">
                              <div className="flex justify-between items-start mb-6">
                                 <div>
                                    <h4 className="text-2xl font-black text-slate-900 mb-2 leading-tight">{booking.type === 'service' ? booking.title : booking.eventTitle}</h4>
                                    <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                                       <MapPin size={16} /> {booking.type === 'service' ? booking.category : booking.eventLocation}
                                    </div>
                                 </div>
                                 <div className={cn(
                                   "px-4 py-2 rounded-2xl font-black text-xs uppercase tracking-widest",
                                   booking.status === 'confirmed' ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"
                                 )}>
                                    {booking.status}
                                 </div>
                              </div>
                              
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                 <div>
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Date</div>
                                    <div className="text-slate-900 font-black text-sm">{booking.type === 'service' ? booking.bookingDate : booking.eventDate}</div>
                                 </div>
                                 <div>
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Time</div>
                                    <div className="text-slate-900 font-black text-sm">09:00 AM</div>
                                 </div>
                                 <div>
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Price</div>
                                    <div className="text-slate-900 font-black text-sm">{booking.price}</div>
                                 </div>
                                 <div className="text-right flex items-end justify-end">
                                    {booking.status === 'unpaid' ? (
                                      <button 
                                        onClick={() => setPayingBooking(booking)}
                                        className="text-primary-600 font-black text-sm flex items-center gap-1 hover:underline"
                                      >
                                        <CreditCard size={16} /> PAY NOW
                                      </button>
                                    ) : (
                                      <button 
                                        onClick={() => handleDownloadPDF(booking)}
                                        className="text-slate-900 font-black text-sm flex items-center gap-1 hover:underline"
                                      >
                                        <Download size={16} /> PDF
                                      </button>
                                    )}
                                 </div>
                              </div>
                           </div>
                        </div>
                      ))}
                    </div>
                 ) : (
                    <div className="text-center py-20">
                       <p className="text-slate-500">No tickets found.</p>
                    </div>
                 )}
               </motion.div>
            )}

            {activeTab === 'favorites' && (
              <motion.div 
                key="favorites"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                <h3 className="text-3xl font-black text-slate-900">Saved Items</h3>
                {userFavorites.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {userFavorites.map((item) => (
                      <div key={`${item.type}-${item.id}`} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden group">
                        <div className="relative h-48 overflow-hidden">
                          <img src={item.image} alt={item.name || item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          <button 
                            onClick={() => toggleFavorite(item.id, item.type)}
                            className="absolute top-4 right-4 p-3 rounded-full bg-white/90 backdrop-blur-md text-red-600 shadow-lg"
                          >
                            <Heart size={20} className="fill-red-600" />
                          </button>
                          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                            {item.type}
                          </div>
                        </div>
                        <div className="p-6">
                          <h4 className="text-xl font-bold text-slate-900 mb-2">{item.type === 'service' ? item.name : item.title}</h4>
                          <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                            <MapPin size={16} /> {item.type === 'service' ? item.category : item.location}
                          </div>
                          <Link to={item.type === 'service' ? `/services/${item.id}` : `/events/${item.id}`} className="button-primary w-full block text-center !py-3">View Details</Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
                    <Heart size={48} className="mx-auto text-slate-300 mb-4" />
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Your wishlist is empty</h4>
                    <p className="text-slate-500">Items you love will appear here.</p>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-2xl"
              >
                <h3 className="text-3xl font-black text-slate-900 mb-8">Profile Settings</h3>
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-700 block ml-1">Full Name</label>
                    <input 
                      type="text" 
                      value={settingsForm.name}
                      onChange={(e) => setSettingsForm({...settingsForm, name: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-700 block ml-1">Email Address</label>
                    <input 
                      type="email" 
                      value={settingsForm.email}
                      disabled
                      className="w-full px-6 py-4 rounded-2xl bg-slate-100 border-transparent text-slate-500 outline-none cursor-not-allowed"
                    />
                  </div>
                  <div className="flex items-center justify-between p-6 rounded-3xl bg-slate-50">
                    <div>
                      <div className="font-bold text-slate-900 text-lg">Email Notifications</div>
                      <div className="text-sm text-slate-500">Receive updates about your bookings</div>
                    </div>
                    <button 
                      onClick={() => setSettingsForm({...settingsForm, notifications: !settingsForm.notifications})}
                      className={cn(
                        "w-14 h-8 rounded-full relative transition-all duration-300",
                        settingsForm.notifications ? "bg-primary-600" : "bg-slate-300"
                      )}
                    >
                      <div className={cn(
                        "absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-300",
                        settingsForm.notifications ? "right-1" : "left-1"
                      )} />
                    </button>
                  </div>
                  <button className="button-primary w-full py-4 text-lg">Save Changes</button>
                </div>
              </motion.div>
            )}

            {activeTab === 'billing' && (
               <motion.div 
                 key="billing"
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.95 }}
                 className="space-y-10"
               >
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                       <h3 className="text-3xl font-black text-slate-900">Billing & Payments</h3>
                       <p className="text-slate-500 mt-1">Manage your payment history and invoices.</p>
                    </div>
                    <div className="bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                          <CreditCard size={20} />
                       </div>
                       <div>
                          <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Active Method</div>
                          <div className="text-slate-900 font-bold">•••• 4242</div>
                       </div>
                    </div>
                 </div>

                 <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-slate-50">
                       <h4 className="text-xl font-bold">Transaction History</h4>
                    </div>
                    <div className="hidden md:block overflow-x-auto">
                       <table className="w-full text-left">
                          <thead>
                             <tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                <th className="px-8 py-5">Transaction ID</th>
                                <th className="px-8 py-5">Date</th>
                                <th className="px-8 py-5">Item</th>
                                <th className="px-8 py-5">Amount</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Invoice</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                             {userBookings.filter(b => b.status === 'confirmed').map((booking) => (
                                <tr key={booking.id} className="hover:bg-slate-50 transition-colors">
                                   <td className="px-8 py-6 font-mono text-xs text-slate-500">TRX-{booking.id.toUpperCase()}</td>
                                   <td className="px-8 py-6 text-sm font-bold text-slate-900">{booking.bookingDate}</td>
                                   <td className="px-8 py-6">
                                      <div className="flex items-center gap-3">
                                         <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-100">
                                            <img src={booking.image} alt="" className="w-full h-full object-cover" />
                                         </div>
                                         <div className="text-sm font-medium text-slate-600 truncate max-w-[200px]">
                                            {booking.type === 'service' ? booking.title : booking.eventTitle}
                                         </div>
                                      </div>
                                   </td>
                                   <td className="px-8 py-6 text-sm font-black text-slate-900">{booking.price}</td>
                                   <td className="px-8 py-6">
                                      <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest border border-green-100">
                                         Paid
                                      </span>
                                   </td>
                                   <td className="px-8 py-6 text-right">
                                      <button 
                                        onClick={() => handleDownloadPDF(booking)}
                                        className="text-slate-400 hover:text-primary-600 transition-colors"
                                      >
                                         <Download size={18} />
                                      </button>
                                   </td>
                                </tr>
                             ))}
                          </tbody>
                       </table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="md:hidden divide-y divide-slate-100">
                       {userBookings.filter(b => b.status === 'confirmed').map((booking) => (
                          <div key={booking.id} className="p-6 space-y-4">
                             <div className="flex items-center justify-between">
                                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">TRX-{booking.id.toUpperCase()}</span>
                                <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest border border-green-100">Paid</span>
                             </div>
                             
                             <div className="flex gap-4">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                                   <img src={booking.image} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-grow min-w-0">
                                   <h5 className="font-bold text-slate-900 text-sm truncate">{booking.type === 'service' ? booking.title : booking.eventTitle}</h5>
                                   <p className="text-xs text-slate-500 mt-1 font-medium">{booking.bookingDate}</p>
                                   <div className="text-sm font-black text-primary-600 mt-1">{booking.price}</div>
                                </div>
                             </div>

                             <div className="pt-2">
                                <button 
                                   onClick={() => handleDownloadPDF(booking)}
                                   className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-50 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors"
                                >
                                   <Download size={14} /> Download Invoice PDF
                                </button>
                             </div>
                          </div>
                       ))}
                    </div>
                    {userBookings.filter(b => b.status === 'confirmed').length === 0 && (
                       <div className="p-20 text-center text-slate-500 font-medium">
                          No paid transactions found.
                       </div>
                    )}
                 </div>
               </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Payment Modal */}
      {payingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="bg-white rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-bold">Secure Payment</h4>
              <button onClick={() => setPayingBooking(null)} className="p-2 hover:bg-slate-50 rounded-full transition-colors"><X /></button>
            </div>
            
            <div className="mb-8 p-6 rounded-3xl bg-slate-50 border border-slate-100">
               <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Paying for</div>
               <div className="text-lg font-bold text-slate-900 mb-1">{payingBooking.type === 'service' ? payingBooking.title : payingBooking.eventTitle}</div>
               <div className="text-2xl font-black text-primary-600">{payingBooking.price}</div>
            </div>

            <form onSubmit={handlePayment} className="space-y-6">
              <div className="space-y-4">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest block ml-1">Card Details</label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input type="text" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" className="w-full pl-11 pr-4 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="MM/YY" defaultValue="12/28" className="px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none" />
                  <input type="text" placeholder="CVC" defaultValue="123" className="px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none" />
                </div>
              </div>
              <button type="submit" className="button-primary w-full py-5 text-lg font-black tracking-tight">Confirm & Pay</button>
              <p className="text-[10px] text-slate-400 text-center uppercase font-bold tracking-widest">Protected by 256-bit SSL encryption</p>
            </form>
          </motion.div>
        </div>
      )}

      {/* Perks Modal */}
      <AnimatePresence>
        {showPerks && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPerks(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2rem] md:rounded-[2.5rem] w-full max-w-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 md:p-10 border-b border-slate-50 flex justify-between items-center shrink-0">
                <div>
                  <h4 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Premium Perks</h4>
                  <p className="text-sm text-slate-500 font-medium">Your exclusive member benefits</p>
                </div>
                <button onClick={() => setShowPerks(false)} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400"><X /></button>
              </div>
              
              <div className="p-6 md:p-10 overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { title: 'Early-Bird Access', desc: 'Book tickets 48 hours before the general public.', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
                     { title: 'VIP Lounges', desc: 'Free access to premium lounges at all partner venues.', icon: Heart, color: 'text-red-600', bg: 'bg-red-50' },
                     { title: 'Priority Support', desc: '24/7 dedicated assistance for all your event needs.', icon: Settings, color: 'text-slate-600', bg: 'bg-slate-50' },
                     { title: 'Exclusive Discounts', desc: 'Flat 15% off on all catering and decoration services.', icon: CreditCard, color: 'text-green-600', bg: 'bg-green-50' },
                     { title: 'Dedicated Manager', desc: 'A personal event planner for your custom events.', icon: LayoutDashboard, color: 'text-primary-600', bg: 'bg-primary-50' },
                     { title: 'Free Upgrades', desc: 'Complimentary seating upgrades whenever available.', icon: ArrowUpRight, color: 'text-amber-600', bg: 'bg-amber-50' },
                   ].map((perk, i) => (
                     <motion.div 
                       key={i}
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ delay: i * 0.05 }}
                       className="p-5 rounded-3xl bg-slate-50/50 border border-slate-100 flex gap-4 hover:border-primary-200 transition-colors"
                     >
                       <div className={cn("w-10 h-10 md:w-12 md:h-12 rounded-2xl shrink-0 flex items-center justify-center", perk.bg, perk.color)}>
                          <perk.icon size={20} className="md:w-6 md:h-6" />
                       </div>
                       <div>
                          <h5 className="font-bold text-slate-900 text-sm md:text-base mb-1">{perk.title}</h5>
                          <p className="text-[11px] md:text-xs text-slate-500 leading-relaxed font-medium">{perk.desc}</p>
                       </div>
                     </motion.div>
                   ))}
                </div>

                <div className="mt-8 p-6 rounded-3xl bg-gradient-to-r from-primary-600 to-accent-600 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                   <div className="text-center md:text-left">
                      <div className="text-xs font-bold opacity-80 mb-1">Need more custom services?</div>
                      <div className="text-base md:text-lg font-black">Contact your Premium Concierge</div>
                   </div>
                   <button className="bg-white text-primary-600 px-8 py-3 rounded-xl font-black text-sm shadow-xl shadow-primary-900/20 whitespace-nowrap w-full md:w-auto">
                      Contact Now
                   </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
