import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  BarChart3, 
  FileSpreadsheet, 
  Download, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Filter,
  ArrowRight,
  FileText,
  RefreshCw,
  Calculator
} from "lucide-react";

export function ContabilizadorModule() {
  const [isProcessing, setIsProcessing] = useState(false);

  const mockTransactions = [
    { id: '1', date: '2026-04-01', desc: 'Pago Factura F-123', amount: 12500.00, status: 'Contabilizado', account: 'Bancos' },
    { id: '2', date: '2026-04-02', desc: 'Compra Insumos Oficina', amount: -3450.20, status: 'Pendiente', account: 'Gastos' },
    { id: '3', date: '2026-04-03', desc: 'Servicios Digitales', amount: -890.00, status: 'Contabilizado', account: 'Suscripciones' },
    { id: '4', date: '2026-04-04', desc: 'Venta Mostrador', amount: 4500.00, status: 'Pendiente', account: 'Bancos' },
  ];

  const handleProcess = () => {
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Contabilizador Inteligente</h2>
          <p className="text-slate-500 mt-1">Generación automática de pólizas y asientos contables desde tus CFDI.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-100 text-brand-navy rounded-xl font-bold hover:bg-slate-50 transition-all">
            <Upload size={20} />
            Importar XML
          </button>
          <button 
            onClick={handleProcess}
            disabled={isProcessing}
            className="flex items-center gap-2 px-6 py-3 bg-brand-navy text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20 disabled:opacity-50"
          >
            {isProcessing ? <RefreshCw size={20} className="animate-spin" /> : <Calculator size={20} />}
            {isProcessing ? "Procesando..." : "Generar Pólizas"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-brand-navy">Transacciones Pendientes</h3>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  <input type="text" placeholder="Buscar..." className="pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-brand-navy" />
                </div>
                <button className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-brand-navy">
                  <Filter size={14} />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <th className="px-6 py-4">Fecha</th>
                    <th className="px-6 py-4">Descripción</th>
                    <th className="px-6 py-4">Monto</th>
                    <th className="px-6 py-4">Cuenta</th>
                    <th className="px-6 py-4">Estado</th>
                    <th className="px-6 py-4 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {mockTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-xs font-medium text-slate-600">{tx.date}</td>
                      <td className="px-6 py-4 text-xs font-bold text-brand-navy">{tx.desc}</td>
                      <td className={`px-6 py-4 text-xs font-bold ${tx.amount > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase">{tx.account}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className={`h-1.5 w-1.5 rounded-full ${tx.status === 'Contabilizado' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          <span className="text-[10px] font-bold text-slate-500">{tx.status}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-brand-navy hover:text-brand-gold transition-colors">
                          <ArrowRight size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] shadow-xl">
            <h4 className="font-bold mb-6 flex items-center gap-2">
              <BarChart3 size={20} className="text-brand-gold" />
              Resumen Contable
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Pólizas Generadas</span>
                <span className="text-lg font-bold">142</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Por Contabilizar</span>
                <span className="text-lg font-bold text-brand-gold">12</span>
              </div>
              <div className="h-px bg-white/10 my-4" />
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Total Ingresos</span>
                <span className="text-sm font-bold text-emerald-400">$245,000.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Total Egresos</span>
                <span className="text-sm font-bold text-rose-400">$182,300.00</span>
              </div>
            </div>
            <button className="w-full mt-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2">
              <FileSpreadsheet size={16} />
              Exportar Balanza
            </button>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                <AlertCircle size={20} />
              </div>
              <h4 className="font-bold text-brand-navy text-sm">Validación SAT</h4>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              3 transacciones requieren atención manual por falta de cuenta contable asignada en el catálogo.
            </p>
            <button className="mt-4 text-[10px] font-bold text-brand-navy uppercase tracking-widest hover:text-brand-gold transition-colors">
              Revisar Ahora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
