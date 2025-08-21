import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { services, Service } from '@/mocks/services';
import { useTheme } from '@/hooks/useTheme';
import { LocalStorage } from '@/lib/utils';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const { theme } = useTheme();
  const { isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  // Load services from local storage if available
  const [popularServices, setPopularServices] = useState<Service[]>([]);
  
  useEffect(() => {
    const savedServices = LocalStorage.get<Service[]>('services') || services;
    setPopularServices(savedServices.filter(service => service.popular && service.isActive !== false));
  }, []);
  
  // 处理滚动效果
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* 英雄区域 */}
        <section className={`pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden relative ${
          theme === 'light' ? 'bg-gradient-to-br from-blue-50 to-indigo-50' : 'bg-gradient-to-br from-gray-900 to-gray-800'
        }`}>
          {/* 背景装饰 */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
            <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-blue-400 blur-3xl"></div>
            <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-purple-500 blur-3xl"></div>
            <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-pink-400 blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
               <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {LocalStorage.get('websiteSettings')?.homepageBanner.title || '自由工作，<br /><span className="relative inline-block">随处生活<span className="absolute -bottom-2 left-0 w-full h-3 bg-yellow-300 opacity-30 rounded-full"></span></span>'}
              </h1>
              
               <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
                {LocalStorage.get('websiteSettings')?.homepageBanner.subtitle || '我是一名数字游民和在线创业者，帮助更多人实现工作与生活的平衡，打造自由、灵活的生活方式'}
              </p>
              
               <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link 
                  to={LocalStorage.get('websiteSettings')?.homepageBanner.buttonUrl || '/services'} 
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  {LocalStorage.get('websiteSettings')?.homepageBanner.buttonText || '探索我的服务'}
                  <i className="fa-solid fa-arrow-right ml-2"></i>
                </Link>
                
                <Link 
                  to="/about" 
                  className={`px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 ${
                    theme === 'light' 
                      ? 'bg-white text-gray-900 shadow-md hover:shadow-lg' 
                      : 'bg-gray-800 text-white shadow-md hover:shadow-lg'
                  }`}
                >
                  了解我的故事
                </Link>
              </div>
              
              {/* 滚动指示器 */}
              <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce ${
                theme === 'light' ? 'text-gray-500' : 'text-gray-400'
              }`}>
                <i className="fa-solid fa-chevron-down"></i>
              </div>
            </div>
          </div>
        </section>
        
        {/* 关于简介 */}
        <section className={`py-20 ${theme === 'light' ? 'bg-white' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-64 h-64 bg-blue-200 dark:bg-blue-900/30 rounded-full filter blur-3xl opacity-70"></div>
                  <div className="absolute -bottom-4 -right-4 w-64 h-64 bg-purple-200 dark:bg-purple-900/30 rounded-full filter blur-3xl opacity-70"></div>
                  
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-2 transition-transform hover:rotate-0 duration-500">
                    <img 
                      src="https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Digital%20nomad%20working%20laptop%20cafe%20outdoor%20modern%20vibe&sign=85773021772a07bc93cd13d344095655" 
                      alt="数字游民工作照" 
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                  我如何帮助你实现<span className="text-blue-600 dark:text-blue-400">数字游民</span>生活方式
                </h2>
                
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  作为一名拥有5年经验的资深数字游民，我已经帮助超过200人成功转型为位置独立的专业人士。我提供实用的建议、经过验证的策略和个性化指导，让你的数字游民之旅更加顺畅。
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div className={`p-4 rounded-xl ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-800'}`}>
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mb-4">
                      <i className="fa-solid fa-globe text-blue-600 dark:text-blue-400 text-xl"></i>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">全球经验</h3>
                    <p className="text-gray-600 dark:text-gray-300">在20+国家工作和生活的第一手经验</p>
                  </div>
                  
                  <div className={`p-4 rounded-xl ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-800'}`}>
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mb-4">
                      <i className="fa-solid fa-briefcase text-purple-600 dark:text-purple-400 text-xl"></i>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">专业技能</h3>
                    <p className="text-gray-600 dark:text-gray-300">远程工作、在线创业和数字营销专业知识</p>
                  </div>
                </div>
                
                <Link 
                  to="/about" 
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-lg"
                >
                  了解更多关于我的故事
                  <i className="fa-solid fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        {/* 热门服务 */}
        <section className={`py-20 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-800/50'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                热门<span className="text-blue-600 dark:text-blue-400">数字游民</span>服务
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                精心设计的服务和产品，帮助你顺利开启或提升数字游民生活方式
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link 
                to="/services" 
                className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                查看全部服务
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </Link>
            </div>
          </div>
        </section>
        
        {/* 服务类别 */}
        <section className={`py-20 ${theme === 'light' ? 'bg-white' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white">
              探索<span className="text-blue-600 dark:text-blue-400">服务</span>类别
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* 咨询服务 */}
              <Link 
                to="/services?category=consulting" 
                className={`group rounded-xl p-6 transition-all duration-300 transform hover:scale-105 ${
                  theme === 'light' ? 'bg-white shadow-lg hover:shadow-xl' : 'bg-gray-800 shadow-lg hover:shadow-xl'
                }`}
              >
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                  <i className="fa-solid fa-comments text-blue-600 dark:text-blue-400 text-2xl group-hover:text-white transition-colors duration-300"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">咨询服务</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">个性化指导，帮助你实现数字游民生活方式</p>
                <span className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium">
                  查看咨询服务
                  <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </span>
              </Link>
              
              {/* 数字产品 */}
              <Link 
                to="/services?category=digital-product" 
                className={`group rounded-xl p-6 transition-all duration-300 transform hover:scale-105 ${
                  theme === 'light' ? 'bg-white shadow-lg hover:shadow-xl' : 'bg-gray-800 shadow-lg hover:shadow-xl'
                }`}
              >
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors duration-300">
                  <i className="fa-solid fa-download text-green-600 dark:text-green-400 text-2xl group-hover:text-white transition-colors duration-300"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">数字产品</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">提高效率的模板、工具和资源集合</p>
                <span className="inline-flex items-center text-green-600 dark:text-green-400 font-medium">
                  查看数字产品
                  <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </span>
              </Link>
              
              {/* 在线课程 */}
              <Link 
                to="/services?category=online-course" 
                className={`group rounded-xl p-6 transition-all duration-300 transform hover:scale-105 ${
                  theme === 'light' ? 'bg-white shadow-lg hover:shadow-xl' : 'bg-gray-800 shadow-lg hover:shadow-xl'
                }`}
              >
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors duration-300">
                  <i className="fa-solid fa-graduation-cap text-purple-600 dark:text-purple-400 text-2xl group-hover:text-white transition-colors duration-300"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">在线课程</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">全面的视频课程，掌握数字游民必备技能</p>
                <span className="inline-flex items-center text-purple-600 dark:text-purple-400 font-medium">
                  查看在线课程
                  <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </span>
              </Link>
              
              {/* 会员订阅 */}
              <Link 
                to="/services?category=membership" 
                className={`group rounded-xl p-6 transition-all duration-300 transform hover:scale-105 ${
                  theme === 'light' ? 'bg-white shadow-lg hover:shadow-xl' : 'bg-gray-800 shadow-lg hover:shadow-xl'
                }`}
              >
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/50 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-600 transition-colors duration-300">
                  <i className="fa-solid fa-id-card text-amber-600 dark:text-amber-400 text-2xl group-hover:text-white transition-colors duration-300"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">会员订阅</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">加入专属社区，获取独家内容和支持</p>
                <span className="inline-flex items-center text-amber-600 dark:text-amber-400 font-medium">
                  查看会员选项
                  <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </span>
              </Link>
            </div>
          </div>
        </section>
        
        {/* 行动召唤 */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 max-w-3xl mx-auto">
              准备好开始你的<span className="text-yellow-300">数字游民</span>之旅了吗？
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              加入数千名已经成功转型为数字游民的专业人士行列，实现工作与生活的完美平衡
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/contact" 
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
               立即联系我，开始咨询
               <i className="fa-solid fa-envelope ml-2"></i>
             </Link>
             
             {isAdmin && (
               <Link 
                 to="/admin" 
                 className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl ml-4"
               >
                 管理后台
                 <i className="fa-solid fa-cog ml-2"></i>
               </Link>
             )}
              
              <Link 
                to="/services" 
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105"
              >
                浏览所有服务
              </Link>
            </div>
          </div>
        </section>
         {/* 生活内容展示区 */}
         <section className={`py-20 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
           <div className="container mx-auto px-4 md:px-6">
             <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                 数字游民<span className="text-blue-600 dark:text-blue-400">生活</span>
               </h2>
               <p className="text-lg text-gray-600 dark:text-gray-300">
                 分享我的数字游民生活点滴和旅行见闻
               </p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {LocalStorage.getLifestyleContent().filter(item => item.isFeatured).map((item) => (
                 <div 
                   key={item.id}
                   className={`group rounded-xl overflow-hidden transition-all duration-300 transform ${
                     theme === 'light' ? 'bg-white' : 'bg-gray-800'
                   } shadow-md hover:shadow-xl`}
                 >
                   <div className="relative h-56 overflow-hidden">
                     <img 
                       src={item.imageUrl} 
                       alt={item.title}
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                     />
                     {item.location && (
                       <div className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-sm font-medium flex items-center ${
                         theme === 'light' ? 'bg-white/90' : 'bg-gray-900/90'
                       } backdrop-blur-sm`}>
                         <i className="fa-solid fa-map-marker-alt text-red-500 mr-2"></i>
                         <span>{item.location}</span>
                       </div>
                     )}
                   </div>
                   
                   <div className="p-6">
                     <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{item.title}</h3>
                     <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{item.description}</p>
                     
                     <div className="flex flex-wrap gap-2 mb-4">
                       {item.tags.map((tag, index) => (
                         <span key={index} className={`px-2 py-1 rounded-full text-xs ${
                           theme === 'light' ? 'bg-gray-100 text-gray-800' : 'bg-gray-700 text-gray-200'
                         }`}>
                           {tag}
                         </span>
                       ))}
                     </div>
                     
                     <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-700">
                       <span className="text-sm text-gray-500 dark:text-gray-400">{item.date}</span>
                       <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
                         阅读更多 <i className="fa-solid fa-arrow-right ml-1"></i>
                       </button>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
             
             <div className="text-center mt-12">
               <button className="bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/20 px-8 py-3 rounded-full text-lg font-medium transition-all">
                 查看更多生活内容
                 <i className="fa-solid fa-arrow-right ml-2"></i>
               </button>
             </div>
           </div>
         </section>
         
         {/* 社交媒体分享区 */}
         <section className={`py-20 ${theme === 'light' ? 'bg-white' : 'bg-gray-800/50'}`}>
           <div className="container mx-auto px-4 md:px-6">
             <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                 关注我的<span className="text-blue-600 dark:text-blue-400">自媒体</span>
               </h2>
               <p className="text-lg text-gray-600 dark:text-gray-300">
                 了解更多数字游民技巧和生活方式灵感
               </p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {LocalStorage.getSocialMediaPosts().slice(0, 3).map((post) => (
                 <div 
                   key={post.id}
                   className={`rounded-xl overflow-hidden transition-all duration-300 transform ${
                     theme === 'light' ? 'bg-white' : 'bg-gray-800'
                   } shadow-md hover:shadow-xl`}
                 >
                   <div className="p-6">
                     <div className="flex items-center mb-4">
                       {post.platform === 'instagram' && <i className="fa-brands fa-instagram text-pink-500 text-2xl mr-3"></i>}
                       {post.platform === 'twitter' && <i className="fa-brands fa-twitter text-blue-400 text-2xl mr-3"></i>}
                       {post.platform === 'facebook' && <i className="fa-brands fa-facebook text-blue-600 text-2xl mr-3"></i>}
                       {post.platform === 'youtube' && <i className="fa-brands fa-youtube text-red-500 text-2xl mr-3"></i>}
                       {post.platform === 'linkedin' && <i className="fa-brands fa-linkedin text-blue-700 text-2xl mr-3"></i>}
                       <h3 className="text-xl font-bold text-gray-900 dark:text-white capitalize">
                         {post.platform}
                       </h3>
                     </div>
                     
                     <p className="text-gray-600 dark:text-gray-300 mb-4">{post.content}</p>
                     
                     {post.imageUrl && (
                       <div className="mb-4 rounded-lg overflow-hidden">
                         <img 
                           src={post.imageUrl} 
                           alt={post.content.substring(0, 50)}
                           className="w-full h-auto object-cover"
                         />
                       </div>
                     )}
                     
                     <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-700">
                       <span className="text-sm text-gray-500 dark:text-gray-400">{post.date}</span>
                       <div className="flex items-center space-x-4">
                         <span className="flex items-center text-sm text-gray-500 dark:text-gray-400"><i className="fa-solid fa-heart mr-1"></i>{post.likes}</span>
                         <span className="flex items-center text-sm text-gray-500 dark:text-gray-400"><i className="fa-solid fa-comment mr-1"></i>{post.comments}</span>
                       </div>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
             
             <div className="text-center mt-12">
               <div className="flex justify-center space-x-6">
                 <a href="#" className="text-3xl text-gray-600 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-colors">
                   <i className="fa-brands fa-instagram"></i>
                 </a>
                 <a href="#" className="text-3xl text-gray-600 hover:text-blue-400 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                   <i className="fa-brands fa-twitter"></i>
                 </a>
                 <a href="#" className="text-3xl text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                   <i className="fa-brands fa-facebook"></i>
                 </a>
                 <a href="#" className="text-3xl text-gray-600 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors">
                   <i className="fa-brands fa-youtube"></i>
                 </a>
                 <a href="#" className="text-3xl text-gray-600 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                   <i className="fa-brands fa-linkedin"></i>
                 </a>
               </div>
             </div>
           </div>
         </section>
       </main>
      
      <Footer />
    </div>
  );
}