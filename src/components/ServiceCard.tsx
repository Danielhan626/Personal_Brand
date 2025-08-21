import { useState } from 'react';
import { Service } from '@/mocks/services';
import { toast } from 'sonner';
import { useTheme } from '@/hooks/useTheme';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { theme } = useTheme();
  
  const handleAddToCart = () => {
    toast.success(`已将 "${service.title}" 添加到购物车`);
    // 在实际应用中，这里会连接到购物车系统
  };
  
  // 根据服务类别获取对应的图标
  const getCategoryIcon = () => {
    switch(service.category) {
      case 'consulting':
        return <i className="fa-solid fa-comments text-blue-500"></i>;
      case 'digital-product':
        return <i className="fa-solid fa-download text-green-500"></i>;
      case 'online-course':
        return <i className="fa-solid fa-graduation-cap text-purple-500"></i>;
      case 'membership':
        return <i className="fa-solid fa-id-card text-amber-500"></i>;
      default:
        return <i className="fa-solid fa-briefcase text-gray-500"></i>;
    }
  };
  
  return (
    <div 
      className={`group rounded-xl overflow-hidden transition-all duration-300 transform ${
        isHovered ? 'scale-[1.02] shadow-xl' : 'shadow-md hover:shadow-lg'
      } ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 服务图片 */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={service.imageUrl} 
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* 类别标签 */}
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-medium flex items-center ${
          theme === 'light' ? 'bg-white/90' : 'bg-gray-900/90'
        } backdrop-blur-sm`}>
          {getCategoryIcon()}
          <span className="ml-2 capitalize">
            {service.category === 'consulting' && '咨询服务'}
            {service.category === 'digital-product' && '数字产品'}
            {service.category === 'online-course' && '在线课程'}
            {service.category === 'membership' && '会员订阅'}
          </span>
        </div>
        
        {/* 热门标签 */}
        {service.popular && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-orange-400 to-pink-500 text-white text-sm font-medium rounded-full">
            热门
          </div>
        )}
      </div>
      
      {/* 服务内容 */}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{service.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{service.description}</p>
        
        {/* 服务特点 */}
        <ul className="space-y-2 mb-5">
          {service.features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
              <i className="fa-solid fa-check text-green-500 mr-2"></i>
              {feature}
            </li>
          ))}
          {service.features.length > 3 && (
            <li className="text-sm text-gray-500 dark:text-gray-400 italic">+{service.features.length - 3} 更多功能</li>
          )}
        </ul>
        
        {/* 价格和操作 */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-700">
          <div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{service.price}</span>
            <span className="text-gray-600 dark:text-gray-300 ml-1">{service.currency}</span>
            {service.duration && (
              <span className="text-sm text-gray-500 dark:text-gray-400 block">{service.duration}</span>
            )}
          </div>
          
           <button 
             onClick={() => window.location.href = `/payment/${service.id}`}
             className={`bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition-all transform hover:scale-105 shadow-md hover:shadow-lg flex items-center ${
               service.style?.accentColor ? `bg-${service.style.accentColor}` : ''
             }`}
           >
             <i className="fa-solid fa-credit-card mr-2"></i>
             <span>立即购买</span>
           </button>
        </div>
      </div>
    </div>
  );
}