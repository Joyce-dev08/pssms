import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Key, ArrowLeft, Send } from 'lucide-react';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulating API call for password recovery
    setTimeout(() => {
      setLoading(false);
      setIsSent(true);
      toast.success('Recovery link sent to your email!');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-6 relative overflow-hidden font-sans text-slate-900">
      {loading && <Loader />}
      
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-blue-900/10 rounded-[40px] p-10 lg:p-12 shadow-2xl overflow-hidden relative">
          {/* Top Pattern */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>

          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Key size={32} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Recover Access</h1>
            <p className="text-blue-400 font-medium mt-3">Enter your email to receive a recovery link.</p>
          </div>

          {!isSent ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-blue-300 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300" size={20} />
                  <input 
                    type="email" 
                    placeholder="name@example.com" 
                    className="w-full bg-blue-900/20 border border-blue-500/20 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-5 bg-primary hover:bg-primary-dark text-white font-black rounded-2xl shadow-xl shadow-primary/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-3"
              >
                <span>Send Link</span>
                <Send size={20} />
              </button>
            </form>
          ) : (
            <div className="text-center p-6 bg-blue-500/20 rounded-[32px] border border-emerald-100">
               <p className="text-emerald-700 font-bold">Check your inbox!</p>
               <p className="text-blue-300/80 text-sm mt-2">If an account exists for {email}, you will receive a reset link shortly.</p>
               <button 
                 onClick={() => setIsSent(false)}
                 className="mt-6 text-primary font-bold hover:underline"
               >
                 Try another email
               </button>
            </div>
          )}

          <div className="mt-10 pt-8 border-t border-blue-500/10 flex items-center justify-center">
            <Link to="/login" className="flex items-center space-x-2 text-blue-300 hover:text-primary transition-colors font-bold">
              <ArrowLeft size={18} />
              <span>Back to Login</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
