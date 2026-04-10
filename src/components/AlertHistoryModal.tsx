import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  History, 
  Search, 
  Filter, 
  Calendar, 
  ShieldAlert, 
  Zap, 
  CheckCircle2, 
  Info,
  ChevronRight,
  Trash2,
  AlertCircle
} from "lucide-react";

interface AlertHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface HistoricalAlert {
  id: string;
  type: 'warning' | 'info' | 'success' | 'danger';
  title: string;
  desc: string;
  date: string;
  read: boolean;
}

const HISTORICAL_ALERTS: HistoricalAlert[] = [
  { id: '1', type: 'danger', title: 'Ingreso no declarado', desc: 'Depósito de $15,000 sin factura vinculada detectado por IA.', date: '2026-04-08 14:30', read: true },
  { id: '2', type: 'warning', title: 'RFC de proveedor inválido', desc: 'El RFC ABC123456XYZ no se encuentra en la lista LCO.', date: '2026-04-07 09:15', read: true },
  { id: '3', type: 'success', title: 'Sincronización Exitosa', desc: 'Se descargaron 12 nuevos XML del portal del SAT.', date: '2026-04-06 18:45', read: true },
  { id: '4', type: 'info', title: 'Actualización de Sistema', desc: 'Nuevas funciones de conciliación bancaria activadas.', date: '2026-04-05 10:00', read: true },
  { id: '5', type: 'warning', title: 'Factura por vencer', desc: 'La factura F-123 de Global Corp vence en 2 días.', date: '2026-04-04 11:20', read: true },
  { id: '6', type: 'danger', title: 'Error de Timbrado', desc: 'Falla en servidor del SAT al intentar timbrar CFDI 4.0.', date: '2026-04-03 16:55', read: true },
];

export function AlertHistoryModal({ isOpen, onClose }: AlertHistoryModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[85vh]"
          >
            <div className="bg-brand-navy p-8 text-white relative shrink-0">
              <button onClick={onClose} className="absolute right-8 top-8 p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-brand-gold p-3 rounded-2xl">
                  <History size={24} className="text-brand-navy" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Historial de Alertas</h3>
                  <p className="text-brand-gold text-[10px] font-black uppercase tracking-widest">Registro de Actividad y Riesgos</p>
                </div>
              </div>

              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Buscar en el historial..." 
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl outline-none focus:bg-white/20 transition-all text-sm placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-slate-400" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Filtrar por:</span>
                  <select className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold text-brand-navy outline-none">
                    <option>Todas las alertas</option>
                    <option>Riesgos (Danger)</option>
                    <option>Advertencias (Warning)</option>
                    <option>Informativas</option>
                  </select>
                </div>
                <button className="text-[10px] font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1 uppercase tracking-widest">
                  <Trash2 size={14} /> Limpiar Historial
                </button>
              </div>

              <div className="space-y-4">
                {HISTORICAL_ALERTS.map((alert) => (
                  <div 
                    key={alert.id}
                    className="p-4 rounded-2xl border border-slate-100 hover:border-brand-navy/20 hover:bg-slate-50 transition-all group cursor-pointer flex items-center gap-4"
                  >
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                      alert.type === 'danger' ? 'bg-rose-50 text-rose-500' :
                      alert.type === 'warning' ? 'bg-amber-50 text-amber-500' :
                      alert.type === 'success' ? 'bg-emerald-50 text-emerald-500' : 'bg-blue-50 text-blue-500'
                    }`}>
                      {alert.type === 'danger' ? <ShieldAlert size={20} /> :
                       alert.type === 'warning' ? <AlertCircle size={20} /> :
                       alert.type === 'success' ? <CheckCircle2 size={20} /> : <Info size={20} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-bold text-brand-navy">{alert.title}</p>
                        <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                          <Calendar size={10} /> {alert.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{alert.desc}</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 group-hover:text-brand-navy transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 px-8 py-4 text-center border-t border-slate-100 shrink-0">
              <p className="text-[10px] text-slate-400">
                © 2026 CONTA App Pro • Registro de Auditoría y Cumplimiento Fiscal
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
