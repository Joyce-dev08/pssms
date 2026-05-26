import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark flex relative overflow-hidden text-white">
      {/* Decorative Background Elements */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
      
      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />
      
      <div className="flex-1 flex flex-col min-w-0 relative z-10 lg:ml-72 transition-all duration-300">
        <Navbar onMenuClick={() => setIsMobileMenuOpen(true)} />
        <main className="p-4 sm:p-8 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        
        <footer className="p-6 lg:p-8 mt-auto border-t border-white/5 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-sm text-gray-500 font-medium bg-black/20 backdrop-blur-sm">
          <p className="text-center md:text-left">© 2025 SmartPark Rubavu. All rights reserved.</p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
            <span className="px-3 py-1 bg-primary/10 text-primary-light rounded-full text-[10px] uppercase tracking-widest border border-primary/20">v1.0.0</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
