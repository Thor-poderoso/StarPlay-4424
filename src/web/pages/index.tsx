import { Link } from "wouter";
import { Layout } from "../components/layout/Layout";
import { getDailyChallenges, getTimeUntilRefresh, getPersonalizedSuggestions } from "../lib/gameStore";

const topPlayers = [
  { rank: 1, name: "GalaxyKing", points: 125000, avatar: "👑" },
  { rank: 2, name: "NeonSlayer", points: 98500, avatar: "⚡" },
  { rank: 3, name: "CosmicPro", points: 87200, avatar: "🌟" },
  { rank: 4, name: "StarNinja", points: 72400, avatar: "🥷" },
  { rank: 5, name: "VoidMaster", points: 65800, avatar: "🔮" },
];

const popularGames = [
  { id: "trivia", title: "Trivia Espacial", description: "Teste seus conhecimentos com perguntas de múltipla escolha", players: "2.5k", image: "🧠" },
  { id: "roulette", title: "Roleta Cósmica", description: "Gire a roleta e ganhe prêmios incríveis", players: "1.8k", image: "🎰" },
  { id: "chess", title: "Xadrez Galáctico", description: "Desafie a IA ou jogue contra amigos", players: "1.2k", image: "♟️" },
];

const news = [
  { id: 1, title: "Nova atualização do Trivia!", category: "Novidade", date: "Hoje" },
  { id: 2, title: "Torneio semanal começa amanhã", category: "Evento", date: "Ontem" },
  { id: 3, title: "Novos prêmios na Roleta", category: "Atualização", date: "2 dias" },
];

