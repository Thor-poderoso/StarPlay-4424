// Simulated game store for state management across the app

// Daily challenges - changes based on date
const allChallenges = [
  { id: 1, title: "Trivia Master", description: "Acerte 10 perguntas seguidas", reward: "500 pontos", icon: "🧠", game: "trivia" },
  { id: 2, title: "Roleta da Sorte", description: "Gire a roleta 3 vezes", reward: "200 pontos", icon: "🎰", game: "roulette" },
  { id: 3, title: "Xadrez Veloz", description: "Vença uma partida em menos de 5 min", reward: "800 pontos", icon: "♟️", game: "chess" },
  { id: 4, title: "Quiz Relâmpago", description: "Responda 5 perguntas em 30s", reward: "600 pontos", icon: "⚡", game: "trivia" },
  { id: 5, title: "Sorte Grande", description: "Ganhe um jackpot na roleta", reward: "1000 pontos", icon: "💎", game: "roulette" },
  { id: 6, title: "Estrategista", description: "Vença 2 partidas de xadrez", reward: "1200 pontos", icon: "🏆", game: "chess" },
  { id: 7, title: "Conhecimento Geral", description: "Acerte perguntas de 3 categorias", reward: "400 pontos", icon: "📚", game: "trivia" },
  { id: 8, title: "Giro Triplo", description: "Faça 3 giros consecutivos", reward: "300 pontos", icon: "🎯", game: "roulette" },
  { id: 9, title: "Xeque-mate Rápido", description: "Vença em menos de 20 movimentos", reward: "900 pontos", icon: "👑", game: "chess" },
];

export const getDailyChallenges = () => {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  
  // Use day of year as seed for pseudo-random selection
  const indices = [
    dayOfYear % allChallenges.length,
    (dayOfYear + 3) % allChallenges.length,
    (dayOfYear + 7) % allChallenges.length,
  ];
  
  return indices.map((i) => allChallenges[i]);
};

