import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator, 
  Users, 
  CheckSquare, 
  Plus, 
  Trash2, 
  Search,
  X,
  PlusCircle,
  TrendingUp,
  TrendingDown,
  DollarSign
} from 'lucide-react';
import { cn } from '../utils/cn';

const Tools = () => {
  const [activeTab, setActiveTab] = useState('budget');

  const tools = [
    { id: 'budget', name: 'Budget Tracker', icon: Calculator, desc: 'Track your expenses and stay on budget.' },
    { id: 'guests', name: 'Guest List', icon: Users, desc: 'Manage your guest list and RSVPs.' },
    { id: 'tasks', name: 'Task Manager', icon: CheckSquare, desc: 'Keep track of everything you need to do.' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight"
          >
            Planning <span className="text-primary-600">Power Tools</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-500 max-w-2xl mx-auto"
          >
            Professional-grade tools to help you manage every detail of your event with precision and ease.
          </motion.p>
        </header>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-2 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex gap-2 overflow-x-auto scrollbar-hide max-w-full">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => setActiveTab(tool.id)}
                className={cn(
                  "flex items-center gap-3 px-8 py-4 rounded-[1.5rem] font-bold transition-all duration-300 whitespace-nowrap",
                  activeTab === tool.id
                    ? "bg-primary-600 text-white shadow-lg shadow-primary-500/30"
                    : "text-slate-500 hover:bg-slate-50"
                )}
              >
                <tool.icon size={20} />
                {tool.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tool Content */}
        <motion.div 
          layout
          className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/60 border border-slate-100 p-8 md:p-12 min-h-[600px]"
        >
          <AnimatePresence mode="wait">
            {activeTab === 'budget' && <BudgetTool key="budget" />}
            {activeTab === 'guests' && <GuestTool key="guests" />}
            {activeTab === 'tasks' && <TaskTool key="tasks" />}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

const BudgetTool = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('tool_budget');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Venue Rental', budget: 5000, actual: 4800 },
      { id: 2, name: 'Catering Service', budget: 3500, actual: 3750 },
      { id: 3, name: 'Photography', budget: 2000, actual: 2000 },
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', budget: '', actual: '' });

  useEffect(() => {
    localStorage.setItem('tool_budget', JSON.stringify(items));
  }, [items]);

  const totalBudget = items.reduce((sum, item) => sum + (Number(item.budget) || 0), 0);
  const totalActual = items.reduce((sum, item) => sum + (Number(item.actual) || 0), 0);
  const remaining = totalBudget - totalActual;

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name) return;
    setItems([...items, { ...newItem, id: Date.now() }]);
    setNewItem({ name: '', budget: '', actual: '' });
    setIsModalOpen(false);
  };

  const removeItem = (id) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-primary-50 p-8 rounded-[2.5rem] border border-primary-100 group hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary-600 mb-6 shadow-sm">
            <DollarSign size={24} />
          </div>
          <div className="text-primary-600/60 text-xs font-black uppercase tracking-widest mb-1">Estimated Budget</div>
          <div className="text-3xl font-black text-slate-900">${totalBudget.toLocaleString()}</div>
        </div>
        <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 group hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-amber-600 mb-6 shadow-sm">
            <TrendingDown size={24} />
          </div>
          <div className="text-amber-600/60 text-xs font-black uppercase tracking-widest mb-1">Actual Spending</div>
          <div className="text-3xl font-black text-slate-900">${totalActual.toLocaleString()}</div>
        </div>
        <div className={cn(
          "p-8 rounded-[2.5rem] border group hover:shadow-lg transition-all duration-300",
          remaining >= 0 ? "bg-green-50 border-green-100" : "bg-red-50 border-red-100"
        )}>
          <div className={cn(
            "w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm",
            remaining >= 0 ? "text-green-600" : "text-red-600"
          )}>
            <TrendingUp size={24} />
          </div>
          <div className={cn(
            "text-xs font-black uppercase tracking-widest mb-1",
            remaining >= 0 ? "text-green-600/60" : "text-red-600/60"
          )}>Balance Status</div>
          <div className="text-3xl font-black text-slate-900">${remaining.toLocaleString()}</div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-black text-slate-900">Expenses Log</h3>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-lg"
        >
          <Plus size={20} /> Add Expense
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-widest">
              <th className="pb-6 px-4">Expense Item</th>
              <th className="pb-6 px-4 text-right">Budgeted</th>
              <th className="pb-6 px-4 text-right">Actual</th>
              <th className="pb-6 px-4 text-right">Variance</th>
              <th className="pb-6 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map(item => {
              const variance = (Number(item.budget) || 0) - (Number(item.actual) || 0);
              return (
                <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="py-6 px-4 font-bold text-slate-900">{item.name}</td>
                  <td className="py-6 px-4 text-right text-slate-500 font-medium">${(Number(item.budget) || 0).toLocaleString()}</td>
                  <td className="py-6 px-4 text-right text-slate-900 font-black">${(Number(item.actual) || 0).toLocaleString()}</td>
                  <td className={cn(
                    "py-6 px-4 text-right font-bold text-sm",
                    variance >= 0 ? "text-green-600" : "text-red-600"
                  )}>
                    {variance >= 0 ? '+' : ''}{variance.toLocaleString()}
                  </td>
                  <td className="py-6 px-4 text-right">
                    <button onClick={() => removeItem(item.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-black">Add Expense</h4>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-full"><X /></button>
            </div>
            <form onSubmit={handleAddItem} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Item Name</label>
                <input 
                  type="text" 
                  value={newItem.name}
                  onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                  placeholder="e.g. Catering, Flowers..."
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Budget ($)</label>
                  <input 
                    type="number" 
                    value={newItem.budget}
                    onChange={(e) => setNewItem({...newItem, budget: e.target.value})}
                    placeholder="0"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Actual ($)</label>
                  <input 
                    type="number" 
                    value={newItem.actual}
                    onChange={(e) => setNewItem({...newItem, actual: e.target.value})}
                    placeholder="0"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none"
                    required
                  />
                </div>
              </div>
              <button type="submit" className="button-primary w-full py-5 text-lg font-black uppercase tracking-tight">Add to Tracker</button>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

const GuestTool = () => {
  const [guests, setGuests] = useState(() => {
    const saved = localStorage.getItem('tool_guests');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Alice Johnson', status: 'Confirmed', type: 'Family' },
      { id: 2, name: 'Bob Smith', status: 'Pending', type: 'Friend' },
      { id: 3, name: 'Charlie Brown', status: 'Declined', type: 'Colleague' },
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newGuest, setNewGuest] = useState({ name: '', status: 'Pending', type: 'Friend' });
  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('tool_guests', JSON.stringify(guests));
  }, [guests]);

  const handleAddGuest = (e) => {
    e.preventDefault();
    if (!newGuest.name) return;
    setGuests([...guests, { ...newGuest, id: Date.now() }]);
    setNewGuest({ name: '', status: 'Pending', type: 'Friend' });
    setIsModalOpen(false);
  };

  const removeGuest = (id) => {
    setGuests(guests.filter(g => g.id !== id));
  };

  const filteredGuests = guests.filter(g => g.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div className="flex gap-4">
          <div className="bg-slate-900 px-6 py-4 rounded-3xl text-white">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Total Guests</div>
            <div className="text-2xl font-black">{guests.length}</div>
          </div>
          <div className="bg-green-50 px-6 py-4 rounded-3xl border border-green-100 text-green-700">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Confirmed</div>
            <div className="text-2xl font-black">{guests.filter(g => g.status === 'Confirmed').length}</div>
          </div>
        </div>
        
        <div className="flex flex-grow max-w-md relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search guests..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none"
          />
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="button-primary !py-4 !px-8 flex items-center gap-2 whitespace-nowrap"
        >
          <PlusCircle size={20} /> Add Guest
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuests.map((guest) => (
          <div key={guest.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 font-black text-xl">
                {guest.name[0]}
              </div>
              <button 
                onClick={() => setGuests(guests.filter(g => g.id !== guest.id))}
                className="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <div>
              <h4 className="text-lg font-black text-slate-900 mb-1">{guest.name}</h4>
              <p className="text-slate-500 text-sm font-medium mb-6 uppercase tracking-wider">{guest.type}</p>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                 <select 
                    value={guest.status}
                    onChange={(e) => {
                      const updated = guests.map(g => g.id === guest.id ? { ...g, status: e.target.value } : g);
                      setGuests(updated);
                    }}
                    className={cn(
                      "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-none outline-none cursor-pointer appearance-none text-center",
                      guest.status === 'Confirmed' ? "bg-green-50 text-green-600" :
                      guest.status === 'Pending' ? "bg-amber-50 text-amber-600" :
                      "bg-red-50 text-red-600"
                    )}
                 >
                   <option value="Confirmed">Confirmed</option>
                   <option value="Pending">Pending</option>
                   <option value="Declined">Declined</option>
                 </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[3rem] p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-black">Add New Guest</h4>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-full"><X /></button>
            </div>
            <form onSubmit={handleAddGuest} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  type="text" 
                  value={newGuest.name}
                  onChange={(e) => setNewGuest({...newGuest, name: e.target.value})}
                  placeholder="e.g. John Doe"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Category</label>
                  <select 
                    value={newGuest.type}
                    onChange={(e) => setNewGuest({...newGuest, type: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 outline-none"
                  >
                    <option value="Family">Family</option>
                    <option value="Friend">Friend</option>
                    <option value="Colleague">Colleague</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Status</label>
                  <select 
                    value={newGuest.status}
                    onChange={(e) => setNewGuest({...newGuest, status: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Declined">Declined</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="button-primary w-full py-5 text-lg font-black uppercase tracking-tight">Save Guest</button>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

const TaskTool = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tool_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Confirm Venue Booking', completed: true },
      { id: 2, text: 'Finalize Guest List', completed: false },
      { id: 3, text: 'Design Invitations', completed: false },
      { id: 4, text: 'Select Catering Menu', completed: false },
    ];
  });

  const [newTaskText, setNewTaskText] = useState('');

  useEffect(() => {
    localStorage.setItem('tool_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText) return;
    setTasks([{ id: Date.now(), text: newTaskText, completed: false }, ...tasks]);
    setNewTaskText('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const progress = Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) || 0;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="max-w-3xl mx-auto">
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-2xl font-black text-slate-900">Planning Checklist</h3>
           <span className="text-primary-600 font-black">{progress}% DONE</span>
        </div>
        <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
           <motion.div 
             initial={{ width: 0 }}
             animate={{ width: `${progress}%` }}
             className="h-full bg-gradient-to-r from-primary-600 to-accent-600"
           />
        </div>
      </div>

      <form onSubmit={addTask} className="mb-10 flex gap-4">
        <input 
          type="text" 
          placeholder="What needs to be done?"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          className="flex-grow px-8 py-5 rounded-[1.5rem] bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none font-bold"
        />
        <button type="submit" className="bg-primary-600 text-white p-5 rounded-[1.5rem] hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30">
          <Plus size={24} />
        </button>
      </form>

      <div className="space-y-4">
        {tasks.map(task => (
          <div 
            key={task.id} 
            className="group flex items-center justify-between p-6 rounded-[1.5rem] border border-slate-100 hover:border-primary-200 hover:shadow-lg hover:shadow-slate-100 transition-all bg-white"
          >
            <div 
              onClick={() => toggleTask(task.id)}
              className="flex items-center gap-6 cursor-pointer flex-grow"
            >
               <div className={cn(
                  "w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all duration-300",
                  task.completed ? "bg-primary-600 border-primary-600" : "border-slate-300 group-hover:border-primary-500"
               )}>
                  {task.completed && <CheckSquare size={18} className="text-white" />}
               </div>
               <span className={cn(
                  "text-lg font-bold transition-all duration-300",
                  task.completed ? "text-slate-300 line-through" : "text-slate-700"
               )}>
                  {task.text}
               </span>
            </div>
            <button 
              onClick={() => removeTask(task.id)}
              className="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
            >
               <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
      
      {tasks.length === 0 && (
         <div className="text-center py-20">
            <CheckSquare size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-bold uppercase tracking-widest">No tasks yet</p>
         </div>
      )}
    </motion.div>
  );
};

export default Tools;
