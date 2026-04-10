import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Info, 
  X, 
  ChevronRight, 
  BookOpen, 
  CheckCircle2, 
  AlertCircle,
  Hash,
  Tag,
  Package,
  Briefcase
} from "lucide-react";

interface SATCode {
  code: string;
  name: string;
  description: string;
  category: string;
  examples: string[];
}

const SAT_CATALOG_DATA: SATCode[] = [
  {
    code: "84111506",
    name: "Servicios de facturación",
    description: "Servicios relacionados con la emisión, procesamiento y gestión de facturas electrónicas y comprobantes fiscales.",
    category: "Servicios",
    examples: ["Suscripción a CONTA App Pro", "Timbrado de facturas", "Asesoría en facturación"]
  },
  {
    code: "84111500",
    name: "Servicios contables",
    description: "Servicios profesionales de contabilidad, auditoría y teneduría de libros.",
    category: "Servicios",
    examples: ["Contabilidad mensual", "Cálculo de impuestos", "Estados financieros"]
  },
  {
    code: "80101500",
    name: "Servicios de consultoría de negocios",
    description: "Asesoría en administración de empresas, estrategia y optimización operativa.",
    category: "Servicios",
    examples: ["Consultoría estratégica", "Análisis de rentabilidad", "Planeación de negocios"]
  },
  {
    code: "43231500",
    name: "Software de gestión empresarial",
    description: "Programas informáticos diseñados para ayudar en la gestión de procesos de negocio.",
    category: "Productos",
    examples: ["Licencia de software ERP", "Módulos de inventarios", "Sistemas de nómina"]
  },
  {
    code: "84111502",
    name: "Servicios de preparación de impuestos",
    description: "Servicios específicos para la elaboración y presentación de declaraciones fiscales ante el SAT.",
    category: "Servicios",
    examples: ["Declaración anual", "Declaraciones mensuales", "Trámites de devolución de IVA"]
  },
  {
    code: "01010101",
    name: "No existe en el catálogo",
    description: "Clave genérica utilizada cuando el producto o servicio no se encuentra específicamente listado en el catálogo del SAT.",
    category: "Genérico",
    examples: ["Artículos artesanales únicos", "Servicios muy especializados no clasificados"]
  },
  {
    code: "84111503",
    name: "Servicios de nómina",
    description: "Gestión y procesamiento de pagos a empleados, retenciones de ISR y cuotas obrero-patronales.",
    category: "Servicios",
    examples: ["Maquila de nómina", "Cálculo de finiquitos", "Gestión de IMSS"]
  },
  {
    code: "81111500",
    name: "Servicios de soporte informático",
    description: "Asistencia técnica para hardware, software y redes de comunicación.",
    category: "Servicios",
    examples: ["Mantenimiento de servidores", "Soporte remoto", "Instalación de redes"]
  }
];

export function SATCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState<SATCode | null>(null);

  const filteredCodes = useMemo(() => {
    return SAT_CATALOG_DATA.filter(item => 
      item.code.includes(searchQuery) || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      <div className="bg-brand-navy text-white p-8 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-10 -mt-10 h-40 w-40 rounded-full bg-brand-gold/10 blur-2xl" />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Catálogo de Claves SAT</h2>
          <p className="text-slate-400 text-sm max-w-xl">
            Busca y consulta las claves oficiales de productos y servicios para tus facturas CFDI 4.0. 
            Evita errores de clasificación y multas del SAT.
          </p>
          
          <div className="mt-8 relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Busca por clave o nombre..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl outline-none focus:bg-white/20 transition-all text-sm placeholder:text-slate-500"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCodes.map((item) => (
          <motion.div
            key={item.code}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedCode(item)}
            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-brand-navy/20 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-slate-50 text-brand-navy flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-all">
                  <Hash size={16} />
                </div>
                <span className="text-sm font-black text-brand-navy tracking-tighter">{item.code}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                item.category === 'Servicios' ? 'bg-blue-50 text-blue-600' : 
                item.category === 'Productos' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-600'
              }`}>
                {item.category}
              </span>
            </div>
            <h4 className="font-bold text-brand-navy text-sm mb-1 group-hover:text-brand-gold transition-colors">{item.name}</h4>
            <p className="text-[11px] text-slate-500 line-clamp-2">{item.description}</p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCode && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-lg rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200"
            >
              <div className="bg-brand-navy p-6 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-brand-gold flex items-center justify-center text-brand-navy">
                    <Tag size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Detalle de Clave SAT</h3>
                    <p className="text-brand-gold text-[10px] font-black uppercase tracking-widest">Información Oficial</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedCode(null)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Clave de Producto/Servicio</label>
                  <p className="text-2xl font-black text-brand-navy tracking-tighter">{selectedCode.code}</p>
                </div>
                
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Nombre Oficial</label>
                  <p className="text-lg font-bold text-brand-navy">{selectedCode.name}</p>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Descripción y Uso</label>
                  <p className="text-sm text-slate-600 leading-relaxed">{selectedCode.description}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">Ejemplos de Aplicación</label>
                  <div className="space-y-2">
                    {selectedCode.examples.map((ex, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 size={14} className="text-emerald-500" />
                        {ex}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <AlertCircle size={20} className="text-amber-500 shrink-0" />
                  <p className="text-[10px] text-amber-800 leading-tight">
                    <strong>Nota Fiscal:</strong> El uso incorrecto de claves puede derivar en multas o la no deducibilidad del gasto para tu cliente.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={() => setSelectedCode(null)}
                  className="px-8 py-3 bg-brand-navy text-white rounded-xl font-bold text-sm hover:bg-brand-gold hover:text-brand-navy transition-all"
                >
                  Cerrar Consulta
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
