import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { DollarSign, ShoppingBag, TrendingUp, ArrowUpRight, Wallet, ArrowRight, Zap } from 'lucide-react';
import { FinanceService } from '../services/api';
import { DashboardStats } from '../types';
import { Link } from 'react-router-dom';

const KPICard = ({ title, value, icon: Icon, trend, colorClass = "from-brand-50 to-white text-brand-600", iconBg = "bg-brand-100" }: any) => (
  <div className={`group relative bg-gradient-to-br ${colorClass} p-6 rounded-2xl border border-white/50 shadow-sm hover:shadow-xl hover:shadow-brand-500/10 transition-all duration-500 hover:-translate-y-1`}>
    <div className="flex items-start justify-between relative z-10">
        <div>
        <p className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">{title}</p>
        <h3 className="text-3xl font-extrabold text-brand-900">{value}</h3>
        {trend && (
            <div className="flex items-center mt-3 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full w-fit">
            <ArrowUpRight className="w-3 h-3 mr-1" />
            {trend}
            </div>
        )}
        </div>
        <div className={`p-4 rounded-xl ${iconBg} shadow-inner group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-6 h-6" />
        </div>
    </div>
    {/* Decorative blur */}
    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-current opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity"></div>
  </div>
);

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const data = await FinanceService.getStats();
    setStats(data);
    setLoading(false);
  };

  if (loading || !stats) return <div className="flex items-center justify-center h-[50vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div></div>;

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
           <h2 className="text-3xl font-extrabold text-brand-900 tracking-tight">Visão Geral</h2>
           <p className="text-gray-500 mt-1">Acompanhe o desempenho do seu restaurante em tempo real.</p>
        </div>
        <Link 
            to="/orders" 
            className="group relative overflow-hidden bg-brand-900 hover:bg-brand-800 text-white pl-5 pr-12 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-brand-900/30 active:scale-95"
        >
          <span className="relative z-10">Novo Pedido</span>
          <div className="absolute right-0 top-0 h-full w-10 bg-brand-800 flex items-center justify-center group-hover:w-full transition-all duration-300 ease-out z-0">
             <Zap className="w-4 h-4 text-accent-400 group-hover:scale-125 transition-transform" />
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Faturamento Hoje" 
          value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.todaySales)} 
          icon={DollarSign}
          iconBg="bg-blue-100 text-blue-600"
          colorClass="from-white to-blue-50"
        />
        <KPICard 
          title="Lucro Estimado" 
          value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.todayProfit)} 
          icon={Wallet}
          trend="Calculado Auto"
          iconBg="bg-accent-100 text-accent-600"
          colorClass="from-white to-accent-50"
        />
        <KPICard 
          title="Pedidos Hoje" 
          value={stats.todayOrders} 
          icon={ShoppingBag}
          iconBg="bg-purple-100 text-purple-600"
          colorClass="from-white to-purple-50"
        />
        <KPICard 
          title="Ticket Médio" 
          value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.averageTicket)} 
          icon={TrendingUp}
          iconBg="bg-green-100 text-green-600"
          colorClass="from-white to-green-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300 lg:col-span-2 relative overflow-hidden">
          <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-bold text-brand-900">Histórico de Faturamento</h3>
              <select className="bg-gray-50 border-none text-sm font-medium text-gray-500 rounded-lg p-2 focus:ring-0 cursor-pointer hover:bg-gray-100">
                  <option>Últimos 7 dias</option>
              </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.salesHistory} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6B7280', fontWeight: 500}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6B7280', fontWeight: 500}} tickFormatter={(value) => `R$${value}`} />
                <Tooltip 
                  cursor={{fill: '#F3F4F6', radius: 8}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontFamily: 'Plus Jakarta Sans'}}
                />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                <Bar dataKey="amount" name="Vendas" fill="#1F6FEB" radius={[6, 6, 0, 0]} animationDuration={1500} />
                <Bar dataKey="profit" name="Lucro" fill="#F5C518" radius={[6, 6, 0, 0]} animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
             {/* Best Seller Card */}
            <div className="bg-gradient-to-br from-brand-900 to-brand-800 p-6 rounded-2xl shadow-lg text-white relative overflow-hidden group">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <ArrowUpRight className="w-32 h-32" />
                </div>
                
                <h4 className="text-brand-200 font-medium mb-1 text-sm uppercase tracking-wider">Campeão de Vendas</h4>
                <div className="relative z-10 mt-4">
                    <p className="text-2xl font-bold mb-1 line-clamp-2">{stats.topProduct}</p>
                    <p className="text-sm text-brand-300">O queridinho dos clientes hoje.</p>
                </div>
                <div className="mt-6 pt-6 border-t border-brand-700/50 flex items-center justify-between">
                    <span className="text-xs font-bold bg-white/10 px-3 py-1 rounded-full text-brand-100">Produto Top #1</span>
                    <TrendingUp className="w-5 h-5 text-accent-400 animate-bounce-subtle"/>
                </div>
            </div>

            {/* Public Menu Link */}
            <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-400 to-brand-500"></div>
                <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-brand-50 rounded-full text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                        <ShoppingBag className="w-8 h-8"/>
                    </div>
                </div>
                <h4 className="font-bold text-gray-800 text-lg">Cardápio Online</h4>
                <p className="text-sm text-gray-500 mt-2 mb-6 px-4">Seu link público está ativo e pronto para receber pedidos.</p>
                <Link 
                to="/public/menu" 
                target="_blank"
                className="flex items-center justify-center w-full bg-white border-2 border-brand-100 text-brand-700 hover:border-brand-600 hover:text-brand-700 py-3 px-4 rounded-xl font-bold text-sm transition-all group-hover:shadow-md"
                >
                <span>Acessar Cardápio</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"/>
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};