import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Layout } from "../../components/layout/Layout";
import { generateTriviaQuestions } from "../../lib/gameStore";

function PlayTrivia() {
  const [gameState, setGameState] = useState<"start" | "playing" | "result">("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [questions, setQuestions] = useState(generateTriviaQuestions(5));

  useEffect(() => {
    if (gameState === "playing" && timeLeft > 0 && !showFeedback) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showFeedback) {
      handleAnswer(-1);
    }
  }, [timeLeft, gameState, showFeedback]);

  const startGame = () => {
    const newQuestions = generateTriviaQuestions(5);
    setQuestions(newQuestions);
    setGameState("playing");
    setCurrentQuestion(0);
    setScore(0);
    setTimeLeft(15);
  };

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowFeedback(true);
    
    if (index === questions[currentQuestion].correct) {
      setScore(score + 100 + timeLeft * 10);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
        setTimeLeft(15);
      } else {
        setGameState("result");
      }
    }, 1500);
  };

  return (
    <Layout>
      <section className="py-12 px-4 min-h-[80vh]">
        <div className="max-w-2xl mx-auto">
          <Link href="/games" className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2] mb-6">
            ← Voltar aos Jogos
          </Link>

          {gameState === "start" && (
            <div className="glass rounded-2xl p-8 border border-[#8B5CF6]/20 text-center">
              <div className="text-8xl mb-6">🧠</div>
              <h1 className="text-4xl font-bold font-[Orbitron] gradient-text mb-4">Trivia Espacial</h1>
              <p className="text-gray-400 font-[Exo_2] mb-8">
                Responda 5 perguntas de conhecimentos gerais.<br />
                Quanto mais rápido, mais pontos você ganha!
              </p>
              <button
                onClick={startGame}
                className="btn-neon px-10 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-bold text-lg text-white font-[Exo_2]"
              >
                Começar Jogo 🚀
              </button>
            </div>
          )}

          {gameState === "playing" && (
            <div className="glass rounded-2xl p-8 border border-[#8B5CF6]/20">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-gray-400 font-[Exo_2]">
                  Pergunta {currentQuestion + 1}/{questions.length}
                </span>
                <span className="px-4 py-2 rounded-lg bg-[#8B5CF6]/20 text-[#A78BFA] font-[Orbitron] font-bold">
                  {score} pts
                </span>
              </div>

              {/* Timer */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 font-[Exo_2]">Tempo</span>
                  <span className={`font-[Orbitron] font-bold ${timeLeft <= 5 ? "text-red-400" : "text-[#06B6D4]"}`}>
                    {timeLeft}s
                  </span>
                </div>
                <div className="h-2 bg-[#1E1E3F] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${timeLeft <= 5 ? "bg-red-500" : "bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]"}`}
                    style={{ width: `${(timeLeft / 15) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <h2 className="text-xl font-bold font-[Orbitron] text-white mb-6">
                {questions[currentQuestion].q}
              </h2>

              {/* Options */}
              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => {
                  let className = "w-full p-4 rounded-xl text-left font-[Exo_2] transition-all ";
                  
                  if (showFeedback) {
                    if (index === questions[currentQuestion].correct) {
                      className += "bg-green-500/30 border-2 border-green-500 text-green-400";
                    } else if (index === selectedAnswer) {
                      className += "bg-red-500/30 border-2 border-red-500 text-red-400";
                    } else {
                      className += "bg-[#1E1E3F] border-2 border-transparent text-gray-500";
                    }
                  } else {
                    className += "bg-[#1E1E3F] border-2 border-[#8B5CF6]/20 text-white hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/10";
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => !showFeedback && handleAnswer(index)}
                      disabled={showFeedback}
                      className={className}
                    >
                      <span className="mr-3 text-[#8B5CF6]">{["A", "B", "C", "D"][index]}.</span>
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {gameState === "result" && (
            <div className="glass rounded-2xl p-8 border border-[#8B5CF6]/20 text-center">
              <div className="text-8xl mb-6">{score >= 400 ? "🏆" : score >= 200 ? "⭐" : "💪"}</div>
              <h2 className="text-3xl font-bold font-[Orbitron] text-white mb-4">Jogo Finalizado!</h2>
              <p className="text-5xl font-bold font-[Orbitron] gradient-text mb-2">{score}</p>
              <p className="text-gray-400 font-[Exo_2] mb-8">pontos conquistados</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={startGame}
                  className="btn-neon px-8 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-semibold text-white font-[Exo_2]"
                >
                  Jogar Novamente
                </button>
                <Link
                  href="/games"
                  className="px-8 py-3 border-2 border-[#8B5CF6] rounded-xl font-semibold text-white font-[Exo_2] hover:bg-[#8B5CF6]/20 transition-colors"
                >
                  Outros Jogos
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

export default PlayTrivia;
