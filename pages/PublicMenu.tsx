import React, { useEffect, useState } from 'react';
import { ProductService } from '../services/api';
import { Product } from '../types';

export const PublicMenu: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await ProductService.list();
    setProducts(data);
    const cats = Array.from(new Set(data.map(p => p.category)));
    setCategories(['Todos', ...cats]);
  };

  const filtered = selectedCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-brand-600 text-white py-8 px-4 text-center shadow-md">
        <h1 className="text-3xl font-bold mb-2">Burger do Carlos</h1>
        <p className="text-brand-100">O melhor sabor da cidade na sua casa</p>
      </header>

      {/* Categories */}
      <div className="sticky top-0 bg-white shadow-sm z-10 overflow-x-auto">
        <div className="flex p-4 space-x-2 max-w-2xl mx-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat 
                  ? 'bg-brand-600 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-2xl mx-auto p-4 pb-20">
        <div className="space-y-6">
          {filtered.map(product => (
            <div key={product.id} className="flex gap-4 border-b border-gray-100 pb-6 last:border-0">
               <img src={product.imageUrl} alt={product.name} className="w-24 h-24 rounded-lg object-cover bg-gray-100" />
               <div className="flex-1">
                 <h3 className="font-bold text-gray-900 text-lg">{product.name}</h3>
                 <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.description}</p>
                 <div className="mt-2 text-brand-600 font-bold">R$ {product.price.toFixed(2)}</div>
               </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 p-4 text-center text-xs text-gray-400">
        Cardápio digital via GastroFlow
      </div>
    </div>
  );
};