// Dynamic trivia questions pool
const triviaCategories = {
  science: [
    { q: "Qual é o maior planeta do sistema solar?", options: ["Terra", "Júpiter", "Saturno", "Marte"], correct: 1 },
    { q: "Qual é o elemento químico representado por 'O'?", options: ["Ouro", "Oxigênio", "Ósmio", "Osmium"], correct: 1 },
    { q: "Quantos ossos tem o corpo humano adulto?", options: ["196", "206", "216", "226"], correct: 1 },
    { q: "Qual é a velocidade da luz?", options: ["200.000 km/s", "300.000 km/s", "400.000 km/s", "500.000 km/s"], correct: 1 },
    { q: "O que é H2O?", options: ["Hélio", "Água", "Hidrogênio", "Oxigênio"], correct: 1 },
  ],
  history: [
    { q: "Em que ano o homem pisou na Lua?", options: ["1965", "1969", "1971", "1975"], correct: 1 },
    { q: "Quem descobriu o Brasil?", options: ["Colombo", "Cabral", "Vespúcio", "Magalhães"], correct: 1 },
    { q: "Quando começou a Segunda Guerra Mundial?", options: ["1935", "1939", "1941", "1945"], correct: 1 },
    { q: "Quem foi o primeiro presidente do Brasil?", options: ["Getúlio", "Deodoro", "Dom Pedro", "Lula"], correct: 1 },
    { q: "Em que século ocorreu a Revolução Francesa?", options: ["XVII", "XVIII", "XIX", "XX"], correct: 1 },
  ],
  geography: [
    { q: "Qual é a capital do Japão?", options: ["Pequim", "Seul", "Tóquio", "Bangkok"], correct: 2 },
    { q: "Qual é o maior oceano do mundo?", options: ["Atlântico", "Índico", "Pacífico", "Ártico"], correct: 2 },
    { q: "Quantos continentes existem?", options: ["5", "6", "7", "8"], correct: 2 },
    { q: "Qual é o maior país do mundo?", options: ["China", "EUA", "Canadá", "Rússia"], correct: 3 },
    { q: "Onde fica a Torre Eiffel?", options: ["Londres", "Paris", "Roma", "Berlim"], correct: 1 },
  ],
  culture: [
    { q: "Quem pintou a Mona Lisa?", options: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"], correct: 2 },
    { q: "Quem escreveu Dom Quixote?", options: ["Shakespeare", "Cervantes", "Dante", "Camões"], correct: 1 },
    { q: "Qual instrumento tem 88 teclas?", options: ["Violão", "Guitarra", "Piano", "Órgão"], correct: 2 },
    { q: "Qual é a língua mais falada do mundo?", options: ["Inglês", "Espanhol", "Mandarim", "Hindi"], correct: 2 },
    { q: "Quem criou o Mickey Mouse?", options: ["Pixar", "Disney", "DreamWorks", "Warner"], correct: 1 },
  ],
};

export const generateTriviaQuestions = (count: number = 5) => {
  const allQuestions = Object.values(triviaCategories).flat();
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// User game history simulation
interface GameHistory {
  game: string;
  count: number;
  lastPlayed: Date;
}

const getStoredHistory = (): GameHistory[] => {
  try {
    const stored = localStorage.getItem("starplay_history");
    if (stored) return JSON.parse(stored);
  } catch {}
  return [
    { game: "trivia", count: 3, lastPlayed: new Date() },
    { game: "roulette", count: 1, lastPlayed: new Date() },
    { game: "chess", count: 0, lastPlayed: new Date() },
  ];
};

export const getPersonalizedSuggestions = () => {
  const history = getStoredHistory();
  const sorted = [...history].sort((a, b) => b.count - a.count);
  
  const suggestions = [
    {
      type: "favorite",
      title: `Continue jogando ${sorted[0]?.game === "trivia" ? "Trivia" : sorted[0]?.game === "roulette" ? "Roleta" : "Xadrez"}`,
      description: "Seu jogo mais jogado!",
      game: sorted[0]?.game || "trivia",
    },
    {
      type: "try",
      title: `Experimente ${sorted[2]?.game === "trivia" ? "Trivia" : sorted[2]?.game === "roulette" ? "Roleta" : "Xadrez"}`,
      description: "Você ainda não jogou muito este!",
      game: sorted[2]?.game || "chess",
    },
  ];
  
  return suggestions;
};

// Product recommendations
const allProducts = [
  { id: 1, name: "500 StarCoins", price: 9.90, icon: "💰", category: "coins" },
  { id: 2, name: "1500 StarCoins", price: 24.90, icon: "💎", category: "coins", popular: true },
  { id: 3, name: "5000 StarCoins", price: 69.90, icon: "🏆", category: "coins" },
  { id: 4, name: "Avatar Exclusivo", price: 15.90, icon: "👨‍🚀", category: "avatar" },
  { id: 5, name: "Skin Neon", price: 12.90, icon: "✨", category: "skin" },
  { id: 6, name: "Boost 2x XP", price: 4.90, icon: "⚡", category: "boost" },
];

export const getProductRecommendations = () => {
  const history = getStoredHistory();
  const mostPlayed = history.sort((a, b) => b.count - a.count)[0]?.game;
  
  // Recommend based on playing habits
  const recommendations = [];
  
  if (mostPlayed === "trivia") {
    recommendations.push({ ...allProducts[5], reason: "Perfeito para quem joga muito Trivia!" });
  } else if (mostPlayed === "chess") {
    recommendations.push({ ...allProducts[3], reason: "Destaque-se nas partidas!" });
  } else {
    recommendations.push({ ...allProducts[1], reason: "O mais popular entre jogadores!" });
  }
  
  recommendations.push({ ...allProducts[4], reason: "Novidade na loja!" });
  
  return recommendations;
};

// Notifications system
interface Notification {
  id: number;
  type: "challenge" | "ranking" | "badge" | "reward";
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export const getNotifications = (): Notification[] => {
  const now = new Date();
  return [
    {
      id: 1,
      type: "challenge",
      title: "Novo desafio disponível!",
      message: "Complete o desafio diário para ganhar pontos extras.",
      timestamp: new Date(now.getTime() - 60000),
      read: false,
    },
    {
      id: 2,
      type: "ranking",
      title: "Você subiu no ranking!",
      message: "Parabéns! Você está agora na posição #156.",
      timestamp: new Date(now.getTime() - 3600000),
      read: false,
    },
    {
      id: 3,
      type: "badge",
      title: "Nova conquista desbloqueada!",
      message: "Você ganhou o badge 'Mestre do Trivia'!",
      timestamp: new Date(now.getTime() - 86400000),
      read: true,
    },
  ];
};

// Badge system - auto-generated based on milestones
interface Badge {
  id: number;
  name: string;
  icon: string;
  description: string;
  requirement: string;
  earned: boolean;
}

export const checkBadges = (stats: { totalPoints: number; wins: number; gamesPlayed: number }): Badge[] => {
  return [
    {
      id: 1,
      name: "Novato",
      icon: "🌟",
      description: "Completou seu primeiro jogo",
      requirement: "Jogue 1 partida",
      earned: stats.gamesPlayed >= 1,
    },
    {
      id: 2,
      name: "Expert",
      icon: "⚡",
      description: "Acumulou 1000 pontos",
      requirement: "1000 pontos",
      earned: stats.totalPoints >= 1000,
    },
    {
      id: 3,
      name: "Mestre",
      icon: "🏆",
      description: "Venceu 10 partidas",
      requirement: "10 vitórias",
      earned: stats.wins >= 10,
    },
    {
      id: 4,
      name: "Campeão",
      icon: "👑",
      description: "Acumulou 50000 pontos",
      requirement: "50000 pontos",
      earned: stats.totalPoints >= 50000,
    },
    {
      id: 5,
      name: "Lenda",
      icon: "🔥",
      description: "Venceu 100 partidas",
      requirement: "100 vitórias",
      earned: stats.wins >= 100,
    },
  ];
};

// Time until next challenge refresh
export const getTimeUntilRefresh = () => {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  const diff = tomorrow.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${hours}h ${minutes}min`;
};
