import { Layout } from "../components/layout/Layout";
import { Link } from "wouter";

const games = [
  { 
    id: "trivia", 
    title: "Trivia Espacial", 
    description: "Teste seus conhecimentos com perguntas de múltipla escolha sobre diversos temas",
    players: "2.5k online",
    difficulty: "Fácil",
    icon: "🧠",
    color: "from-purple-500 to-pink-500"
  },
  { 
    id: "roulette", 
    title: "Roleta Cósmica", 
    description: "Gire a roleta e ganhe prêmios incríveis. Cada giro é uma nova chance!",
    players: "1.8k online",
    difficulty: "Sorte",
    icon: "🎰",
    color: "from-yellow-500 to-orange-500"
  },
  { 
    id: "chess", 
    title: "Xadrez Galáctico", 
    description: "Desafie a IA ou jogue contra outros jogadores em partidas estratégicas",
    players: "1.2k online",
    difficulty: "Difícil",
    icon: "♟️",
    color: "from-blue-500 to-cyan-500"
  },
];

function Games() {
  return (
    <Layout>
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold font-[Orbitron] mb-4">
              <span className="gradient-text">Jogos</span> & <span className="text-white">Desafios</span>
            </h1>
            <p className="text-gray-400 font-[Exo_2] text-lg max-w-2xl mx-auto">
              Escolha seu jogo favorito, acumule pontos e suba no ranking global!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {games.map((game) => (
              <div
                key={game.id}
                id={game.id}
                className="card-hover glass rounded-2xl overflow-hidden border border-[#8B5CF6]/20"
              >
                <div className={`h-48 bg-gradient-to-br ${game.color} flex items-center justify-center text-8xl`}>
                  {game.icon}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold font-[Orbitron] text-white">{game.title}</h3>
                  </div>
                  <p className="text-gray-400 font-[Exo_2] mb-4">{game.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-400 font-[Exo_2] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                      {game.players}
                    </span>
                    <span className={`text-xs px-3 py-1 rounded-full font-[Exo_2] ${
                      game.difficulty === "Fácil" ? "bg-green-500/20 text-green-400" :
                      game.difficulty === "Difícil" ? "bg-red-500/20 text-red-400" :
                      "bg-yellow-500/20 text-yellow-400"
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>
                  <Link
                    href={`/play/${game.id}`}
                    className="btn-neon w-full py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-semibold text-white text-center block font-[Exo_2]"
                  >
                    Jogar Agora 🎮
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Games;
