import { useState } from "react";
import { Layout } from "../components/layout/Layout";
import { getProductRecommendations } from "../lib/gameStore";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  icon: string;
  category: string;
  popular?: boolean;
}

const products: Product[] = [
  { id: 1, name: "500 StarCoins", description: "Pacote básico de moedas", price: 9.90, icon: "💰", category: "Moedas" },
  { id: 2, name: "1500 StarCoins", description: "Pacote premium de moedas", price: 24.90, icon: "💎", category: "Moedas", popular: true },
  { id: 3, name: "5000 StarCoins", description: "Pacote mega de moedas", price: 69.90, icon: "🏆", category: "Moedas" },
  { id: 4, name: "Avatar Exclusivo", description: "Avatar de astronauta dourado", price: 15.90, icon: "👨‍🚀", category: "Avatares" },
  { id: 5, name: "Skin Neon", description: "Tema neon para seu perfil", price: 12.90, icon: "✨", category: "Skins" },
  { id: 6, name: "Boost 2x XP", description: "Dobra seu XP por 24 horas", price: 4.90, icon: "⚡", category: "Boosters" },
];

interface CartItem extends Product {
  quantity: number;
}

function Store() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const recommendations = getProductRecommendations();

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Layout>
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold font-[Orbitron] mb-2">
                <span className="gradient-text">Loja</span> <span className="text-white">Virtual</span>
              </h1>
              <p className="text-gray-400 font-[Exo_2]">Turbine sua experiência com itens exclusivos!</p>
            </div>
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative btn-neon px-4 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-[Exo_2]"
            >
              🛒 Carrinho
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#EC4899] rounded-full text-xs flex items-center justify-center font-bold">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>

          {/* Promo Banner */}
          <div className="glass rounded-2xl p-6 md:p-8 border border-[#8B5CF6]/30 mb-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6]/30 to-[#3B82F6]/30" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-sm text-[#A78BFA] font-[Exo_2] mb-1">🔥 OFERTA ESPECIAL</p>
                <h3 className="text-2xl md:text-3xl font-bold font-[Orbitron] text-white">20% OFF em StarCoins</h3>
                <p className="text-gray-300 font-[Exo_2]">Use o cupom STAR20 no checkout</p>
              </div>
              <span className="text-6xl">🎁</span>
            </div>
          </div>

          {/* Personalized Recommendations */}
          <div className="glass rounded-2xl p-6 border border-[#06B6D4]/30 bg-gradient-to-r from-[#06B6D4]/10 to-transparent mb-10">
            <h3 className="text-lg font-bold font-[Orbitron] text-[#06B6D4] mb-4">✨ Recomendado para você</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-[#1E1E3F] rounded-xl"
                >
                  <span className="text-4xl">{item.icon}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-white font-[Exo_2]">{item.name}</p>
                    <p className="text-xs text-[#06B6D4] font-[Exo_2]">{item.reason}</p>
                    <p className="text-sm text-gray-400 font-[Exo_2]">R$ {item.price.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => addToCart({ ...item, description: item.reason, category: "recommended" })}
                    className="px-3 py-2 bg-[#06B6D4]/20 hover:bg-[#06B6D4]/40 rounded-lg text-[#06B6D4] font-[Exo_2] text-sm"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Products Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="card-hover glass rounded-2xl p-6 border border-[#8B5CF6]/20 relative"
                  >
                    {product.popular && (
                      <span className="absolute -top-3 right-4 px-3 py-1 bg-gradient-to-r from-[#EC4899] to-[#F59E0B] rounded-full text-xs font-bold font-[Exo_2]">
                        POPULAR
                      </span>
                    )}
                    <div className="text-5xl mb-4">{product.icon}</div>
                    <p className="text-xs text-[#8B5CF6] font-[Exo_2] mb-1">{product.category}</p>
                    <h3 className="text-lg font-bold font-[Orbitron] text-white mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-400 font-[Exo_2] mb-4">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-[#06B6D4] font-[Exo_2]">
                        R$ {product.price.toFixed(2)}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        className="px-4 py-2 bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/40 rounded-lg text-[#A78BFA] font-[Exo_2] transition-colors"
                      >
                        + Adicionar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Sidebar */}
            {showCart && (
              <div className="lg:w-96 glass rounded-2xl p-6 border border-[#8B5CF6]/20 h-fit sticky top-24">
                <h3 className="text-xl font-bold font-[Orbitron] text-white mb-6">🛒 Seu Carrinho</h3>
                {cart.length === 0 ? (
                  <p className="text-gray-400 font-[Exo_2] text-center py-8">Carrinho vazio</p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 p-3 bg-[#1E1E3F] rounded-xl">
                          <span className="text-2xl">{item.icon}</span>
                          <div className="flex-1">
                            <p className="font-semibold text-white font-[Exo_2] text-sm">{item.name}</p>
                            <p className="text-xs text-gray-400 font-[Exo_2]">
                              R$ {item.price.toFixed(2)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded bg-[#8B5CF6]/20 text-white text-sm"
                            >
                              -
                            </button>
                            <span className="text-white font-[Exo_2] w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded bg-[#8B5CF6]/20 text-white text-sm"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-[#8B5CF6]/20 pt-4">
                      <div className="flex justify-between mb-4">
                        <span className="text-gray-400 font-[Exo_2]">Total:</span>
                        <span className="text-2xl font-bold text-[#06B6D4] font-[Orbitron]">
                          R$ {total.toFixed(2)}
                        </span>
                      </div>
                      <button className="btn-neon w-full py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-semibold text-white font-[Exo_2]">
                        Finalizar Compra 💳
                      </button>
                      <p className="text-xs text-gray-500 font-[Exo_2] text-center mt-3">
                        Pagamento via Pix ou Cartão
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Store;