function Index() {
  const dailyChallenges = getDailyChallenges();
  const timeUntilRefresh = getTimeUntilRefresh();
  const suggestions = getPersonalizedSuggestions();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#8B5CF6]/10 via-transparent to-[#3B82F6]/10" />
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 mb-8 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-sm font-[Exo_2] text-gray-300">2.5k jogadores online</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-[Orbitron] mb-6 leading-tight">
            <span className="gradient-text">Jogue.</span>{" "}
            <span className="text-white">Compita.</span>{" "}
            <span className="text-[#06B6D4]">Vença.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-[Exo_2]">
            A plataforma de jogos arcade espacial definitiva. Desafie jogadores, 
            suba no ranking e conquiste prêmios incríveis!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/games"
              className="btn-neon px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-bold text-lg text-white hover:from-[#A78BFA] hover:to-[#60A5FA] transition-all font-[Exo_2] inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Jogar Agora
            </Link>
            <Link
              href="/register"
              className="px-8 py-4 border-2 border-[#8B5CF6] rounded-xl font-bold text-lg text-white hover:bg-[#8B5CF6]/20 transition-all font-[Exo_2] inline-flex items-center justify-center gap-2"
            >
              Criar Conta Grátis
            </Link>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute -left-10 top-1/4 text-6xl float-animation opacity-50">🚀</div>
          <div className="absolute -right-10 top-1/3 text-5xl float-animation opacity-50" style={{ animationDelay: "1s" }}>⭐</div>
          <div className="absolute left-1/4 -bottom-10 text-4xl float-animation opacity-50" style={{ animationDelay: "2s" }}>🎮</div>
        </div>
      </section>

      {/* Personalized Suggestions */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="glass rounded-2xl p-6 border border-[#06B6D4]/30 bg-gradient-to-r from-[#06B6D4]/10 to-transparent">
            <h3 className="text-lg font-bold font-[Orbitron] text-[#06B6D4] mb-4">🎯 Sugestões para você</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestions.map((suggestion, index) => (
                <Link
                  key={index}
                  href={`/play/${suggestion.game}`}
                  className="flex items-center gap-4 p-4 bg-[#1E1E3F] rounded-xl hover:bg-[#8B5CF6]/10 transition-colors"
                >
                  <span className="text-3xl">
                    {suggestion.game === "trivia" ? "🧠" : suggestion.game === "roulette" ? "🎰" : "♟️"}
                  </span>
                  <div>
                    <p className="font-semibold text-white font-[Exo_2]">{suggestion.title}</p>
                    <p className="text-sm text-gray-400 font-[Exo_2]">{suggestion.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Daily Challenges */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold font-[Orbitron] text-white">
              Desafios do <span className="gradient-text">Dia</span>
            </h2>
            <div className="text-sm text-gray-400 font-[Exo_2] flex items-center gap-2">
              <svg className="w-5 h-5 text-[#8B5CF6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Renova em {timeUntilRefresh}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dailyChallenges.map((challenge) => (
              <div
                key={challenge.id}
                className="card-hover glass rounded-2xl p-6 border border-[#8B5CF6]/20"
              >
                <div className="text-5xl mb-4">{challenge.icon}</div>
                <h3 className="text-xl font-bold font-[Orbitron] text-white mb-2">{challenge.title}</h3>
                <p className="text-gray-400 font-[Exo_2] mb-4">{challenge.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#06B6D4] font-semibold font-[Exo_2]">{challenge.reward}</span>
                  <Link
                    href={`/play/${challenge.game}`}
                    className="px-4 py-2 bg-[#8B5CF6]/20 rounded-lg text-[#A78BFA] hover:bg-[#8B5CF6]/30 transition-colors font-[Exo_2] text-sm"
                  >
                    Aceitar →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Games Grid */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-[#8B5CF6]/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold font-[Orbitron] text-white mb-10">
            Jogos <span className="gradient-text">Populares</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularGames.map((game) => (
              <Link
                key={game.id}
                href={`/play/${game.id}`}
                className="card-hover glass rounded-2xl overflow-hidden border border-[#8B5CF6]/20 group"
              >
                <div className="h-40 bg-gradient-to-br from-[#8B5CF6]/30 to-[#3B82F6]/30 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-500">
                  {game.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold font-[Orbitron] text-white">{game.title}</h3>
                    <span className="text-xs text-gray-400 font-[Exo_2] flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                      {game.players}
                    </span>
                  </div>
                  <p className="text-gray-400 font-[Exo_2] text-sm">{game.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Players & News */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Top Players */}
          <div>
            <h2 className="text-3xl font-bold font-[Orbitron] text-white mb-6">
              Últimos <span className="gradient-text">Vencedores</span>
            </h2>
            <div className="glass rounded-2xl border border-[#8B5CF6]/20 overflow-hidden">
              {topPlayers.map((player, index) => (
                <div
                  key={player.rank}
                  className={`flex items-center gap-4 p-4 ${index !== topPlayers.length - 1 ? "border-b border-[#8B5CF6]/10" : ""} hover:bg-[#8B5CF6]/5 transition-colors`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-[Orbitron] ${
                    player.rank === 1 ? "bg-gradient-to-br from-yellow-400 to-yellow-600 text-black" :
                    player.rank === 2 ? "bg-gradient-to-br from-gray-300 to-gray-500 text-black" :
                    player.rank === 3 ? "bg-gradient-to-br from-orange-400 to-orange-600 text-black" :
                    "bg-[#1E1E3F] text-gray-400"
                  }`}>
                    {player.rank}
                  </div>
                  <span className="text-2xl">{player.avatar}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-white font-[Exo_2]">{player.name}</p>
                    <p className="text-sm text-gray-400 font-[Exo_2]">{player.points.toLocaleString()} pts</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/profile"
              className="mt-4 inline-flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] transition-colors font-[Exo_2]"
            >
              Ver ranking completo →
            </Link>
          </div>

          {/* News */}
          <div>
            <h2 className="text-3xl font-bold font-[Orbitron] text-white mb-6">
              <span className="gradient-text">Novidades</span>
            </h2>
            <div className="space-y-4">
              {news.map((item) => (
                <Link
                  key={item.id}
                  href="/blog"
                  className="card-hover glass rounded-xl p-5 border border-[#8B5CF6]/20 flex items-center gap-4 block"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center text-xl">
                    📰
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white font-[Exo_2]">{item.title}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-[#8B5CF6] font-[Exo_2]">{item.category}</span>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-400 font-[Exo_2]">{item.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <Link
              href="/blog"
              className="mt-4 inline-flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] transition-colors font-[Exo_2]"
            >
              Ver todas as notícias →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-10 md:p-16 border border-[#8B5CF6]/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/20 to-[#3B82F6]/20" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[Orbitron] text-white mb-6">
                Pronto para <span className="gradient-text">Começar?</span>
              </h2>
              <p className="text-lg text-gray-300 mb-8 font-[Exo_2] max-w-2xl mx-auto">
                Junte-se a milhares de jogadores e comece sua jornada no universo StarPlay. 
                Crie sua conta gratuita agora!
              </p>
              <Link
                href="/register"
                className="btn-neon inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-bold text-lg text-white hover:from-[#A78BFA] hover:to-[#60A5FA] transition-all font-[Exo_2]"
              >
                🚀 Criar Conta Grátis
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Index;
