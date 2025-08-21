export interface Order {
  id: number;
  orderNumber: string;
  serviceId: number;
  serviceName: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: 'wise' | 'credit-card' | 'paypal' | 'wechat' | 'alipay';
  createdAt: string;
  updatedAt: string;
  address?: string;
  notes?: string;
}

export const generateMockOrders = (count: number = 10): Order[] => {
  const services = [
    { id: 1, name: "一对一数字游民咨询" },
    { id: 2, name: "远程工作效率模板套装" },
    { id: 3, name: "数字游民创业大师班" },
    { id: 4, name: "全球数字游民社区会员" },
    { id: 5, name: "网站设计与开发服务" },
    { id: 6, name: "内容创作与社交媒体策略" }
  ];
  
  const paymentMethods: ('wise' | 'credit-card' | 'paypal' | 'wechat' | 'alipay')[] = [
    'wise', 'credit-card', 'paypal', 'wechat', 'alipay'
  ];
  
  const statuses: ('pending' | 'completed' | 'failed' | 'refunded')[] = [
    'pending', 'completed', 'failed', 'refunded'
  ];
  
  return Array.from({ length: count }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    
    const service = services[Math.floor(Math.random() * services.length)];
    const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    
    return {
      id: i + 1,
      orderNumber: `ORD-${Date.now()}-${i + 1}`,
      serviceId: service.id,
      serviceName: service.name,
      customerName: `客户${i + 1}`,
      customerEmail: `customer${i + 1}@example.com`,
      amount: Math.floor(Math.random() * 1000) + 50,
      currency: "USD",
      status,
      paymentMethod,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      address: Math.random() > 0.3 ? `测试地址 ${i + 1}` : undefined,
      notes: Math.random() > 0.5 ? `这是订单备注 ${i + 1}` : undefined
    };
  });
};

export const orders = generateMockOrders(15);