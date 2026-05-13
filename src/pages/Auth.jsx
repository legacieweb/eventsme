import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Calendar, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Auth = () => {
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(location.pathname === '/login');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setIsLogin(location.pathname === '/login');
  }, [location.pathname]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const result = login(email, password);
    if (result.success) {
      const from = location.state?.from?.pathname || (result.role === 'admin' ? '/admin' : '/dashboard');
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Left Side: Image */}
      <div className="hidden md:block w-1/2 relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src={isLogin 
              ? "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80" 
              : "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80"
            }
            alt="Auth" 
            className="w-full h-full object-cover transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/90 via-slate-900/40 to-transparent" />
        </motion.div>
        
        <div className="absolute inset-0 p-16 flex flex-col justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white font-black uppercase tracking-widest text-xs transition-colors">
            <ArrowLeft size={16} /> Back to Website
          </Link>
          
          <div className="max-w-md">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
             >
                <div className="inline-flex items-center gap-2 bg-primary-600 p-4 rounded-3xl text-white mb-8">
                  <Calendar size={32} />
                </div>
                <h2 className="text-5xl font-black text-white mb-6 tracking-tighter leading-tight">
                  {isLogin ? "Welcome back to the elite." : "Join the world's most iconic events."}
                </h2>
                <p className="text-slate-300 text-lg font-medium">
                  {isLogin 
                    ? "Log in to your dashboard to manage your events and bookings with ease." 
                    : "Create your account today and start planning your next legendary experience."
                  }
                </p>
             </motion.div>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 md:px-24 bg-white">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-12 md:hidden">
             <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 font-black uppercase tracking-widest text-[10px] mb-8">
                <ArrowLeft size={14} /> Back to Website
             </Link>
             <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
                {isLogin ? 'Welcome Back' : 'Create Account'}
             </h1>
          </div>

          <div className="hidden md:block mb-12">
             <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">
                {isLogin ? 'Sign In' : 'Sign Up'}
             </h1>
             <p className="text-slate-500 font-medium">
                {isLogin ? 'Please enter your credentials' : 'Fill in your details to get started'}
             </p>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {error && (
              <div className="mb-8 p-5 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-black flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-slate-50 border-2 border-transparent focus:bg-white focus:border-slate-900 transition-all outline-none font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-14 pr-14 py-5 rounded-[1.5rem] bg-slate-50 border-2 border-transparent focus:bg-white focus:border-slate-900 transition-all outline-none font-bold text-slate-900"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <button type="button" className="text-xs font-black text-primary-600 hover:text-primary-700 uppercase tracking-widest">
                    Forgot Password?
                  </button>
                </div>
              )}

              <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-[1.5rem] font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-primary-600 transition-all duration-300 shadow-xl shadow-slate-200">
                {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={20} />
              </button>
            </form>

            <div className="mt-12 text-center">
              <p className="text-slate-500 font-medium">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button 
                  onClick={() => {
                    const next = isLogin ? '/signup' : '/login';
                    navigate(next);
                  }}
                  className="font-black text-primary-600 hover:text-primary-700 underline underline-offset-4"
                >
                  {isLogin ? 'Register Now' : 'Sign In Here'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
        
        {/* Footer info */}
        <div className="mt-auto pt-12 text-center md:text-left">
           <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">
              © 2026 EvantsMe — Premium Event Solutions
           </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
