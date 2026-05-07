import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Machines from './pages/Machines';
import Employees from './pages/Employees';
import Inventory from './pages/Inventory';
import Alerts from './pages/Alerts';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

const PrivateLayout = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ style: { background: '#1e293b', color: '#f1f5f9' } }} />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateLayout><Dashboard /></PrivateLayout>} />
          <Route path="/machines" element={<PrivateLayout><Machines /></PrivateLayout>} />
          <Route path="/employees" element={<PrivateLayout><Employees /></PrivateLayout>} />
          <Route path="/inventory" element={<PrivateLayout><Inventory /></PrivateLayout>} />
          <Route path="/alerts" element={<PrivateLayout><Alerts /></PrivateLayout>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}