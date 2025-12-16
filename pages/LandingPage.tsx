import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, DollarSign, TrendingUp, Smartphone, Shield, ArrowRight, XCircle, ChevronRight, Star, Zap } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-brand-950 font-sans selection:bg-brand-200 selection:text-brand-900">
      {/* Navigation */}
      <nav className="fixed w-full top-0 bg-white/80 backdrop-blur-xl border-b border-gray-100 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-1.5 rounded-lg">
                <Zap className="w-5 h-5 text-white fill-current" />
            </div>
            <span className="text-xl font-extrabold text-brand-900 tracking-tight">GastroFlow</span>
          </div>
          <div className="flex gap-4 items-center">
            <Link to="/login" className="text-gray-600 hover:text-brand-600 font-medium px-4 py-2 transition-colors">
              Entrar
            </Link>
            <Link to="/login" className="hidden sm:flex group bg-brand-900 hover:bg-brand-800 text-white font-bold px-6 py-2.5 rounded-full transition-all shadow-lg hover:shadow-brand-900/25 items-center gap-2">
              <span>Testar Grátis</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-brand-50/50 relative overflow-hidden">
         {/* Blobs */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
         <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-brand-200 px-4 py-1.5 rounded-full text-sm font-bold text-brand-700 mb-8 shadow-sm animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Nova tecnologia para Delivery 2.0
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-brand-900 leading-tight mb-8 tracking-tight animate-slide-up">
            Dono de restaurante não tem tempo a perder.
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500 block mt-2">O sistema que lucra com você.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{animationDelay: '0.2s'}}>
            Esqueça papel e planilhas complexas. O GastroFlow calcula seu <span className="text-brand-900 font-bold bg-accent-400/20 px-1 rounded mx-1">lucro real</span> todos os dias e te notifica enquanto você descansa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{animationDelay: '0.3s'}}>
            <Link to="/login" className="group bg-brand-600 hover:bg-brand-500 text-white text-lg font-bold px-10 py-5 rounded-2xl shadow-xl hover:shadow-brand-500/40 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3">
              Começar Agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="bg-white hover:bg-gray-50 text-brand-900 text-lg font-bold px-10 py-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all">
                Ver Demonstração
            </button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500 font-medium">
             <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500"/> Sem cartão de crédito</span>
             <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500"/> Instalação grátis</span>
          </div>
        </div>
      </section>

      {/* Pain Points Cards */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-brand-900 mb-4">A gestão do seu restaurante está vazando dinheiro?</h2>
            <p className="text-gray-500 text-lg">Identificamos os 3 maiores vilões do lucro.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: XCircle, color: 'text-red-500', bg: 'bg-red-50', title: 'O Caos do Papel', desc: 'Comandas perdem-se, letras ilegíveis causam erros na cozinha e você nunca sabe o total do dia.' },
              { icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50', title: 'Planilhas Infinitas', desc: 'Chegar cansado e ainda ter que digitar dados no Excel? Ninguém merece essa rotina.' },
              { icon: DollarSign, color: 'text-brand-600', bg: 'bg-brand-50', title: 'Lucro "Chutado"', desc: 'Faturar alto não significa lucrar. Sem saber o CMV, você pode estar pagando para trabalhar.' }
            ].map((item, idx) => (
               <div key={idx} className="group p-10 rounded-3xl border border-gray-100 bg-white hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-900/5 transition-all duration-500 hover:-translate-y-2">
                  <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                      <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Split - Dark Mode */}
      <section className="py-32 bg-brand-950 text-white relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-600/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-20 relative z-10">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 bg-brand-900 border border-brand-800 px-3 py-1 rounded-full text-xs font-bold text-accent-400 uppercase tracking-wider">
               <Star className="w-3 h-3 fill-current" /> Exclusividade GastroFlow
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Todo dia, às 23:59,<br/> a mágica acontece.
            </h2>
            <p className="text-gray-400 text-xl leading-relaxed">
              Nosso robô financeiro fecha seu caixa, desconta os custos dos ingredientes e envia um relatório executivo direto no seu celular.
            </p>
            
            <div className="space-y-6 pt-4">
              {[
                  "Faturamento bruto vs. Lucro Líquido", 
                  "Produtos campeões de venda", 
                  "Ticket médio do dia"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="bg-green-500/20 p-2 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                    <span className="font-medium text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 relative perspective-1000">
            {/* Phone Mockup */}
            <div className="relative mx-auto border-gray-800 bg-gray-900 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl flex flex-col transform rotate-y-12 rotate-z-3 hover:rotate-0 transition-transform duration-700">
                <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
                <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
                <div className="rounded-[2rem] overflow-hidden w-full h-full bg-brand-900 relative">
                    {/* Notification UI inside Phone */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%]">
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-2xl animate-bounce-subtle">
                            <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/10">
                                <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                                    <Zap className="w-4 h-4 text-white fill-current"/>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white">GastroFlow</p>
                                    <p className="text-[10px] text-gray-400">Agora mesmo</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-white">🌙 Resumo do Dia</p>
                                <div className="flex justify-between text-xs text-gray-300">
                                    <span>Vendas:</span>
                                    <span className="text-white font-bold">R$ 1.250,00</span>
                                </div>
                                <div className="flex justify-between text-xs text-gray-300">
                                    <span>Lucro Líquido:</span>
                                    <span className="text-accent-400 font-bold">R$ 480,00</span>
                                </div>
                                <div className="w-full bg-gray-700 h-1.5 rounded-full mt-2 overflow-hidden">
                                    <div className="bg-accent-400 h-full w-[38%]"></div>
                                </div>
                                <p className="text-[10px] text-center text-gray-500 mt-1">Margem de 38% alcançada!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-brand-900 mb-20">Comece em 3 minutos</h2>
          <div className="grid md:grid-cols-3 gap-12 relative">
             {/* Connector Line */}
             <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-brand-100 via-brand-200 to-brand-100 z-0"></div>

            {[
                {step: 1, title: 'Cadastre', desc: 'Produtos e custos em segundos.'},
                {step: 2, title: 'Venda', desc: 'Registre pedidos no balcão ou delivery.'},
                {step: 3, title: 'Lucre', desc: 'Receba a notificação de lucro diário.'}
            ].map((s, i) => (
                <div key={i} className="relative z-10 group">
                    <div className="w-24 h-24 bg-white border-4 border-brand-50 text-brand-600 rounded-full flex items-center justify-center text-3xl font-extrabold mx-auto mb-8 shadow-sm group-hover:scale-110 group-hover:border-brand-200 group-hover:shadow-lg transition-all duration-300">
                        {s.step}
                    </div>
                    <h3 className="font-bold text-2xl mb-3 text-brand-900">{s.title}</h3>
                    <p className="text-gray-600 text-lg">{s.desc}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 bg-brand-50">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-brand-700 to-brand-600 rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl shadow-brand-900/20 relative overflow-hidden">
          {/* Pattern */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">Pare de trabalhar no escuro.</h2>
            <p className="text-brand-100 text-xl mb-12 max-w-2xl mx-auto">Junte-se a centenas de restaurantes que já sabem exatamente quanto lucram todos os dias.</p>
            <Link to="/login" className="inline-block bg-white text-brand-700 text-lg font-bold px-12 py-5 rounded-2xl shadow-lg hover:shadow-xl hover:bg-gray-50 hover:scale-105 transition-all">
                Criar Conta Grátis
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-white text-gray-500 py-12 text-center text-sm border-t border-gray-100">
        <div className="flex items-center justify-center gap-2 mb-4 opacity-50 grayscale hover:grayscale-0 transition-all">
            <Zap className="w-5 h-5" />
            <span className="font-bold text-lg">GastroFlow</span>
        </div>
        <p>&copy; 2024 GastroFlow. Feito com precisão para quem empreende.</p>
      </footer>
    </div>
  );
};