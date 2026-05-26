import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Car, 
  ParkingCircle, 
  ClipboardList, 
  Wallet, 
  FileText, 
  LogOut,
  ParkingSquare,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Cars', path: '/cars', icon: Car },
    { name: 'Slots', path: '/slots', icon: ParkingCircle },
    { name: 'Parking Records', path: '/records', icon: ClipboardList },
    { name: 'Payments', path: '/payments', icon: Wallet },
    { name: 'Reports', path: '/reports', icon: FileText },
  ];

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      <aside className={`w-72 h-screen bg-[#020617]/95 backdrop-blur-xl border-r border-blue-500/20 flex flex-col fixed left-0 top-0 z-50 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 shadow-2xl`}>
        <div className="p-8 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
              <ParkingSquare className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">SmartPark <span className="text-primary-light">PSSMS</span></span>
          </div>
          <button 
            className="lg:hidden text-gray-400 hover:text-white transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-blue-500/20">
        <NavLink
          to="/logout"
          className="nav-link text-red-400 hover:bg-red-500/20 hover:text-red-300"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </NavLink>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
