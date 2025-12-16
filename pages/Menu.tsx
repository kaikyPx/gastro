import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash, X, Image as ImageIcon } from 'lucide-react';
import { ProductService } from '../services/api';
import { Product } from '../types';

export const Menu: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product>>({});

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await ProductService.list();
    setProducts(data);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct.name || !editingProduct.price) return;
    
    // Set default image if empty
    const productToSave = {
      ...editingProduct,
      imageUrl: editingProduct.imageUrl || 'https://picsum.photos/200/200',
      active: true
    } as Product;

    await ProductService.save(productToSave);
    setIsModalOpen(false);
    loadProducts();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir?')) {
      await ProductService.delete(id);
      loadProducts();
    }
  };

  const openModal = (product?: Product) => {
    setEditingProduct(product || { category: 'Geral', costPrice: 0 });
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-brand-900">Cardápio Digital</h2>
        <button 
          onClick={() => openModal()}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Produto</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-brand-50 text-gray-500 text-xs uppercase font-medium">
            <tr>
              <th className="p-4">Produto</th>
              <th className="p-4">Categoria</th>
              <th className="p-4">Custo</th>
              <th className="p-4">Venda</th>
              <th className="p-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-brand-50 transition-colors">
                <td className="p-4 flex items-center space-x-3">
                  <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-md object-cover bg-gray-200" />
                  <div>
                    <div className="font-medium text-gray-900">{product.name}</div>
                    <div className="text-xs text-gray-500 truncate max-w-[200px]">{product.description}</div>
                  </div>
                </td>
                <td className="p-4 text-sm text-gray-600"><span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">{product.category}</span></td>
                <td className="p-4 text-sm text-gray-500">R$ {product.costPrice?.toFixed(2) || '0.00'}</td>
                <td className="p-4 text-sm font-bold text-gray-900">R$ {product.price.toFixed(2)}</td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => openModal(product)} className="text-brand-600 hover:text-brand-800"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-800"><Trash className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
                <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">Nenhum produto cadastrado.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-brand-900">{editingProduct.id ? 'Editar' : 'Novo'} Produto</h3>
              <button onClick={() => setIsModalOpen(false)}><X className="text-gray-400 hover:text-gray-600" /></button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                <input 
                  required
                  className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white text-gray-900"
                  value={editingProduct.name || ''}
                  onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea 
                  className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white text-gray-900"
                  rows={2}
                  value={editingProduct.description || ''}
                  onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço Venda (R$)</label>
                  <input 
                    type="number"
                    step="0.01"
                    required
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white text-gray-900"
                    value={editingProduct.price || ''}
                    onChange={e => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})}
                  />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Custo (CMV)</label>
                  <input 
                    type="number"
                    step="0.01"
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-accent-400/10 text-gray-900"
                    placeholder="0.00"
                    value={editingProduct.costPrice || ''}
                    onChange={e => setEditingProduct({...editingProduct, costPrice: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                  <input 
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white text-gray-900"
                    list="categories"
                    value={editingProduct.category || ''}
                    onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
                  />
                  <datalist id="categories">
                    <option value="Burgers" />
                    <option value="Bebidas" />
                    <option value="Acompanhamentos" />
                    <option value="Sobremesas" />
                  </datalist>
                </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">URL da Imagem</label>
                 <div className="flex gap-2">
                    <input 
                        className="flex-1 border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white text-gray-900"
                        placeholder="https://..."
                        value={editingProduct.imageUrl || ''}
                        onChange={e => setEditingProduct({...editingProduct, imageUrl: e.target.value})}
                    />
                    <div className="w-10 h-10 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center border border-gray-200">
                        {editingProduct.imageUrl ? (
                            <img src={editingProduct.imageUrl} className="w-full h-full object-cover rounded" onError={(e) => (e.currentTarget.style.display='none')}/>
                        ) : <ImageIcon className="w-5 h-5 text-gray-400"/>}
                    </div>
                 </div>
              </div>
              <button className="w-full bg-brand-600 hover:bg-brand-700 text-white py-2 rounded-lg font-bold transition-colors">
                Salvar Produto
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};