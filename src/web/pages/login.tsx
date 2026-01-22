import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "../components/layout/Layout";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulated login
    alert("Login simulado! Em produção, isso autenticaria o usuário.");
  };

  return (
    <Layout>
      <section className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="glass rounded-2xl p-8 border border-[#8B5CF6]/20">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold font-[Orbitron] gradient-text mb-2">Entrar</h1>
              <p className="text-gray-400 font-[Exo_2]">Bem-vindo de volta, jogador!</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-400 font-[Exo_2] mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-400 font-[Exo_2] mb-2">Senha</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-400 font-[Exo_2]">
                  <input type="checkbox" className="rounded bg-[#1E1E3F] border-[#8B5CF6]/20" />
                  Lembrar de mim
                </label>
                <a href="#" className="text-sm text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2]">
                  Esqueceu a senha?
                </a>
              </div>
              <button
                type="submit"
                className="btn-neon w-full py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-semibold text-white font-[Exo_2]"
              >
                Entrar 🚀
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-400 font-[Exo_2]">
                Não tem uma conta?{" "}
                <Link href="/register" className="text-[#8B5CF6] hover:text-[#A78BFA]">
                  Registre-se
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Login;
