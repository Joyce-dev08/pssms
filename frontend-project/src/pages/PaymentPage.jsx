import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { paymentAPI, recordAPI } from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Calendar, Clock, Car, Receipt, ExternalLink, Filter, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const PaymentPage = () => {
  const [payments, setPayments] = useState([]);
  const [activeRecords, setActiveRecords] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ record_id: '', amount_paid: '' });
  const [loading, setLoading] = useState(false);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const [payRes, recRes] = await Promise.all([
        paymentAPI.getAll(),
        recordAPI.getAll()
      ]);
      setPayments(payRes.data);
      // Filter for records that haven't exited yet
      setActiveRecords(recRes.data.filter(r => !r.exit_time));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await paymentAPI.add(formData);
      toast.success('Payment recorded manually');
      setShowForm(false);
      fetchPayments();
    } catch (err) {
      toast.error('Failed to record payment');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPayments(); }, []);

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Payment Ledger</h1>
            <p className="text-blue-400 font-medium mt-1">Review all financial transactions and invoices.</p>
          </div>
          <div className="flex items-center space-x-3">
             <button 
               onClick={() => setShowForm(!showForm)}
               className="flex items-center space-x-2 px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 transform active:scale-95"
             >
                <Plus size={18} />
                <span>{showForm ? 'View All' : 'New Payment'}</span>
             </button>
             <div className="w-10 h-10 bg-blue-500/20 text-blue-300 rounded-xl flex items-center justify-center shadow-sm">
                <Wallet size={20} />
             </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {showForm ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto glass-card p-10"
            >
               <h2 className="text-xl font-bold text-white mb-6">Manual Payment Entry</h2>
               <form onSubmit={handleManualSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-blue-300 uppercase tracking-widest">Select Active Vehicle</label>
                    <select 
                      className="input-field appearance-none"
                      value={formData.record_id}
                      onChange={(e) => setFormData({...formData, record_id: e.target.value})}
                      required
                    >
                       <option value="" className="bg-[#020617] text-white">-- Select Car & Slot --</option>
                       {activeRecords.map(r => (
                          <option key={r.record_id} value={r.record_id} className="bg-[#020617] text-white">
                             {r.plate_number} - Slot {r.slot_number} ({r.driver_name})
                          </option>
                       ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-blue-300 uppercase tracking-widest">Amount (RWF)</label>
                    <input 
                      type="number" 
                      placeholder="500" 
                      className="input-field"
                      value={formData.amount_paid}
                      onChange={(e) => setFormData({...formData, amount_paid: e.target.value})}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full py-4 mt-4">
                    Confirm Transaction
                  </button>
               </form>
            </motion.div>
          ) : (
            <div className="bg-blue-900/10 rounded-[32px] border border-blue-500/20 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-blue-900/30 text-[11px] font-black text-blue-300 uppercase tracking-[0.15em] border-b border-blue-500/10">
                  <th className="px-8 py-5">Payment ID</th>
                  <th className="px-8 py-5">Vehicle & Session</th>
                  <th className="px-8 py-5">Amount Paid</th>
                  <th className="px-8 py-5">Date & Time</th>
                  <th className="px-8 py-5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-500/10">
                {payments.map((p, idx) => (
                  <motion.tr 
                    key={p.payment_id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-blue-900/40 transition-colors group"
                  >
                    <td className="px-8 py-5">
                       <span className="font-mono font-bold text-blue-300">{p.display_id}</span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
                          <Car size={18} />
                        </div>
                        <div>
                          <p className="font-bold text-white">{p.plate_number}</p>
                          <p className="text-[10px] text-blue-300 uppercase tracking-widest font-black">Record {p.record_display_id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                       <div className="flex flex-col">
                          <span className="text-lg font-black text-blue-300">RWF {p.amount_paid}</span>
                          <span className="text-[10px] text-blue-300 font-bold">Duration: {p.duration}</span>
                       </div>
                    </td>
                    <td className="px-8 py-5">
                       <div className="flex items-center space-x-3 text-sm font-medium text-blue-400">
                          <div className="flex items-center space-x-1">
                             <Calendar size={14} className="opacity-40" />
                             <span>{new Date(p.payment_date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                             <Clock size={14} className="opacity-40" />
                             <span>{new Date(p.payment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                       </div>
                    </td>
                    <td className="px-8 py-5">
                       <Link 
                         to={`/bill/${p.record_id}`}
                         className="flex items-center space-x-2 text-primary font-bold text-xs hover:underline"
                       >
                         <Receipt size={14} />
                         <span>View Bill</span>
                         <ExternalLink size={12} className="opacity-50" />
                       </Link>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {payments.length === 0 && (
             <div className="py-24 text-center">
                <div className="w-16 h-16 bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500/50">
                   <Wallet size={32} />
                </div>
                <p className="text-blue-300 font-medium">No payment records found.</p>
             </div>
          )}
        </div>
      )}
    </AnimatePresence>
  </div>
</Layout>
  );
};

export default PaymentPage;
