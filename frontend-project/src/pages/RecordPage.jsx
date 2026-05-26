import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { recordAPI, carAPI, slotAPI, paymentAPI } from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, List, Clock, LogOut, CheckCircle2, Search, Filter, Trash2, Receipt, Crown } from 'lucide-react';
import { toast } from 'react-toastify';
import ConfirmModal from '../components/ConfirmModal';
import Loader from '../components/Loader';

// Interactive Active Session Row for Live Timing and Price Calculation
const ActiveSessionRow = ({ record, onExit, confirmDelete }) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const entry = new Date(record.entry_time);
    const updateElapsed = () => {
      const diffMs = new Date() - entry;
      setElapsed(Math.max(0, Math.floor(diffMs / 1000)));
    };
    updateElapsed();
    const interval = setInterval(updateElapsed, 1000);
    return () => clearInterval(interval);
  }, [record.entry_time]);

  const isVIP = !!record.is_vip;
  const hourlyRate = isVIP ? 1000 : 500;
  const basePaid = isVIP ? 1000 : 500;

  // 180 seconds represents 1 mocked hour
  const mockedHours = Math.max(1, Math.ceil(elapsed / 180));
  const extraAmount = mockedHours > 1 ? (mockedHours - 1) * hourlyRate : 0;
  const totalCost = basePaid + extraAmount;
  const isOvertime = elapsed > 180;

  const formatElapsed = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  return (
    <motion.tr 
      layout
      className={`transition-all duration-300 border-b border-white/5 ${
        !record.exit_time && isOvertime 
          ? 'bg-rose-500/[0.04] hover:bg-rose-500/[0.08]' 
          : isVIP 
            ? 'bg-blue-500/200/[0.01] hover:bg-blue-500/200/[0.04]'
            : 'hover:bg-blue-900/10/5'
      }`}
    >
      <td className="px-8 py-5">
        <div className="flex flex-col">
           <p className="font-bold text-white flex items-center gap-2">
             <span>{record.plate_number}</span>
             {isVIP && (
               <span className="px-2 py-0.5 bg-blue-500/200/10 text-amber-400 text-[9px] font-black rounded border border-amber-500/20 flex items-center gap-1">
                 <Crown size={8} fill="currentColor" /> VIP
               </span>
             )}
           </p>
           <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">{record.display_id}</p>
        </div>
        <p className="text-xs text-blue-300 font-medium">{record.driver_name}</p>
      </td>
      <td className="px-8 py-5">
        <span className={`px-3 py-1 rounded-lg text-xs font-black border ${
          isVIP 
            ? 'bg-blue-500/200/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)]' 
            : 'bg-blue-900/10/5 text-blue-200 border-blue-500/30'
        }`}>
          {record.slot_number}
        </span>
      </td>
      <td className="px-8 py-5">
        <div className="flex items-center space-x-2 text-blue-300">
          <Clock size={13} />
          <span className="text-xs font-medium">
            {new Date(record.entry_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
        {!record.exit_time ? (
          <div className="mt-1 flex flex-col gap-0.5">
            <span className="text-[11px] font-bold text-primary-light">
              Duration: {formatElapsed(elapsed)} ({mockedHours} mock hr)
            </span>
            <span className={`text-[10px] font-black ${isOvertime ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}`}>
              Cost: {totalCost.toLocaleString()} RWF ({extraAmount > 0 ? `+${extraAmount} Overtime` : 'Prepaid'})
            </span>
          </div>
        ) : (
          <div className="flex flex-col gap-0.5 mt-1">
            <div className="flex items-center space-x-2 text-emerald-400">
              <LogOut size={13} />
              <span className="text-xs font-bold">{new Date(record.exit_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <span className="text-[10px] text-blue-400 font-bold">Stayed: {record.duration}</span>
          </div>
        )}
      </td>
      <td className="px-8 py-5">
        {!record.exit_time ? (
          isOvertime ? (
            <span className="inline-flex items-center space-x-1.5 text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-rose-500/20 animate-pulse">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              <span>⚠️ OVERTIME</span>
            </span>
          ) : (
            <span className="inline-flex items-center space-x-1.5 text-emerald-400 bg-blue-500/200/10 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
              <span className="w-1.5 h-1.5 bg-blue-500/200 rounded-full animate-ping"></span>
              <span>Active</span>
            </span>
          )
        ) : (
          <span className="inline-flex items-center space-x-1.5 text-blue-300 bg-blue-900/10/5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-blue-500/30">
            <CheckCircle2 size={12} />
            <span>Completed</span>
          </span>
        )}
      </td>
      <td className="px-8 py-5 text-right">
        <div className="flex items-center justify-end space-x-2">
          {!record.exit_time ? (
            <button 
              onClick={() => onExit(record.record_id)}
              className="flex items-center space-x-2 px-4 py-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white rounded-xl transition-all font-bold text-xs border border-rose-500/20 shadow-md shadow-rose-500/5 cursor-pointer"
            >
              <LogOut size={13} />
              <span>Checkout</span>
            </button>
          ) : (
            <button 
              onClick={() => window.location.href=`/bill/${record.record_id}`}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500/200/10 text-emerald-400 hover:bg-blue-500/200 hover:text-white rounded-xl transition-all font-bold text-xs border border-emerald-500/20 cursor-pointer"
            >
              <Receipt size={13} />
              <span>Invoice</span>
            </button>
          )}
          <button 
            onClick={() => confirmDelete(record)}
            className="p-2 bg-blue-900/10/5 text-blue-400 hover:bg-rose-500 hover:text-white rounded-xl transition-all border border-white/5 cursor-pointer"
            title="Delete Record"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </td>
    </motion.tr>
  );
};

const RecordPage = () => {
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [slots, setSlots] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const [formData, setFormData] = useState({
    plate_number: '',
    slot_id: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [recRes, carRes, slotRes] = await Promise.all([
        recordAPI.getAll(),
        carAPI.getAll(),
        slotAPI.getAll()
      ]);
      setRecords(recRes.data);
      setCars(carRes.data);
      // Filter slots that are available, or currently edited
      setSlots(slotRes.data.filter(s => s.slot_status === 'Available'));
    } catch (err) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.plate_number || !formData.slot_id) {
      return toast.warning('Please select both car and slot');
    }
    setLoading(true);
    try {
      await recordAPI.create(formData);
      toast.success('Car parked successfully!');
      setFormData({ plate_number: '', slot_id: '' });
      setShowForm(false);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create record');
    } finally {
      setLoading(false);
    }
  };

  const handleExit = async (recordId) => {
    setLoading(true);
    try {
      const res = await recordAPI.updateExit(recordId);
      const { amount_due, duration, penalty_alert } = res.data.data;
      
      if (amount_due > 0) {
        await paymentAPI.add({ record_id: recordId, amount_paid: amount_due });
      }
      
      if (penalty_alert) {
        toast.error(
          <div className="flex flex-col">
            <span className="font-bold flex items-center gap-1">⚠️ OVERTIME CHECKOUT</span>
            <span className="text-xs">Stay exceeded the 180s mock limit.</span>
            <span className="text-xs font-black">Accumulated Cost: RWF {amount_due.toLocaleString()}</span>
          </div>,
          { autoClose: 8000 }
        );
      } else {
        toast.success(
          <div className="flex flex-col">
            <span className="font-bold">Standard Exit Recorded</span>
            <span className="text-xs">Stayed for: {duration}</span>
            <span className="text-xs font-black">Prepaid coverage applied.</span>
          </div>
        );
      }
      fetchData();
    } catch (err) {
      toast.error('Failed to record exit');
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = (record) => {
    setSelectedRecord(record);
    setIsConfirmOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedRecord) return;
    setLoading(true);
    try {
      await recordAPI.delete(selectedRecord.record_id);
      toast.success('Record deleted successfully');
      setIsConfirmOpen(false);
      fetchData();
    } catch (err) {
      toast.error('Failed to delete record');
    } finally {
      setLoading(false);
    }
  };

  const filteredRecords = records.filter(r => 
    r.plate_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.driver_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      {loading && <Loader />}
      
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <span>Parking Operations</span>
            <span className="px-3 py-1 bg-primary/20 text-primary-light text-xs font-bold rounded-full border border-primary/30">
              {records.filter(r => !r.exit_time).length} Active Now
            </span>
          </h1>
          <p className="text-blue-300 font-medium mt-1">Check-in and Check-out vehicle parking logs in real-time.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center justify-center space-x-2 w-full md:w-auto"
        >
          {showForm ? <List size={20} /> : <Plus size={20} />}
          <span>{showForm ? 'View Records' : 'New Check-in'}</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {showForm ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-xl mx-auto glass-card p-10"
          >
            <div className="flex items-center space-x-4 mb-8">
               <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center border border-primary/20">
                  <Clock size={24} />
               </div>
               <div>
                  <h2 className="text-xl font-bold text-white">Check-in Vehicle</h2>
                  <p className="text-sm text-blue-300 font-medium">Link a registered vehicle to an empty slot</p>
               </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest ml-1">Select Vehicle</label>
                <select 
                  className="input-field appearance-none bg-slate-900 border border-blue-500/30 rounded-2xl text-white"
                  value={formData.plate_number}
                  onChange={(e) => setFormData({...formData, plate_number: e.target.value})}
                  required
                >
                  <option value="" className="bg-slate-950">Choose a plate number...</option>
                  {cars.map(car => (
                    <option key={car.plate_number} value={car.plate_number} className="bg-slate-950">
                      {car.plate_number} - {car.driver_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest ml-1">Assign Slot</label>
                <select 
                  className="input-field appearance-none bg-slate-900 border border-blue-500/30 rounded-2xl text-white"
                  value={formData.slot_id}
                  onChange={(e) => setFormData({...formData, slot_id: e.target.value})}
                  required
                >
                  <option value="" className="bg-slate-950">Select available space...</option>
                  {slots.map(slot => (
                    <option key={slot.slot_id} value={slot.slot_id} className="bg-slate-950">
                      Space {slot.slot_number} {slot.is_vip ? '👑 (VIP - 1,000 RWF Base)' : '(Standard - 500 RWF Base)'}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-base tracking-widest uppercase">
                Park Vehicle
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-4 glass-card px-6 py-3 w-full md:w-96">
               <Search size={20} className="text-blue-300" />
               <input 
                 type="text" 
                 placeholder="Search by plate or driver..." 
                 className="bg-transparent border-none outline-none w-full font-medium text-white placeholder:text-blue-100"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>

            <div className="glass-card overflow-hidden border border-white/5 shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] bg-blue-900/10/[0.02] border-b border-white/5">
                      <th className="px-8 py-5">Vehicle & Driver</th>
                      <th className="px-8 py-5">Assigned Slot</th>
                      <th className="px-8 py-5">Session details</th>
                      <th className="px-8 py-5">Status</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredRecords.map((record) => (
                      <ActiveSessionRow 
                        key={record.record_id}
                        record={record}
                        onExit={handleExit}
                        confirmDelete={confirmDelete}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredRecords.length === 0 && (
                <div className="py-20 text-center text-blue-400 font-bold italic">No active or historical records found.</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete Record?"
        message={`Are you sure you want to delete the record for ${selectedRecord?.plate_number}? This action cannot be undone.`}
      />
    </Layout>
  );
};

export default RecordPage;
