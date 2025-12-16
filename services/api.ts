import { Product, Order, User, PaymentMethod, DashboardStats, NotificationPayload } from '../types';

// Initial Mock Data with Cost Prices (CMV)
const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'X-Bacon Artesanal', description: 'Pão brioche, burger 180g, bacon crocante e queijo cheddar.', price: 32.90, costPrice: 14.50, category: 'Burgers', imageUrl: 'https://picsum.photos/200/200?random=1', active: true },
  { id: '2', name: 'Batata Rústica', description: 'Batatas cortadas à mão com alecrim e páprica.', price: 18.50, costPrice: 5.00, category: 'Acompanhamentos', imageUrl: 'https://picsum.photos/200/200?random=2', active: true },
  { id: '3', name: 'Coca-Cola Lata', description: '350ml gelada.', price: 6.00, costPrice: 2.50, category: 'Bebidas', imageUrl: 'https://picsum.photos/200/200?random=3', active: true },
  { id: '4', name: 'Combo Casal', description: '2 X-Burgers + 2 Batatas + 2 Bebidas.', price: 85.00, costPrice: 38.00, category: 'Combos', imageUrl: 'https://picsum.photos/200/200?random=4', active: true },
];

const STORAGE_KEYS = {
  USER: 'gastroflow_user',
  PRODUCTS: 'gastroflow_products',
  ORDERS: 'gastroflow_orders',
};

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const AuthService = {
  login: async (email: string, password: string): Promise<User> => {
    await delay(500);
    // Mock login - accepts any valid email/password length
    if (email && password.length >= 4) {
      const user: User = {
        id: 'u1',
        name: 'Carlos Empreendedor',
        restaurantName: 'Burger do Carlos',
        email: email
      };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      return user;
    }
    throw new Error('Credenciais inválidas');
  },
  
  register: async (name: string, restaurantName: string, email: string): Promise<User> => {
    await delay(800);
    const user: User = { id: 'u1', name, restaurantName, email };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    // Initialize default products if new install
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(MOCK_PRODUCTS));
    }
    return user;
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }
};

export const ProductService = {
  list: async (): Promise<Product[]> => {
    await delay(300);
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return data ? JSON.parse(data) : MOCK_PRODUCTS;
  },

  save: async (product: Product): Promise<Product> => {
    await delay(300);
    const products = await ProductService.list();
    let newProducts;
    if (product.id) {
      newProducts = products.map(p => p.id === product.id ? product : p);
    } else {
      product.id = Math.random().toString(36).substr(2, 9);
      newProducts = [...products, product];
    }
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(newProducts));
    return product;
  },

  delete: async (id: string): Promise<void> => {
    await delay(200);
    const products = await ProductService.list();
    const newProducts = products.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(newProducts));
  }
};

export const OrderService = {
  create: async (items: {product: Product, quantity: number}[], paymentMethod: PaymentMethod): Promise<Order> => {
    await delay(400);
    const orderItems = items.map(item => ({
      productId: item.product.id,
      productName: item.product.name,
      quantity: item.quantity,
      unitPrice: item.product.price,
      costPrice: item.product.costPrice || 0,
      total: item.product.price * item.quantity
    }));

    const totalAmount = orderItems.reduce((acc, curr) => acc + curr.total, 0);

    const order: Order = {
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      items: orderItems,
      totalAmount,
      paymentMethod,
      status: 'completed'
    };

    const orders = await OrderService.list();
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([...orders, order]));
    return order;
  },

  list: async (): Promise<Order[]> => {
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  }
};

export const FinanceService = {
  getStats: async (): Promise<DashboardStats> => {
    await delay(200); // Simulate calculation
    const orders = await OrderService.list();
    
    const today = new Date().toISOString().split('T')[0];
    const todayOrders = orders.filter(o => o.createdAt.startsWith(today));
    
    const todaySales = todayOrders.reduce((acc, o) => acc + o.totalAmount, 0);
    
    // Calculate Today's Profit
    const todayCost = todayOrders.reduce((acc, o) => {
      const orderCost = o.items.reduce((iAcc, item) => iAcc + ((item.costPrice || 0) * item.quantity), 0);
      return acc + orderCost;
    }, 0);
    const todayProfit = todaySales - todayCost;

    const orderCount = todayOrders.length;
    const averageTicket = orderCount > 0 ? todaySales / orderCount : 0;

    // Determine Top Product
    const productCounts: Record<string, number> = {};
    todayOrders.forEach(order => {
      order.items.forEach(item => {
        productCounts[item.productName] = (productCounts[item.productName] || 0) + item.quantity;
      });
    });
    const topProduct = Object.entries(productCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    // Last 7 days history
    const salesHistory = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      const dayOrders = orders.filter(o => o.createdAt.startsWith(dateStr));
      const dailyTotal = dayOrders.reduce((acc, o) => acc + o.totalAmount, 0);
      const dailyCost = dayOrders.reduce((acc, o) => {
         return acc + o.items.reduce((iAcc, item) => iAcc + ((item.costPrice || 0) * item.quantity), 0);
      }, 0);

      salesHistory.push({ 
        date: dateStr.split('-').slice(1).join('/'), 
        amount: dailyTotal,
        profit: dailyTotal - dailyCost
      });
    }

    return {
      todaySales,
      todayProfit,
      todayOrders: orderCount,
      averageTicket,
      topProduct,
      salesHistory
    };
  },

  // Logic to generate the daily notification text
  generateDailyReport: async (): Promise<NotificationPayload> => {
    const stats = await FinanceService.getStats();
    const user = AuthService.getCurrentUser();
    
    const formattedSales = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.todaySales);
    const formattedProfit = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.todayProfit);
    const formattedTicket = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.averageTicket);
    
    // Safe margin calc
    const margin = stats.todaySales > 0 ? Math.round((stats.todayProfit / stats.todaySales) * 100) : 0;

    const message = `
Resumo do Dia - ${user?.restaurantName || 'GastroFlow'} 🌙

💰 *Faturamento:* ${formattedSales}
📈 *Lucro Estimado:* ${formattedProfit} (${margin}% margem)
📦 *Pedidos:* ${stats.todayOrders}
🎫 *Ticket Médio:* ${formattedTicket}
🏆 *Campeão:* ${stats.topProduct}

Amanhã tem mais! 🚀
    `.trim();

    return {
      recipient: user?.email || 'email@exemplo.com',
      subject: `Lucro do dia: ${formattedProfit} - ${user?.restaurantName || 'GastroFlow'}`,
      body: message,
      generatedAt: new Date().toISOString()
    };
  }
};