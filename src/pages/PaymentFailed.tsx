import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTheme } from '@/hooks/useTheme';

export default function PaymentFailed() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  
  useEffect(() => {
    // Auto redirect after 10 seconds
    const timer = setTimeout(() => {
      navigate('/services');
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [navigate]);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className={`py-20 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-md mx-auto text-center">
              <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
                <i className="fa-solid fa-exclamation-circle text-4xl text-red-600 dark:text-red-400"></i>
              </div>
              
              <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                支付失败
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                您的支付未能完成，请检查您的支付信息并重试。
              </p>
              
              <div className="space-y-4">
                <button 
                  onClick={() => navigate(-1)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all"
                >
                  返回并重试
                </button>
                
                <button 
                  onClick={() => navigate('/services')}
                  className={`${theme === 'light' ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'} font-medium py-3 px-8 rounded-lg transition-all`}
                >
                  浏览其他服务
                </button>
                
                <button 
                  onClick={() => navigate('/contact')}
                  className={`${theme === 'light' ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'} font-medium py-3 px-8 rounded-lg transition-all`}
                >
                  联系客服
                </button>
              </div>
              
              <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-8">
                系统将在10秒后自动返回服务页面...
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}