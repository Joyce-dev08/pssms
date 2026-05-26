import React from 'react';
import { User, Bell, Search, Menu } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  return (
    <header className="h-20 bg-[#020617]/80 backdrop-blur-md border-b border-blue-500/20 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 lg:ml-72">
      <div className="flex items-center space-x-4 w-full max-w-md">
        <button 
          className="lg:hidden p-2 text-blue-400 hover:text-white transition-colors"
          onClick={onMenuClick}
        >
          <Menu size={24} />
        </button>
        <div className="flex-1 flex items-center bg-blue-900/20 px-4 py-2 rounded-xl border border-blue-500/20">
          <Search className="text-blue-400 shrink-0" size={18} />
          <input 
            type="text" 
            placeholder="Search records, cars, slots..." 
            className="bg-transparent border-none outline-none ml-3 w-full text-sm text-white"
          />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <button className="relative p-2 text-blue-400 hover:text-primary-light transition-colors">
          <Bell size={22} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617]"></span>
        </button>
        
        <div className="h-10 w-px bg-blue-500/20"></div>

        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="text-right">
            <p className="text-sm font-bold text-white group-hover:text-primary-light transition-colors">Admin User</p>
            <p className="text-[10px] font-medium text-blue-400 uppercase tracking-widest">Manager</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
            <User className="text-white" size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
