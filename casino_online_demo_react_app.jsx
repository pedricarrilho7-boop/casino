import { useState } from 'react';

const slotSymbols = ['🍒', '💎', '7️⃣', '🎰', '🪙'];

export default function CasinoOnlineDemo() {
  const [showAuth, setShowAuth] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [balance, setBalance] = useState(1000);
  const [slotResult, setSlotResult] = useState(['🎰', '🎰', '🎰']);
  const [message, setMessage] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();

    // FIREBASE AUTH DEMO
    // Substituir pelas credenciais reais Firebase

    try {
      alert(
        `${isLogin ? 'Login' : 'Registo'} efetuado com sucesso para: ${email}`
      );
    } catch (error) {
      console.error(error);
    }
  };

  const spinSlot = () => {
    if (balance < 10) {
      setMessage('Saldo insuficiente');
      return;
    }

    setBalance((prev) => prev - 10);

    const result = Array.from({ length: 3 }, () => {
      return slotSymbols[Math.floor(Math.random() * slotSymbols.length)];
    });

    setSlotResult(result);

    if (result[0] === result[1] && result[1] === result[2]) {
      setBalance((prev) => prev + 250);
      setMessage('🎉 JACKPOT! Ganhaste €250');
    } else {
      setMessage('Tenta novamente');
    }
  };

  const handleDeposit = async () => {
    alert('Integração Stripe + MB Way preparada');
  };
  const games = [
    {
      name: 'Mega Slots',
      jackpot: '€12,450',
      image:
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Roleta VIP',
      jackpot: '€4,800',
      image:
        'https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Blackjack Pro',
      jackpot: '€7,320',
      image:
        'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-950 text-white">
      <header className="border-b border-zinc-800 backdrop-blur-md sticky top-0 z-50 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-yellow-400">
              RoyalSpin Casino
            </h1>
            <p className="text-sm text-zinc-400">
              Slots • Roleta • Blackjack • Bónus de Boas-Vindas
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setIsLogin(true);
                setShowAuth(true);
              }}
              className="px-5 py-2 rounded-2xl bg-zinc-800 hover:bg-zinc-700 transition"
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setShowAuth(true);
              }}
              className="px-5 py-2 rounded-2xl bg-yellow-400 text-black font-bold hover:scale-105 transition"
            >
              Registar
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-300 mb-6">
            🎰 100 Free Spins sem depósito
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            O teu casino online moderno.
          </h2>

          <p className="text-zinc-300 text-lg leading-relaxed mb-8 max-w-xl">
            Plataforma elegante com jogos de casino, jackpots ao vivo,
            promoções e experiência mobile premium.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 rounded-2xl bg-yellow-400 text-black font-bold text-lg hover:scale-105 transition shadow-2xl">
              Jogar Agora
            </button>

            <button className="px-8 py-4 rounded-2xl border border-zinc-700 hover:bg-zinc-800 transition text-lg">
              Ver Jogos
            </button>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1517232115160-ff93364542dd?q=80&w=1200&auto=format&fit=crop"
            alt="Casino"
            className="rounded-3xl shadow-2xl border border-zinc-800"
          />

          <div className="absolute -bottom-6 -left-6 bg-zinc-900 border border-zinc-700 rounded-3xl p-6 shadow-2xl">
            <p className="text-zinc-400 text-sm">Jackpot atual</p>
            <h3 className="text-4xl font-black text-green-400">€128,550</h3>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-4xl font-black">Jogos Populares</h3>

          <select className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2 text-sm">
            <option>Todos os Jogos</option>
            <option>Slots</option>
            <option>Roleta</option>
            <option>Blackjack</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game) => (
            <div
              key={game.name}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 shadow-xl"
            >
              <img
                src={game.image}
                alt={game.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-2xl font-bold">{game.name}</h4>
                  <span className="text-green-400 font-bold">
                    {game.jackpot}
                  </span>
                </div>

                <button className="w-full py-3 rounded-2xl bg-yellow-400 text-black font-bold hover:scale-[1.02] transition">
                  Jogar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-10 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
            <div>
              <h3 className="text-4xl font-black mb-2">Slot Machine RNG</h3>
              <p className="text-zinc-400">
                Sistema funcional com geração aleatória
              </p>
            </div>

            <div className="text-right">
              <p className="text-zinc-400 text-sm">Saldo</p>
              <h4 className="text-4xl font-black text-green-400">
                €{balance}
              </h4>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="bg-black rounded-3xl border border-zinc-800 p-8">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {slotResult.map((symbol, index) => (
                  <div
                    key={index}
                    className="bg-zinc-900 rounded-2xl h-32 flex items-center justify-center text-6xl border border-zinc-700"
                  >
                    {symbol}
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={spinSlot}
                  className="flex-1 py-4 rounded-2xl bg-yellow-400 text-black font-black text-xl hover:scale-[1.02] transition"
                >
                  SPIN (€10)
                </button>

                <button
                  onClick={handleDeposit}
                  className="px-6 py-4 rounded-2xl bg-green-500 text-black font-bold"
                >
                  Depositar
                </button>
              </div>

              <p className="mt-4 text-center text-zinc-300">{message}</p>
            </div>

            <div className="space-y-6">
              <div className="bg-black border border-zinc-800 rounded-3xl p-6">
                <h4 className="text-2xl font-bold mb-3">
                  Firebase Auth
                </h4>
                <pre className="text-sm text-zinc-400 overflow-auto">
{`import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_DOMAIN',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);`}
                </pre>
              </div>

              <div className="bg-black border border-zinc-800 rounded-3xl p-6">
                <h4 className="text-2xl font-bold mb-3">
                  Stripe Payments
                </h4>
                <pre className="text-sm text-zinc-400 overflow-auto">
{`npm install stripe

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);`}
                </pre>
              </div>

              <div className="bg-black border border-zinc-800 rounded-3xl p-6">
                <h4 className="text-2xl font-bold mb-3">
                  Admin Panel
                </h4>
                <ul className="space-y-2 text-zinc-400">
                  <li>• Gestão de utilizadores</li>
                  <li>• Estatísticas do casino</li>
                  <li>• Controlo de depósitos</li>
                  <li>• Gestão de jackpots</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-[2rem] p-10 text-black shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-[0.3em] font-bold mb-3">
                Oferta Especial
              </p>
              <h3 className="text-5xl font-black mb-4">
                200 Free Spins
              </h3>
              <p className="text-lg opacity-80 max-w-xl">
                Regista-te hoje e recebe free spins em slots selecionadas.
              </p>
            </div>

            <div className="flex justify-end">
              <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition">
                Reivindicar Bónus
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-10 px-6 text-center text-zinc-500">
        <p>© 2026 RoyalSpin Casino — Plataforma Completa</p>
        <p className="mt-2 text-sm">
          Jogo responsável • +18 • Projeto demonstrativo
        </p>
      </footer>

      {showAuth && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6">
          <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-3xl font-black">
                {isLogin ? 'Login' : 'Criar Conta'}
              </h3>

              <button
                onClick={() => setShowAuth(false)}
                className="text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black border border-zinc-700 rounded-2xl px-4 py-3"
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black border border-zinc-700 rounded-2xl px-4 py-3"
                required
              />

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-yellow-400 text-black font-bold"
              >
                {isLogin ? 'Entrar' : 'Criar Conta'}
              </button>
            </form>

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="mt-5 text-sm text-yellow-400"
            >
              {isLogin
                ? 'Ainda não tens conta? Regista-te'
                : 'Já tens conta? Faz login'}
            </button>

            <div className="mt-8 border-t border-zinc-800 pt-6 text-sm text-zinc-400 space-y-2">
              <p>🔗 Backend recomendado: Node.js + Express</p>
              <p>🔥 Firebase Auth integrado</p>
              <p>🎰 Sistema RNG preparado para slots</p>
              <p>🗄️ Base de dados: Firebase ou MongoDB</p>
              <p>💳 Pagamentos: Stripe + MB Way</p>
              <p>☁️ Deploy: Vercel (frontend) + Render/Railway (backend)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
