

export interface Service {
  id: number;
  title: string;
  description: string;
  price: number;
  currency: string;
  duration?: string;
  category: 'consulting' | 'digital-product' | 'online-course' | 'membership';
  imageUrl: string;
  features: string[];
  popular?: boolean;
  isActive?: boolean;
  displayOrder: number;
  style?: {
    accentColor?: string;
    cardStyle?: 'default' | 'modern' | 'minimal';
  };
  details?: {
    whatYouGet: string[];
    requirements: string[];
    deliveryTime: string;
    revisionPolicy: string;
  };
  faq?: {
    question: string;
    answer: string;
  }[];
}
  
export const services: Service[] = [
  {
    id: 1,
    title: "一对一数字游民咨询",
    description: "个性化指导，帮助你顺利转型为成功的数字游民，包括工作安排、地点选择和收入策略",
    price: 199,
    currency: "USD",
    duration: "90分钟",
    category: "consulting",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Digital%20nomad%20consulting%20service%20modern%20clean%20design&sign=f8225f66d0a9328d90ff9d0cce65abb4",
    features: [
      "个性化数字游民转型计划",
      "远程工作机会推荐",
      "目的地选择与生活成本分析",
      "税务与法律建议",
      "后续30天邮件支持"
    ],
    popular: true,
    isActive: true,
    displayOrder: 1,
    style: {
      accentColor: "blue-600",
      cardStyle: "modern"
    },
    details: {
      whatYouGet: [
        "90分钟一对一视频咨询",
        "定制化转型行动计划",
        "精选远程工作资源清单",
        "30天后续邮件支持",
        "数字游民工具包"
      ],
      requirements: [
        "基本电脑操作能力",
        "稳定的互联网连接",
        "对远程工作的基本了解",
        "明确的转型目标"
      ],
      deliveryTime: "咨询后3个工作日内",
      revisionPolicy: "计划可免费修改一次"
    },
    faq: [
      {
        question: "咨询适合什么阶段的人？",
        answer: "无论你是完全的新手还是已有一定远程工作经验，咨询都能为你提供有价值的指导和建议。"
      },
      {
        question: "如果我对咨询不满意怎么办？",
        answer: "如果在咨询后3天内对服务不满意，我们提供一次免费的补充咨询或全额退款。"
      }
    ]
  },
  {
    id: 2,
    title: "远程工作效率模板套装",
    description: "提高远程工作效率的数字模板集合，包括日程规划、项目管理和时间跟踪工具",
    price: 49,
    currency: "USD",
    category: "digital-product",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Remote%20work%20efficiency%20templates%20minimalist%20design&sign=39d954bd625b265b3bca708b28fc3daa",
    features: [
      "20+可编辑Notion模板",
      "时间块规划系统",
      "远程团队协作框架",
      "工作与生活平衡追踪器",
      "终身更新权限"
    ],
    isActive: true,
    displayOrder: 2,
    style: {
      accentColor: "green-600",
      cardStyle: "minimal"
    },
    details: {
      whatYouGet: [
        "20+ Notion模板（可编辑）",
        "详细使用指南",
        "视频教程",
        "社区支持",
        "终身免费更新"
      ],
      requirements: [
        "Notion账户（免费版即可）",
        "基本电脑操作能力",
        "互联网连接"
      ],
      deliveryTime: "即时下载",
      revisionPolicy: "数字产品不支持退款"
    },
    faq: [
      {
        question: "模板是否适用于Notion免费版？",
        answer: "是的，所有模板都完全兼容Notion免费版，无需升级到付费账户。"
      },
      {
        question: "购买后如何获取模板？",
        answer: "付款成功后，你将立即收到包含下载链接的邮件，点击链接即可将模板复制到你的Notion工作区。"
      }
    ]
  },
  {
    id: 3,
    title: "数字游民创业大师班",
    description: "全面的在线课程，教你如何建立可持续的在线业务，实现位置独立的生活方式",
    price: 299,
    currency: "USD",
    duration: "8周课程",
    category: "online-course",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Digital%20nomad%20entrepreneurship%20masterclass%20professional%20design&sign=c739b8359ff6093cb922d723855e4550",
    features: [
      "40+高清视频课程",
      "可下载的资源与工作表",
      "专属社区访问权限",
      "每周直播问答环节",
      "完成证书"
    ],
    popular: true,
    isActive: true,
    displayOrder: 3,
    style: {
      accentColor: "purple-600",
      cardStyle: "default"
    },
    details: {
      whatYouGet: [
        "40+高清视频课程",
        "可下载的工作手册和资源",
        "专属Discord社区访问权限",
        "8周每周直播问答",
        "一对一项目评审（1次）",
        "完成证书"
      ],
      requirements: [
        "基本电脑操作能力",
        "稳定的互联网连接",
        "创业热情和学习动力",
        "可投入的时间（每周至少5小时）"
      ],
      deliveryTime: "终身访问权限",
      revisionPolicy: "30天内可申请退款"
    },
    faq: [
      {
        question: "课程内容会更新吗？",
        answer: "是的，我们定期更新课程内容以反映最新的市场趋势和数字游民工具，购买后你将获得终身更新权限。"
      },
      {
        question: "如果我错过了直播问答怎么办？",
        answer: "所有直播都会被录制并上传到课程平台，你可以随时观看回放，也可以在社区中提问。"
      }
    ]
  },
  {
    id: 4,
    title: "全球数字游民社区会员",
    description: "加入专属会员社区，获取独家内容、网络机会和全球数字游民活动邀请",
    price: 19,
    currency: "USD",
    duration: "月付",
    category: "membership",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Digital%20nomad%20community%20membership%20vibrant%20design&sign=066efd55183f4d1228cf101bbb79e3f2",
    features: [
      "每周专家直播",
      "全球城市指南",
      "工作空间折扣",
      "同行配对计划",
      "会员专属内容库"
    ],
    isActive: true,
    displayOrder: 4,
    style: {
      accentColor: "amber-600",
      cardStyle: "modern"
    },
    details: {
      whatYouGet: [
        "每周专家直播和工作坊",
        "全球200+城市指南",
        "合作工作空间折扣（最高50%）",
        "同行配对计划",
        "会员专属内容库",
        "月度电子杂志"
      ],
      requirements: [
        "对数字游民生活方式的兴趣",
        "基本英语沟通能力",
        "积极参与社区的意愿"
      ],
      deliveryTime: "即时访问",
      revisionPolicy: "按月订阅，可随时取消"
    },
    faq: [
      {
        question: "会员资格可以暂停吗？",
        answer: "是的，你可以随时暂停会员资格，暂停期间不会被收费，重新激活后可继续享受会员权益。"
      },
      {
        question: "城市指南包含哪些内容？",
        answer: "每个城市指南包含工作空间推荐、生活成本分析、社区活动信息、网络机会和当地数字游民热点。"
      }
    ]
  },
  {
    id: 5,
    title: "网站设计与开发服务",
    description: "为数字游民和在线创业者打造专业、响应式的个人品牌网站",
    price: 1500,
    currency: "USD",
    duration: "2-4周",
    category: "consulting",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Website%20design%20and%20development%20service%20modern%20design&sign=f87ead28086635a1f05f60d337cacb20",
    features: [
      "定制设计方案",
      "响应式网站开发",
      "SEO优化",
      "内容管理系统",
      "3个月技术支持"
    ],
    isActive: true,
    displayOrder: 5,
    style: {
      accentColor: "indigo-600",
      cardStyle: "default"
    },
    details: {
      whatYouGet: [
        "定制网站设计（3个概念方案）",
        "响应式网站开发",
        "最多5个页面",
        "基础SEO优化",
        "内容管理系统",
        "3个月技术支持",
        "网站上线指导"
      ],
      requirements: [
        "品牌标识（Logo）",
        "网站内容（文字和图片）",
        "明确的网站目标和功能需求",
        "域名和主机账户"
      ],
      deliveryTime: "2-4周",
      revisionPolicy: "设计阶段提供2轮免费修改"
    },
    faq: [
      {
        question: "我需要提供什么材料？",
        answer: "你需要提供品牌标识、网站文字内容、图片素材、以及明确的功能需求和参考网站示例。"
      },
      {
        question: "网站上线后我能自己更新内容吗？",
        answer: "是的，我们会为你搭建简单易用的内容管理系统，让你可以轻松更新网站内容，无需技术知识。"
      }
    ]
  },
  {
    id: 6,
    title: "内容创作与社交媒体策略",
    description: "为数字游民打造的内容创作指南和社交媒体增长策略，帮助你建立个人品牌",
    price: 79,
    currency: "USD",
    category: "digital-product",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Content%20creation%20and%20social%20media%20strategy%20creative%20design&sign=826e5ab16dc8631a5b353f6028fc3d29",
    features: [
      "内容日历模板",
      "100+内容创意提示",
      "社交媒体算法指南",
      "品牌声音工作坊",
      "内容推广策略"
    ],
    isActive: true,
    displayOrder: 6,
    style: {
      accentColor: "pink-600",
      cardStyle: "minimal"
    },
    details: {
      whatYouGet: [
        "可编辑的内容日历模板",
        "100+内容创意提示清单",
        "5大社交平台算法解析",
        "品牌声音定义工作坊",
        "内容推广行动计划",
        "内容绩效跟踪模板"
      ],
      requirements: [
        "基本文字处理能力",
        "对社交媒体的基本了解",
        "明确的个人品牌定位"
      ],
      deliveryTime: "即时下载",
      revisionPolicy: "数字产品不支持退款"
    },
    faq: [
      {
        question: "策略适用于哪些平台？",
        answer: "策略适用于Instagram、Twitter、LinkedIn、Pinterest和YouTube等主流社交平台。"
      },
      {
        question: "我需要有多少经验才能使用这些资源？",
        answer: "资源适合所有经验水平，从初学者到有一定经验的内容创作者都能从中获益。"
      }
    ]
  }
];