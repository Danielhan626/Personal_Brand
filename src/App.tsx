import { Routes, Route, useNavigate } from "react-router-dom";
import Home from "@/pages/Home";
import About from "@/pages/About"; 
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import { useState, useCallback } from "react";
import { AuthContext } from '@/contexts/authContext';
import PaymentPage from "@/pages/PaymentPage";
import PaymentSuccess from "@/pages/PaymentSuccess";
import PaymentFailed from "@/pages/PaymentFailed";
import AdminPage from "@/pages/AdminPage";
import { LocalStorage } from '@/lib/utils';

export default function App() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const login = useCallback(async (username: string, password: string) => {
    // Mock admin login
    if (username === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
      setIsAdmin(true);
      return true;
    }
    return false;
  }, []);

  const logout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{ 
        isAuthenticated, 
        isAdmin, 
        setIsAuthenticated, 
        setIsAdmin,
        login,
        logout 
      }}
    >
      {LocalStorage.get('websiteSettings')?.isMaintenanceMode ? (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fa-solid fa-wrench text-2xl text-blue-600 dark:text-blue-400"></i>
            </div>
            <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">网站维护中</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              {LocalStorage.get('websiteSettings')?.maintenanceMessage || '我们正在进行一些更新，网站将很快恢复正常。感谢您的耐心等待。'}
            </p>
            <div className="flex justify-center">
              <button 
                onClick={() => {
                  if (isAdmin) {
                    // Allow admin to bypass maintenance mode
                    navigate('/');
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full transition-all"
              >
                {isAdmin ? '管理员访问' : '稍后再来'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/payment/:serviceId" element={<PaymentPage />} />
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/failed" element={<PaymentFailed />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<div className="text-center text-xl py-10">Page Not Found</div>} />
        </Routes>
      )}
    </AuthContext.Provider>
  );
}
