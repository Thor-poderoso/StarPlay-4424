import { useState } from "react";
import { Layout } from "../components/layout/Layout";

const faqs = [
  { q: "Como criar uma conta?", a: "Clique em 'Registrar' no menu e preencha seus dados. É rápido e gratuito!" },
  { q: "Como ganhar pontos?", a: "Jogue os mini-games, complete desafios diários e participe de torneios para acumular pontos." },
  { q: "Os prêmios são reais?", a: "Sim! Você pode trocar seus StarCoins por prêmios reais na nossa loja virtual." },
  { q: "Como funciona o ranking?", a: "O ranking é atualizado em tempo real baseado nos seus pontos totais e vitórias." },
  { q: "Posso jogar no celular?", a: "Sim! O StarPlay é totalmente responsivo e funciona em qualquer dispositivo." },
];

const chatResponses: Record<string, string> = {
  "oi": "Olá! 👋 Bem-vindo ao StarPlay! Como posso ajudar?",
  "olá": "Olá! 👋 Bem-vindo ao StarPlay! Como posso ajudar?",
  "como jogar": "É simples! Acesse a seção Jogos, escolha um mini-game e clique em 'Jogar Agora'. Você vai acumular pontos a cada partida! 🎮",
  "pontos": "Você ganha pontos jogando, completando desafios diários e vencendo torneios. Quanto mais jogar, mais pontos acumula! 📈",
  "ranking": "O ranking mostra os melhores jogadores. Suba no ranking acumulando pontos e vencendo partidas! 🏆",
  "loja": "Na loja você encontra StarCoins, avatares, skins e boosters. Use seus pontos ou compre itens especiais! 🛒",
  "trivia": "O Trivia Espacial é um jogo de perguntas e respostas. Acerte o máximo para ganhar mais pontos! 🧠",
  "roleta": "Na Roleta Cósmica você gira e ganha prêmios aleatórios. A sorte pode estar do seu lado! 🎰",
  "xadrez": "O Xadrez Galáctico permite jogar contra IA ou outros jogadores. Partidas estratégicas valem mais pontos! ♟️",
  "default": "Desculpe, não entendi. Tente perguntar sobre: jogos, pontos, ranking, loja ou regras específicas! 🤔",
};

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [chatMessages, setChatMessages] = useState([
    { from: "bot", text: "Olá! 🤖 Sou o StarBot, assistente virtual do StarPlay. Como posso ajudar?" },
  ]);
  const [chatInput, setChatInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const userMsg = chatInput.toLowerCase().trim();
    setChatMessages((prev) => [...prev, { from: "user", text: chatInput }]);
    
    let response = chatResponses.default;
    for (const [key, value] of Object.entries(chatResponses)) {
      if (userMsg.includes(key)) {
        response = value;
        break;
      }
    }
    
    setTimeout(() => {
      setChatMessages((prev) => [...prev, { from: "bot", text: response }]);
    }, 500);
    
    setChatInput("");
  };

  return (
    <Layout>
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold font-[Orbitron] mb-4">
              <span className="gradient-text">Contato</span> & <span className="text-white">Suporte</span>
            </h1>
            <p className="text-gray-400 font-[Exo_2] text-lg">
              Estamos aqui para ajudar! Entre em contato ou use nosso chat.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="glass rounded-2xl p-8 border border-[#8B5CF6]/20">
              <h2 className="text-2xl font-bold font-[Orbitron] text-white mb-6">📧 Envie uma Mensagem</h2>
              {formSent && (
                <div className="mb-6 p-4 bg-green-500/20 border border-green-500/40 rounded-xl text-green-400 font-[Exo_2]">
                  ✅ Mensagem enviada com sucesso!
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-400 font-[Exo_2] mb-2">Nome</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 font-[Exo_2] mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 font-[Exo_2] mb-2">Assunto</label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  >
                    <option value="">Selecione...</option>
                    <option value="support">Suporte Técnico</option>
                    <option value="account">Problemas com Conta</option>
                    <option value="payment">Pagamentos</option>
                    <option value="suggestion">Sugestões</option>
                    <option value="other">Outro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-400 font-[Exo_2] mb-2">Mensagem</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none resize-none"
                    placeholder="Descreva sua dúvida ou problema..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn-neon w-full py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-semibold text-white font-[Exo_2]"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>

            {/* Chatbot */}
            <div className="glass rounded-2xl border border-[#8B5CF6]/20 flex flex-col h-[500px]">
              <div className="p-4 border-b border-[#8B5CF6]/20">
                <h2 className="text-xl font-bold font-[Orbitron] text-white flex items-center gap-2">
                  🤖 StarBot
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                </h2>
              </div>
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2 rounded-2xl font-[Exo_2] text-sm ${
                        msg.from === "user"
                          ? "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white rounded-br-sm"
                          : "bg-[#1E1E3F] text-gray-300 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleChat} className="p-4 border-t border-[#8B5CF6]/20 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none text-sm"
                  placeholder="Digite sua pergunta..."
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl text-white"
                >
                  →
                </button>
              </form>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold font-[Orbitron] text-white mb-6 text-center">❓ Perguntas Frequentes</h2>
            <div className="max-w-3xl mx-auto space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="glass rounded-xl border border-[#8B5CF6]/20 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-4 flex items-center justify-between text-left"
                  >
                    <span className="font-semibold text-white font-[Exo_2]">{faq.q}</span>
                    <span className="text-[#8B5CF6] text-xl">{expandedFaq === index ? "−" : "+"}</span>
                  </button>
                  {expandedFaq === index && (
                    <div className="px-4 pb-4 text-gray-400 font-[Exo_2]">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-12 text-center">
            <p className="text-gray-400 font-[Exo_2] mb-4">Ou entre em contato por:</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="mailto:suporte@starplay.com" className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2]">
                📧 suporte@starplay.com
              </a>
              <a href="#" className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2]">
                💬 Discord
              </a>
              <a href="#" className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2]">
                🐦 Twitter
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Contact;
