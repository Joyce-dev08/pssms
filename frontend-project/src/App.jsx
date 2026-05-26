import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import NotFoundPage from './pages/NotFoundPage';
import Dashboard from './pages/Dashboard';
import CarPage from './pages/CarPage';
import SlotPage from './pages/SlotPage';
import RecordPage from './pages/RecordPage';
import PaymentPage from './pages/PaymentPage';
import ReportsPage from './pages/ReportsPage';
import BillPage from './pages/BillPage';

const Logout = () => {
  // Clear any local storage or cookies if needed
  window.location.href = '/login';
  return null;
};

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cars" element={<CarPage />} />
          <Route path="/slots" element={<SlotPage />} />
          <Route path="/records" element={<RecordPage />} />
          <Route path="/payments" element={<PaymentPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/bill/:record_id" element={<BillPage />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <ToastContainer 
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </div>
    </Router>
  );
}

export default App;
