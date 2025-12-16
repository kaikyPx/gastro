import React, { useEffect, useState } from 'react';
import { FinanceService } from '../services/api';
import { DashboardStats, NotificationPayload } from '../types';
import { Bell, Smartphone } from 'lucide-react';

export const Finance: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [notification, setNotification] = useState<NotificationPayload | null>(null);

  useEffect(() => {
    FinanceService.getStats().then(setStats);
  }, []);

  const triggerNotification = async () => {
    const note = await FinanceService.generateDailyReport();
    setNotification(note);
  };

  if (!stats) return <div>Carregando...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Controle Financeiro</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Table View */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Histórico Recente (7 dias)</h3>
          <div className="overflow-hidden rounded-lg border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left font-medium text-gray-500">Data</th>
                  <th className="p-3 text-right font-medium text-gray-500">Vendas</th>
                  <th className="p-3 text-right font-medium text-gray-500">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stats.salesHistory.map((day, idx) => (
                  <tr key={idx}>
                    <td className="p-3 text-gray-700">{day.date}</td>
                    <td className="p-3 text-right font-bold text-gray-900">R$ {day.amount.toFixed(2)}</td>
                    <td className="p-3 text-right">
                       <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Notification Simulator */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
              <Bell className="w-5 h-5"/>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Automação de Resumo Diário</h3>
          </div>
          <p className="text-gray-600 text-sm mb-6">
            O sistema envia automaticamente um resumo às 23:59. Você pode simular o envio abaixo para visualizar como o dono receberá a mensagem.
          </p>
          
          <button 
            onClick={triggerNotification}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-bold transition-colors shadow-sm flex items-center justify-center space-x-2"
          >
            <Smartphone className="w-4 h-4" />
            <span>Simular Disparo (WhatsApp/Email)</span>
          </button>

          {notification && (
            <div className="mt-6 bg-gray-100 p-4 rounded-lg border border-gray-200 animate-in fade-in slide-in-from-bottom-2">
              <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide font-bold">Preview da Mensagem</div>
              <div className="bg-white p-3 rounded shadow-sm border border-gray-200">
                <p className="whitespace-pre-wrap text-sm text-gray-800 font-mono">{notification.body}</p>
              </div>
              <div className="mt-2 text-xs text-gray-400 text-right">
                Enviado para: {notification.recipient}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};