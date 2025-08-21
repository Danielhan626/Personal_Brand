import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTheme } from '@/hooks/useTheme';

// 定义时间线项目接口
interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: string;
}

// 定义技能接口
interface Skill {
  name: string;
  level: number; // 0-100
  category: string;
}

export default function About() {
  const [activeTab, setActiveTab] = useState('story');
  const [animatedElements, setAnimatedElements] = useState<Record<string, boolean>>({});
  const { theme } = useTheme();
  
  // 数字游民旅程时间线
  const timeline: TimelineItem[] = [
    {
      year: "2018",
      title: "开始远程工作",
      description: "辞去传统办公室工作，开始作为自由职业者的远程工作之旅",
      icon: "fa-briefcase"
    },
    {
      year: "2019",
      title: "首次数字游民体验",
      description: "在东南亚开始为期3个月的工作旅行，体验数字游民生活方式",
      icon: "fa-plane"
    },
    {
      year: "2020",
      title: "全球数字游民社区建设",
      description: "创建线上社区，连接全球数字游民，分享经验和资源",
      icon: "fa-users"
    },
    {
      year: "2021",
      title: "推出数字游民课程",
      description: "开发并发布首个在线课程，帮助更多人转型为数字游民",
      icon: "fa-graduation-cap"
    },
    {
      year: "2022",
      title: "出版《数字游民生存指南》",
      description: "撰写并出版电子书，分享数字游民生活的实用技巧和策略",
      icon: "fa-book"
    },
    {
      year: "2023-至今",
      title: "数字游民导师与顾问",
      description: "全职担任数字游民导师，帮助超过200人成功转型为数字游民",
      icon: "fa-lightbulb"
    }
  ];
  
  // 专业技能
  const skills: Skill[] = [
    { name: "远程工作管理", level: 95, category: "软技能" },
    { name: "在线业务开发", level: 90, category: "业务" },
    { name: "数字营销", level: 85, category: "营销" },
    { name: "Web开发", level: 80, category: "技术" },
    { name: "内容创作", level: 90, category: "创意" },
    { name: "SEO优化", level: 85, category: "营销" },
    { name: "社交媒体策略", level: 88, category: "营销" },
    { name: "客户关系管理", level: 92, category: "软技能" }
  ];
  
  // 获取唯一技能类别
  const skillCategories = Array.from(new Set(skills.map(skill => skill.category)));
  const [activeSkillCategory, setActiveSkillCategory] = useState(skillCategories[0]);
  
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
                关于<span className="text-blue-600 dark:text-blue-400">我</span>的故事
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                从办公室职员到成功数字游民的转变之旅，以及我如何帮助他人实现同样的生活方式
              </p>
            </div>
          </div>
        </section>
        
        {/* 个人介绍 */}
        <section className={`py-20 ${theme === 'light' ? 'bg-white' : 'bg-gray-800/50'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="lg:w-2/5">
                <div className="relative">
                  <div className="absolute -top-6 -left-6 w-72 h-72 bg-blue-200 dark:bg-blue-900/30 rounded-full filter blur-3xl opacity-70"></div>
                  <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-purple-200 dark:bg-purple-900/30 rounded-full filter blur-3xl opacity-70"></div>
                  
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src="https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=Digital%20nomad%20portrait%20smiling%20confident%20modern%20professional&sign=f6bb7e7a1119cc68b5889c8ae63eaf97" 
                      alt="数字游民形象照" 
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="lg:w-3/5">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                    你好，我是<span className="text-blue-600 dark:text-blue-400">chestnutzoe</span>
                  </h2>
                  
                  <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
                    <p>
                      我是一名拥有5年经验的资深数字游民和在线创业者，曾经在跨国公司担任市场营销经理，过着朝九晚五的办公室生活。
                    </p>
                    <p>
                      2018年，我勇敢地辞掉了稳定的工作，踏上了数字游民的旅程。最初的几个月充满挑战，但我逐渐找到了平衡点，建立了可持续的在线收入来源。
                    </p>
                    <p>
                      如今，我已经在20多个国家工作和生活过，帮助超过200人成功转型为数字游民。我相信工作不应该局限于特定地点，每个人都应该有自由选择生活方式的权利。
                    </p>
                  </div>
                </div>
                
                {/* 个人价值观 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {[
                    { icon: 'fa-globe', title: '全球视野', desc: '拥抱跨文化体验，连接全球社区' },
                    { icon: 'fa-balance-scale', title: '工作平衡', desc: '优先考虑生活质量和工作效率的平衡' },
                    { icon: 'fa-rocket', title: '持续成长', desc: '不断学习新技能，适应不断变化的数字环境' }
                  ].map((value, index) => (
                    <div key={index} className={`p-5 rounded-xl ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-800'}`}>
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mb-4">
                        <i className={`fa-solid ${value.icon} text-blue-600 dark:text-blue-400 text-xl`}></i>
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{value.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">{value.desc}</p>
                    </div>
                  ))}
                </div>
                
                {/* 社交媒体链接 */}
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">与我连接</h3>
                  <div className="flex space-x-4">
                    {[
                      { platform: 'LinkedIn', icon: 'fa-linkedin', url: '#' },
                      { platform: 'Instagram', icon: 'fa-instagram', url: '#' },
                      { platform: 'Twitter', icon: 'fa-twitter', url: '#' },
                      { platform: 'YouTube', icon: 'fa-youtube', url: '#' },
                      { platform: 'Medium', icon: 'fa-medium', url: '#' }
                    ].map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                          theme === 'light' 
                            ? 'bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-600' 
                            : 'bg-gray-700 text-gray-300 hover:bg-blue-900/50 hover:text-blue-400'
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
          </div>
        </section>
        
        {/* 数字游民旅程时间线 */}
        <section id="journey" data-animate className={`py-20 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                我的<span className="text-blue-600 dark:text-blue-400">数字游民</span>旅程
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                从传统职场到全球数字游民的转变历程，记录我的成长和重要里程碑
              </p>
            </div>
            
            <div className="relative max-w-4xl mx-auto">
              {/* 时间线中心线 */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-800 transform md:translate-x-px"></div>
              
              {/* 时间线项目 */}
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div 
                    key={index} 
                    className={`relative flex flex-col md:flex-row items-center ${
                      index % 2 === 0 ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* 时间线点 */}
                    <div className="absolute left-0 md:left-1/2 w-6 h-6 rounded-full bg-blue-600 border-4 border-white dark:border-gray-900 transform -translate-x-1/2 z-10"></div>
                    
                    {/* 时间线内容 */}
                    <div className={`w-full md:w-5/12 p-6 rounded-xl shadow-lg ${
                      animatedElements['journey'] 
                        ? 'animate-in fade-in slide-in-from-left duration-700' 
                        : 'opacity-0'
                    } ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}><div className={`inline-block p-2 rounded-full mb-3 ${
                        theme === 'light' ? 'bg-blue-100' : 'bg-blue-900/30'
                      }`}>
                        <i className={`fa-solid ${item.icon} text-blue-600 dark:text-blue-400`}></i>
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                      <div className={`mt-3 inline-block px-3 py-1 rounded-full text-sm font-medium ${
                        theme === 'light' ? 'bg-gray-100 text-gray-800' : 'bg-gray-800 text-gray-200'
                      }`}>
                        {item.year}
                      </div>
                    </div>
                    
                    {/* 空的占位div，用于右侧布局 */}
                    <div className="w-full md:w-5/12"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        
        {/* 专业技能 */}
        <section id="skills" data-animate className={`py-20 ${theme === 'light' ? 'bg-white' : 'bg-gray-800/50'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                我的<span className="text-blue-600 dark:text-blue-400">专业技能</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                多年数字游民经验积累的专业技能，帮助我和我的客户取得成功
              </p>
            </div>
            
            {/* 技能类别标签 */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {skillCategories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveSkillCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeSkillCategory === category
                      ? 'bg-blue-600 text-white shadow-md'
                      : `${theme === 'light' ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}`
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {/* 技能列表 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {skills
                .filter(skill => skill.category === activeSkillCategory)
                .map((skill, index) => (
                  <div 
                    key={index} 
                    className={animatedElements['skills'] ? 'animate-in fade-in slide-in-from-bottom duration-700' : 'opacity-0'}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{skill.name}</h3>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                    </div>
                    <div className={`h-3 rounded-full overflow-hidden ${theme === 'light' ? 'bg-gray-200' : 'bg-gray-700'}`}>
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-1500 ease-out"
                        style={{ width: animatedElements['skills'] ? `${skill.level}%` : '0%' }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>
        
        {/* 客户评价 */}
        <section id="testimonials" data-animate className={`py-20 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                客户<span className="text-blue-600 dark:text-blue-400">评价</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                听听那些通过我的服务成功转型为数字游民的人们怎么说
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  name: "李明",
                  role: "自由设计师",
                  content: "chestnutzoe的咨询服务彻底改变了我的职业生涯。在她的指导下，我成功从全职设计师转型为自由职业者，现在能够在旅行的同时工作。",
                  avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Portrait%20of%20Asian%20male%20designer%20smiling%20professional&sign=a8e8157c75adaa22ba4120603173dd10"
                },
                {
                  name: "Sarah Johnson",
                  role: "在线教育创业者",
                  content: "数字游民创业大师班是我参加过的最有价值的课程之一。实用的建议和可操作的步骤帮助我建立了成功的在线教育业务。",
                  avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Portrait%20of%20Caucasian%20female%20entrepreneur%20confident%20smile&sign=da3f93871ce319078f022b87d0ae6aa9"
                },
                {
                  name: "王芳",
                  role: "远程软件开发工程师",
                  content: "作为一名技术人员，我从未想过自己也能成为数字游民。会员社区给了我必要的支持和资源，现在我已经在5个国家工作过了！",
                  avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Portrait%20of%20Asian%20female%20software%20engineer%20happy%20professional&sign=26b14e2952adf0e369c174726ca15334"
                }
              ].map((testimonial, index) => (
                <div 
                  key={index} 
                  className={`p-8 rounded-xl shadow-lg ${
                    animatedElements['testimonials'] 
                      ? 'animate-in fade-in slide-in-from-bottom duration-700' 
                      : 'opacity-0'
                  } ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fa-solid fa-star"></i>
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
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
                href="/contact" 
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                联系我，开始咨询
                <i className="fa-solid fa-envelope ml-2"></i>
              </a>
              
              <a 
                href="/services" 
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105"
              >
                浏览所有服务
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}