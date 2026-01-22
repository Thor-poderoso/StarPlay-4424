import { useState } from "react";
import { Layout } from "../components/layout/Layout";
import { checkBadges } from "../lib/gameStore";

const mockUser = {
  name: "StarPlayer123",
  avatar: "🚀",
  level: 42,
  totalPoints: 45200,
  globalRank: 156,
  friendsRank: 3,
  wins: 234,
  losses: 89,
  // Badges are now dynamically calculated
  history: [
    { game: "Trivia Espacial", result: "Vitória", points: 500, date: "Hoje" },
    { game: "Roleta Cósmica", result: "Prêmio", points: 200, date: "Hoje" },
    { game: "Xadrez Galáctico", result: "Derrota", points: -50, date: "Ontem" },
    { game: "Trivia Espacial", result: "Vitória", points: 450, date: "Ontem" },
    { game: "Xadrez Galáctico", result: "Vitória", points: 800, date: "2 dias" },
  ],
  performance: [35, 42, 28, 55, 48, 62, 70],
};

const tabs = ["Estatísticas", "Badges", "Histórico", "Configurações"];

function Profile() {
  const [activeTab, setActiveTab] = useState("Estatísticas");
  
  // Calculate badges dynamically based on user stats
  const userBadges = checkBadges({
    totalPoints: mockUser.totalPoints,
    wins: mockUser.wins,
    gamesPlayed: mockUser.wins + mockUser.losses,
  });

  return (
    <Layout>
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Profile Header */}
          <div className="glass rounded-2xl p-8 border border-[#8B5CF6]/20 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center text-5xl neon-glow">
                {mockUser.avatar}
              </div>
              <div className="text-center md:text-left flex-1">
                <h1 className="text-3xl font-bold font-[Orbitron] text-white mb-2">{mockUser.name}</h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-[Exo_2]">
                  <span className="px-3 py-1 rounded-full bg-[#8B5CF6]/20 text-[#A78BFA]">Nível {mockUser.level}</span>
                  <span className="text-gray-400">Rank Global: #{mockUser.globalRank}</span>
                  <span className="text-gray-400">Rank Amigos: #{mockUser.friendsRank}</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold font-[Orbitron] gradient-text">{mockUser.totalPoints.toLocaleString()}</p>
                <p className="text-gray-400 font-[Exo_2]">pontos totais</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-xl font-[Exo_2] font-medium transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white"
                    : "glass text-gray-400 hover:text-white border border-[#8B5CF6]/20"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "Estatísticas" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-2xl p-6 border border-[#8B5CF6]/20 text-center">
                <p className="text-4xl font-bold font-[Orbitron] text-green-400 mb-2">{mockUser.wins}</p>
                <p className="text-gray-400 font-[Exo_2]">Vitórias</p>
              </div>
              <div className="glass rounded-2xl p-6 border border-[#8B5CF6]/20 text-center">
                <p className="text-4xl font-bold font-[Orbitron] text-red-400 mb-2">{mockUser.losses}</p>
                <p className="text-gray-400 font-[Exo_2]">Derrotas</p>
              </div>
              <div className="glass rounded-2xl p-6 border border-[#8B5CF6]/20 text-center">
                <p className="text-4xl font-bold font-[Orbitron] text-[#8B5CF6] mb-2">
                  {((mockUser.wins / (mockUser.wins + mockUser.losses)) * 100).toFixed(1)}%
                </p>
                <p className="text-gray-400 font-[Exo_2]">Taxa de Vitória</p>
              </div>
              
              {/* Performance Chart */}
              <div className="md:col-span-3 glass rounded-2xl p-6 border border-[#8B5CF6]/20">
                <h3 className="text-xl font-bold font-[Orbitron] text-white mb-6">Desempenho Semanal</h3>
                <div className="flex items-end justify-between h-40 gap-2">
                  {mockUser.performance.map((value, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full bg-gradient-to-t from-[#8B5CF6] to-[#3B82F6] rounded-t-lg transition-all hover:opacity-80"
                        style={{ height: `${value * 1.5}px` }}
                      />
                      <span className="text-xs text-gray-400 font-[Exo_2]">
                        {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"][index]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "Badges" && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {userBadges.map((badge) => (
                <div
                  key={badge.id}
                  className={`glass rounded-2xl p-6 border text-center transition-all ${
                    badge.earned
                      ? "border-[#8B5CF6]/40 card-hover"
                      : "border-gray-700 opacity-50"
                  }`}
                >
                  <div className={`text-5xl mb-3 ${badge.earned ? "float-animation" : ""}`}>{badge.icon}</div>
                  <p className={`font-[Exo_2] font-semibold ${badge.earned ? "text-white" : "text-gray-500"}`}>
                    {badge.name}
                  </p>
                  {!badge.earned && <p className="text-xs text-gray-600 font-[Exo_2] mt-1">Bloqueado</p>}
                </div>
              ))}
            </div>
          )}

          {activeTab === "Histórico" && (
            <div className="glass rounded-2xl border border-[#8B5CF6]/20 overflow-hidden">
              {mockUser.history.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 ${
                    index !== mockUser.history.length - 1 ? "border-b border-[#8B5CF6]/10" : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white font-[Exo_2]">{item.game}</p>
                    <p className="text-sm text-gray-400 font-[Exo_2]">{item.date}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold font-[Exo_2] ${
                      item.result === "Vitória" || item.result === "Prêmio" ? "text-green-400" : "text-red-400"
                    }`}>
                      {item.result}
                    </p>
                    <p className={`text-sm font-[Exo_2] ${item.points > 0 ? "text-green-400" : "text-red-400"}`}>
                      {item.points > 0 ? "+" : ""}{item.points} pts
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Configurações" && (
            <div className="glass rounded-2xl p-6 border border-[#8B5CF6]/20">
              <h3 className="text-xl font-bold font-[Orbitron] text-white mb-6">Editar Perfil</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-gray-400 font-[Exo_2] mb-2">Nome de Usuário</label>
                  <input
                    type="text"
                    defaultValue={mockUser.name}
                    className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 font-[Exo_2] mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="player@starplay.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 font-[Exo_2] mb-2">Nova Senha</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  className="btn-neon px-8 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-semibold text-white font-[Exo_2]"
                >
                  Salvar Alterações
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

export default Profile;
