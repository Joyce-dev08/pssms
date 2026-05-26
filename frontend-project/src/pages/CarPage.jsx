import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { carAPI } from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, List, Car, User, Phone, Search, Trash2, Edit3 } from 'lucide-react';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import ConfirmModal from '../components/ConfirmModal';

const CarPage = () => {
  const [cars, setCars] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState({
    plate_number: '',
    driver_name: '',
    phone_number: ''
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    setLoading(true);
    try {
      const res = await carAPI.getAll();
      setCars(res.data);
    } catch (err) {
      toast.error('Failed to fetch cars');
    } finally {
      setLoading(false);
    }
  };

  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedPlate, setSelectedPlate] = useState(null);

  const validateForm = () => {
    const plateRegex = /^R[A-Z]{2}\s\d{3}\s[A-Z]$/;
    const phoneRegex = /^07[8932]\d{7}$/;

    if (!plateRegex.test(formData.plate_number.toUpperCase())) {
      toast.error("Invalid Rwandan Plate! Format: RAA 001 A");
      return false;
    }
    if (!formData.driver_name || !/^[a-zA-Z\s]{3,}$/.test(formData.driver_name.trim())) {
      toast.error("Driver name must contain only meaningful letters and be at least 3 characters long!");
      return false;
    }
    if (!phoneRegex.test(formData.phone_number)) {
      toast.error("Invalid Phone! Use 078, 079, 073, or 072 (exactly 10 digits)");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const dataToSubmit = { ...formData, plate_number: formData.plate_number.toUpperCase() };
      if (isEditing) {
        await carAPI.update(dataToSubmit.plate_number, dataToSubmit);
        toast.success('Car updated successfully!');
      } else {
        await carAPI.add(dataToSubmit);
        toast.success('Car registered successfully!');
      }
      setFormData({ plate_number: '', driver_name: '', phone_number: '' });
      setShowForm(false);
      setIsEditing(false);
      fetchCars();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to process car');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (car) => {
    setFormData(car);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await carAPI.delete(selectedPlate);
      toast.success('Car deleted successfully');
      setShowConfirm(false);
      fetchCars();
    } catch (err) {
      toast.error('Failed to delete car');
    } finally {
      setLoading(false);
    }
  };

  const filteredCars = cars.filter(car => 
    car.plate_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.driver_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      {loading && <Loader />}
      
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Vehicle Management</h1>
          <p className="text-blue-400 font-medium mt-1">Manage all Rwandan registered vehicles in the system.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center justify-center space-x-2 w-full md:w-auto"
        >
          {showForm ? <List size={20} /> : <Plus size={20} />}
          <span>{showForm ? 'View Table' : 'Register Vehicle'}</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {showForm ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-2xl mx-auto glass-card p-10"
          >
            <div className="flex items-center space-x-4 mb-10">
               <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                  <Car size={24} />
               </div>
               <div>
                  <h2 className="text-xl font-bold text-white">{isEditing ? 'Update Vehicle' : 'New Registration'}</h2>
                  <p className="text-sm text-blue-400 font-medium">Please enter official Rwandan vehicle details</p>
               </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-blue-300 uppercase tracking-widest ml-1">Plate Number (e.g. RAC 123 A)</label>
                <div className="relative">
                  <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300" size={18} />
                  <input 
                    type="text" 
                    placeholder="RAC 123 A" 
                    className={`input-field pl-12 uppercase ${isEditing ? 'bg-blue-800/30 cursor-not-allowed' : ''}`}
                    value={formData.plate_number}
                    onChange={(e) => setFormData({...formData, plate_number: e.target.value})}
                    required
                    readOnly={isEditing}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-300 uppercase tracking-widest ml-1">Driver Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300" size={18} />
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="input-field pl-12"
                    value={formData.driver_name}
                    onChange={(e) => setFormData({...formData, driver_name: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-300 uppercase tracking-widest ml-1">Phone Number (Rwandan)</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300" size={18} />
                  <input 
                    type="text" 
                    placeholder="0781234567" 
                    className="input-field pl-12"
                    value={formData.phone_number}
                    onChange={(e) => setFormData({...formData, phone_number: e.target.value})}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="md:col-span-2 btn-primary py-4 text-lg mt-4">
                {isEditing ? 'Save Changes' : 'Register Vehicle'}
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
                 className="bg-transparent border-none outline-none w-full font-medium"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>

            <div className="glass-card overflow-hidden">
               <table className="w-full text-left">
                 <thead className="bg-blue-900/30 border-b border-blue-500/20">
                    <tr className="text-[10px] font-black text-blue-300 uppercase tracking-[0.2em]">
                      <th className="px-8 py-5">Plate Number</th>
                      <th className="px-8 py-5">Driver Name</th>
                      <th className="px-8 py-5">Contact</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                   {filteredCars.map((car) => (
                     <motion.tr 
                       layout
                       key={car.plate_number} 
                       className="hover:bg-blue-900/30 transition-colors group"
                     >
                        <td className="px-8 py-6">
                           <div className="flex items-center space-x-3">
                              <div className="p-2 bg-primary/5 text-primary rounded-lg">
                                 <Car size={16} />
                              </div>
                              <span className="font-black text-white tracking-widest">{car.plate_number}</span>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <span className="font-bold text-blue-100">{car.driver_name}</span>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex items-center space-x-2 text-blue-300 font-medium italic">
                              <Phone size={14} />
                              <span>{car.phone_number}</span>
                           </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                           <div className="flex items-center justify-end space-x-2">
                              <button 
                                onClick={() => handleEdit(car)}
                                className="p-2 bg-primary/5 text-primary hover:bg-primary hover:text-white rounded-xl transition-all"
                                title="Edit"
                              >
                                <Edit3 size={18} />
                              </button>
                              <button 
                                onClick={() => { setSelectedPlate(car.plate_number); setShowConfirm(true); }}
                                className="p-2 bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                                title="Delete"
                              >
                                <Trash2 size={18} />
                              </button>
                           </div>
                        </td>
                     </motion.tr>
                   ))}
                 </tbody>
               </table>
               {filteredCars.length === 0 && (
                 <div className="py-20 text-center text-blue-300 italic">No vehicles found.</div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmModal 
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Vehicle"
        message={`Are you sure you want to remove vehicle ${selectedPlate}? This action cannot be undone.`}
      />
    </Layout>
  );
};

export default CarPage;
