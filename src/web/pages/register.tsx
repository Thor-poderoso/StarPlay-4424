import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "../components/layout/Layout";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }
    alert("Registro simulado! Em produção, isso criaria a conta.");
  };

  return (
    <Layout>
      <section className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="glass rounded-2xl p-8 border border-[#8B5CF6]/20">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold font-[Orbitron] gradient-text mb-2">Criar Conta</h1>
              <p className="text-gray-400 font-[Exo_2]">Junte-se à comunidade StarPlay!</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-400 font-[Exo_2] mb-2">Nome de Usuário</label>
                <input
                  type="text"
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="StarPlayer123"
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
                <label className="block text-gray-400 font-[Exo_2] mb-2">Senha</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="block text-gray-400 font-[Exo_2] mb-2">Confirmar Senha</label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#1E1E3F] border border-[#8B5CF6]/20 text-white font-[Exo_2] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
              <label className="flex items-start gap-2 text-sm text-gray-400 font-[Exo_2]">
                <input type="checkbox" required className="mt-1 rounded bg-[#1E1E3F] border-[#8B5CF6]/20" />
                <span>
                  Concordo com os{" "}
                  <a href="#" className="text-[#8B5CF6]">Termos de Uso</a> e{" "}
                  <a href="#" className="text-[#8B5CF6]">Política de Privacidade</a>
                </span>
              </label>
              <button
                type="submit"
                className="btn-neon w-full py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-semibold text-white font-[Exo_2]"
              >
                Criar Conta 🚀
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-400 font-[Exo_2]">
                Já tem uma conta?{" "}
                <Link href="/login" className="text-[#8B5CF6] hover:text-[#A78BFA]">
                  Entrar
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Register;
