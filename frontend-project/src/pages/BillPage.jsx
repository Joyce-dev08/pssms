import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { paymentAPI } from '../api/api';
import { motion } from 'framer-motion';
import { Printer, ArrowLeft, ParkingSquare, Receipt, CheckCircle2, Phone, User, Calendar, Clock, CreditCard, Crown } from 'lucide-react';

const BillPage = () => {
  const { record_id } = useParams();
  const [bill, setBill] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBill = async () => {
      try {
        const res = await paymentAPI.getBill(record_id);
        setBill(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBill();
  }, [record_id]);

  if (!bill) return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
    </div>
  );

  const isVIP = !!bill.is_vip;
  const baseRate = isVIP ? 1000 : 500;
  const extraRate = isVIP ? 1000 : 500;

  return (
    <div className="min-h-screen bg-dark py-12 px-6 overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 z-0 no-print"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 z-0 no-print"></div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-8 no-print">
           <button 
             onClick={() => navigate(-1)}
             className="flex items-center space-x-2 text-blue-300 hover:text-white font-bold transition-colors cursor-pointer"
           >
              <ArrowLeft size={20} />
              <span>Back to Sessions</span>
           </button>
           <button 
             onClick={() => window.print()}
             className="btn-primary flex items-center justify-center space-x-2 px-6 py-3 cursor-pointer"
           >
              <Printer size={20} />
              <span>Print Invoice</span>
           </button>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card shadow-2xl border border-white/5 overflow-hidden print-container"
        >
          {/* Header */}
          <div className="bg-blue-900/10/5 border-b border-white/5 p-12 relative overflow-hidden print-header">
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full no-print"></div>
             <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div>
                   <div className="flex items-center space-x-3 mb-6">
                      <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center border border-primary/20 shadow-lg shadow-primary/30">
                         <ParkingSquare size={26} className="text-white" />
                      </div>
                      <span className="text-2xl font-black text-white tracking-tight">SmartPark Rubavu</span>
                   </div>
                   <h1 className="text-4xl font-black text-white mb-2">Parking Bill</h1>
                   <p className="text-blue-300 font-medium tracking-wide">Invoice #{bill.display_id}</p>
                </div>
                <div className="md:text-right">
                   <div className="bg-blue-500/200/10 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/20 flex items-center space-x-2 font-bold text-xs w-fit md:ml-auto">
                      <CheckCircle2 size={16} />
                      <span>PAID IN FULL</span>
                   </div>
                   <div className="mt-8">
                      <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Amount Paid</p>
                      <p className="text-4xl font-black text-white mt-1">RWF {bill.amount_paid.toLocaleString()}</p>
                   </div>
                </div>
             </div>
          </div>

          {/* Details */}
          <div className="p-12 space-y-12 bg-black/20 print-details">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                   <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] border-b border-white/5 pb-2">Driver & Vehicle</h3>
                   <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-blue-200">
                         <div className="w-8 h-8 bg-blue-900/10/5 rounded-lg flex items-center justify-center text-blue-300 border border-white/5"><User size={15} /></div>
                         <p className="font-bold">{bill.driver_name}</p>
                      </div>
                      <div className="flex items-center space-x-3 text-blue-200">
                         <div className="w-8 h-8 bg-blue-900/10/5 rounded-lg flex items-center justify-center text-blue-300 border border-white/5"><Phone size={15} /></div>
                         <p className="font-medium text-blue-300">{bill.phone_number}</p>
                      </div>
                      <div className="mt-4 p-5 bg-blue-900/10/5 rounded-2xl border border-blue-500/30 w-fit">
                         <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Plate Number</p>
                         <p className="text-2xl font-black text-primary-light tracking-widest uppercase">{bill.plate_number}</p>
                      </div>
                   </div>
                </div>

                <div className="space-y-6">
                   <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] border-b border-white/5 pb-2">Session Info</h3>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-900/10/5 rounded-2xl border border-white/5">
                         <div className="flex items-center space-x-2 text-blue-400 mb-2 font-bold text-[9px] uppercase tracking-widest">
                            <Calendar size={11} />
                            <span>Date</span>
                          </div>
                          <p className="font-bold text-white text-xs">{new Date(bill.payment_date || bill.exit_time).toLocaleDateString()}</p>
                      </div>
                      <div className="p-4 bg-blue-900/10/5 rounded-2xl border border-white/5">
                         <div className="flex items-center space-x-2 text-blue-400 mb-2 font-bold text-[9px] uppercase tracking-widest">
                            <Clock size={11} />
                            <span>Assigned Space</span>
                          </div>
                          <p className="font-bold text-white text-xs flex items-center gap-1.5">
                            <span>{bill.slot_number}</span>
                            {isVIP && <Crown size={12} className="text-amber-500" fill="currentColor" />}
                          </p>
                      </div>
                      <div className="p-4 bg-blue-900/10/5 rounded-2xl border border-white/5">
                         <div className="flex items-center space-x-2 text-blue-400 mb-2 font-bold text-[9px] uppercase tracking-widest">
                            <Clock size={11} />
                            <span>Entry</span>
                          </div>
                          <p className="font-bold text-white text-xs">{new Date(bill.entry_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                      <div className="p-4 bg-blue-900/10/5 rounded-2xl border border-white/5">
                         <div className="flex items-center space-x-2 text-blue-400 mb-2 font-bold text-[9px] uppercase tracking-widest">
                            <Clock size={11} />
                            <span>Exit</span>
                          </div>
                          <p className="font-bold text-white text-xs">{new Date(bill.exit_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                      <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 col-span-2">
                         <div className="flex items-center space-x-2 text-primary-light mb-2 font-bold text-[9px] uppercase tracking-widest">
                            <Receipt size={11} />
                            <span>Stay Duration (Mocked Time)</span>
                          </div>
                          <p className="font-black text-primary-light text-sm">{bill.duration}</p>
                      </div>
                   </div>
                </div>
             </div>

             {/* Summary Table */}
             <div className="bg-blue-900/10/5 border border-white/5 rounded-3xl p-8">
                <table className="w-full text-left">
                   <thead>
                      <tr className="text-[10px] font-black text-blue-400 uppercase tracking-widest border-b border-white/5">
                         <th className="py-4">Description</th>
                         <th className="py-4 text-center">Rate</th>
                         <th className="py-4 text-right">Total</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5 text-sm text-blue-200">
                        <tr>
                           <td className="py-6">
                              <p className="font-bold text-white flex items-center gap-1.5">
                                <span>Initial Parking Session Fee</span>
                                {isVIP && <span className="text-[9px] text-amber-500 font-bold bg-blue-500/200/10 px-1.5 py-0.5 rounded border border-amber-500/20">VIP</span>}
                              </p>
                              <p className="text-xs text-blue-400 mt-1 font-medium">Standard slot occupancy covering the first hour (180 seconds demo)</p>
                           </td>
                           <td className="py-6 text-center font-medium text-blue-300">{baseRate} RWF</td>
                           <td className="py-6 text-right font-black text-white">RWF {baseRate.toLocaleString()}</td>
                        </tr>
                        {bill.penalty_amount > 0 && (
                         <tr>
                            <td className="py-6">
                               <p className="font-bold text-rose-400">Overtime Session Charge</p>
                               <p className="text-xs text-blue-400 mt-1 font-medium italic">Exceeded stay duration limits. Charge applies per additional 180s.</p>
                            </td>
                            <td className="py-6 text-center font-medium text-blue-300">{extraRate} RWF / Mock Hr</td>
                            <td className="py-6 text-right font-black text-rose-400">RWF {bill.penalty_amount.toLocaleString()}</td>
                         </tr>
                        )}
                        <tr>
                           <td className="py-6 font-bold text-blue-300">Rwandan System Processing Fee</td>
                           <td className="py-6 text-center font-medium text-blue-400">-</td>
                           <td className="py-6 text-right font-black text-emerald-400">INCLUDED</td>
                        </tr>
                   </tbody>
                </table>
             </div>

             <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-8 gap-6">
                <div className="flex items-center space-x-3 text-blue-400">
                   <CreditCard size={20} />
                   <div className="text-[10px] font-bold uppercase tracking-widest leading-tight">
                      <p>Authorized Method</p>
                      <p className="text-white mt-1">Cash / Mobile Money (MoMo)</p>
                   </div>
                </div>
                <div className="sm:text-right">
                   <div className="bg-blue-900/10/5 border border-blue-500/30 text-white p-6 rounded-3xl inline-block min-w-[240px] shadow-xl">
                      <p className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-1">Final Bill Total</p>
                      <p className="text-3xl font-black text-white">RWF {bill.amount_paid.toLocaleString()}</p>
                   </div>
                </div>
             </div>

             <div className="pt-12 text-center border-t border-white/5">
                <p className="text-sm font-bold text-white italic">Thank you for using SmartPark Rubavu!</p>
                <p className="text-xs text-blue-400 mt-2 font-medium">Safe travels and see you soon.</p>
                <div className="mt-8 flex justify-center space-x-2">
                   {[1,2,3,4,5].map(i => <div key={i} className="w-1.5 h-1.5 bg-blue-900/10/10 rounded-full"></div>)}
                </div>
             </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; }
          .print-container {
             background: white !important;
             color: black !important;
             border: none !important;
             box-shadow: none !important;
          }
          .print-header {
             background: white !important;
             border-bottom: 2px solid #e2e8f0 !important;
             color: black !important;
             padding: 20px 0 !important;
          }
          .print-header h1, .print-header span, .print-header p {
             color: black !important;
          }
          .print-details {
             background: white !important;
             color: black !important;
             padding: 20px 0 !important;
          }
          .print-details p, .print-details span, .print-details th, .print-details td {
             color: black !important;
          }
          .print-details border-white/5 {
             border-color: #e2e8f0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default BillPage;
