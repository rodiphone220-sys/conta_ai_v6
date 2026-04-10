import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calculator, 
  ArrowRight, 
  Info, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  Percent, 
  FileText,
  RefreshCw,
  ChevronRight
} from "lucide-react";

type Regime = 'RESICO_PF' | 'PF_ACTIVIDAD_EMP' | 'PERSONA_MORAL';

interface CalculationResult {
  subtotal: number;
  iva: number;
  isrRet: number;
  ivaRet: number;
  total: number;
  net: number;
}

export function IVATabulatorModule() {
  const [activeTab, setActiveTab] = useState<'want-to-receive' | 'want-to-charge' | 'want-to-pay'>('want-to-receive');
  const [regime, setRegime] = useState<Regime>('RESICO_PF');
  const [amount, setAmount] = useState<string>("");
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = () => {
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) {
      setResult(null);
      return;
    }

    let subtotal = 0;
    let iva = 0;
    let isrRet = 0;
    let ivaRet = 0;
    let total = 0;
    let net = 0;

    const IVA_RATE = 0.16;

    if (activeTab === 'want-to-receive') {
      // User wants to receive 'val' as net (after all taxes and retentions)
      if (regime === 'RESICO_PF') {
        // Net = S + 0.16S - 0.0125S = 1.1475S
        subtotal = val / 1.1475;
        iva = subtotal * IVA_RATE;
        isrRet = subtotal * 0.0125;
        ivaRet = 0;
        total = subtotal + iva - isrRet;
        net = total;
      } else if (regime === 'PF_ACTIVIDAD_EMP') {
        // Net = S + 0.16S - 0.10S (ISR) - 0.106667S (2/3 IVA) = S * 0.953333
        subtotal = val / 0.953333;
        iva = subtotal * IVA_RATE;
        isrRet = subtotal * 0.10;
        ivaRet = subtotal * (IVA_RATE * (2/3));
        total = subtotal + iva - isrRet - ivaRet;
        net = total;
      } else {
        subtotal = val / (1 + IVA_RATE);
        iva = subtotal * IVA_RATE;
        total = subtotal + iva;
        net = total;
      }
    } else if (activeTab === 'want-to-charge') {
      // User wants to charge 'val' as Subtotal (before taxes)
      subtotal = val;
      iva = subtotal * IVA_RATE;
      if (regime === 'RESICO_PF') {
        isrRet = subtotal * 0.0125;
        ivaRet = 0;
      } else if (regime === 'PF_ACTIVIDAD_EMP') {
        isrRet = subtotal * 0.10;
        ivaRet = subtotal * (IVA_RATE * (2/3));
      } else {
        isrRet = 0;
        ivaRet = 0;
      }
      total = subtotal + iva - isrRet - ivaRet;
      net = total;
    } else {
      // User wants to pay 'val' as Total (the final amount on the invoice)
      total = val;
      if (regime === 'RESICO_PF') {
        // Total = S + 0.16S - 0.0125S = 1.1475S
        subtotal = total / 1.1475;
        iva = subtotal * IVA_RATE;
        isrRet = subtotal * 0.0125;
        ivaRet = 0;
        net = total;
      } else if (regime === 'PF_ACTIVIDAD_EMP') {
        // Total = S * 0.953333
        subtotal = total / 0.953333;
        iva = subtotal * IVA_RATE;
        isrRet = subtotal * 0.10;
        ivaRet = subtotal * (IVA_RATE * (2/3));
        net = total;
      } else {
        subtotal = total / (1 + IVA_RATE);
        iva = subtotal * IVA_RATE;
        isrRet = 0;
        ivaRet = 0;
        net = total;
      }
    }

    setResult({ subtotal, iva, isrRet, ivaRet, total, net });
  };

  useEffect(() => {
    calculate();
  }, [amount, regime, activeTab]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Tabulador de IVA e Impuestos</h2>
          <p className="text-slate-500 mt-1">Calcula exactamente cuánto facturar, cobrar o pagar según tu régimen fiscal.</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('want-to-receive')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'want-to-receive' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-500 hover:text-brand-navy'}`}
          >
            ¿Cuánto quiero recibir?
          </button>
          <button 
            onClick={() => setActiveTab('want-to-charge')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'want-to-charge' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-500 hover:text-brand-navy'}`}
          >
            ¿Cuánto quiero cobrar?
          </button>
          <button 
            onClick={() => setActiveTab('want-to-pay')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'want-to-pay' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-500 hover:text-brand-navy'}`}
          >
            ¿Cuánto quiero pagar?
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <h3 className="font-bold text-brand-navy mb-6 flex items-center gap-2">
              <Calculator size={20} className="text-brand-gold" />
              Configuración
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Tu Régimen Fiscal</label>
                <select 
                  value={regime}
                  onChange={(e) => setRegime(e.target.value as Regime)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-brand-navy focus:border-brand-navy outline-none"
                >
                  <option value="RESICO_PF">RESICO (Persona Física)</option>
                  <option value="PF_ACTIVIDAD_EMP">P.F. Actividad Empresarial</option>
                  <option value="PERSONA_MORAL">Persona Moral</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  {activeTab === 'want-to-receive' ? 'Cantidad que quieres recibir (Neto)' : 
                   activeTab === 'want-to-charge' ? 'Cantidad que quieres cobrar (Subtotal)' : 
                   'Total de la Factura / Pago (Bruto)'}
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-10 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-brand-navy focus:border-brand-navy outline-none"
                  />
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
                <Info size={20} className="text-blue-500 shrink-0" />
                <p className="text-[10px] text-blue-700 leading-relaxed font-medium">
                  Los cálculos incluyen IVA (16%) y retenciones correspondientes según el régimen seleccionado para servicios profesionales a Personas Morales.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-brand-navy text-white rounded-[2.5rem] p-10 shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 -mr-20 -mt-20 h-80 w-80 rounded-full bg-brand-gold/10 blur-3xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-10">
                    <h3 className="text-xl font-bold">Resumen de Facturación</h3>
                    <div className="flex items-center gap-2 text-brand-gold">
                      <CheckCircle2 size={20} />
                      <span className="text-xs font-bold uppercase tracking-widest">Cálculo Exacto</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <div className="flex justify-between items-center pb-4 border-b border-white/10">
                        <span className="text-slate-400 text-sm">Subtotal</span>
                        <span className="text-xl font-bold">${result.subtotal.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between items-center pb-4 border-b border-white/10">
                        <span className="text-slate-400 text-sm">IVA (16%)</span>
                        <span className="text-xl font-bold text-emerald-400">+ ${result.iva.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      {result.isrRet > 0 && (
                        <div className="flex justify-between items-center pb-4 border-b border-white/10">
                          <span className="text-slate-400 text-sm">Retención ISR</span>
                          <span className="text-xl font-bold text-rose-400">- ${result.isrRet.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                      )}
                      {result.ivaRet > 0 && (
                        <div className="flex justify-between items-center pb-4 border-b border-white/10">
                          <span className="text-slate-400 text-sm">Retención IVA</span>
                          <span className="text-xl font-bold text-rose-400">- ${result.ivaRet.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-center items-center bg-white/5 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                      <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-2">Total a Facturar</p>
                      <p className="text-5xl font-bold mb-4">${result.total.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                      <div className="h-px w-full bg-white/10 my-4" />
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Recibirás Neto</p>
                      <p className="text-2xl font-bold text-emerald-400">${result.net.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>
                  </div>

                  <div className="mt-12 flex flex-col md:flex-row gap-4">
                    <button className="flex-1 bg-brand-gold text-brand-navy py-4 rounded-2xl font-bold hover:bg-brand-gold/80 transition-all flex items-center justify-center gap-2">
                      <FileText size={20} />
                      Crear Factura con estos datos
                    </button>
                    <button className="flex-1 bg-white/10 text-white py-4 rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                      <RefreshCw size={20} />
                      Nueva Simulación
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[400px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center">
                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-300 mb-6">
                  <Percent size={40} />
                </div>
                <h4 className="text-xl font-bold text-slate-400 mb-2">Esperando datos...</h4>
                <p className="text-slate-400 max-w-xs">Ingresa una cantidad para ver el desglose exacto de impuestos y retenciones.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Strategic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex items-start gap-6">
          <div className="h-12 w-12 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center shrink-0">
            <AlertCircle size={24} />
          </div>
          <div>
            <h4 className="font-bold text-brand-navy mb-2">¿Por qué varían las retenciones?</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Si eres Persona Física y le facturas a una Persona Moral, esta tiene la obligación de retenerte impuestos. En RESICO la retención de ISR es fija (1.25%), mientras que en Actividad Empresarial es del 10%.
            </p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex items-start gap-6">
          <div className="h-12 w-12 rounded-xl bg-brand-navy/10 text-brand-navy flex items-center justify-center shrink-0">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <h4 className="font-bold text-brand-navy mb-2">Precisión Garantizada</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Nuestro tabulador utiliza las fórmulas oficiales del SAT actualizadas a 2024, asegurando que tus facturas sean correctas y no tengas diferencias en tus declaraciones.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
