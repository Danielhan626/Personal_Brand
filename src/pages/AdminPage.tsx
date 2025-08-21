import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AuthContext } from '@/contexts/authContext';
import { useTheme } from '@/hooks/useTheme';
import { LocalStorage } from '@/lib/utils';
import { services, Service } from '@/mocks/services';

// 管理后台布局组件
const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const { logout } = useContext(AuthContext);
 const navigate = useNavigate();
  const { theme } = useTheme();
  
  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
      {/* 管理后台头部 */}
      <header className={`py-4 px-6 ${theme === 'light' ? 'bg-white shadow-sm' : 'bg-gray-800 shadow-sm'}`}>
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">管理后台</h1>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-sign-out-alt mr-2"></i>退出登录
            </button>
          </div>
        </div>
      </header>
      
      {/* 管理后台内容 */}
      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};

// 登录组件
const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const success = await login(username, password);
      if (success) {
        toast.success('登录成功');
        navigate('/admin');
      } else {
        toast.error('用户名或密码错误');
      }
    } catch (error) {
      toast.error('登录失败，请重试');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className={`w-full max-w-md p-8 rounded-2xl shadow-xl ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}`}>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">管理后台登录</h1>
          <p className="text-gray-600 dark:text-gray-300">请输入管理员凭据登录</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              用户名
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              密码
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-all flex items-center justify-center"
          >
            {loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                登录中...
              </>
            ) : (
              <>
                <i className="fa-solid fa-lock mr-2"></i>
                登录
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

// 服务管理组件
const ServicesManagement = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { theme } = useTheme();
  
  // 加载服务数据
  useEffect(() => {
    const savedServices = LocalStorage.get<Service[]>('services') || services;
    setServices(savedServices);
  }, []);
  
  // 保存服务数据
  const saveServices = (updatedServices: Service[]) => {
    setServices(updatedServices);
    LocalStorage.set('services', updatedServices);
    toast.success('服务数据已更新');
  };
  
  // 编辑服务
  const handleEdit = (service: Service) => {
    setEditingService({...service});
    setIsModalOpen(true);
  };
  
  // 删除服务
  const handleDelete = (id: number) => {
    if (window.confirm('确定要删除此服务吗？')) {
      const updatedServices = services.filter(service => service.id !== id);
      saveServices(updatedServices);
    }
  };
  
  // 保存编辑
  const handleSaveEdit = () => {
    if (!editingService) return;
    
    const updatedServices = services.map(service => 
      service.id === editingService.id ? editingService : service
    );
    
    saveServices(updatedServices);
    setIsModalOpen(false);
    setEditingService(null);
  };
  
  // 处理表单变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!editingService) return;
    
    const { name, value } = e.target;
    setEditingService(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">服务管理</h2>
        <button 
          onClick={() => {
            // 创建新服务
            const newService: Service = {
              id: Date.now(),
              title: '新服务',
              description: '服务描述',
              price: 0,
              currency: 'USD',
              category: 'consulting',
              imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=New%20service%20image%20placeholder&sign=07a7f0b981b74b85fa09d5322a7aa2ee',
              features: ['服务特性1', '服务特性2'],
              popular: false
            };
            
            setEditingService(newService);
            setIsModalOpen(true);
          }}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <i className="fa-solid fa-plus mr-2"></i>添加服务
        </button>
      </div>
      
      {/* 服务列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map(service => (
          <div key={service.id} className={`p-6 rounded-xl ${theme === 'light' ? 'bg-white shadow-md' : 'bg-gray-800 shadow-md'}`}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{service.title}</h3>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleEdit(service)}
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  title="编辑"
                >
                  <i className="fa-solid fa-edit"></i>
                </button>
                <button 
                  onClick={() => handleDelete(service.id)}
                  className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                  title="删除"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{service.description}</p>
            
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {service.price} {service.currency}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm ${
                service.popular 
                  ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' 
                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
              }`}>
                {service.category === 'consulting' && '咨询服务'}
                {service.category === 'digital-product' && '数字产品'}
                {service.category === 'online-course' && '在线课程'}
                {service.category === 'membership' && '会员订阅'}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {/* 编辑服务模态框 */}
      {isModalOpen && editingService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className={`w-full max-w-2xl rounded-xl overflow-hidden ${theme === 'light' ? 'bg-white' : 'bg-gray-800'} shadow-2xl`}>
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {editingService.id > services.length ? '添加新服务' : '编辑服务'}
              </h2>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      服务名称 *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={editingService.title}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      价格 *
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={editingService.price}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      货币 *
                    </label>
                    <select
                      name="currency"
                      value={editingService.currency}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    >
                      <option value="USD">美元 (USD)</option>
                      <option value="CNY">人民币 (CNY)</option>
                      <option value="EUR">欧元 (EUR)</option>
                      <option value="GBP">英镑 (GBP)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      服务类别 *
                    </label>
                    <select
                      name="category"
                      value={editingService.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    >
                      <option value="consulting">咨询服务</option>
                      <option value="digital-product">数字产品</option>
                      <option value="online-course">在线课程</option>
                      <option value="membership">会员订阅</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    服务描述 *
                  </label>
                  <textarea
                    name="description"
                    value={editingService.description}
                    onChange={handleInputChange}
                    rows={4}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    图片URL
                  </label>
                  <input
                    type="text"
                    name="imageUrl"
                    value={editingService.imageUrl}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="popular"
                    checked={editingService.popular || false}
                    onChange={(e) => {
                      if (editingService) {
                        setEditingService({...editingService, popular: e.target.checked});
                      }
                    }}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                  />
                  <label htmlFor="popular" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    标记为热门服务
                  </label>
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-4">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingService(null);
                }}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  theme === 'light' 
                    ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' 
                    : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                }`}
              >
                取消
              </button>
              <button
                onClick={handleSaveEdit}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 网站设置组件
import { WebsiteSettings as SettingsType, defaultSettings } from '@/mocks/settings';

const WebsiteSettings = () => {
  const { theme } = useTheme();
  const [settings, setSettings] = useState<SettingsType>(defaultSettings);
  const [isEditing, setIsEditing] = useState(false);
  const [tempSettings, setTempSettings] = useState<SettingsType>(defaultSettings);
  const [saved, setSaved] = useState(false);
  
  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = LocalStorage.get<SettingsType>('websiteSettings');
    if (savedSettings) {
      setSettings(savedSettings);
      setTempSettings(savedSettings);
    } else {
      LocalStorage.set('websiteSettings', defaultSettings);
    }
  }, []);
  
  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Handle nested fields
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setTempSettings(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof SettingsType] as object,
          [child]: value
        }
      }));
    } else if (name.includes('social.')) {
      const [_, socialKey] = name.split('social.');
      setTempSettings(prev => ({
        ...prev,
        socialLinks: {
          ...prev.socialLinks,
          [socialKey]: value || undefined
        }
      }));
    } else {
      setTempSettings(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };
  
  // Handle checkbox changes
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setTempSettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };
  
  // Save settings
  const saveSettings = () => {
    setSettings(tempSettings);
    LocalStorage.set('websiteSettings', tempSettings);
    setIsEditing(false);
    setSaved(true);
    
    // Show save message for 2 seconds
    setTimeout(() => setSaved(false), 2000);
  };
  
  // Cancel editing
  const cancelEditing = () => {
    setTempSettings(settings);
    setIsEditing(false);
  };
  
  // Reset to default settings
  const resetToDefault = () => {
    if (window.confirm('确定要重置为默认设置吗？此操作不可恢复。')) {
      setSettings(defaultSettings);
      setTempSettings(defaultSettings);
      LocalStorage.set('websiteSettings', defaultSettings);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">网站设置</h2>
        
        <div className="flex space-x-4">
          {isEditing ? (
            <>
              <button 
                onClick={cancelEditing}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  theme === 'light' 
                    ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' 
                    : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                }`}
              >
                取消
              </button>
              <button 
                onClick={saveSettings}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                保存设置
              </button>
            </>
          ) : (
            <>
              {saved && (
                <div className="text-green-600 dark:text-green-400 flex items-center">
                  <i className="fa-solid fa-check mr-2"></i>
                  设置已保存
                </div>
              )}
              <button 
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                编辑设置
              </button>
              <button 
                onClick={resetToDefault}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  theme === 'light' 
                    ? 'bg-red-100 text-red-800 hover:bg-red-200' 
                    : 'bg-red-900/30 text-red-400 hover:bg-red-900/50'
                }`}
              >
                重置默认
              </button>
            </>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Basic Settings Card */}
        <div className={`p-6 rounded-xl ${theme === 'light' ? 'bg-white shadow-md' : 'bg-gray-800 shadow-md'}`}>
          <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white flex items-center">
            <i className="fa-solid fa-cog text-blue-600 mr-2"></i>
            基本信息设置
          </h3>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="siteName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                网站名称 *
              </label>
              <input
                type="text"
                id="siteName"
                name="siteName"
                value={tempSettings.siteName}
                onChange={handleChange}
                disabled={!isEditing}
                required
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            
            <div>
              <label htmlFor="siteDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                网站描述
              </label>
              <textarea
                id="siteDescription"
                name="siteDescription"
                value={tempSettings.siteDescription}
                onChange={handleChange}
                disabled={!isEditing}
                rows={3}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              ></textarea>
            </div>
            
            <div>
              <label htmlFor="themeColor" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                主题颜色
              </label>
              <input
                type="color"
                id="themeColor"
                name="themeColor"
                value={tempSettings.themeColor}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full h-12 p-1 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300' 
                      : 'border-gray-600'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50' 
                      : 'border-gray-700 bg-gray-800'
                }`}
              />
            </div>
            
            <div>
              <label htmlFor="accentColor" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                强调颜色
              </label>
              <input
                type="color"
                id="accentColor"
                name="accentColor"
                value={tempSettings.accentColor}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full h-12 p-1 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300' 
                      : 'border-gray-600'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50' 
                      : 'border-gray-700 bg-gray-800'
                }`}
              />
            </div>
            
            <div>
              <label htmlFor="footerText" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                页脚文本
              </label>
              <input
                type="text"
                id="footerText"
                name="footerText"
                value={tempSettings.footerText}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">使用 {`{year}`} 作为当前年份的占位符</p>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isMaintenanceMode"
                name="isMaintenanceMode"
                checked={tempSettings.isMaintenanceMode}
                onChange={handleCheckboxChange}
                disabled={!isEditing}
                className={`w-4 h-4 text-blue-600 focus:ring-blue-500 border ${
                  theme === 'light' ? 'border-gray-300' : 'border-gray-600 bg-gray-700'
                } rounded`}
              />
              <label htmlFor="isMaintenanceMode" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                启用维护模式
              </label>
            </div>
            
            {tempSettings.isMaintenanceMode && (
              <div>
                <label htmlFor="maintenanceMessage" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  维护模式消息
                </label>
                <textarea
                  id="maintenanceMessage"
                  name="maintenanceMessage"
                  value={tempSettings.maintenanceMessage}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows={2}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isEditing
                      ? theme === 'light' 
                        ? 'border-gray-300 focus:border-blue-500' 
                        : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                      : theme === 'light' 
                        ? 'border-gray-200 bg-gray-50 text-gray-500' 
                        : 'border-gray-700 bg-gray-800 text-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                ></textarea>
              </div>
            )}
          </div>
        </div>
        
        {/* Contact & Social Settings Card */}
        <div className={`p-6 rounded-xl ${theme === 'light' ? 'bg-white shadow-md' : 'bg-gray-800 shadow-md'}`}>
          <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white flex items-center">
            <i className="fa-solid fa-id-card text-blue-600 mr-2"></i>
            联系与社交媒体
          </h3>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                联系邮箱 *
              </label>
              <input
                type="email"
                id="contactEmail"
                name="contactEmail"
                value={tempSettings.contactEmail}
                onChange={handleChange}
                disabled={!isEditing}
                required
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            
            <div>
              <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                联系电话
              </label>
              <input
                type="tel"
                id="contactPhone"
                name="contactPhone"
                value={tempSettings.contactPhone}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                地址
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={tempSettings.address}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">社交媒体链接</h4>
            
            <div>
              <label htmlFor="social.twitter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Twitter
              </label>
              <div className="relative">
                <i className="fa-brands fa-twitter absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="url"
                  id="social.twitter"
                  name="social.twitter"
                  value={tempSettings.socialLinks.twitter || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="https://twitter.com/yourprofile"
                  className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                    isEditing
                      ? theme === 'light' 
                        ? 'border-gray-300 focus:border-blue-500' 
                        : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="social.facebook" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Facebook
              </label>
              <div className="relative">
                <i className="fa-brands fa-facebook absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="url"
                  id="social.facebook"
                  name="social.facebook"
                  value={tempSettings.socialLinks.facebook || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="https://facebook.com/yourprofile"
                  className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                    isEditing
                      ? theme === 'light' 
                        ? 'border-gray-300 focus:border-blue-500' 
                        : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="social.instagram" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Instagram
              </label>
              <div className="relative">
                <i className="fa-brands fa-instagram absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="url"
                  id="social.instagram"
                  name="social.instagram"
                  value={tempSettings.socialLinks.instagram || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="https://instagram.com/yourprofile"
                  className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                    isEditing
                      ? theme === 'light' 
                        ? 'border-gray-300 focus:border-blue-500' 
                        : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="social.linkedin" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                LinkedIn
              </label>
              <div className="relative">
                <i className="fa-brands fa-linkedin absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="url"
                  id="social.linkedin"
                  name="social.linkedin"
                  value={tempSettings.socialLinks.linkedin || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                    isEditing
                      ? theme === 'light' 
                        ? 'border-gray-300 focus:border-blue-500' 
                        : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="social.youtube" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                YouTube
              </label>
              <div className="relative">
                <i className="fa-brands fa-youtube absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="url"
                  id="social.youtube"
                  name="social.youtube"
                  value={tempSettings.socialLinks.youtube || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="https://youtube.com/yourchannel"
                  className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                    isEditing
                      ? theme === 'light' 
                        ? 'border-gray-300 focus:border-blue-500' 
                        : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Homepage Banner Settings */}
      <div className={`mt-8 p-6 rounded-xl ${theme === 'light' ? 'bg-white shadow-md' : 'bg-gray-800 shadow-md'}`}>
        <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white flex items-center">
          <i className="fa-solid fa-image text-blue-600 mr-2"></i>
          首页横幅设置
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="homepageBanner.title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                横幅标题
              </label>
              <input
                type="text"
                id="homepageBanner.title"
                name="homepageBanner.title"
                value={tempSettings.homepageBanner.title}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            
            <div>
              <label htmlFor="homepageBanner.subtitle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                横幅副标题
              </label>
              <textarea
                id="homepageBanner.subtitle"
                name="homepageBanner.subtitle"
                value={tempSettings.homepageBanner.subtitle}
                onChange={handleChange}
                disabled={!isEditing}
                rows={3}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              ></textarea>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="homepageBanner.buttonText" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  按钮文本
                </label>
                <input
                  type="text"
                  id="homepageBanner.buttonText"
                  name="homepageBanner.buttonText"
                  value={tempSettings.homepageBanner.buttonText}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isEditing
                      ? theme === 'light' 
                        ? 'border-gray-300 focus:border-blue-500' 
                        : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
              
              <div>
                <label htmlFor="homepageBanner.buttonUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  按钮链接
                </label>
                <input
                  type="text"
                  id="homepageBanner.buttonUrl"
                  name="homepageBanner.buttonUrl"
                  value={tempSettings.homepageBanner.buttonUrl}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isEditing
                      ? theme === 'light' 
                        ? 'border-gray-300 focus:border-blue-500' 
                        : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="homepageBanner.imageUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                横幅图片URL
              </label>
              <input
                type="text"
                id="homepageBanner.imageUrl"
                name="homepageBanner.imageUrl"
                value={tempSettings.homepageBanner.imageUrl}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isEditing
                    ? theme === 'light' 
                      ? 'border-gray-300 focus:border-blue-500' 
                      : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
                    : theme === 'light' 
                      ? 'border-gray-200 bg-gray-50 text-gray-500' 
                      : 'border-gray-700 bg-gray-800 text-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
          </div>
          
          <div>
            <div className="rounded-xl overflow-hidden shadow-md h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              {tempSettings.homepageBanner.imageUrl ? (
                <img 
                  src={tempSettings.homepageBanner.imageUrl} 
                  alt="Homepage Banner Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-6">
                  <i className="fa-solid fa-image text-4xl text-gray-400 mb-2"></i>
                  <p className="text-gray-500 dark:text-gray-400">横幅图片预览</p>
                </div>
              )}
            </div>
            
            <div className={`mt-4 p-4 rounded-lg ${theme === 'light' ? 'bg-blue-50' : 'bg-blue-900/20'}`}>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">预览</h4>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{tempSettings.homepageBanner.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{tempSettings.homepageBanner.subtitle}</p>
                <button className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm">
                  {tempSettings.homepageBanner.buttonText}
                  <i className="fa-solid fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 订单管理组件
import { orders, Order } from '@/mocks/orders';

const OrdersManagement = () => {
  const { theme } = useTheme();
  const [ordersData, setOrdersData] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  
  // Load orders from localStorage or use mock data
  useEffect(() => {
    const savedOrders = LocalStorage.get<Order[]>('orders');
    if (savedOrders) {
      setOrdersData(savedOrders);
      setFilteredOrders(savedOrders);
    } else {
      setOrdersData(orders);
      setFilteredOrders(orders);
      LocalStorage.set('orders', orders);
    }
  }, []);
  
  // Apply filters
  useEffect(() => {
    let result = [...ordersData];
    
    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(order => order.status === statusFilter);
    }
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(order => 
        order.orderNumber.toLowerCase().includes(query) ||
        order.customerName.toLowerCase().includes(query) ||
        order.serviceName.toLowerCase().includes(query) ||
        order.customerEmail.toLowerCase().includes(query)
      );
    }
    
    setFilteredOrders(result);
  }, [statusFilter, searchQuery, ordersData]);
  
  // Update order status
  const updateOrderStatus = (id: number, newStatus: Order['status']) => {
    const updatedOrders = ordersData.map(order => 
      order.id === id ? { ...order, status: newStatus, updatedAt: new Date().toISOString() } : order
    );
    
    setOrdersData(updatedOrders);
    LocalStorage.set('orders', updatedOrders);
    
    // If currently viewing this order, update it
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };
  
  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  // Get status badge class
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'refunded':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };
  
  // Get payment method icon
  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'wise':
        return <i className="fa-solid fa-exchange text-blue-600"></i>;
      case 'credit-card':
        return <i className="fa-solid fa-credit-card text-blue-600"></i>;
      case 'paypal':
        return <i className="fa-brands fa-paypal text-blue-600"></i>;
      case 'wechat':
        return <i className="fa-brands fa-weixin text-green-600"></i>;
      case 'alipay':
        return <i className="fa-brands fa-alipay text-blue-600"></i>;
      default:
        return <i className="fa-solid fa-money-bill text-gray-600"></i>;
    }
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">订单管理</h2>
        <div className="flex space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="搜索订单..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                theme === 'light' 
                  ? 'border-gray-300 focus:border-blue-500' 
                  : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            <i className="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`${
              theme === 'light' 
                ? 'border-gray-300 focus:border-blue-500' 
                : 'border-gray-600 focus:border-blue-500 bg-gray-700 text-white'
            } border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
          >
            <option value="all">所有状态</option>
            <option value="pending">待处理</option>
            <option value="completed">已完成</option>
            <option value="failed">支付失败</option>
            <option value="refunded">已退款</option>
          </select>
        </div>
      </div>
      
      <div className={`rounded-xl overflow-hidden ${theme === 'light' ? 'bg-white shadow-md' : 'bg-gray-800 shadow-md'}`}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className={`${theme === 'light' ? 'bg-gray-50' : 'bg-gray-850'}`}>
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  订单号
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  客户
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  服务
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  金额
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  支付方式
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  状态
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  日期
                </th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr 
                    key={order.id}
                    className={`hover:${theme === 'light' ? 'bg-gray-50' : 'bg-gray-750'} cursor-pointer transition-colors`}
                    onClick={() => {
                      setSelectedOrder(order);
                      setIsModalOpen(true);
                    }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {order.orderNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      <div className="flex flex-col">
                        <span>{order.customerName}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{order.customerEmail}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      {order.serviceName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      ${order.amount.toFixed(2)} {order.currency}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      <div className="flex items-center">
                        {getPaymentIcon(order.paymentMethod)}
                        <span className="ml-2 capitalize">
                          {order.paymentMethod === 'wise' && 'Wise'}
                          {order.paymentMethod === 'credit-card' && '信用卡'}
                          {order.paymentMethod === 'paypal' && 'PayPal'}
                          {order.paymentMethod === 'wechat' && '微信支付'}
                          {order.paymentMethod === 'alipay' && '支付宝'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(order.status)}`}>
                        {order.status === 'pending' && '待处理'}
                        {order.status === 'completed' && '已完成'}
                        {order.status === 'failed' && '支付失败'}
                        {order.status === 'refunded' && '已退款'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(order);
                          setIsModalOpen(true);
                        }}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3"
                      >
                        查看
                      </button>
                    </td>
                  </tr>
                ))
              ) : (<tr>
                  <td colSpan={8} className="px-6 py-10 text-center text-gray-500 dark:text-gray-400">
                    <div className="flex flex-col items-center">
                      <i className="fa-solid fa-search text-2xl mb-2"></i>
                      <p>没有找到符合条件的订单</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Order Detail Modal */}
      {isModalOpen && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className={`w-full max-w-2xl rounded-xl overflow-hidden ${theme === 'light' ? 'bg-white' : 'bg-gray-800'} shadow-2xl`}>
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">订单详情 #{selectedOrder.orderNumber}</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">订单信息</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">订单号:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedOrder.orderNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">订单日期:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatDate(selectedOrder.createdAt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">最后更新:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatDate(selectedOrder.updatedAt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">支付方式:</span>
                      <div className="flex items-center">
                        {getPaymentIcon(selectedOrder.paymentMethod)}
                        <span className="ml-2 capitalize font-medium">
                          {selectedOrder.paymentMethod === 'wise' && 'Wise'}
                          {selectedOrder.paymentMethod === 'credit-card' && '信用卡'}
                          {selectedOrder.paymentMethod === 'paypal' && 'PayPal'}
                          {selectedOrder.paymentMethod === 'wechat' && '微信支付'}
                          {selectedOrder.paymentMethod === 'alipay' && '支付宝'}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">订单状态:</span>
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(selectedOrder.status)}`}>
                        {selectedOrder.status === 'pending' && '待处理'}
                        {selectedOrder.status === 'completed' && '已完成'}
                        {selectedOrder.status === 'failed' && '支付失败'}
                        {selectedOrder.status === 'refunded' && '已退款'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">客户信息</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">客户姓名:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedOrder.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">电子邮箱:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedOrder.customerEmail}</span>
                    </div>
                    {selectedOrder.address && (
                      <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">地址:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{selectedOrder.address}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">购买服务</h3>
                <div className={`p-4 rounded-lg ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-750'}`}>
                  <div className="flex items-start">
                    <div className={`w-12 h-12 rounded flex items-center justify-center flex-shrink-0 ${theme === 'light' ? 'bg-blue-100' : 'bg-blue-900/30'}`}>
                      <i className="fa-solid fa-briefcase text-blue-600 dark:text-blue-400 text-xl"></i>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-gray-900 dark:text-white">{selectedOrder.serviceName}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">服务 ID: #{selectedOrder.serviceId}</p>
                    </div>
                    <div className="ml-auto font-bold text-gray-900 dark:text-white">
                      ${selectedOrder.amount.toFixed(2)} {selectedOrder.currency}
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedOrder.notes && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">订单备注</h3>
                  <div className={`p-4 rounded-lg ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-750'}`}>
                    <p className="text-gray-700 dark:text-gray-300">{selectedOrder.notes}</p>
                  </div>
                </div>
              )}
              
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">订单状态管理</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'pending')}
                    disabled={selectedOrder.status === 'pending'}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedOrder.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 cursor-not-allowed'
                        : 'bg-yellow-600 text-white hover:bg-yellow-700'
                    }`}
                  >
                    标记为待处理
                  </button>
                  
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'completed')}
                    disabled={selectedOrder.status === 'completed'}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedOrder.status === 'completed'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 cursor-not-allowed'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    标记为已完成
                  </button>
                  
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'failed')}
                    disabled={selectedOrder.status === 'failed'}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedOrder.status === 'failed'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 cursor-not-allowed'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    标记为支付失败
                  </button>
                  
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'refunded')}
                    disabled={selectedOrder.status === 'refunded'}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedOrder.status === 'refunded'
                        ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 cursor-not-allowed'
                        : 'bg-gray-600 text-white hover:bg-gray-700'
                    }`}
                  >
                    标记为已退款
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className={`px-6 py-2 rounded-lg transition-colors ${
                  theme === 'light' 
                    ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' 
                    : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                }`}
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 主管理页面组件
export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('services');
  const { isAuthenticated } = useContext(AuthContext);
  
  // 如果未登录，显示登录页面
  if (!isAuthenticated) {
    return <AdminLogin />;
  }
  
  return (
    <AdminLayout>
      {/* 管理标签页 */}
      <div className="mb-8 border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('services')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'services'
                ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            <i className="fa-solid fa-briefcase mr-2"></i>服务管理
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'orders'
                ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            <i className="fa-solid fa-shopping-cart mr-2"></i>订单管理
          </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'settings'
                  ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <i className="fa-solid fa-cog mr-2"></i>网站设置
            </button>
            <button
              onClick={() => setActiveTab('lifestyle')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'lifestyle'
                  ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <i className="fa-solid fa-camera mr-2"></i>生活内容管理
            </button>
            <button
              onClick={() => setActiveTab('social')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'social'
                  ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <i className="fa-solid fa-share-alt mr-2"></i>自媒体分享
            </button>
           </nav>
         </div>
         
         {/* 标签页内容 */}
         <div>
           {activeTab === 'services' && <ServicesManagement />}
           {activeTab === 'orders' && <OrdersManagement />}
           {activeTab === 'settings' && <WebsiteSettings />}
           {activeTab === 'lifestyle' && <LifestyleContentManagement />}
           {activeTab === 'social' && <SocialMediaManagement />}
         </div>
       </AdminLayout>
     );
   }
   
   // 标签输入组件
   const TagInput = ({ 
     tags, 
     onChange, 
     placeholder = "添加标签..." 
   }: { 
     tags: string[], 
     onChange: (tags: string[]) => void,
     placeholder?: string
   }) => {
     const [inputValue, setInputValue] = useState('');
     const { theme } = useTheme();
     
     const handleKeyDown = (e: React.KeyboardEvent) => {
       if ((e.key === 'Enter' || e.key === ',') && inputValue.trim()) {
         e.preventDefault();
         if (!tags.includes(inputValue.trim())) {
           onChange([...tags, inputValue.trim()]);
         }
         setInputValue('');
       }
     };
     
     const removeTag = (indexToRemove: number) => {
       onChange(tags.filter((_, index) => index !== indexToRemove));
     };
     
     return (
       <div className={`flex flex-wrap items-center p-2 border rounded-lg ${
         theme === 'light' ? 'border-gray-300' : 'border-gray-600 bg-gray-700'
       }`}>
         {tags.map((tag, index) => (
           <div key={index} className={`flex items-center mr-2 mb-2 px-3 py-1 rounded-full text-sm ${
             theme === 'light' ? 'bg-gray-100 text-gray-800' : 'bg-gray-600 text-gray-200'
           }`}>
             {tag}
             <button
               type="button"
               onClick={() => removeTag(index)}
               className="ml-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
             >
               <i className="fa-solid fa-times-circle"></i>
             </button>
           </div>
         ))}
         
         <input
           type="text"
           value={inputValue}
           onChange={(e) => setInputValue(e.target.value)}
           onKeyDown={handleKeyDown}
           placeholder={placeholder}
           className={`flex-grow border-none outline-none bg-transparent text-sm ${
             theme === 'light' ? 'text-gray-900' : 'text-gray-200'
           }`}
         />
       </div>
     );
   };
   
   // 生活内容管理组件
   const LifestyleContentManagement = () => {
     const [contentItems, setContentItems] = useState<LifestyleContent[]>([]);
     const [editingItem, setEditingItem] = useState<LifestyleContent | null>(null);
     const [isModalOpen, setIsModalOpen] = useState(false);
     const [isLoading, setIsLoading] = useState(true);
     const { theme } = useTheme();
     
     // 加载生活内容数据
     useEffect(() => {
       const loadContent = () => {
         setIsLoading(true);
         const content = LocalStorage.getLifestyleContent();
         setContentItems(content);
         setIsLoading(false);
       };
       
       loadContent();
     }, []);
     
     // 保存生活内容数据
     const saveContent = (updatedContent: LifestyleContent[]) => {
       setContentItems(updatedContent);
       LocalStorage.setLifestyleContent(updatedContent);
       toast.success('生活内容已更新');
     };
     
     // 添加新内容
     const handleAddNew = () => {
       const newItem: LifestyleContent = {
         id: Date.now(),
         title: '新内容标题',
         description: '请输入内容描述...',
         imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=New%20lifestyle%20content%20placeholder&sign=1fae2929b4b7a34bb7d2f70183dd4658',
         date: new Date().toISOString().split('T')[0],
         location: '',
         tags: [],
         isFeatured: false
       };
       
       setEditingItem(newItem);
       setIsModalOpen(true);
     };
     
     // 编辑内容
     const handleEdit = (item: LifestyleContent) => {
       setEditingItem({...item});
       setIsModalOpen(true);
     };
     
     // 删除内容
     const handleDelete = (id: number) => {
       if (window.confirm('确定要删除此内容吗？')) {
         const updatedContent = contentItems.filter(item => item.id !== id);
         saveContent(updatedContent);
       }
     };
     
     // 保存编辑
     const handleSaveEdit = () => {
       if (!editingItem) return;
       
       const updatedContent = contentItems.find(item => item.id === editingItem.id)
         ? contentItems.map(item => item.id === editingItem.id ? editingItem : item)
         : [...contentItems, editingItem];
       
       saveContent(updatedContent);
       setIsModalOpen(false);
       setEditingItem(null);
     };
     
     // 处理表单变化
     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
       if (!editingItem) return;
       
       const { name, value } = e.target;
       setEditingItem(prev => ({
         ...prev,
         [name]: value
       }));
     };
     
     // 处理标签变化
     const handleTagChange = (tags: string[]) => {
       if (editingItem) {
         setEditingItem(prev => ({...prev, tags}));
       }
     };
     
     // 处理特色内容切换
     const handleFeaturedToggle = (id: number) => {
       const updatedContent = contentItems.map(item => 
         item.id === id ? {...item, isFeatured: !item.isFeatured} : item
       );
       saveContent(updatedContent);
     };
     
     if (isLoading) {
       return (
         <div className="flex justify-center items-center h-64">
           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
         </div>
       );
     }
     
     return (
       <div>
         <div className="flex justify-between items-center mb-8">
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white">生活内容管理</h2>
           <button 
             onClick={handleAddNew}
             className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
           >
             <i className="fa-solid fa-plus mr-2"></i>添加新内容
           </button>
         </div>
         
         {/* 内容列表 */}
         <div className={`rounded-xl overflow-hidden ${theme === 'light' ? 'bg-white shadow-md' : 'bg-gray-800'}`}>
           <div className="overflow-x-auto">
             <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
               <thead className={`${theme === 'light' ? 'bg-gray-50' : 'bg-gray-850'}`}>
                 <tr>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     图片
                   </th>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     标题
                   </th>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     日期
                   </th>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     位置
                   </th>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     标签
                   </th>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     特色
                   </th>
                   <th scope="col" className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     操作
                   </th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                 {contentItems.length > 0 ? (
                   contentItems.map((item) => (
                     <tr key={item.id} className={`hover:${theme === 'light' ? 'bg-gray-50' : 'bg-gray-750'} transition-colors`}>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <img 
                           src={item.imageUrl} 
                           alt={item.title}
                           className="w-16 h-16 object-cover rounded-lg"
                         />
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <div className="font-medium text-gray-900 dark:text-white">{item.title}</div>
                         <div className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{item.description}</div>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                         {item.date}
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                         {item.location || '-'}
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <div className="flex flex-wrap gap-1">
                           {item.tags.map((tag, index) => (
                             <span key={index} className={`px-2 py-1 rounded-full text-xs ${
                               theme === 'light' ? 'bg-gray-100 text-gray-800' : 'bg-gray-600 text-gray-200'
                             }`}>
                               {tag}
                             </span>
                           ))}
                         </div>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <button 
                           onClick={() => handleFeaturedToggle(item.id)}
                           className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                             item.isFeatured
                               ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                               : `${theme === 'light' ? 'bg-gray-100 text-gray-400' : 'bg-gray-700 text-gray-500'}`
                           }`}
                         >
                           {item.isFeatured && <i className="fa-solid fa-star"></i>}
                         </button>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                         <button 
                           onClick={() => handleEdit(item)}
                           className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3"
                         >
                           编辑
                         </button>
                         <button 
                           onClick={() => handleDelete(item.id)}
                           className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                         >
                           删除
                         </button>
                       </td>
                     </tr>
                   ))
                 ) : (
                   <tr>
                     <td colSpan={7} className="px-6 py-10 text-center text-gray-500 dark:text-gray-400">
                       <div className="flex flex-col items-center">
                         <i className="fa-solid fa-image text-2xl mb-2"></i>
                         <p>暂无生活内容，请添加新内容</p>
                       </div>
                     </td>
                   </tr>
                 )}
               </tbody>
             </table>
           </div>
         </div>
         
         {/* 编辑内容模态框 */}
         {isModalOpen && editingItem && (
           <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
             <div className={`w-full max-w-2xl rounded-xl overflow-hidden ${theme === 'light' ? 'bg-white' : 'bg-gray-800'} shadow-2xl max-h-[90vh] flex flex-col`}>
               <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                 <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                   {editingItem.id > contentItems.length ? '添加新内容' : '编辑生活内容'}
                 </h2>
               </div>
               
               <div className="p-6 flex-grow overflow-y-auto">
                 <form className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                         内容标题 *
                       </label>
                       <input
                         type="text"
                         name="title"
                         value={editingItem.title}
                         onChange={handleInputChange}
                         required
                         className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                       />
                     </div>
                     
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                         日期 *
                       </label>
                       <input
                         type="date"
                         name="date"
                         value={editingItem.date}
                         onChange={handleInputChange}
                         required
                         className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                       />
                     </div>
                     
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                         位置
                       </label>
                       <input
                         type="text"
                         name="location"
                         value={editingItem.location}
                         onChange={handleInputChange}
                         className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                         placeholder="例如：巴厘岛, 印尼"
                       />
                     </div>
                     
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                         标签
                       </label>
                       <TagInput 
                         tags={editingItem.tags} 
                         onChange={handleTagChange} 
                         placeholder="输入标签并按回车添加"
                       />
                     </div>
                   </div>
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                       内容描述 *
                     </label>
                     <textarea
                       name="description"
                       value={editingItem.description}
                       onChange={handleInputChange}
                       rows={4}
                       required
                       className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                     ></textarea>
                   </div>
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                       图片
                     </label>
                     <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg">
                       <div className="space-y-1 text-center">
                         <i className="fa-solid fa-cloud-upload text-3xl text-gray-400"></i>
                         <div className="flex text-sm text-gray-600 dark:text-gray-400">
                           <label
                             htmlFor="file-upload"
                             className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-900 dark:bg-gray-700 dark:text-blue-400 dark:hover:text-blue-300"
                           >
                             <span>上传图片</span>
                             <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                           </label>
                           <p className="pl-1">或拖拽文件</p>
                         </div>
                         <p className="text-xs text-gray-500 dark:text-gray-500">
                           PNG, JPG 或 GIF (最大 10MB)
                         </p>
                       </div>
                     </div>
                     
                     {editingItem.imageUrl && (
                       <div className="mt-4">
                         <img 
                           src={editingItem.imageUrl} 
                           alt="预览"
                           className="max-w-full h-64 object-cover rounded-lg"
                         />
                       </div>
                     )}
                   </div>
                   
                   <div className="flex items-center">
                     <input
                       type="checkbox"
                       id="isFeatured"
                       checked={editingItem.isFeatured}
                       onChange={(e) => {
                         if (editingItem) {
                           setEditingItem({...editingItem, isFeatured: e.target.checked});
                         }
                       }}
                       className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                     />
                     <label htmlFor="isFeatured" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                       设为特色内容
                     </label>
                   </div>
                 </form>
               </div>
               
               <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-4">
                 <button
                   onClick={() => {
                     setIsModalOpen(false);
                     setEditingItem(null);
                   }}
                   className={`px-4 py-2 rounded-lg transition-colors ${
                     theme === 'light' 
                       ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' 
                       : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                   }`}
                 >
                   取消
                 </button>
                 <button
                   onClick={handleSaveEdit}
                   className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                 >
                   保存
                 </button>
               </div>
             </div>
           </div>
         )}
       </div>
     );
   };
   
   // 自媒体分享管理组件
   const SocialMediaManagement = () => {
     const [socialPosts, setSocialPosts] = useState<SocialMediaPost[]>([]);
     const [editingPost, setEditingPost] = useState<SocialMediaPost | null>(null);
     const [isModalOpen, setIsModalOpen] = useState(false);
     const [isLoading, setIsLoading] = useState(true);
     const { theme } = useTheme();
     
     // 平台选项
     const platformOptions = [
       { value: 'instagram', label: 'Instagram', icon: 'fa-instagram', color: 'text-pink-500' },
       { value: 'twitter', label: 'Twitter', icon: 'fa-twitter', color: 'text-blue-400' },
       { value: 'facebook', label: 'Facebook', icon: 'fa-facebook', color: 'text-blue-600' },
       { value: 'youtube', label: 'YouTube', icon: 'fa-youtube', color: 'text-red-500' },
       { value: 'linkedin', label: 'LinkedIn', icon: 'fa-linkedin', color: 'text-blue-700' }
     ];
     
     // 加载社交媒体数据
     useEffect(() => {
       const loadPosts = () => {
         setIsLoading(true);
         const posts = LocalStorage.getSocialMediaPosts();
         setSocialPosts(posts);
         setIsLoading(false);
       };
       
       loadPosts();
     }, []);
     
     // 保存社交媒体数据
     const savePosts = (updatedPosts: SocialMediaPost[]) => {
       setSocialPosts(updatedPosts);
       LocalStorage.setSocialMediaPosts(updatedPosts);
       toast.success('社交媒体帖子已更新');
     };
     
     // 添加新帖子
     const handleAddNew = () => {
       const newPost: SocialMediaPost = {
         id: Date.now(),
         platform: 'instagram',
         content: '',
         imageUrl: '',
         postUrl: '',
         date: new Date().toISOString().split('T')[0],
         likes: 0,
         comments: 0
       };
       
       setEditingPost(newPost);
       setIsModalOpen(true);
     };
     
     // 编辑帖子
     const handleEdit = (post: SocialMediaPost) => {
       setEditingPost({...post});
       setIsModalOpen(true);
     };
     
     // 删除帖子
     const handleDelete = (id: number) => {
       if (window.confirm('确定要删除此帖子吗？')) {
         const updatedPosts = socialPosts.filter(post => post.id !== id);
         savePosts(updatedPosts);
       }
     };
     
     // 保存编辑
     const handleSaveEdit = () => {
       if (!editingPost) return;
       
       const updatedPosts = socialPosts.find(post => post.id === editingPost.id)
         ? socialPosts.map(post => post.id === editingPost.id ? editingPost : post)
         : [...socialPosts, editingPost];
       
       savePosts(updatedPosts);
       setIsModalOpen(false);
       setEditingPost(null);
     };
     
     // 处理表单变化
     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
       if (!editingPost) return;
       
       const { name, value } = e.target;
       setEditingPost(prev => ({
         ...prev,
         [name]: value
       }));
     };
     
     // 处理平台选择
     const handlePlatformChange = (platform: string) => {
       if (editingPost) {
         setEditingPost(prev => ({...prev, platform}));
       }
     };
     
     if (isLoading) {
       return (
         <div className="flex justify-center items-center h-64">
           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
         </div>
       );
     }
     
     return (
       <div>
         <div className="flex justify-between items-center mb-8">
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white">自媒体分享管理</h2>
           <button 
             onClick={handleAddNew}
             className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
           >
             <i className="fa-solid fa-plus mr-2"></i>添加新帖子
           </button>
         </div>
         
         {/* 平台筛选器 */}
         <div className="mb-6 overflow-x-auto pb-2">
           <div className="flex space-x-2 min-w-max">
             <button
               onClick={() => setSocialPosts(LocalStorage.getSocialMediaPosts())}
               className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                 'bg-blue-600 text-white shadow-md'
               }`}
             >
               所有平台
             </button>
             
             {platformOptions.map(platform => (
               <button
                 key={platform.value}
                 onClick={() => {
                   const allPosts = LocalStorage.getSocialMediaPosts();
                   setSocialPosts(allPosts.filter(post => post.platform === platform.value));
                 }}
                 className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap flex items-center ${
                   `${theme === 'light' ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}`
                 }`}
               >
                 <i className={`fa-brands ${platform.icon} ${platform.color} mr-2`}></i>
                 {platform.label}
               </button>
             ))}
           </div>
         </div>
         
         {/* 帖子列表 */}
         <div className={`rounded-xl overflow-hidden ${theme === 'light' ? 'bg-white shadow-md' : 'bg-gray-800'}`}>
           <div className="overflow-x-auto">
             <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
               <thead className={`${theme === 'light' ? 'bg-gray-50' : 'bg-gray-850'}`}>
                 <tr>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     平台
                   </th>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     内容
                   </th>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     日期
                   </th>
                   <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     互动
                   </th>
                   <th scope="col" className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     操作
                   </th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                 {socialPosts.length > 0 ? (
                   socialPosts.map((post) => {
                     const platformInfo = platformOptions.find(p => p.value === post.platform);
                     
                     return (
                       <tr key={post.id} className={`hover:${theme === 'light' ? 'bg-gray-50' : 'bg-gray-750'} transition-colors`}>
                         <td className="px-6 py-4 whitespace-nowrap">
                           <div className="flex items-center">
                             <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                               theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'
                             } mr-3`}>
                               <i className={`fa-brands ${platformInfo?.icon} ${platformInfo?.color}`}></i>
                             </div>
                             <div>
                               <div className="font-medium text-gray-900 dark:text-white capitalize">
                                 {post.platform}
                               </div>
                             </div>
                           </div>
                         </td>
                         <td className="px-6 py-4">
                           <div className="flex items-start">
                             {post.imageUrl && (
                               <img 
                                 src={post.imageUrl} 
                                 alt="Post thumbnail"
                                 className="w-16 h-16 object-cover rounded-lg mr-4"
                               />
                             )}
                             <div>
                               <div className="text-sm text-gray-900 dark:text-white line-clamp-2">{post.content}</div>
                               {post.postUrl && (
                                 <a 
                                   href={post.postUrl} 
                                   target="_blank" 
                                   rel="noopener noreferrer"
                                   className="text-xs text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mt-1 inline-block"
                                 >
                                   查看原帖 <i className="fa-solid fa-external-link ml-1"></i>
                                 </a>
                               )}
                             </div>
                           </div>
                         </td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                           {post.date}
                         </td>
                         <td className="px-6 py-4 whitespace-nowrap">
                           <div className="flex space-x-4">
                             <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                               <i className="fa-solid fa-heart text-red-500 mr-1"></i>
                               <span>{post.likes}</span>
                             </div>
                             <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                               <i className="fa-solid fa-comment text-blue-500 mr-1"></i>
                               <span>{post.comments}</span>
                             </div>
                           </div>
                         </td>
                         <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                           <button 
                             onClick={() => handleEdit(post)}
                             className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3"
                           >
                             编辑
                           </button>
                           <button 
                             onClick={() => handleDelete(post.id)}
                             className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                           >
                             删除
                           </button>
                         </td>
                       </tr>
                     );
                   })
                 ) : (
                   <tr>
                     <td colSpan={5} className="px-6 py-10 text-center text-gray-500 dark:text-gray-400">
                       <div className="flex flex-col items-center">
                         <i className="fa-solid fa-share-alt text-2xl mb-2"></i>
                         <p>暂无社交媒体帖子，请添加新帖子</p>
                       </div>
                     </td>
                   </tr>
                 )}
               </tbody>
             </table>
           </div>
         </div>
         
         {/* 编辑帖子模态框 */}
         {isModalOpen && editingPost && (
           <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
             <div className={`w-full max-w-2xl rounded-xl overflow-hidden ${theme === 'light' ? 'bg-white' : 'bg-gray-800'} shadow-2xl max-h-[90vh] flex flex-col`}>
               <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                 <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                   {editingPost.id > socialPosts.length ? '添加新帖子' : '编辑社交媒体帖子'}
                 </h2>
               </div>
               
               <div className="p-6 flex-grow overflow-y-auto">
                 <form className="space-y-6">
                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                       选择平台 *
                     </label>
                     <div className="grid grid-cols-3 gap-3">
                       {platformOptions.map(platform => (
                         <button
                           key={platform.value}
                           type="button"
                           onClick={() => handlePlatformChange(platform.value)}
                           className={`p-4 rounded-lg transition-colors border-2 ${
                             editingPost.platform === platform.value
                               ? 'border-blue-500 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-400'
                               : `${theme === 'light' ? 'border-gray-200 bg-gray-50 hover:bg-gray-100' : 'border-gray-700 bg-gray-800 hover:bg-gray-750'}`
                           } flex flex-col items-center justify-center`}
                         >
                           <i className={`fa-brands ${platform.icon} ${platform.color} text-2xl mb-2`}></i>
                           <span className="capitalize">{platform.value}</span>
                         </button>
                       ))}
                     </div>
                   </div>
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                       帖子内容 *
                     </label>
                     <textarea
                       name="content"
                       value={editingPost.content}
                       onChange={handleInputChange}
                       rows={4}
                       required
                       className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                       placeholder="输入帖子内容..."
                     ></textarea>
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                         帖子链接
                       </label>
                       <input
                         type="url"
                         name="postUrl"
                         value={editingPost.postUrl}
                         onChange={handleInputChange}
                         className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                         placeholder="https://..."
                       />
                     </div>
                     
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                         发布日期 *
                       </label>
                       <input
                         type="date"
                         name="date"
                         value={editingPost.date}
                         onChange={handleInputChange}
                         required
                         className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                       />
                     </div>
                   </div>
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                       图片
                     </label>
                     <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg">
                       <div className="space-y-1 text-center">
                         <i className="fa-solid fa-cloud-upload text-3xl text-gray-400"></i>
                         <div className="flex text-sm text-gray-600 dark:text-gray-400">
                           <label
                             htmlFor="social-file-upload"
                             className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-900 dark:bg-gray-700 dark:text-blue-400 dark:hover:text-blue-300"
                           >
                             <span>上传图片</span>
                             <input id="social-file-upload" name="social-file-upload" type="file" className="sr-only" />
                           </label>
                           <p className="pl-1">或拖拽文件</p>
                         </div>
                         <p className="text-xs text-gray-500 dark:text-gray-500">
                           PNG, JPG 或 GIF (最大 10MB)
                         </p>
                       </div>
                     </div>
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                         点赞数
                       </label>
                       <input
                         type="number"
                         name="likes"
                         value={editingPost.likes}
                         onChange={handleInputChange}
                         min="0"
                         className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                       />
                     </div>
                     
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                         评论数
                       </label>
                       <input
                         type="number"
                         name="comments"
                         value={editingPost.comments}
                         onChange={handleInputChange}
                         min="0"
                         className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                       />
                     </div>
                   </div>
                 </form>
               </div>
               
               <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-4">
                 <button
                   onClick={() => {
                     setIsModalOpen(false);
                     setEditingPost(null);
                   }}
                   className={`px-4 py-2 rounded-lg transition-colors ${
                     theme === 'light' 
                       ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' 
                       : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                   }`}
                 >
                   取消
                 </button>
                 <button
                   onClick={handleSaveEdit}
                   className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                 >
                   保存
                 </button>
               </div>
             </div>
           </div>
         )}
       </div>
     );
   }