export interface LifestyleContent {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  location?: string;
  tags: string[];
  isFeatured: boolean;
}

export interface SocialMediaPost {
  id: number;
  platform: 'instagram' | 'twitter' | 'facebook' | 'youtube' | 'linkedin';
  content: string;
  imageUrl?: string;
  postUrl: string;
  date: string;
  likes: number;
  comments: number;
}

export interface WebsiteSettings {
  siteName: string;
  siteDescription: string;
  logoUrl: string;
  faviconUrl: string;
  themeColor: string;
  accentColor: string;
  footerText: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  socialLinks: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  homepageBanner: {
    title: string;
    subtitle: string;
    buttonText: string;
    buttonUrl: string;
    imageUrl: string;
  };
  isMaintenanceMode: boolean;
  maintenanceMessage: string;
}

// 模拟生活内容数据
export const lifestyleContent: LifestyleContent[] = [
  {
    id: 1,
    title: "巴厘岛数字游民社区探访",
    description: "探索巴厘岛最热门的数字游民社区，了解当地的工作环境和生活成本。这里有丰富的社交活动和专业的工作空间，是数字游民的理想目的地。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Bali%20digital%20nomad%20community%20modern%20vibrant%20photography&sign=0b3d68e56727e53aa7e50940a3925ddb",
    date: "2023-11-15",
    location: "巴厘岛, 印尼",
    tags: ["数字游民", "社区", "旅行"],
    isFeatured: true
  },
  {
    id: 2,
    title: "远程工作效率提升技巧",
    description: "分享我作为数字游民如何保持高效工作的5个实用技巧。从时间管理到工作环境设置，帮助你在任何地方都能保持生产力。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Remote%20work%20efficiency%20setup%20minimalist%20workspace&sign=86620c6c7b41df439a1b096123c51d2f",
    date: "2023-11-02",
    tags: ["效率", "远程工作", "技巧"],
    isFeatured: false
  },
  {
    id: 3,
    title: "清迈低成本数字游民生活指南",
    description: "清迈是东南亚最受欢迎的数字游民目的地之一，这里物价低廉、美食丰富、气候宜人。本指南将详细介绍如何在清迈以每月1000美元的预算舒适生活。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Chiang%20Mai%20digital%20nomad%20lifestyle%20authentic%20local%20experience&sign=dd35220457d59ca235f2922bd353fbe5",
    date: "2023-10-28",
    location: "清迈, 泰国",
    tags: ["清迈", "低成本", "生活指南"],
    isFeatured: true
  }
];

// 模拟社交媒体分享数据
export const socialMediaPosts: SocialMediaPost[] = [
  {
    id: 1,
    platform: "instagram",
    content: "分享我在清迈的工作空间，完美平衡工作与生活的理想之地 #数字游民 #清迈生活",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Chiang%20Mai%20coworking%20space%20modern%20aesthetic&sign=6be6adfe8d7a16b68607eac252914a9f",
    postUrl: "#",
    date: "2023-11-20",
    likes: 342,
    comments: 28
  },
  {
    id: 2,
    platform: "twitter",
    content: "刚刚完成了我的新书《数字游民生存指南》，2024年初正式发布！期待与大家分享我的经验和见解。",
    postUrl: "#",
    date: "2023-11-18",
    likes: 215,
    comments: 42
  }
];

export const defaultSettings: WebsiteSettings = {
  siteName: "chestnutzoe",
  siteDescription: "数字游民的自由生活与专业服务平台",
  logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Minimalist%20logo%20design%20modern%20clean&sign=c509d477d62977c3bd2484d9a5cfd5d0",
  faviconUrl: "",
  themeColor: "#1a56db",
  accentColor: "#7c3aed",
  footerText: "© {year} chestnutzoe. 保留所有权利。",
  contactEmail: "hello@chestnutzoe.com",
  contactPhone: "",
  address: "全球数字游民 · 远程工作",
  socialLinks: {
    twitter: "#",
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#"
  },
  homepageBanner: {
    title: "自由工作，随处生活",
    subtitle: "我是一名数字游民和在线创业者，帮助更多人实现工作与生活的平衡",
    buttonText: "探索我的服务",
    buttonUrl: "/services",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Digital%20nomad%20lifestyle%20inspiration%20vibrant%20colors&sign=89376c396fa99f2b3bc3788675bcca53"
  },
  isMaintenanceMode: false,
  maintenanceMessage: "网站正在维护中，敬请期待..."
};