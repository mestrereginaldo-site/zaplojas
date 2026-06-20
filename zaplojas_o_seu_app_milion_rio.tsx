import React, { useState, useEffect } from 'react';
import { ShoppingBag, Plus, Trash2, Store, Phone, Eye, Settings, ShoppingCart, CheckCircle, ArrowLeft } from 'lucide-react';

export default function App() {
  // Estado para alternar entre a visão do Lojista (Admin) e do Cliente (Storefront)
  const [view, setView] = useState('admin'); // 'admin' ou 'store'

  // Dados da Loja
  const [storeInfo, setStoreInfo] = useState({
    name: 'Doceria da Maria',
    whatsapp: '5511999999999',
    description: 'Os melhores doces artesanais da cidade!'
  });

  // Lista de Produtos
  const [products, setProducts] = useState([
    { id: 1, name: 'Bolo de Pote (Chocolate)', price: 15.00, emoji: '🍰' },
    { id: 2, name: 'Brigadeiro Gourmet (Centro)', price: 85.00, emoji: '🍫' },
    { id: 3, name: 'Torta de Morango (Fatia)', price: 12.50, emoji: '🍓' },
  ]);

  // Carrinho do Cliente
  const [cart, setCart] = useState([]);

  // Estados para formulários
  const [newProduct, setNewProduct] = useState({ name: '', price: '', emoji: '📦' });

  // Formatação de Moeda
  const formatMoney = (value) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  // Funções do Lojista (Admin)
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    
    setProducts([...products, { 
      id: Date.now(), 
      name: newProduct.name, 
      price: parseFloat(newProduct.price),
      emoji: newProduct.emoji 
    }]);
    setNewProduct({ name: '', price: '', emoji: '📦' });
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Funções do Cliente (Storefront)
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const finishOrder = () => {
    if (cart.length === 0) return;

    let text = `Olá, vim pela sua loja online e gostaria de fazer o seguinte pedido:\n\n`;
    cart.forEach(item => {
      text += `${item.qty}x ${item.name} - ${formatMoney(item.price * item.qty)}\n`;
    });
    text += `\n*Total a pagar: ${formatMoney(cartTotal)}*`;
    
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${storeInfo.whatsapp.replace(/\D/g, '')}?text=${encodedText}`;
    
    // Abre o WhatsApp numa nova aba
    window.open(whatsappUrl, '_blank');
  };

  // Componente: Tela do Lojista
  const AdminView = () => (
    <div className="max-w-2xl mx-auto p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Settings className="text-purple-600" /> Painel do Lojista
            </h1>
            <p className="text-sm text-gray-500 mt-1">Configure sua loja e adicione produtos.</p>
          </div>
          <button 
            onClick={() => setView('store')}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl font-medium transition-colors"
          >
            <Eye size={18} /> Ver Minha Loja
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Loja</label>
            <input 
              type="text" 
              value={storeInfo.name}
              onChange={e => setStoreInfo({...storeInfo, name: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Seu WhatsApp (com DDD)</label>
            <input 
              type="text" 
              value={storeInfo.whatsapp}
              onChange={e => setStoreInfo({...storeInfo, whatsapp: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <ShoppingBag className="text-purple-600" /> Seus Produtos
        </h2>
        
        {/* Formulário de Adição */}
        <form onSubmit={handleAddProduct} className="flex flex-wrap gap-2 mb-6 bg-gray-50 p-4 rounded-xl">
          <input 
            type="text" placeholder="Ex: 🍔" value={newProduct.emoji}
            onChange={e => setNewProduct({...newProduct, emoji: e.target.value})}
            className="w-16 border border-gray-300 rounded-lg p-2 text-center text-xl outline-none" maxLength="2"
          />
          <input 
            type="text" placeholder="Nome do produto" value={newProduct.name} required
            onChange={e => setNewProduct({...newProduct, name: e.target.value})}
            className="flex-1 border border-gray-300 rounded-lg p-2 min-w-[150px] outline-none"
          />
          <input 
            type="number" step="0.01" placeholder="Preço (R$)" value={newProduct.price} required
            onChange={e => setNewProduct({...newProduct, price: e.target.value})}
            className="w-24 border border-gray-300 rounded-lg p-2 outline-none"
          />
          <button type="submit" className="bg-gray-800 hover:bg-black text-white px-4 py-2 rounded-lg font-medium flex items-center gap-1 transition-colors">
            <Plus size={18} /> Adicionar
          </button>
        </form>

        {/* Lista de Produtos */}
        <div className="space-y-3">
          {products.map(product => (
            <div key={product.id} className="flex items-center justify-between p-3 border border-gray-100 hover:border-gray-200 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-3xl bg-gray-100 w-12 h-12 flex items-center justify-center rounded-lg">{product.emoji}</span>
                <div>
                  <h3 className="font-medium text-gray-800">{product.name}</h3>
                  <p className="text-purple-600 font-semibold">{formatMoney(product.price)}</p>
                </div>
              </div>
              <button onClick={() => handleDeleteProduct(product.id)} className="text-red-400 hover:text-red-600 p-2">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
          {products.length === 0 && (
            <p className="text-center text-gray-500 py-6">Você ainda não tem produtos. Adicione acima!</p>
          )}
        </div>
      </div>
    </div>
  );

  // Componente: Tela do Cliente
  const StoreView = () => (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-24 relative animate-fade-in">
      {/* Botão Voltar para Admin (Apenas para demonstração) */}
      <button 
        onClick={() => setView('admin')}
        className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-sm text-gray-600 hover:bg-white transition-colors"
        title="Voltar ao Painel"
      >
        <ArrowLeft size={20} />
      </button>

      {/* Header da Loja */}
      <div className="bg-white pt-12 pb-6 px-6 shadow-sm rounded-b-3xl">
        <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Store size={40} />
        </div>
        <h1 className="text-2xl font-bold text-center text-gray-800">{storeInfo.name}</h1>
        <p className="text-center text-gray-500 mt-2 text-sm">{storeInfo.description}</p>
      </div>

      {/* Catálogo de Produtos */}
      <div className="p-4 space-y-4 mt-2">
        {products.map(product => (
          <div key={product.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
             <span className="text-4xl bg-gray-50 w-16 h-16 flex items-center justify-center rounded-xl">{product.emoji}</span>
             <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{product.name}</h3>
                <p className="text-purple-600 font-bold text-lg">{formatMoney(product.price)}</p>
             </div>
             <button 
                onClick={() => addToCart(product)}
                className="bg-purple-100 hover:bg-purple-200 text-purple-700 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
             >
               <Plus size={20} />
             </button>
          </div>
        ))}
      </div>

      {/* Cart flutuante */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] animate-slide-up">
          <div className="max-w-md mx-auto">
            <div className="flex justify-between items-center mb-3 px-2">
              <span className="font-medium text-gray-600 flex items-center gap-2">
                <ShoppingCart size={18} /> {cart.reduce((sum, item) => sum + item.qty, 0)} itens
              </span>
              <span className="font-bold text-xl text-gray-800">{formatMoney(cartTotal)}</span>
            </div>
            <button 
              onClick={finishOrder}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors text-lg"
            >
              <CheckCircle size={22} /> Enviar Pedido no WhatsApp
            </button>
            <div className="text-center mt-3">
              <span className="text-[10px] text-gray-400">Criado grátis com ZapLojas</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        .animate-slide-up { animation: slideUp 0.3s ease-out forwards; }
      `}} />
      
      {view === 'admin' ? <AdminView /> : <StoreView />}
      
    </div>
  );
}