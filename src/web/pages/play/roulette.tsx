import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "../../components/layout/Layout";

const prizes = [
  { label: "100 pts", color: "#8B5CF6", value: 100 },
  { label: "50 pts", color: "#3B82F6", value: 50 },
  { label: "200 pts", color: "#EC4899", value: 200 },
  { label: "25 pts", color: "#06B6D4", value: 25 },
  { label: "500 pts", color: "#F59E0B", value: 500 },
  { label: "75 pts", color: "#10B981", value: 75 },
  { label: "150 pts", color: "#EF4444", value: 150 },
  { label: "JACKPOT!", color: "#FFD700", value: 1000 },
];

function PlayRoulette() {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<typeof prizes[0] | null>(null);
  const [totalPoints, setTotalPoints] = useState(0);
  const [spinsToday, setSpinsToday] = useState(3);

  const spinRoulette = () => {
    if (spinning || spinsToday <= 0) return;

    setSpinning(true);
    setResult(null);
    
    const extraSpins = 5 + Math.floor(Math.random() * 3);
    const prizeIndex = Math.floor(Math.random() * prizes.length);
    const segmentAngle = 360 / prizes.length;
    const targetAngle = extraSpins * 360 + (prizes.length - prizeIndex) * segmentAngle - segmentAngle / 2;
    
    setRotation(rotation + targetAngle);
    
    setTimeout(() => {
      setSpinning(false);
      setResult(prizes[prizeIndex]);
      setTotalPoints((prev) => prev + prizes[prizeIndex].value);
      setSpinsToday((prev) => prev - 1);
    }, 4000);
  };

  return (
    <Layout>
      <section className="py-12 px-4 min-h-[80vh]">
        <div className="max-w-2xl mx-auto">
          <Link href="/games" className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2] mb-6">
            ← Voltar aos Jogos
          </Link>

          <div className="glass rounded-2xl p-8 border border-[#8B5CF6]/20 text-center">
            <h1 className="text-4xl font-bold font-[Orbitron] gradient-text mb-2">Roleta Cósmica</h1>
            <p className="text-gray-400 font-[Exo_2] mb-8">
              Gire a roleta e ganhe prêmios! Você tem {spinsToday} giro(s) restante(s) hoje.
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-6 mb-8">
              <div className="px-6 py-3 rounded-xl bg-[#1E1E3F]">
                <p className="text-gray-400 font-[Exo_2] text-sm">Pontos Ganhos</p>
                <p className="text-2xl font-bold font-[Orbitron] text-[#06B6D4]">{totalPoints}</p>
              </div>
              <div className="px-6 py-3 rounded-xl bg-[#1E1E3F]">
                <p className="text-gray-400 font-[Exo_2] text-sm">Giros Restantes</p>
                <p className="text-2xl font-bold font-[Orbitron] text-[#8B5CF6]">{spinsToday}</p>
              </div>
            </div>

            {/* Roulette */}
            <div className="relative w-72 h-72 mx-auto mb-8">
              {/* Pointer */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
                <div className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[30px] border-l-transparent border-r-transparent border-t-white drop-shadow-lg" />
              </div>
              
              {/* Wheel */}
              <div
                className="w-full h-full rounded-full relative overflow-hidden border-4 border-white/20"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning ? "transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none",
                }}
              >
                {prizes.map((prize, index) => {
                  const angle = (360 / prizes.length) * index;
                  return (
                    <div
                      key={index}
                      className="absolute w-1/2 h-1/2 origin-bottom-right"
                      style={{
                        transform: `rotate(${angle}deg) skewY(${90 - 360 / prizes.length}deg)`,
                        background: prize.color,
                      }}
                    >
                      <span
                        className="absolute text-white font-bold text-xs font-[Exo_2] whitespace-nowrap"
                        style={{
                          transform: `skewY(${-(90 - 360 / prizes.length)}deg) rotate(${180 / prizes.length}deg)`,
                          top: "20%",
                          left: "10%",
                        }}
                      >
                        {prize.label}
                      </span>
                    </div>
                  );
                })}
                {/* Center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] border-4 border-white/30 flex items-center justify-center z-10">
                  <span className="text-2xl">⭐</span>
                </div>
              </div>
            </div>

            {/* Result */}
            {result && (
              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-[#8B5CF6]/20 to-[#3B82F6]/20 border border-[#8B5CF6]/40">
                <p className="text-gray-300 font-[Exo_2]">Você ganhou:</p>
                <p className="text-3xl font-bold font-[Orbitron]" style={{ color: result.color }}>
                  {result.label} {result.value === 1000 && "🎉"}
                </p>
              </div>
            )}

            {/* Spin Button */}
            <button
              onClick={spinRoulette}
              disabled={spinning || spinsToday <= 0}
              className={`btn-neon px-10 py-4 rounded-xl font-bold text-lg text-white font-[Exo_2] ${
                spinning || spinsToday <= 0
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
              }`}
            >
              {spinning ? "Girando... 🎰" : spinsToday <= 0 ? "Sem giros restantes" : "Girar Roleta 🎰"}
            </button>

            {spinsToday <= 0 && (
              <p className="mt-4 text-gray-400 font-[Exo_2] text-sm">
                Volte amanhã para mais giros gratuitos!
              </p>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default PlayRoulette;
