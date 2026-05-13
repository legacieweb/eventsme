import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Calendar, 
  BarChart3, 
  Plus, 
  Settings, 
  LogOut,
  TrendingUp,
  DollarSign,
  Search,
  Trash2,
  Edit2,
  CheckCircle,
  Menu,
  Bell,
  ArrowUpRight,
  Briefcase,
  X
} from 'lucide-react';
import { cn } from '../utils/cn';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { 
    logout, bookings, 
    localEvents, updateEvent, deleteEvent,
    localServices, updateService, deleteService,
    localUsers, deleteUser, updateUserRole
  } = useAuth();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingEvent, setEditingEvent] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: 'System Alert', message: 'Database backup completed successfully.', time: '1h ago' },
    { id: 2, title: 'New User', message: 'Sarah Wilson joined the platform.', time: '3h ago' },
    { id: 3, title: 'Server Load', message: 'System load is higher than usual.', time: '5h ago' },
  ];

  const stats = [
    { label: 'Total Revenue', value: '$' + (bookings.reduce((sum, b) => sum + (parseFloat(b.price.replace(/[^0-9.]/g, '')) || 0), 0)).toLocaleString(), icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50', trend: '+12.5%' },
    { label: 'Total Bookings', value: bookings.length.toString(), icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+8.2%' },
    { label: 'Active Events', value: localEvents.length.toString(), icon: Calendar, color: 'text-primary-600', bg: 'bg-primary-50', trend: '+2' },
    { label: 'System Users', value: localUsers.length.toString(), icon: Users, color: 'text-purple-600', bg: 'bg-purple-50', trend: '+48' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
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
                {[
                  { id: 'overview', icon: BarChart3, label: 'Dashboard' },
                  { id: 'events', icon: Calendar, label: 'Manage Events' },
                  { id: 'services', icon: Briefcase, label: 'Manage Services' },
                  { id: 'users', icon: Users, label: 'Users & Staff' },
                  { id: 'settings', icon: Settings, label: 'Settings' },
                  { id: 'home', icon: LogOut, label: 'Back to Site', path: '/' },
                ].map((item) => (
                  item.path ? (
                    <Link 
                      key={item.id}
                      to={item.path}
                      className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
                    >
                      <item.icon size={20} className="rotate-180 text-slate-400" />
                      {item.label}
                    </Link>
                  ) : (
                    <button 
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsSidebarOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200",
                        activeTab === item.id
                          ? "bg-primary-50 text-primary-600 shadow-sm"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                      )}
                    >
                      <item.icon size={20} className={activeTab === item.id ? "text-primary-600" : "text-slate-400"} />
                      {item.label}
                    </button>
                  )
                ))}
              </nav>

              <div className="p-6 border-t border-slate-100">
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all duration-200"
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
        
        <nav className="flex-grow px-4 space-y-1 mt-4">
          {[
            { id: 'overview', icon: BarChart3, label: 'Dashboard' },
            { id: 'events', icon: Calendar, label: 'Manage Events' },
            { id: 'services', icon: Briefcase, label: 'Manage Services' },
            { id: 'users', icon: Users, label: 'Users & Staff' },
            { id: 'settings', icon: Settings, label: 'Settings' },
            { id: 'home', icon: LogOut, label: 'Back to Site', path: '/' },
          ].map((item) => (
            item.path ? (
              <Link 
                key={item.id}
                to={item.path}
                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
              >
                <item.icon size={20} className="rotate-180 text-slate-400" />
                {item.label}
              </Link>
            ) : (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200",
                  activeTab === item.id
                    ? "bg-primary-50 text-primary-600 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon size={20} className={activeTab === item.id ? "text-primary-600" : "text-slate-400"} />
                {item.label}
              </button>
            )
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-slate-100">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all duration-200"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow min-h-screen">
        <header className="px-8 py-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-xl z-30">
           <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-600 transition-all"
              >
                 <Menu size={24} />
              </button>
              <h2 className="text-xl font-bold text-slate-900 uppercase tracking-tight">{activeTab}</h2>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="relative hidden md:block">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <input 
                   type="text" 
                   placeholder="Quick search..."
                   className="w-72 pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none text-sm"
                 />
              </div>
              
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={cn(
                    "p-2.5 rounded-xl transition-all relative",
                    showNotifications ? "bg-primary-50 text-primary-600" : "bg-slate-50 text-slate-400 hover:text-slate-600"
                  )}
                >
                   <Bell size={20} />
                   <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full border-2 border-white" />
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
                          <h4 className="font-black text-slate-900">Admin Alerts</h4>
                          <span className="px-2 py-0.5 rounded-full bg-primary-50 text-primary-600 text-[10px] font-black uppercase">3 Active</span>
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
                        <button className="w-full p-4 text-xs font-bold text-primary-600 hover:bg-primary-50 transition-colors border-t border-slate-50">
                          Clear All Alerts
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
           </div>
        </header>

        <div className="p-8 md:p-12 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:shadow-md transition-all duration-300">
                      <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <stat.icon size={28} />
                      </div>
                      <div className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">{stat.label}</div>
                      <div className="flex items-baseline gap-3">
                         <div className="text-3xl font-black text-slate-900">{stat.value}</div>
                         <div className="text-xs font-bold text-green-600 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg">
                            {stat.trend} <ArrowUpRight size={12} />
                         </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                   <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm">
                      <div className="flex items-center justify-between mb-8">
                         <h3 className="text-xl font-bold text-slate-900">SYSTEM PERFORMANCE</h3>
                         <div className="flex gap-2">
                            <span className="w-3 h-3 rounded-full bg-primary-500" />
                            <span className="w-3 h-3 rounded-full bg-slate-100" />
                         </div>
                      </div>
                      <div className="h-64 flex items-end justify-between gap-4">
                         {[40, 70, 45, 90, 65, 80, 55, 100, 75, 85, 40, 60].map((h, i) => (
                           <div key={i} className="w-full bg-slate-50 rounded-t-lg relative group">
                              <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ delay: i * 0.05, duration: 0.8 }}
                                className="w-full bg-primary-600 rounded-t-lg group-hover:bg-primary-400 transition-colors"
                              />
                           </div>
                         ))}
                      </div>
                      <div className="flex justify-between mt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">
                         <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
                      </div>
                   </div>

                   <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm flex flex-col">
                      <h3 className="text-xl font-bold text-slate-900 mb-8">QUICK ACTIONS</h3>
                      <div className="space-y-4 flex-grow">
                         {[
                           { label: 'Export Database', icon: DollarSign, color: 'bg-green-50 text-green-600' },
                           { label: 'System Audit', icon: CheckCircle, color: 'bg-primary-50 text-primary-600' },
                           { label: 'Security Logs', icon: Settings, color: 'bg-slate-50 text-slate-500' },
                         ].map((action, i) => (
                           <button key={i} className="w-full flex items-center justify-between p-5 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-primary-200 transition-all group">
                              <div className="flex items-center gap-4">
                                 <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center`}>
                                    <action.icon size={18} />
                                 </div>
                                 <span className="font-bold text-slate-900 text-sm">{action.label}</span>
                              </div>
                              <ArrowUpRight size={18} className="text-slate-300 group-hover:text-primary-600 transition-colors" />
                           </button>
                         ))}
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'events' && (
              <motion.div 
                key="events"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                   <h3 className="text-3xl font-bold text-slate-900">Events Management</h3>
                   <button className="button-primary !py-4 !px-8 flex items-center gap-2">
                      <Plus size={20} /> New Event
                   </button>
                </div>

                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                   <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-4">
                      <div className="relative flex-grow max-w-md">
                         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                         <input 
                           type="text" 
                           placeholder="Filter events..."
                           value={searchQuery}
                           onChange={(e) => setSearchQuery(e.target.value)}
                           className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none text-sm"
                         />
                      </div>
                   </div>
                   
                   <div className="overflow-x-auto">
                      <table className="w-full text-left">
                         <thead>
                            <tr className="bg-slate-50 text-[10px] font-bold uppercase text-slate-400 tracking-widest">
                               <th className="px-8 py-5">Event</th>
                               <th className="px-8 py-5">Category</th>
                               <th className="px-8 py-5">Date</th>
                               <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-50">
                            {localEvents.filter(e => e.title.toLowerCase().includes(searchQuery.toLowerCase())).map((event) => (
                               <tr key={event.id} className="hover:bg-slate-50/50 transition-colors group">
                                  <td className="px-8 py-6">
                                     <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm border border-slate-100">
                                           <img src={event.image} alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="text-slate-900 font-bold text-sm">{event.title}</div>
                                     </div>
                                  </td>
                                  <td className="px-8 py-6 text-sm font-medium text-slate-600">{event.category}</td>
                                  <td className="px-8 py-6 text-sm font-medium text-slate-600">{event.date}</td>
                                  <td className="px-8 py-6 text-right">
                                     <div className="flex items-center justify-end gap-2">
                                        <button 
                                          onClick={() => setEditingEvent(event)}
                                          className="p-2 rounded-lg bg-slate-100 text-slate-500 hover:text-primary-600 transition-colors"
                                        >
                                           <Edit2 size={16} />
                                        </button>
                                        <button 
                                          onClick={() => deleteEvent(event.id)}
                                          className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                                        >
                                           <Trash2 size={16} />
                                        </button>
                                     </div>
                                  </td>
                               </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'services' && (
              <motion.div 
                key="services"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                   <h3 className="text-3xl font-bold text-slate-900">Services Management</h3>
                   <button className="button-primary !py-4 !px-8 flex items-center gap-2">
                      <Plus size={20} /> New Service
                   </button>
                </div>

                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                   <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-4">
                      <div className="relative flex-grow max-w-md">
                         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                         <input 
                           type="text" 
                           placeholder="Filter services..."
                           value={searchQuery}
                           onChange={(e) => setSearchQuery(e.target.value)}
                           className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none text-sm"
                         />
                      </div>
                   </div>
                   
                   <div className="overflow-x-auto">
                      <table className="w-full text-left">
                         <thead>
                            <tr className="bg-slate-50 text-[10px] font-bold uppercase text-slate-400 tracking-widest">
                               <th className="px-8 py-5">Service</th>
                               <th className="px-8 py-5">Category</th>
                               <th className="px-8 py-5">Price</th>
                               <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-50">
                            {localServices.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).map((service) => (
                               <tr key={service.id} className="hover:bg-slate-50/50 transition-colors group">
                                  <td className="px-8 py-6">
                                     <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm border border-slate-100">
                                           <img src={service.image} alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="text-slate-900 font-bold text-sm">{service.name}</div>
                                     </div>
                                  </td>
                                  <td className="px-8 py-6 text-sm font-medium text-slate-600">{service.category}</td>
                                  <td className="px-8 py-6 text-sm font-medium text-slate-600">{service.price}</td>
                                  <td className="px-8 py-6 text-right">
                                     <div className="flex items-center justify-end gap-2">
                                        <button 
                                          className="p-2 rounded-lg bg-slate-100 text-slate-500 hover:text-primary-600 transition-colors"
                                        >
                                           <Edit2 size={16} />
                                        </button>
                                        <button 
                                          onClick={() => deleteService(service.id)}
                                          className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                                        >
                                           <Trash2 size={16} />
                                        </button>
                                     </div>
                                  </td>
                               </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'users' && (
               <motion.div 
                 key="users"
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="space-y-8"
               >
                 <h3 className="text-3xl font-bold text-slate-900">User Management</h3>
                 <div className="grid md:grid-cols-3 gap-6">
                    {localUsers.map((u, i) => (
                       <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                          <div className="flex items-start justify-between mb-6">
                             <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center text-xl font-bold">
                                {u.name[0]}
                             </div>
                             <div className="flex gap-2">
                               <button 
                                 onClick={() => setEditingUser(u)}
                                 className="p-2 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-primary-600 transition-colors"
                               >
                                  <Edit2 size={18} />
                               </button>
                               <button 
                                 onClick={() => deleteUser(u.id)}
                                 className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                               >
                                  <Trash2 size={18} />
                               </button>
                             </div>
                          </div>
                          <div className="text-slate-900 font-bold text-lg mb-1">{u.name}</div>
                          <div className="text-slate-500 text-sm mb-6">{u.email}</div>
                          <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                             <div className={cn(
                               "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                               u.role === 'admin' ? "bg-purple-50 text-purple-600" : "bg-primary-50 text-primary-600"
                             )}>
                                {u.role}
                             </div>
                             <div className="text-[10px] font-bold text-slate-400 uppercase">Joined {u.joined}</div>
                          </div>
                       </div>
                    ))}
                 </div>
               </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl"
              >
                <h3 className="text-3xl font-bold text-slate-900 mb-8">System Settings</h3>
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-700 block">Site Name</label>
                    <input type="text" defaultValue="EventVibe" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-700 block">Contact Email</label>
                    <input type="email" defaultValue="admin@eventvibe.com" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none" />
                  </div>
                  <div className="flex items-center justify-between p-6 rounded-3xl bg-slate-50">
                    <div>
                      <div className="font-bold text-slate-900">Maintenance Mode</div>
                      <div className="text-sm text-slate-500">Only admins can access the site</div>
                    </div>
                    <button className="w-14 h-8 rounded-full bg-slate-300 relative">
                      <div className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full" />
                    </button>
                  </div>
                  <button className="button-primary w-full py-4 text-lg">Save Configuration</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Edit Event Modal */}
      {editingEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[2.5rem] p-10 w-full max-w-xl shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-bold">Edit Event</h4>
              <button onClick={() => setEditingEvent(null)}><X /></button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              updateEvent({
                ...editingEvent,
                title: formData.get('title'),
                category: formData.get('category'),
                date: formData.get('date'),
                location: formData.get('location'),
                price: formData.get('price')
              });
              setEditingEvent(null);
            }} className="space-y-6">
              <input name="title" defaultValue={editingEvent.title} placeholder="Title" className="w-full px-6 py-4 rounded-2xl bg-slate-50 outline-none focus:ring-2 focus:ring-primary-500/10" />
              <div className="grid grid-cols-2 gap-4">
                <input name="category" defaultValue={editingEvent.category} placeholder="Category" className="px-6 py-4 rounded-2xl bg-slate-50 outline-none" />
                <input name="date" defaultValue={editingEvent.date} placeholder="Date" className="px-6 py-4 rounded-2xl bg-slate-50 outline-none" />
              </div>
              <input name="location" defaultValue={editingEvent.location} placeholder="Location" className="w-full px-6 py-4 rounded-2xl bg-slate-50 outline-none" />
              <input name="price" defaultValue={editingEvent.price} placeholder="Price" className="w-full px-6 py-4 rounded-2xl bg-slate-50 outline-none" />
              <button type="submit" className="button-primary w-full py-4">Save Changes</button>
            </form>
          </motion.div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-bold">Manage User</h4>
              <button onClick={() => setEditingUser(null)}><X /></button>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest block mb-2">Change Role</label>
                <select 
                  defaultValue={editingUser.role}
                  onChange={(e) => {
                    updateUserRole(editingUser.id, e.target.value);
                    setEditingUser(null);
                  }}
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none appearance-none font-bold"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <button onClick={() => { deleteUser(editingUser.id); setEditingUser(null); }} className="w-full py-4 rounded-2xl bg-red-50 text-red-500 font-bold hover:bg-red-500 hover:text-white transition-all">
                Delete User Account
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
