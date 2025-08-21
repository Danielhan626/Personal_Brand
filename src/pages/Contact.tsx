import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTheme } from '@/hooks/useTheme';

// 表单字段接口
interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  service: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    service: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [animatedElements, setAnimatedElements] = useState<Record<string, boolean>>({});
  const { theme } = useTheme();
  
  // 服务选项
  const serviceOptions = [
    { value: 'general', label: '一般咨询' },
    { value: 'consulting', label: '数字游民咨询服务' },
    { value: 'digital-product', label: '数字产品购买' },
    { value: 'online-course', label: '在线课程咨询' },
    { value: 'membership', label: '会员订阅咨询' },
    { value: 'collaboration', label: '合作机会' }
  ];
  
  // 表单输入变化处理
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // 清除对应字段的错误
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  // 表单验证
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      errors.name = '请输入您的姓名';
    }
    
    if (!formData.email.trim()) {
      errors.email = '请输入您的邮箱';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = '请输入有效的邮箱地址';
    }
    
    if (!formData.subject.trim()) {
      errors.subject = '请输入主题';
    }
    
    if (!formData.message.trim()) {
      errors.message = '请输入您的留言';
    } else if (formData.message.trim().length < 10) {
      errors.message = '留言至少需要10个字符';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  // 表单提交处理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // 模拟API请求
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 显示成功提示
      toast.success('您的留言已成功发送！我会尽快回复您。');
      
      // 重置表单
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        service: 'general'
      });
    } catch (error) {
      toast.error('发送失败，请稍后重试。');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // 处理滚动动画
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimatedElements(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );
    
    // 观察所有需要动画的元素
    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* 页面标题 */}
        <section className={`py-24 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                联系<span className="text-blue-600 dark:text-blue-400">我</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                无论您有任何问题、合作意向或想了解更多关于数字游民的信息，都欢迎与我联系
              </p>
            </div>
          </div>
        </section>
        
        {/* 联系内容 */}
        <section className={`py-16 ${theme === 'light' ? 'bg-white' : 'bg-gray-800/50'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row gap-12">
              {/* 联系信息 */}
              <div className="lg:w-2/5">
                <div 
                  id="contact-info" 
                  data-animate 
                  className={animatedElements['contact-info'] ? 'animate-in fade-in slide-in-from-left duration-700' : 'opacity-0'}
                >
                  <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
                    如何<span className="text-blue-600 dark:text-blue-400">联系</span>我
                  </h2>
                  
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
                    我很期待听到您的声音！您可以通过以下方式与我取得联系，我会在24-48小时内回复您。
                  </p>
                  
                  {/* 联系方式列表 */}
                  <div className="space-y-6 mb-10">
                    {[
                      { icon: 'fa-envelope', title: '电子邮件', value: 'hello@chestnutzoe.com', link: 'mailto:hello@chestnutzoe.com' },
                      { icon: 'fa-globe', title: '网站', value: 'chestnutzoe.com', link: 'https://chestnutzoe.com' },
                      { icon: 'fa-map-marker-alt', title: '工作基地', value: '全球数字游民', link: '#' }
                    ].map((item, index) => (
                      <a 
                        key={index}
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : '_self'}
                        rel={item.link.startsWith('http') ? 'noopener noreferrer' : ''}
                        className={`flex items-start p-4 rounded-xl transition-all hover:shadow-md ${
                          theme === 'light' ? 'bg-gray-50 hover:bg-gray-100' : 'bg-gray-800 hover:bg-gray-750'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 mr-4 ${
                          theme === 'light' ? 'bg-blue-100' : 'bg-blue-900/30'
                        }`}>
                          <i className={`fa-solid ${item.icon} text-blue-600 dark:text-blue-400 text-xl`}></i>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-1 text-gray-900 dark:text-white">{item.title}</h3>
                          <p className="text-gray-600 dark:text-gray-300">{item.value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                  
                  {/* 社交媒体链接 */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">关注我的社交媒体</h3>
                    <div className="flex flex-wrap gap-4">
                      {[
                        { platform: 'Instagram', icon: 'fa-instagram', url: '#' },
                        { platform: 'Twitter', icon: 'fa-twitter', url: '#' },
                        { platform: 'LinkedIn', icon: 'fa-linkedin', url: '#' },
                        { platform: 'YouTube', icon: 'fa-youtube', url: '#' },
                        { platform: 'Pinterest', icon: 'fa-pinterest', url: '#' }
                      ].map((social, index) => (
                        <a
                          key={index}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                            theme === 'light' 
                              ? 'bg-gray-100 text-gray-800 hover:bg-blue-100 hover:text-blue-600' 
                              : 'bg-gray-700 text-gray-200 hover:bg-blue-900/50 hover:text-blue-400'
                          }`}
                          aria-label={social.platform}
                        >
                          <i className={`fa-brands ${social.icon} text-xl`}></i>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 联系表单 */}
              <div className="lg:w-3/5">
                <div 
                  id="contact-form" 
                  data-animate 
                  className={`p-8 rounded-2xl shadow-xl ${
                    animatedElements['contact-form'] ? 'animate-in fade-in slide-in-from-right duration-700' : 'opacity-0'
                  } ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}`}
                >
                  <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">发送消息</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* 姓名 */}
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          姓名 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                            theme === 'light' ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            <i className="fa-solid fa-user"></i>
                          </div>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all ${
                              formErrors.name
                                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                : theme === 'light'
                                  ? 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                                  : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500'
                            } ${theme === 'light' ? 'bg-white' : 'bg-gray-900'} focus:outline-none focus:ring-2`}
                            placeholder="您的姓名"
                          />
                        </div>
                        {formErrors.name && (
                          <p className="mt-1 text-sm text-red-500">{formErrors.name}</p>
                        )}
                      </div>
                      
                      {/* 邮箱 */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          邮箱 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                            theme === 'light' ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            <i className="fa-solid fa-envelope"></i>
                          </div>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all ${
                              formErrors.email
                                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                : theme === 'light'
                                  ? 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                                  : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500'
                            } ${theme === 'light' ? 'bg-white' : 'bg-gray-900'} focus:outline-none focus:ring-2`}
                            placeholder="您的邮箱地址"
                          />
                        </div>
                        {formErrors.email && (
                          <p className="mt-1 text-sm text-red-500">{formErrors.email}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* 主题 */}
                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          主题 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                            theme === 'light' ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            <i className="fa-solid fa-heading"></i>
                          </div>
                          <input
                            type="text"
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all ${
                              formErrors.subject
                                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                : theme === 'light'
                                  ? 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                                  : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500'
                            } ${theme === 'light' ? 'bg-white' : 'bg-gray-900'} focus:outline-none focus:ring-2`}
                            placeholder="消息主题"
                          />
                        </div>
                        {formErrors.subject && (
                          <p className="mt-1 text-sm text-red-500">{formErrors.subject}</p>
                        )}
                      </div>
                      
                      {/* 服务类型 */}
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          相关服务
                        </label>
                        <div className="relative">
                          <div className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                            theme === 'light' ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            <i className="fa-solid fa-briefcase"></i>
                          </div>
                          <select
                            id="service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className={`w-full pl-10 pr-10 py-3 rounded-lg border transition-all ${
                              theme === 'light'
                                ? 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                                : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500'
                            } ${theme === 'light' ? 'bg-white' : 'bg-gray-900'} focus:outline-none focus:ring-2 appearance-none`}
                          >
                            {serviceOptions.map(option => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                          <div className={`absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none ${
                            theme === 'light' ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            <i className="fa-solid fa-chevron-down"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* 消息内容 */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        留言内容 <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className={`absolute left-3 top-3 ${
                          theme === 'light' ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          <i className="fa-solid fa-comment"></i>
                        </div>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all ${
                            formErrors.message
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                              : theme === 'light'
                                ? 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                                : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500'
                          } ${theme === 'light' ? 'bg-white' : 'bg-gray-900'} focus:outline-none focus:ring-2 resize-none`}
                          placeholder="请详细描述您的需求或问题..."
                        ></textarea>
                      </div>
                      {formErrors.message && (
                        <p className="mt-1 text-sm text-red-500">{formErrors.message}</p>
                      )}
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        请尽可能详细地描述您的需求，以便我更好地为您提供帮助。
                      </p>
                    </div>
                    
                    {/* 提交按钮 */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02] shadow-md hover:shadow-lg flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                          发送中...
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-paper-plane mr-2"></i>
                          发送消息
                        </>
                      )}
                    </button>
                    
                    <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                      提交即表示您同意我们的隐私政策和服务条款。
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* 常见问题 */}
        <section id="faq" data-animate className={`py-20 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                常见<span className="text-blue-600 dark:text-blue-400">问题</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                以下是客户经常问到的问题，如果您有其他疑问，请随时联系我
              </p>
            </div>
            
            <div className="space-y-4">
              {[
                {
                  question: "我完全没有远程工作经验，可以成为数字游民吗？",
                  answer: "当然可以！许多成功的数字游民都是从零开始的。我的咨询服务和课程专门针对初学者设计，会从基础开始教您如何建立远程收入来源、寻找工作机会以及规划您的数字游民生活。"
                },
                {
                  question: "数字游民需要特定的技能或背景吗？",
                  answer: "不需要特定背景，但拥有一些可远程提供的技能会很有帮助，如写作、设计、编程、营销、翻译等。如果您还没有这些技能，我可以帮助您评估现有技能并指导您发展适合远程工作的能力。"
                },
                {
                  question: "如何平衡旅行和工作的关系？",
                  answer: "这是数字游民面临的最大挑战之一。我会教您时间管理技巧、工作与生活平衡策略以及如何在不同环境中保持生产力。关键是找到适合您个人风格的工作节奏和旅行频率。"
                },
                {
                  question: "数字游民的收入稳定性如何保障？",
                  answer: "收入稳定性需要建立多元化的收入来源和客户基础。在我的课程中，我会分享如何建立可持续的远程收入模式，包括客户获取策略、定价模型和长期客户关系维护技巧。"
                },
                {
                  question: "需要多少启动资金才能成为数字游民？",
                  answer: "这取决于您选择的生活方式和目的地。我会帮助您制定预算计划，包括初始储蓄目标、每月开支预估以及如何在不同成本的地区生活。许多人通过循序渐进的方式转型，先从兼职远程工作开始，逐步过渡到全职数字游民。"
                }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={animatedElements['faq'] ? 'animate-in fade-in slide-in-from-bottom duration-700' : 'opacity-0'}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <details className={`group ${theme === 'light' ? 'bg-white' : 'bg-gray-800'} rounded-lg overflow-hidden shadow-sm`}>
                    <summary className="flex justify-between items-center font-medium p-6 cursor-pointer list-none">
                      <span className="text-left text-gray-900 dark:text-white">{item.question}</span>
                      <i className="fa-solid fa-chevron-down transition-transform group-open:rotate-180 text-blue-600 dark:text-blue-400"></i>
                    </summary>
                    <div className={`p-6 pt-0 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-800/50'} border-t ${theme === 'light' ? 'border-gray-100' : 'border-gray-700'}`}>
                      <p className="text-gray-600 dark:text-gray-300">{item.answer}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* 行动召唤 */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 max-w-3xl mx-auto">
              准备好开始你的<span className="text-yellow-300">数字游民</span>之旅了吗？
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              无论你是刚开始考虑转型，还是已经在路上需要指导，我都能帮助你实现目标
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="/services" 
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                探索我的服务
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </a>
              
              <a 
                href="#" 
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105"
              >
                预约免费咨询
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}