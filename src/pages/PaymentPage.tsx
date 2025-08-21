import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTheme } from '@/hooks/useTheme';
import { services, Service } from '@/mocks/services';
import { formatCurrency, LocalStorage } from '@/lib/utils';
import { AuthContext } from '@/contexts/authContext';

export default function PaymentPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('wise');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    country: '',
    postalCode: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState(false);
  
  useEffect(() => {
    // Get service details
    const savedServices = LocalStorage.get<Service[]>('services') || services;
    const foundService = savedServices.find(s => s.id === Number(serviceId));
    
    if (foundService) {
      setService(foundService);
      
      // Prefill user data if available
      const userData = LocalStorage.get<typeof formData>('userPaymentData');
      if (userData) {
        setFormData(userData);
      }
    } else {
      // Service not found, redirect to services page
      navigate('/services');
    }
    
    setLoading(false);
  }, [serviceId, navigate]);
  
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) {
      errors.fullName = '请输入您的姓名';
    }
    
    if (!formData.email.trim()) {
      errors.email = '请输入您的邮箱';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = '请输入有效的邮箱地址';
    }
    
    if (!formData.country) {
      errors.country = '请选择国家/地区';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    // Save user data for future payments
    LocalStorage.set('userPaymentData', formData);
    
    setProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real application, this would integrate with the actual payment API
       // 根据不同支付方式处理
       if (['wise', 'credit-card', 'paypal', 'wechat', 'alipay'].includes(paymentMethod)) {
         // 模拟不同支付方式的处理逻辑
         if (paymentMethod === 'wechat') {
           // 微信支付模拟 - 通常会跳转到微信支付界面
           alert('正在跳转到微信支付...');
         } else if (paymentMethod === 'alipay') {
           // 支付宝模拟 - 通常会跳转到支付宝界面
           alert('正在跳转到支付宝...');
         }
         
         // 所有支付方式最终都跳转到成功页面
         navigate('/payment/success', { 
           state: { 
             serviceId: service?.id,
             amount: service?.price,
             currency: service?.currency,
             paymentMethod
           } 
         });
       }
    } catch (error) {
      navigate('/payment/failed');
    } finally {
      setProcessing(false);
    }
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">加载支付信息中...</h2>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center p-8">
            <i className="fa-solid fa-exclamation-circle text-5xl text-amber-500 mb-4"></i>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">服务未找到</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">我们无法找到您要购买的服务</p>
            <button 
              onClick={() => navigate('/services')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full transition-all"
            >
              浏览其他服务
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className={`py-16 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                  支付 {service.title}
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                  {formatCurrency(service.price, service.currency)}
                  {service.duration && <span className="text-gray-500 ml-2">• {service.duration}</span>}
                </p>
              </div>
              
              <div className={`rounded-2xl shadow-xl overflow-hidden ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}`}>
                <div className="grid md:grid-cols-5">
                  {/* Order Summary */}
                  <div className={`p-6 md:col-span-2 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-850'}`}>
                    <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">订单摘要</h2>
                    
                    <div className="mb-6">
                      <div className="flex items-start mb-4">
                        <img 
                          src={service.imageUrl} 
                          alt={service.title}
                          className="w-20 h-20 object-cover rounded-lg mr-4"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{service.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {service.category === 'consulting' && '咨询服务'}
                            {service.category === 'digital-product' && '数字产品'}
                            {service.category === 'online-course' && '在线课程'}
                            {service.category === 'membership' && '会员订阅'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600 dark:text-gray-300">
                          <span>服务费用</span>
                          <span>{formatCurrency(service.price, service.currency)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600 dark:text-gray-300">
                          <span>税费</span>
                          <span>{formatCurrency(service.price * 0.1, service.currency)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600 dark:text-gray-300">
                          <span>支付处理费</span>
                          <span>{formatCurrency(5, service.currency)}</span>
                        </div>
                        
                        <div className="border-t border-gray-200 dark:border-gray-700 my-2 pt-2 flex justify-between font-bold text-gray-900 dark:text-white">
                          <span>总计</span>
                          <span>
                            {formatCurrency(service.price * 1.1 + 5, service.currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => navigate('/services')}
                      className="w-full flex items-center justify-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium py-2"
                    >
                      <i className="fa-solid fa-arrow-left mr-2"></i> 返回服务列表
                    </button>
                  </div>
                  
                  {/* Payment Form */}
                  <div className="p-6 md:col-span-3">
                    <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">支付信息</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Personal Information */}
                      <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">个人信息</h3>
                        
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              姓名 <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              id="fullName"
                              name="fullName"
                              value={formData.fullName}
                              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                              className={`w-full px-4 py-2 rounded-lg border ${
                                formErrors.fullName 
                                  ? 'border-red-500 focus:border-red-500' 
                                  : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'
                              } focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white`}
                            />
                            {formErrors.fullName && (
                              <p className="mt-1 text-sm text-red-500">{formErrors.fullName}</p>
                            )}
                          </div>
                          
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              邮箱 <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className={`w-full px-4 py-2 rounded-lg border ${
                                formErrors.email 
                                  ? 'border-red-500 focus:border-red-500' 
                                  : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'
                              } focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white`}
                            />
                            {formErrors.email && (
                              <p className="mt-1 text-sm text-red-500">{formErrors.email}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            地址
                          </label>
                          <input 
                            type="text"
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={(e) => setFormData({...formData, address: e.target.value})}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                          />
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-4">
                          <div>
                            <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              城市
                            </label>
                            <input 
                              type="text"
                              id="city"
                              name="city"
                              value={formData.city}
                              onChange={(e) => setFormData({...formData, city: e.target.value})}
                              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                            />
                          </div>
                          
                          <div>
                            <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              国家/地区 <span className="text-red-500">*</span>
                            </label>
                            <select
                              id="country"
                              name="country"
                              value={formData.country}
                              onChange={(e) => setFormData({...formData, country: e.target.value})}
                              className={`w-full px-4 py-2 rounded-lg border ${
                                formErrors.country 
                                  ? 'border-red-500 focus:border-red-500' 
                                  : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'
                              } focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white`}
                            >
                              <option value="">选择国家/地区</option>
                              <option value="CN">中国</option>
                              <option value="US">美国</option>
                              <option value="GB">英国</option>
                              <option value="JP">日本</option>
                              <option value="SG">新加坡</option>
                              <option value="AU">澳大利亚</option>
                              <option value="CA">加拿大</option>
                              <option value="DE">德国</option>
                              <option value="FR">法国</option>
                              <option value="ES">西班牙</option>
                              <option value="IT">意大利</option>
                            </select>
                            {formErrors.country && (
                              <p className="mt-1 text-sm text-red-500">{formErrors.country}</p>
                            )}
                          </div>
                          
                          <div>
                            <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              邮政编码
                            </label>
                            <input 
                              type="text"
                              id="postalCode"
                              name="postalCode"
                              value={formData.postalCode}
                              onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                            />
                          </div>
                        </div>
                      </div>
                      
                       {/* Payment Method */}
                       <div>
                         <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">支付方式</h3>
                         
                         <div className="space-y-3">
                           <div 
                             className={`p-3 rounded-lg border cursor-pointer transition-all ${
                               paymentMethod === 'wise' 
                                 ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400' 
                                 : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                             }`}
                             onClick={() => setPaymentMethod('wise')}
                           >
                             <div className="flex items-center">
                               <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                 paymentMethod === 'wise' ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'
                               }`}>
                                 {paymentMethod === 'wise' && (
                                   <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                 )}
                               </div>
                               <div className="flex items-center">
                                 <i className="fa-solid fa-exchange text-blue-600 mr-2 text-xl"></i>
                                 <span className="font-medium">Wise</span>
                               </div>
                             </div>
                           </div>
                           
                           <div 
                             className={`p-3 rounded-lg border cursor-pointer transition-all ${
                               paymentMethod === 'credit-card' 
                                 ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400' 
                                 : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                             }`}
                             onClick={() => setPaymentMethod('credit-card')}
                           >
                             <div className="flex items-center">
                               <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                 paymentMethod === 'credit-card' ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'
                               }`}>
                                 {paymentMethod === 'credit-card' && (
                                   <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                 )}
                               </div>
                               <div className="flex items-center">
                                 <i className="fa-solid fa-credit-card text-blue-600 mr-2 text-xl"></i>
                                 <span className="font-medium">信用卡/借记卡</span>
                               </div>
                             </div>
                           </div>
                           
                           <div 
                             className={`p-3 rounded-lg border cursor-pointer transition-all ${
                               paymentMethod === 'paypal' 
                                 ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400' 
                                 : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                             }`}
                             onClick={() => setPaymentMethod('paypal')}
                           >
                             <div className="flex items-center">
                               <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                 paymentMethod === 'paypal' ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'
                               }`}>
                                 {paymentMethod === 'paypal' && (
                                   <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                 )}
                               </div>
                               <div className="flex items-center">
                                 <i className="fa-brands fa-paypal text-blue-600 mr-2 text-xl"></i>
                                 <span className="font-medium">PayPal</span>
                               </div>
                             </div>
                           </div>
                           
                           <div 
                             className={`p-3 rounded-lg border cursor-pointer transition-all ${
                               paymentMethod === 'wechat' 
                                 ? 'border-green-500 bg-green-50 dark:bg-green-900/20 dark:border-green-400' 
                                 : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                             }`}
                             onClick={() => setPaymentMethod('wechat')}
                           >
                             <div className="flex items-center">
                               <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                 paymentMethod === 'wechat' ? 'border-green-500' : 'border-gray-300 dark:border-gray-600'
                               }`}>
                                 {paymentMethod === 'wechat' && (
                                   <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                 )}
                               </div>
                               <div className="flex items-center">
                                 <i className="fa-brands fa-weixin text-green-600 mr-2 text-xl"></i>
                                 <span className="font-medium">微信支付</span>
                               </div>
                             </div>
                           </div>
                           
                           <div 
                             className={`p-3 rounded-lg border cursor-pointer transition-all ${
                               paymentMethod === 'alipay' 
                                 ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400' 
                                 : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                             }`}
                             onClick={() => setPaymentMethod('alipay')}
                           >
                             <div className="flex items-center">
                               <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                 paymentMethod === 'alipay' ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'
                               }`}>
                                 {paymentMethod === 'alipay' && (
                                   <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                 )}
                               </div>
                               <div className="flex items-center">
                                 <i className="fa-brands fa-alipay text-blue-600 mr-2 text-xl"></i>
                                 <span className="font-medium">支付宝</span>
                               </div>
                             </div>
                           </div>
                         </div>
                       </div>
                      
                      {/* Payment Button */}
                      <div className="pt-4">
                        <button
                          type="submit"
                          disabled={processing}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-all flex items-center justify-center"
                        >
                          {processing ? (
                            <>
                              <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                              处理支付中...
                            </>
                          ) : (
                            <>
                              <i className="fa-solid fa-lock mr-2"></i>
                              确认支付 {formatCurrency(service.price * 1.1 + 5, service.currency)}
                            </>
                          )}
                        </button>
                        
                        <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4">
                          点击"确认支付"，即表示您同意我们的服务条款和隐私政策。
                          <br />
                          所有支付信息均经过加密处理，确保您的交易安全。
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}