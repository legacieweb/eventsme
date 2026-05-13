import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, ChevronRight, User, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Event!', message: 'Lumina Digital Summit is now live.', time: '2h ago', isRead: false },
    { id: 2, title: 'Booking Confirmed', message: 'Your booking for Jazz Festival is confirmed.', time: '5h ago', isRead: false },
    { id: 3, title: 'Payment Success', message: 'Payment for Catering service received.', time: '1d ago', isRead: false },
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'Services', path: '/services' },
    { name: 'Planning Tools', path: '/tools' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-600 tracking-tighter">
            EvantsMe
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary-600',
                location.pathname === link.path ? 'text-primary-600' : 'text-slate-600'
              )}
            >
              {link.name}
            </Link>
          ))}
          {user && (
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={cn(
                  "relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-xl",
                  showNotifications && "bg-slate-100 text-slate-900"
                )}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                )}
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
                        {unreadCount > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-black uppercase">
                            {unreadCount} New
                          </span>
                        )}
                      </div>
                      <div className="max-h-[300px] overflow-y-auto">
                        {notifications.map((n) => (
                          <div 
                            key={n.id} 
                            onClick={() => markAsRead(n.id)}
                            className={cn(
                              "p-5 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 cursor-pointer group text-left relative",
                              !n.isRead && "bg-blue-50/30"
                            )}
                          >
                            <div className="flex justify-between items-start mb-1">
                              <h5 className={cn(
                                "text-xs font-bold transition-colors",
                                n.isRead ? "text-slate-900" : "text-primary-600"
                              )}>
                                {n.title}
                              </h5>
                              <span className="text-[9px] text-slate-400 font-medium">{n.time}</span>
                            </div>
                            <p className="text-[11px] text-slate-500 leading-relaxed">{n.message}</p>
                            {!n.isRead && (
                              <span className="absolute top-6 right-4 w-1.5 h-1.5 bg-primary-500 rounded-full" />
                            )}
                          </div>
                        ))}
                      </div>
                      <Link to="/dashboard" onClick={() => setShowNotifications(false)} className="block w-full p-4 text-xs font-bold text-primary-600 hover:bg-primary-50 transition-colors text-center">
                        View All in Dashboard
                      </Link>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          )}
          {user ? (
            <Link 
              to={user.role === 'admin' ? '/admin' : '/dashboard'} 
              className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-slate-700 font-bold hover:bg-slate-200 transition-colors"
            >
              <User size={18} />
              Dashboard
            </Link>
          ) : (
            <Link to="/login" className="button-primary !py-2 !px-5 text-sm">
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] md:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-white z-[70] shadow-2xl md:hidden flex flex-col"
            >
              <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2">
                  <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-600 tracking-tighter">
                    EvantsMe
                  </span>
                </Link>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-lg">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-grow p-6 overflow-y-auto">
                <div className="flex flex-col gap-2">
                  <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 px-2">Navigation</div>
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        'text-base font-bold flex items-center justify-between px-4 py-3 rounded-xl transition-all',
                        location.pathname === link.path ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50'
                      )}
                    >
                      {link.name}
                      <ChevronRight size={18} className={location.pathname === link.path ? 'opacity-100' : 'opacity-0'} />
                    </Link>
                  ))}
                </div>

                {user && (
                  <div className="mt-8 space-y-4">
                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 px-2">Account</div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-black">
                          {user.name[0]}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900">{user.name}</div>
                          <div className="text-[10px] text-slate-500 font-medium">{user.email}</div>
                        </div>
                      </div>
                      <Link 
                        to={user.role === 'admin' ? '/admin' : '/dashboard'} 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="button-primary w-full flex items-center justify-center gap-2 text-sm"
                      >
                        <User size={16} /> Dashboard
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-slate-50">
                {!user ? (
                  <Link 
                    to="/login" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="button-primary w-full flex items-center justify-center py-4"
                  >
                    Sign In
                  </Link>
                ) : (
                  <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Welcome Back, {user.name.split(' ')[0]}
                  </p>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
