import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { carAPI, slotAPI, recordAPI, paymentAPI } from '../api/api';
import { 
  Car, 
  ParkingCircle, 
  AlertCircle, 
  CheckCircle2, 
  Wallet,
  TrendingUp,
  ArrowUpRight,
  ClipboardList,
  LogOut
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const [stats, setStats] = useState({
    cars: 0,
    slots: 0,
    occupied: 0,
    available: 0,
    revenue: 0
  });
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [recRes, carRes, slotRes, payRes] = await Promise.all([
          recordAPI.getAll(),
          carAPI.getAll(),
          slotAPI.getAll(),
          paymentAPI.getAll()
        ]);

        const recordsData = recRes.data || [];
        const carsData = carRes.data || [];
        const slotsData = slotRes.data || [];
        const paymentsData = payRes.data || [];

        setRecords(recordsData.slice(0, 5));
        
        setStats({
          cars: carsData.length,
          slots: slotsData.length,
          occupied: slotsData.filter(s => s.slot_status === 'Occupied').length,
          available: slotsData.filter(s => s.slot_status === 'Available').length,
          revenue: paymentsData.reduce((sum, p) => sum + parseFloat(p.amount_paid || 0), 0)
        });
      } catch (err) {
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleQuickExit = async (recordId) => {
    try {
      const res = await recordAPI.updateExit(recordId);
      const { penalty_alert, amount_due } = res.data.data;
      if (penalty_alert) {
        toast.error(`⚠️ OVERTIME! Collect extra payment: RWF ${amount_due}`);
      } else {
        toast.success("Exit recorded successfully (Prepaid Coverage)");
      }
      
      // Dynamic reload helper
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (err) {
      toast.error("Exit processing failed");
    }
  };

  const cards = [
    { name: 'Registered Cars', val: stats.cars, icon: Car, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20', trend: 'Fleet coverage active' },
    { name: 'Total Parking Slots', val: stats.slots, icon: ParkingCircle, color: 'text-sky-400 bg-sky-500/10 border-sky-500/20', trend: '100 space capacity' },
    { name: 'Occupied Spaces', val: stats.occupied, icon: AlertCircle, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20', trend: 'Live lot occupancy' },
    { name: 'Available Slots', val: stats.available, icon: CheckCircle2, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20', trend: 'Check-in ready' },
    { name: 'Total Revenue', val: `RWF ${stats.revenue.toLocaleString()}`, icon: Wallet, color: 'text-teal-400 bg-teal-500/10 border-teal-500/20', trend: 'MoMo & Cash integrated' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
           <div>
              <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
                <span>Executive Telemetry</span>
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500/200"></span>
                </span>
              </h1>
              <p className="text-blue-300 font-medium mt-1">Real-time parking analytics and Rubavu province sales telemetry.</p>
           </div>
           <div className="flex items-center space-x-3">
              <div className="hidden md:flex flex-col items-end mr-4">
                 <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest"> provincial status</span>
                 <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span>ONLINE</span>
                 </span>
              </div>
              <button onClick={() => window.location.href='/reports'} className="btn-primary text-xs flex items-center space-x-2 cursor-pointer uppercase tracking-widest px-6 py-3.5">
                 <ClipboardList size={16} />
                 <span>Daily Report</span>
              </button>
           </div>
        </div>

        {/* Stats Grid */}
        <div>
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-2">
             <h2 className="text-xl font-bold text-white tracking-tight">Telemetry Indicators</h2>
             <span className="text-[10px] font-black text-primary-light uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full animate-pulse">SYSTEM SYNCHRONIZED</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {cards.map((card, idx) => (
              <motion.div
                key={card.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="glass-card p-5 border border-white/5 hover:border-blue-500/30 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${card.color}`}>
                      <card.icon size={20} />
                    </div>
                    <div className="flex items-center space-x-1 text-emerald-400 bg-blue-500/200/10 px-2 py-0.5 rounded-full border border-emerald-500/10">
                      <TrendingUp size={10} />
                      <span className="text-[9px] font-black tracking-widest uppercase">LIVE</span>
                    </div>
                  </div>
                  <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">{card.name}</p>
                  <h3 className="text-xl font-black text-white mt-1.5">{card.val}</h3>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[9px] text-blue-300 font-bold italic">{card.trend}</span>
                  <ArrowUpRight size={12} className="text-blue-400 group-hover:text-white transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity Table */}
          <div className="lg:col-span-2 glass-card p-8 border border-white/5 relative overflow-hidden">
             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-2 border-b border-white/5">
                <div>
                   <h2 className="text-xl font-bold text-white tracking-tight">Recent Park Operations</h2>
                   <p className="text-xs text-blue-300 font-medium">Latest vehicle entries and exits from standard & VIP zones.</p>
                </div>
                <button 
                  onClick={() => window.location.href='/records'}
                  className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary-light bg-primary/10 hover:bg-primary/20 rounded-xl transition-all border border-primary/20 cursor-pointer"
                >
                  View All Operations
                </button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[9px] font-black text-blue-400 uppercase tracking-widest border-b border-white/5">
                      <th className="pb-3">Car Details</th>
                      <th className="pb-3">Assigned Slot</th>
                      <th className="pb-3 text-right">Quick Exit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-sm text-blue-200">
                    {records.map((record) => (
                      <tr key={record.record_id} className="group hover:bg-blue-900/10/[0.01] transition-colors">
                        <td className="py-4">
                          <p className="font-bold text-white">{record.plate_number}</p>
                          <p className="text-[9px] text-blue-400 font-medium">{new Date(record.entry_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </td>
                        <td className="py-4">
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-black border ${
                            record.slot_number?.startsWith('V-') 
                              ? 'bg-blue-500/200/10 text-amber-400 border-amber-500/20' 
                              : 'bg-blue-900/10/5 text-blue-200 border-blue-500/30'
                          }`}>
                            {record.slot_number}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          {!record.exit_time ? (
                            <button 
                              onClick={() => handleQuickExit(record.record_id)}
                              className="p-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white rounded-lg transition-all border border-rose-500/20 cursor-pointer"
                              title="Instant Checkout"
                            >
                              <LogOut size={12} />
                            </button>
                          ) : (
                            <span className="text-[9px] font-black text-emerald-400 bg-blue-500/200/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest">Exited</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {records.length === 0 && (
                  <p className="text-center py-10 text-blue-400 text-xs font-bold italic">No recent activity detected.</p>
                )}
             </div>
          </div>

          {/* Provincial Card */}
          <div className="bg-gradient-to-br from-indigo-900/60 to-cyan-900/60 p-8 rounded-[2rem] border border-blue-500/30 shadow-2xl relative overflow-hidden text-white flex flex-col justify-between min-h-[360px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h2 className="text-2xl font-black tracking-tight mb-1">SmartPark PSSMS</h2>
              <p className="text-cyan-300 text-xs font-bold uppercase tracking-widest opacity-80">Rubavu Provincial Node</p>
            </div>
            
            <div className="relative z-10 my-8">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-300 mb-2">Current System Health</p>
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></div>
                <span className="text-lg font-black text-white">100% Operational</span>
              </div>
            </div>

            <div className="relative z-10">
               <button 
                 onClick={() => window.location.href='/reports'}
                 className="w-full py-4 bg-blue-900/10/10 hover:bg-blue-900/10/20 backdrop-blur-md rounded-2xl font-bold transition-all border border-white/15 flex items-center justify-center space-x-2 text-sm uppercase tracking-widest cursor-pointer"
               >
                  <span>Open System Logs</span>
                  <ArrowUpRight size={16} />
               </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
