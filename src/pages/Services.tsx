import { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { LocalStorage } from '@/lib/utils';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { services, Service, Service as ServiceType } from '@/mocks/services';
import { useTheme } from '@/hooks/useTheme';

export default function Services() {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [filteredServices, setFilteredServices] = useState<ServiceType[]>(services);
  const [isLoading, setIsLoading] = useState(true);
  const { theme } = useTheme();
  const { isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  
  // Load services from local storage if available
  useEffect(() => {
    const savedServices = LocalStorage.get<ServiceType[]>('services');
    if (savedServices) {
      setFilteredServices(savedServices);
    }
  }, []);
  
  // 从URL获取类别参数并过滤服务
  useEffect(() => {
    // 模拟加载效果
    setIsLoading(true);
    
    setTimeout(() => {
      const category = searchParams.get('category');
      setActiveCategory(category || null);
      
      const savedServices = LocalStorage.get<ServiceType[]>('services') || services;
      
      if (category && ['consulting', 'digital-product', 'online-course', 'membership'].includes(category)) {
        setFilteredServices(savedServices.filter(service => service.category === category && service.isActive !== false));
      } else {
        setFilteredServices(savedServices.filter(service => service.isActive !== false));
      }
      
      setIsLoading(false);
    }, 800);
  }, [searchParams]);
  
  // 获取类别显示名称
  const getCategoryDisplayName = (category: string) => {
    switch(category) {
      case 'consulting': return '咨询服务';
      case 'digital-product': return '数字产品';
      case 'online-course': return '在线课程';
      case 'membership': return '会员订阅';
      default: return '所有服务';
    }
  };
  
  // 获取所有唯一类别
  const categories = ['all', ...Array.from(new Set(services.map(service => service.category)))];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* 页面标题 */}
        <section className={`py-24 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                数字游民<span className="text-blue-600 dark:text-blue-400">服务</span>与产品
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                {activeCategory ? `浏览我们的${getCategoryDisplayName(activeCategory)}` : '探索为数字游民精心设计的服务和产品'}
              </p>
            </div>
          </div>
        </section>
        
        {/* 服务内容 */}
        <section className={`py-16 ${theme === 'light' ? 'bg-white' : 'bg-gray-800/50'}`}>
          <div className="container mx-auto px-4 md:px-6">
            {/* 类别筛选器 */}
            <div className="mb-12 overflow-x-auto pb-2">
              <div className="flex space-x-2 md:justify-center min-w-max">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => {
                      // 在实际应用中，这里会更新URL参数
                      setActiveCategory(category === 'all' ? null : category);
                      if (category === 'all') {
                        setFilteredServices(services);
                      } else {
                        setFilteredServices(services.filter(service => service.category === category));
                      }
                    }}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                      (activeCategory === category || (category === 'all' && !activeCategory))
                        ? 'bg-blue-600 text-white shadow-md'
                        : `${theme === 'light' ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}`
                    }`}
                  >
                    {getCategoryDisplayName(category)}
                  </button>
                ))}
              </div>
            </div>
            
            {/* 服务列表 */}
            {isLoading ? (
              // 加载状态
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div key={item} className={`rounded-xl overflow-hidden ${theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'} animate-pulse h-96`}>
                    <div className="h-48 bg-gray-200 dark:bg-gray-600 rounded-t-xl"></div>
                    <div className="p-5">
                      <div className="h-6 bg-gray-200 dark:bg-gray-600 rounded mb-4 w-3/4"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded mb-2 w-full"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded mb-4 w-5/6"></div>
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-600">
                        <div className="h-8 bg-gray-200 dark:bg-gray-600 rounded w-20"></div>
                        <div className="h-10 bg-gray-200 dark:bg-gray-600 rounded w-32"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map(service => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'}`}>
                  <i className="fa-solid fa-search text-3xl text-gray-400"></i>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">未找到服务</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">没有找到符合此类别的服务，请尝试其他类别</p>
                <button
                  onClick={() => {
                    setActiveCategory(null);
                    setFilteredServices(services);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
                >
                  查看所有服务
                </button>
              </div>
            )}
            
            {/* 返回顶部按钮 */}
            <div className="text-center mt-16">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`inline-flex items-center ${
                  theme === 'light' ? 'bg-gray-100 hover:bg-gray-200 text-gray-800' : 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                } px-5 py-3 rounded-full transition-all`}
              >
                <i className="fa-solid fa-arrow-up mr-2"></i>
             返回顶部
           </button>
         </div>
         
         {isAdmin && (
           <div className="text-center mt-8">
             <button
               onClick={() => navigate('/admin')}
               className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
             >
               <i className="fa-solid fa-edit mr-2"></i>
               编辑服务内容
             </button>
           </div>
         )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}