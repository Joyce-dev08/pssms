import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, AlertCircle, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-[#fcfcfd] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Decorative Blur */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl relative z-10"
      >
        <motion.div 
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="inline-flex items-center justify-center w-32 h-32 bg-blue-900/10 shadow-2xl rounded-[40px] mb-12 text-rose-500 border border-blue-500/10"
        >
          <AlertCircle size={64} />
        </motion.div>

        <h1 className="text-[140px] font-black text-white leading-none tracking-tighter opacity-10 absolute -top-10 left-1/2 -translate-x-1/2 -z-10 select-none">
          404
        </h1>
        
        <h2 className="text-5xl lg:text-6xl font-black text-white tracking-tight mb-6">
          Lost in Space?
        </h2>
        
        <p className="text-blue-400 text-xl font-medium mb-12 max-w-md mx-auto leading-relaxed">
          The parking slot you are looking for doesn't exist or has been moved to another coordinate.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <Link 
            to="/dashboard" 
            className="w-full sm:w-auto px-10 py-5 bg-primary hover:bg-primary-dark text-white font-black rounded-2xl shadow-xl shadow-primary/20 transition-all transform hover:scale-105 flex items-center justify-center space-x-3"
          >
            <Home size={20} />
            <span>Go to Dashboard</span>
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-10 py-5 bg-blue-900/10 hover:bg-blue-900/20 text-blue-400 font-bold rounded-2xl border border-blue-500/20 transition-all flex items-center justify-center space-x-3"
          >
            <ArrowLeft size={20} />
            <span>Go Back</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
