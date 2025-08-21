import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTheme } from '@/hooks/useTheme';
import { formatCurrency } from '@/lib/utils';

export default function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [orderDetails, setOrderDetails] = useState<any>(null);
  
  useEffect(() => {
    // Get order details from location state
    if (location.state) {
      setOrderDetails(location.state);
    }
    
    // Auto redirect after 10 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [location.state, navigate]);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className={`py-20 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
                <i className="fa-solid fa-check text-4xl text-green-600 dark:text-green-400"></i>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                支付成功！
              </h1>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                感谢您的购买，我们已向您的邮箱发送了确认信息。
              </p>
              
              {orderDetails && (
                <div className={`p-6 rounded-xl mb-8 ${theme === 'light' ? 'bg-white shadow-md' : 'bg-gray-800'}`}>
                  <h2 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">订单信息</h2>
                  <div className="text-left max-w-md mx-auto space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">订单号:</span>
                      <span className="font-medium text-gray-900 dark:text-white">ORD-{Math.floor(Math.random() * 1000000)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">服务:</span>
                      <span className="font-medium text-gray-900 dark:text-white">服务 #{orderDetails.serviceId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">金额:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(orderDetails.amount * 1.1 + 5, orderDetails.currency)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">日期:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {new Date().toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="space-y-4">
                <button 
                  onClick={() => navigate('/')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all"
                >
                  返回首页
                </button>
                
                <button 
                  onClick={() => navigate('/services')}
                  className={`${theme === 'light' ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'} font-medium py-3 px-8 rounded-lg transition-all`}
                >
                  浏览更多服务
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}