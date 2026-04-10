import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  HelpCircle, 
  Book, 
  MessageSquare, 
  Phone, 
  Mail, 
  ExternalLink,
  ChevronRight,
  Search,
  FileText,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Hash
} from "lucide-react";
import { SATCatalog } from "./SATCatalog";

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenKnowledgeBase: () => void;
}

export function HelpModal({ isOpen, onClose, onOpenKnowledgeBase }: HelpModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { 
      icon: <FileText size={20} />, 
      title: "Facturación", 
      desc: "Cómo emitir, cancelar y gestionar CFDI 4.0",
      content: "Aprende a generar facturas electrónicas cumpliendo con los últimos requisitos del SAT, gestionar cancelaciones y notas de crédito.",
      details: [
        {
          subtitle: "Emisión de CFDI 4.0",
          items: [
            "Validación de RFC y Código Postal del receptor.",
            "Selección correcta del Uso de CFDI.",
            "Desglose de impuestos (IVA, ISR, IEPS).",
            "Timbrado certificado instantáneo."
          ]
        },
        {
          subtitle: "Cancelación de Facturas",
          items: [
            "Motivo 01: Comprobante emitido con errores con relación.",
            "Motivo 02: Comprobante emitido con errores sin relación.",
            "Plazos legales para la cancelación sin aceptación."
          ]
        }
      ]
    },
    { 
      icon: <ShieldCheck size={20} />, 
      title: "Seguridad", 
      desc: "Configuración de e.firma y sellos CSD",
      content: "Guía paso a paso para cargar tus archivos .cer y .key, renovar certificados y mantener tu firma electrónica segura.",
      details: [
        {
          subtitle: "Certificados de Sello Digital (CSD)",
          items: [
            "Diferencia entre e.firma (FIEL) y CSD.",
            "Carga de archivos .key y .cer en la plataforma.",
            "Validación de vigencia de certificados.",
            "Espera de 24-72h tras la generación en el SAT."
          ]
        },
        {
          subtitle: "Protección de Datos",
          items: [
            "Encriptación de grado bancario (AES-256).",
            "Respaldo automático en la nube.",
            "Acceso mediante autenticación de dos factores."
          ]
        }
      ]
    },
    { 
      icon: <Book size={20} />, 
      title: "Guías SAT", 
      desc: "Reglamentaciones y leyes fiscales actualizadas",
      content: "Biblioteca de recursos sobre el régimen RESICO, Personas Morales y Actividad Empresarial. Mantente al día con la miscelánea fiscal.",
      details: [
        {
          subtitle: "Régimen Simplificado de Confianza (RESICO)",
          items: [
            "Tasas impositivas reducidas (1% al 2.5%).",
            "Obligaciones mensuales y anuales.",
            "Quiénes pueden y quiénes no pueden tributar aquí."
          ]
        },
        {
          subtitle: "Calendario Fiscal 2026",
          items: [
            "Fechas límite para declaraciones mensuales (día 17).",
            "Declaración anual para Personas Físicas (Abril).",
            "Declaración anual para Personas Morales (Marzo)."
          ]
        }
      ]
    },
    { 
      icon: <Hash size={20} />, 
      title: "Catálogo SAT", 
      desc: "Claves oficiales de productos y servicios",
      content: "Consulta el listado oficial del SAT para clasificar correctamente tus facturas y evitar discrepancias fiscales.",
      isCatalog: true,
      details: []
    },
    { 
      icon: <MessageSquare size={20} />, 
      title: "Soporte", 
      desc: "Chat directo con nuestros contadores",
      content: "Resolución de dudas técnicas y fiscales complejas con especialistas asignados a tu cuenta.",
      details: [
        {
          subtitle: "Asistencia Técnica",
          items: [
            "Problemas con el timbrado de facturas.",
            "Configuración de la cuenta y usuarios.",
            "Sincronización con el portal del SAT."
          ]
        },
        {
          subtitle: "Consultoría Fiscal",
          items: [
            "Dudas sobre deducibilidad de gastos.",
            "Interpretación de requerimientos del SAT.",
            "Estrategias de optimización fiscal legal."
          ]
        }
      ]
    }
  ];

  const handleClose = () => {
    setSelectedCategory(null);
    setSearchQuery("");
    onClose();
  };

  const filteredCategories = categories.filter(cat => 
    cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-brand-navy p-8 text-white relative shrink-0">
              <button onClick={handleClose} className="absolute right-8 top-8 p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-4 mb-6">
                {selectedCategory !== null ? (
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className="bg-white/10 p-2 rounded-xl hover:bg-white/20 transition-all"
                  >
                    <ArrowLeft size={20} />
                  </button>
                ) : (
                  <div className="bg-brand-gold p-3 rounded-2xl">
                    <HelpCircle size={24} className="text-brand-navy" />
                  </div>
                )}
                <div>
                  <h3 className="text-2xl font-bold">
                    {selectedCategory !== null ? categories[selectedCategory].title : "Centro de Ayuda"}
                  </h3>
                  <p className="text-brand-gold text-xs font-bold tracking-widest uppercase">
                    {selectedCategory !== null ? "Documentación Detallada" : "Soporte y Documentación"}
                  </p>
                </div>
              </div>

              {selectedCategory === null && (
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="¿En qué podemos ayudarte hoy?" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl outline-none focus:bg-white/20 transition-all text-sm placeholder:text-slate-400"
                  />
                </div>
              )}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <AnimatePresence mode="wait">
                {selectedCategory === null ? (
                  <motion.div 
                    key="list"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                  >
                    <div className="space-y-6">
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                        {searchQuery ? `Resultados para "${searchQuery}"` : "Temas Populares"}
                      </h4>
                      <div className="space-y-3">
                        {filteredCategories.length > 0 ? (
                          filteredCategories.map((cat, i) => (
                            <button 
                              key={i}
                              onClick={() => setSelectedCategory(categories.indexOf(cat))}
                              className="w-full p-4 rounded-2xl border border-slate-100 hover:border-brand-navy/20 hover:bg-slate-50 flex items-center gap-4 group transition-all text-left"
                            >
                              <div className="h-10 w-10 rounded-xl bg-slate-100 text-brand-navy flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-all">
                                {cat.icon}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-bold text-brand-navy">{cat.title}</p>
                                <p className="text-[10px] text-slate-500">{cat.desc}</p>
                              </div>
                              <ChevronRight size={16} className="text-slate-300 group-hover:text-brand-navy" />
                            </button>
                          ))
                        ) : (
                          <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                            <p className="text-sm text-slate-400">No hay resultados para tu búsqueda.</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Contacto Directo</h4>
                      <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 shadow-inner">
                        <div className="space-y-6">
                          <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
                              <Phone size={20} />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Línea VIP</p>
                              <p className="text-sm font-bold text-brand-navy">800-CONTA-PRO</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="h-12 w-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                              <Mail size={20} />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Correo Electrónico</p>
                              <p className="text-sm font-bold text-brand-navy">soporte@contapro.mx</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-8 pt-6 border-t border-slate-200">
                          <div className="bg-brand-navy text-white p-5 rounded-2xl shadow-lg shadow-brand-navy/10">
                            <div className="flex items-center gap-2 mb-3">
                              <HelpCircle size={14} className="text-brand-gold" />
                              <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest">Horario de Atención</p>
                            </div>
                            <div className="space-y-1.5">
                              <p className="text-xs flex justify-between"><span>Lunes a Viernes:</span> <span className="font-bold">9:00 AM - 7:00 PM</span></p>
                              <p className="text-xs flex justify-between"><span>Sábados:</span> <span className="font-bold">10:00 AM - 2:00 PM</span></p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <button 
                        onClick={onOpenKnowledgeBase}
                        className="w-full py-4 bg-slate-100 text-brand-navy font-bold text-sm rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                      >
                        Ver base de conocimientos completa <ExternalLink size={16} />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="details"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-3xl mx-auto"
                  >
                    <div className="mb-8">
                      <h4 className="text-2xl font-bold text-brand-navy mb-4">{categories[selectedCategory].title}</h4>
                      <p className="text-slate-600 leading-relaxed">
                        {categories[selectedCategory].content}
                      </p>
                    </div>

                    {categories[selectedCategory].isCatalog ? (
                      <SATCatalog />
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {categories[selectedCategory].details.map((detail, idx) => (
                          <div key={idx} className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                            <h5 className="font-bold text-brand-navy mb-4 flex items-center gap-2">
                              <CheckCircle2 size={18} className="text-brand-green" />
                              {detail.subtitle}
                            </h5>
                            <ul className="space-y-3">
                              {detail.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                                  <div className="h-1.5 w-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-12 p-6 bg-brand-navy/5 rounded-3xl border border-brand-navy/10 flex items-center gap-6">
                      <div className="h-12 w-12 rounded-2xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                        <AlertCircle size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-brand-navy text-sm">¿Necesitas ayuda personalizada?</p>
                        <p className="text-xs text-slate-500">Nuestros expertos están listos para guiarte en este proceso.</p>
                      </div>
                      <button className="ml-auto px-6 py-2 bg-brand-navy text-white rounded-xl text-xs font-bold hover:bg-brand-gold hover:text-brand-navy transition-all">
                        Contactar Soporte
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Info */}
            <div className="bg-slate-50 px-8 py-4 text-center border-t border-slate-100 shrink-0">
              <p className="text-[10px] text-slate-400">
                © 2026 CONTA App Pro • Centro de Capacitación y Soporte Técnico Especializado
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
