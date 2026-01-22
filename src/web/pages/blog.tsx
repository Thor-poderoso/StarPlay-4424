import { useState } from "react";
import { Layout } from "../components/layout/Layout";

const categories = ["Todos", "Novidades", "Dicas", "Curiosidades", "Eventos"];

const posts = [
  {
    id: 1,
    title: "Nova atualização do Trivia traz 500 novas perguntas!",
    excerpt: "O modo Trivia Espacial recebeu uma mega atualização com centenas de novas perguntas sobre ciência, história e cultura pop.",
    category: "Novidades",
    date: "20 Jan 2024",
    readTime: "3 min",
    image: "🧠",
  },
  {
    id: 2,
    title: "5 dicas para subir no ranking rapidamente",
    excerpt: "Descubra as estratégias que os top players usam para acumular pontos e dominar o ranking global.",
    category: "Dicas",
    date: "18 Jan 2024",
    readTime: "5 min",
    image: "📈",
  },
  {
    id: 3,
    title: "Torneio Semanal: Premiação recorde de 50.000 StarCoins!",
    excerpt: "O maior torneio da história do StarPlay começa nesta sexta. Inscreva-se e concorra a prêmios incríveis.",
    category: "Eventos",
    date: "15 Jan 2024",
    readTime: "2 min",
    image: "🏆",
  },
  {
    id: 4,
    title: "A história dos jogos arcade espaciais",
    excerpt: "Uma viagem no tempo pelos clássicos que inspiraram a criação do StarPlay e mudaram a indústria dos games.",
    category: "Curiosidades",
    date: "12 Jan 2024",
    readTime: "7 min",
    image: "🕹️",
  },
  {
    id: 5,
    title: "Como dominar o Xadrez Galáctico",
    excerpt: "Aprenda aberturas, estratégias e táticas para vencer partidas e ganhar pontos valiosos.",
    category: "Dicas",
    date: "10 Jan 2024",
    readTime: "8 min",
    image: "♟️",
  },
  {
    id: 6,
    title: "Novos avatares exclusivos chegando em fevereiro",
    excerpt: "Prepare-se para personalizar seu perfil com avatares temáticos inspirados em galáxias distantes.",
    category: "Novidades",
    date: "8 Jan 2024",
    readTime: "2 min",
    image: "👨‍🚀",
  },
];

function Blog() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedPost, setSelectedPost] = useState<typeof posts[0] | null>(null);

  const filteredPosts = activeCategory === "Todos"
    ? posts
    : posts.filter((post) => post.category === activeCategory);

  if (selectedPost) {
    return (
      <Layout>
        <section className="py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <button
              onClick={() => setSelectedPost(null)}
              className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2] mb-6"
            >
              ← Voltar para o Blog
            </button>
            
            <div className="glass rounded-2xl overflow-hidden border border-[#8B5CF6]/20">
              <div className="h-48 bg-gradient-to-br from-[#8B5CF6]/30 to-[#3B82F6]/30 flex items-center justify-center text-8xl">
                {selectedPost.image}
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#8B5CF6]/20 text-[#A78BFA] text-sm font-[Exo_2]">
                    {selectedPost.category}
                  </span>
                  <span className="text-gray-400 text-sm font-[Exo_2]">{selectedPost.date}</span>
                  <span className="text-gray-400 text-sm font-[Exo_2]">• {selectedPost.readTime} de leitura</span>
                </div>
                <h1 className="text-3xl font-bold font-[Orbitron] text-white mb-6">{selectedPost.title}</h1>
                <div className="prose prose-invert font-[Exo_2] text-gray-300 space-y-4">
                  <p>{selectedPost.excerpt}</p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                  </p>
                  <p>
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                  <h2 className="text-xl font-bold font-[Orbitron] text-white mt-8 mb-4">O que esperar</h2>
                  <p>
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                  </p>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            <div className="mt-12">
              <h3 className="text-xl font-bold font-[Orbitron] text-white mb-6">Artigos Relacionados</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {posts.filter((p) => p.id !== selectedPost.id).slice(0, 2).map((post) => (
                  <button
                    key={post.id}
                    onClick={() => setSelectedPost(post)}
                    className="card-hover glass rounded-xl p-4 border border-[#8B5CF6]/20 text-left"
                  >
                    <p className="text-xs text-[#8B5CF6] font-[Exo_2] mb-1">{post.category}</p>
                    <p className="font-semibold text-white font-[Exo_2]">{post.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold font-[Orbitron] mb-4">
              <span className="gradient-text">Blog</span> & <span className="text-white">Notícias</span>
            </h1>
            <p className="text-gray-400 font-[Exo_2] text-lg">
              Fique por dentro de todas as novidades do universo StarPlay
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full font-[Exo_2] transition-all ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white"
                    : "glass text-gray-400 hover:text-white border border-[#8B5CF6]/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="card-hover glass rounded-2xl overflow-hidden border border-[#8B5CF6]/20"
              >
                <div className="h-40 bg-gradient-to-br from-[#8B5CF6]/20 to-[#3B82F6]/20 flex items-center justify-center text-6xl">
                  {post.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 rounded-full bg-[#8B5CF6]/20 text-[#A78BFA] text-xs font-[Exo_2]">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-xs font-[Exo_2]">{post.date}</span>
                  </div>
                  <h3 className="text-lg font-bold font-[Orbitron] text-white mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 font-[Exo_2] text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2] text-sm transition-colors"
                  >
                    Ler mais →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Blog;
