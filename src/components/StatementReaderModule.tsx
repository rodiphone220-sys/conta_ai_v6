import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  FileSpreadsheet, 
  Upload, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  FileText, 
  Search,
  ArrowRight,
  Database,
  Table
} from "lucide-react";

export function StatementReaderModule() {
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessed, setIsProcessed] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setIsProcessed(true);
    }, 2500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Lector de Estados de Cuenta</h2>
          <p className="text-slate-500 mt-1">Convierte tus PDF bancarios en archivos Excel editables y listos para conciliar.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleUpload}
            disabled={isUploading}
            className="flex items-center gap-2 px-6 py-3 bg-brand-navy text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-brand-navy/20 disabled:opacity-50"
          >
            {isUploading ? <RefreshCw size={20} className="animate-spin" /> : <Upload size={20} />}
            {isUploading ? "Procesando PDF..." : "Subir Estado de Cuenta"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {!isProcessed ? (
            <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-20 text-center">
              <div className="h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mx-auto mb-6">
                <FileText size={40} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy">Arrastra tu PDF aquí</h3>
              <p className="text-slate-500 mt-2 max-w-xs mx-auto">Soportamos estados de cuenta de BBVA, Santander, Banorte, Citibanamex y más.</p>
              <button 
                onClick={handleUpload}
                className="mt-8 px-8 py-3 bg-slate-100 text-brand-navy rounded-xl font-bold hover:bg-slate-200 transition-all"
              >
                Seleccionar Archivo
              </button>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-emerald-50/30">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy">Procesamiento Completado</h3>
                    <p className="text-[10px] text-emerald-600 font-bold uppercase">156 transacciones extraídas</p>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 transition-all">
                  <Download size={14} />
                  Descargar Excel (.xlsx)
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <FileSpreadsheet className="text-slate-400" size={20} />
                      <div>
                        <p className="text-sm font-bold text-brand-navy">Estado_Cuenta_Abril_2026.xlsx</p>
                        <p className="text-[10px] text-slate-400">45.2 KB • Listo para descargar</p>
                      </div>
                    </div>
                    <ArrowRight size={18} className="text-slate-300" />
                  </div>
                  <div className="p-4 rounded-2xl border border-slate-100">
                    <h4 className="text-xs font-bold text-brand-navy mb-3">Vista Previa de Datos</h4>
                    <div className="space-y-2">
                      <div className="grid grid-cols-3 text-[10px] font-bold text-slate-400 uppercase">
                        <span>Fecha</span>
                        <span>Concepto</span>
                        <span className="text-right">Monto</span>
                      </div>
                      <div className="grid grid-cols-3 text-xs text-slate-600 border-t border-slate-50 pt-2">
                        <span>01/04/2026</span>
                        <span className="truncate">SPEI RECIBIDO BBASE</span>
                        <span className="text-right font-bold text-emerald-600">$12,500.00</span>
                      </div>
                      <div className="grid grid-cols-3 text-xs text-slate-600 border-t border-slate-50 pt-2">
                        <span>02/04/2026</span>
                        <span className="truncate">PAGO SERVICIOS CFE</span>
                        <span className="text-right font-bold text-rose-600">-$1,240.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] shadow-xl">
            <h4 className="font-bold mb-6 flex items-center gap-2">
              <Database size={20} className="text-brand-gold" />
              Estadísticas de Extracción
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Depósitos</span>
                <span className="text-lg font-bold text-emerald-400">42</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Retiros</span>
                <span className="text-lg font-bold text-rose-400">114</span>
              </div>
              <div className="h-px bg-white/10 my-4" />
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Precisión OCR</span>
                <span className="text-lg font-bold text-brand-gold">99.8%</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                <Table size={20} />
              </div>
              <h4 className="font-bold text-brand-navy text-sm">Formato Inteligente</h4>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              El archivo generado incluye columnas separadas para fecha, concepto, referencia, cargos y abonos, optimizado para importación directa en sistemas contables.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
