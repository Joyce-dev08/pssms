import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { slotAPI } from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, List, Grid, CheckCircle2, XCircle, Info, Hash, Trash2, Edit3, Crown } from 'lucide-react';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import ConfirmModal from '../components/ConfirmModal';

const SlotPage = () => {
  const [slots, setSlots] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [activeFilter, setActiveFilter] = useState('ALL');
  
  const [formData, setFormData] = useState({
    slot_number: '',
    is_vip: false
  });

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    setLoading(true);
    try {
      const res = await slotAPI.getAll();
      setSlots(res.data);
    } catch (err) {
      toast.error('Failed to fetch slots');
    } finally {
      setLoading(false);
    }
  };

  const validateSlot = (val) => {
    const slotRegex = /^[A-Z]-[0-9]{2}$|^[A-Z]-[1-9]$/;
    if (!slotRegex.test(val.toUpperCase())) {
      toast.error("Invalid Slot Format! Use [Letter]-[Digit], e.g., A-01 or V-20");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formattedSlot = formData.slot_number.toUpperCase();
    if (!validateSlot(formattedSlot)) return;

    setLoading(true);
    try {
      if (isEditing) {
        await slotAPI.update(selectedSlotId, { slotNumber: formattedSlot, isVIP: formData.is_vip });
        toast.success('Slot updated successfully!');
      } else {
        await slotAPI.add({ slot_number: formattedSlot, is_vip: formData.is_vip });
        toast.success('Slot added successfully!');
      }
      setFormData({ slot_number: '', is_vip: false });
      setShowForm(false);
      setIsEditing(false);
      fetchSlots();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to process slot');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (slot) => {
    setFormData({ slot_number: slot.slot_number, is_vip: !!slot.is_vip });
    setSelectedSlotId(slot.slot_id);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await slotAPI.delete(selectedSlotId);
      toast.success('Slot deleted successfully');
      setShowConfirm(false);
      fetchSlots();
    } catch (err) {
      toast.error('Failed to delete slot');
    } finally {
      setLoading(false);
    }
  };

  // Sections filter list
  const sections = ['ALL', 'A', 'B', 'C', 'D', 'VIP'];

  const filteredSlots = slots.filter(slot => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'VIP') return slot.is_vip;
    return slot.slot_number.startsWith(`${activeFilter}-`);
  });

  return (
    <Layout>
      {loading && <Loader />}
      
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <span>Parking Spaces Map</span>
            <span className="px-3 py-1 bg-primary/20 text-primary-light text-xs font-bold rounded-full border border-primary/30">
              {slots.length} Total Slots
            </span>
          </h1>
          <p className="text-blue-300 font-medium mt-1">Real-time visualization and capacity management dashboard.</p>
        </div>
        <button 
          onClick={() => { setShowForm(!showForm); if(showForm) setIsEditing(false); }}
          className="btn-primary flex items-center justify-center space-x-2 w-full lg:w-auto"
        >
          {showForm ? <List size={20} /> : <Plus size={20} />}
          <span>{showForm ? 'View All Slots' : 'Add Parking Space'}</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {showForm ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-md mx-auto glass-card p-10"
          >
            <div className="flex items-center space-x-4 mb-8">
               <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center border border-primary/20">
                  <Grid size={24} />
               </div>
               <div>
                  <h2 className="text-xl font-bold text-white">{isEditing ? 'Modify Space' : 'Register Space'}</h2>
                  <p className="text-sm text-blue-300 font-medium">Define a physical slot in the park</p>
               </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest ml-1">Slot Identifier (e.g. A-01 or V-05)</label>
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300" size={18} />
                  <input 
                    type="text" 
                    placeholder="e.g. A-01" 
                    className="input-field pl-12 uppercase"
                    value={formData.slot_number}
                    onChange={(e) => setFormData({...formData, slot_number: e.target.value})}
                    required
                  />
                </div>
              </div>

              {/* VIP Space Toggle Option */}
              <div className="flex items-center justify-between p-4 bg-blue-900/10/5 border border-blue-500/30 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500/200/10 text-amber-500 rounded-lg flex items-center justify-center border border-amber-500/20">
                    <Crown size={18} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">VIP Space Class</p>
                    <p className="text-[10px] text-blue-300">Golden rates: 1000 RWF hourly rate</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={formData.is_vip}
                    onChange={(e) => setFormData({...formData, is_vip: e.target.checked})}
                  />
                  <div className="w-11 h-6 bg-blue-900/10/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-blue-900/10 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500/200"></div>
                </label>
              </div>

              <div className="p-4 bg-blue-900/10/5 rounded-2xl border border-white/5 flex items-start space-x-3">
                 <Info size={18} className="text-blue-300 mt-0.5" />
                 <p className="text-[10px] text-blue-300 font-medium leading-relaxed italic">
                    Convention: Letters A-Z, Hyphen, and Numbers (e.g., A-01, D-20, V-01). VIP slots are located in Section V.
                 </p>
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-base tracking-widest uppercase">
                {isEditing ? 'Apply Modification' : 'Publish Space'}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Section Filtering Tabs */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-white/5">
              {sections.map(section => (
                <button
                  key={section}
                  onClick={() => setActiveFilter(section)}
                  className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
                    activeFilter === section
                      ? 'bg-primary text-white shadow-lg shadow-primary/30 border border-primary/40'
                      : 'bg-blue-900/10/5 hover:bg-blue-900/10/10 text-blue-300 hover:text-white border border-white/5'
                  }`}
                >
                  {section === 'ALL' ? 'Show All' : section === 'VIP' ? '👑 VIP Sector' : `Section ${section}`}
                </button>
              ))}
            </div>

            {/* Slots Grid Map */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-5">
              {filteredSlots.map((slot) => (
                <motion.div 
                  whileHover={{ scale: 1.04 }}
                  key={slot.slot_id} 
                  className={`glass-card p-5 aspect-square flex flex-col items-center justify-center text-center transition-all relative group border ${
                    slot.is_vip
                      ? slot.slot_status === 'Available'
                        ? 'border-amber-500/40 bg-blue-500/200/5 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                        : 'border-rose-500/40 bg-rose-500/5 shadow-[0_0_15px_rgba(244,63,94,0.1)]'
                      : slot.slot_status === 'Available' 
                        ? 'border-emerald-500/20 bg-blue-500/200/5' 
                        : 'border-rose-500/20 bg-rose-500/5'
                  }`}
                >
                  {/* VIP Indicator Crown */}
                  {slot.is_vip && (
                    <div className="absolute top-3 left-3 text-amber-500 flex items-center justify-center bg-blue-500/200/10 p-1 rounded-lg border border-amber-500/20">
                      <Crown size={12} fill="currentColor" />
                    </div>
                  )}

                  {/* Admin Actions Overlay */}
                  <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                     <button 
                       onClick={(e) => { e.stopPropagation(); handleEdit(slot); }}
                       className="p-1.5 bg-slate-900 border border-blue-500/30 rounded-lg text-primary-light hover:bg-primary hover:text-white transition-colors"
                     >
                        <Edit3 size={11} />
                     </button>
                     <button 
                       onClick={(e) => { e.stopPropagation(); setSelectedSlotId(slot.slot_id); setShowConfirm(true); }}
                       className="p-1.5 bg-slate-900 border border-blue-500/30 rounded-lg text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                     >
                        <Trash2 size={11} />
                     </button>
                  </div>

                  <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1 mt-3">
                    {slot.is_vip ? '★ VIP SLOT ★' : 'STANDARD'}
                  </span>
                  <p className={`text-2xl font-black mb-3 ${slot.is_vip ? 'text-amber-400' : 'text-white'}`}>
                    {slot.slot_number}
                  </p>
                  
                  <div className={`flex items-center space-x-1 font-black text-[9px] uppercase tracking-wider ${
                    slot.slot_status === 'Available' ? 'text-emerald-400' : 'text-rose-400'
                  }`}>
                    {slot.slot_status === 'Available' ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                    <span>{slot.slot_status}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredSlots.length === 0 && (
              <div className="text-center py-20 bg-blue-900/10/5 border border-white/5 rounded-3xl">
                <Info size={40} className="text-blue-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white">No Slots Found</h3>
                <p className="text-sm text-blue-300 mt-1">Try selecting a different parking section filter above.</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmModal 
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Slot"
        message="Are you sure you want to remove this parking space? This will not affect existing records but the slot will be removed from the map."
      />
    </Layout>
  );
};

export default SlotPage;
