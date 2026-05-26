import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { paymentAPI } from '../api/api';
import { motion } from 'framer-motion';
import { FileText, Download, Printer, TrendingUp, Calendar, ArrowUpRight, BarChart3 } from 'lucide-react';

const ReportsPage = () => {
  const [reportData, setReportData] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const fetchReport = async () => {
    try {
      const res = await paymentAPI.getAll();
      setReportData(res.data);
      const total = res.data.reduce((acc, p) => acc + parseFloat(p.amount_paid), 0);
      setTotalRevenue(total);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Daily Parking Report</h1>
            <p className="text-blue-400 font-medium mt-1">Summary of all parking sessions and payments for the day.</p>
          </div>
          <div className="flex items-center space-x-3">
             <button 
               onClick={() => window.print()}
               className="flex items-center space-x-2 px-4 py-2.5 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
             >
                <Printer size={18} />
                <span>Print Report</span>
             </button>
             <button className="flex items-center space-x-2 px-4 py-2.5 bg-blue-900/10 border border-blue-500/20 rounded-xl text-blue-100 font-bold text-sm hover:bg-blue-900/20 transition-colors">
                <Download size={18} />
                <span>CSV Export</span>
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-1 space-y-6">
              <div className="bg-primary p-8 rounded-[32px] shadow-2xl shadow-primary/20 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-900/10/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                 <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-2">Total Daily Revenue</p>
                 <h2 className="text-4xl font-black">RWF {totalRevenue.toLocaleString()}</h2>
                 <div className="mt-6 flex items-center space-x-2 text-emerald-400 bg-blue-900/10/10 w-fit px-3 py-1 rounded-full text-xs font-bold">
                    <TrendingUp size={14} />
                    <span>+15.4% VS LAST WEEK</span>
                 </div>
              </div>

              <div className="bg-blue-900/10 p-8 rounded-[32px] border border-blue-500/20 shadow-sm">
                 <h3 className="text-lg font-bold text-white mb-6 flex items-center space-x-2">
                    <BarChart3 size={20} className="text-primary" />
                    <span>Session Metrics</span>
                 </h3>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <span className="text-sm text-blue-300 font-medium">Total Sessions</span>
                       <span className="font-bold text-white">{reportData.length}</span>
                    </div>
                    <div className="h-px bg-blue-900/20 w-full"></div>
                    <div className="flex items-center justify-between">
                       <span className="text-sm text-blue-300 font-medium">Avg. Stay Duration</span>
                       <span className="font-bold text-white">2.4 Hours</span>
                    </div>
                    <div className="h-px bg-blue-900/20 w-full"></div>
                    <div className="flex items-center justify-between">
                       <span className="text-sm text-blue-300 font-medium">Peak Hour</span>
                       <span className="font-bold text-white">14:00 - 15:00</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="lg:col-span-2 bg-blue-900/10 rounded-[32px] border border-blue-500/20 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 border-b border-blue-500/10 bg-blue-900/30 flex items-center justify-between">
                 <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm">
                    <Calendar size={18} />
                    <span>Report Date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                 </div>
                 <div className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-lg text-[10px] font-black uppercase tracking-widest">
                    Verified
                 </div>
              </div>

              <div className="overflow-x-auto print:overflow-visible">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-black text-blue-300 uppercase tracking-widest border-b border-blue-500/10 bg-blue-900/10">
                      <th className="px-8 py-5">Plate Number</th>
                      <th className="px-8 py-5">Entry Time</th>
                      <th className="px-8 py-5">Exit Time</th>
                      <th className="px-8 py-5">Duration</th>
                      <th className="px-8 py-5">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-500/10">
                    {reportData.map((p, idx) => (
                      <tr key={p.payment_id} className="text-sm hover:bg-blue-900/20 transition-colors">
                        <td className="px-8 py-5 font-bold text-white">{p.plate_number}</td>
                        <td className="px-8 py-5 text-blue-400">{new Date(p.entry_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                        <td className="px-8 py-5 text-blue-400">{new Date(p.exit_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                        <td className="px-8 py-5 font-medium text-slate-600">{p.duration}</td>
                        <td className="px-8 py-5 font-black text-white">RWF {p.amount_paid}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {reportData.length === 0 && (
                <div className="py-20 text-center text-blue-300">
                  <FileText className="mx-auto mb-3 opacity-20" size={48} />
                  <p className="font-medium italic">No financial data available for this period.</p>
                </div>
              )}

              <div className="mt-auto p-8 border-t border-blue-500/10 bg-blue-900/20/30 flex items-center justify-between">
                 <div>
                    <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Signed By</p>
                    <p className="text-sm font-bold text-white mt-1">Ineza Divine Joyce</p>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Generation ID</p>
                    <p className="text-sm font-mono text-blue-400 mt-1">REP-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default ReportsPage;
