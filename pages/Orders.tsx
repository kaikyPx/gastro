import React, { useEffect, useState } from 'react';
import { Plus, Trash2, CheckCircle, Search, ShoppingCart, CreditCard } from 'lucide-react';
import { ProductService, OrderService } from '../services/api';
import { Product, PaymentMethod } from '../types';

export const Orders: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<{product: Product, quantity: number}[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CREDIT);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    ProductService.list().then(setProducts);
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? {...item, quantity: item.quantity + 1} : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const total = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleSubmit = async () => {
    if (cart.length === 0) return;
    setIsSubmitting(true);
    try {
      await OrderService.create(cart, paymentMethod);
      setSuccess(true);
      setCart([]);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      alert('Erro ao registrar pedido');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-140px)]">
      {/* Product Selection */}
      <div className="flex-1 bg-white rounded-3xl border border-gray-200 shadow-sm flex flex-col overflow-hidden transition-all hover:shadow-md">
        <div className="p-6 border-b border-gray-100 flex gap-4 items-center">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
            <input 
              type="text"
              placeholder="Buscar produtos pelo nome..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm bg-gray-50 focus:bg-white text-gray-900 transition-all"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 content-start bg-gray-50/50">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              onClick={() => addToCart(product)}
              className="group bg-white border border-gray-100 rounded-2xl p-4 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/10 cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="aspect-square bg-gray-100 rounded-xl mb-3 overflow-hidden relative">
                  <img src={product.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={product.name}/>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Plus className="text-white w-8 h-8 drop-shadow-md" />
                  </div>
              </div>
              <div className="font-bold text-gray-800 truncate mb-1">{product.name}</div>
              <div className="text-brand-600 font-extrabold text-lg mt-auto">R$ {product.price.toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart & Checkout */}
      <div className="w-full lg:w-[400px] bg-white rounded-3xl border border-gray-200 shadow-xl shadow-brand-900/5 flex flex-col overflow-hidden relative">
        <div className="p-6 bg-gradient-to-r from-brand-600 to-brand-700 text-white font-bold flex justify-between items-center shadow-md z-10">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            <span>Pedido Atual</span>
          </div>
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">{cart.length} itens</span>
        </div>
        
        {success && (
             <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-green-600 animate-fade-in">
                <CheckCircle className="w-16 h-16 mb-2 animate-bounce-subtle"/>
                <span className="font-bold text-lg">Pedido Registrado!</span>
             </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/30">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <ShoppingCart className="w-12 h-12 mb-2 opacity-20" />
                <p>O carrinho está vazio</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.product.id} className="flex justify-between items-center bg-white p-3 rounded-xl border border-gray-100 shadow-sm animate-slide-up">
                <div className="flex-1">
                  <div className="text-sm font-bold text-gray-800">{item.product.name}</div>
                  <div className="text-xs text-gray-500">R$ {item.product.price.toFixed(2)} un</div>
                </div>
                <div className="flex items-center space-x-3">
                   <div className="flex items-center bg-gray-100 rounded-lg p-0.5">
                       <button onClick={() => updateQuantity(item.product.id, -1)} className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm rounded-md transition-all">-</button>
                       <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                       <button onClick={() => updateQuantity(item.product.id, 1)} className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm rounded-md transition-all">+</button>
                   </div>
                   <button onClick={() => removeFromCart(item.product.id)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-colors"><Trash2 className="w-4 h-4"/></button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.02)] z-10">
          <div className="space-y-4 mb-6">
             <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center gap-3">
                 <CreditCard className="w-5 h-5 text-gray-400" />
                 <select 
                  value={paymentMethod} 
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="bg-transparent w-full text-sm font-medium text-gray-700 focus:outline-none cursor-pointer"
                >
                  {Object.values(PaymentMethod).map(method => (
                    <option key={method} value={method}>{method}</option>
                  ))}
                </select>
             </div>
             
             <div className="flex justify-between items-end">
                <span className="text-gray-500 font-medium">Total</span>
                <span className="text-3xl font-extrabold text-brand-900">R$ {total.toFixed(2)}</span>
             </div>
          </div>

          <button 
            disabled={cart.length === 0 || isSubmitting}
            onClick={handleSubmit}
            className="group w-full bg-brand-900 hover:bg-brand-800 disabled:bg-gray-200 disabled:text-gray-400 text-white py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-brand-900/30 flex items-center justify-center gap-2 active:scale-95"
          >
            {isSubmitting ? 'Registrando...' : (
                <>
                    <span>Finalizar Pedido</span>
                    <CheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform"/>
                </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};