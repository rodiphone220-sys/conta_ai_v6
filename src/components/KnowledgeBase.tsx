import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Book, 
  FileText, 
  ShieldCheck, 
  Zap, 
  Target, 
  Scale, 
  Info, 
  ChevronRight, 
  ArrowRight,
  ExternalLink,
  Download,
  CheckCircle2,
  AlertCircle,
  Bot,
  Calculator,
  Lock,
  Users,
  TrendingUp,
  Building2,
  Calendar,
  Hash
} from "lucide-react";
import { SATCatalog } from "./SATCatalog";

interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
}

const KNOWLEDGE_BASE_CONTENT: Article[] = [
  // App Functions
  {
    id: "app-iva-tabulator",
    category: "Funciones de la App",
    title: "Tabulador de IVA Inteligente",
    excerpt: "Calcula montos exactos para facturación basándote en lo que deseas recibir o pagar.",
    content: "El Tabulador de IVA es una herramienta diseñada para eliminar errores de cálculo en la facturación. Permite ingresar el monto 'Neto' (lo que quieres recibir) y calcula automáticamente el 'Bruto' con IVA y retenciones aplicables. También funciona a la inversa: ingresa el total y descubre el desglose. Esencial para profesionistas en RESICO o Actividad Empresarial.",
    tags: ["iva", "calculo", "facturacion", "impuestos"]
  },
  {
    id: "app-xml-vault",
    category: "Funciones de la App",
    title: "Bóveda Fiscal XML",
    excerpt: "Almacenamiento y sincronización automática de tus comprobantes fiscales del SAT.",
    content: "La Bóveda Fiscal se conecta mediante tu e.firma a los servidores del SAT para descargar diariamente todos tus CFDI emitidos y recibidos. Olvida la descarga manual; aquí tienes un respaldo histórico organizado por mes, año y tipo de comprobante, listo para auditorías o conciliaciones.",
    tags: ["xml", "sat", "descarga", "almacenamiento"]
  },
  {
    id: "app-ai-audit",
    category: "Funciones de la App",
    title: "Auditoría Preventiva con IA",
    excerpt: "Detecta discrepancias fiscales antes de que el SAT lo haga.",
    content: "Nuestro motor de IA analiza tus depósitos bancarios contra tus facturas emitidas. Si detecta un ingreso sin comprobante o una factura duplicada, recibirás una alerta inmediata. Esta función reduce el riesgo de multas y asegura que tu contabilidad sea 100% transparente.",
    tags: ["ia", "auditoria", "seguridad", "sat"]
  },
  {
    id: "app-cfo-virtual",
    category: "Funciones de la App",
    title: "CFO Virtual AI",
    excerpt: "Asesoría financiera estratégica basada en tus datos reales.",
    content: "Disponible en planes Pro y VIP, el CFO Virtual interpreta tus estados financieros y te ofrece consejos narrativos. ¿Debes invertir ahora? ¿Cómo optimizar tu carga fiscal este mes? La IA te responde con datos precisos y proyecciones de flujo de caja.",
    tags: ["cfo", "estrategia", "ia", "finanzas"]
  },
  // SAT & Regulations
  {
    id: "sat-resico-2026",
    category: "SAT y Reglamentaciones",
    title: "Guía RESICO 2026",
    excerpt: "Todo sobre el Régimen Simplificado de Confianza para personas físicas.",
    content: "El RESICO ofrece tasas de ISR preferenciales desde el 1% hasta el 2.5% para ingresos menores a 3.5 millones de pesos anuales. En esta guía detallamos los requisitos de permanencia, las restricciones (como no ser socio de personas morales) y las obligaciones de facturación mensual.",
    tags: ["resico", "isr", "sat", "leyes"]
  },
  {
    id: "sat-cfdi-4-0",
    category: "SAT y Reglamentaciones",
    title: "Estándares CFDI 4.0",
    excerpt: "Requisitos obligatorios para la emisión de facturas electrónicas.",
    content: "Desde 2023, el CFDI 4.0 es el único estándar válido. Requiere nombre y código postal exactos del receptor según su Constancia de Situación Fiscal. Aprende a gestionar los nodos de exportación, pagos a cuenta de terceros y la relación de folios cancelados.",
    tags: ["cfdi", "facturacion", "sat", "normas"]
  },
  {
    id: "sat-efirma-csd",
    category: "SAT y Reglamentaciones",
    title: "e.firma vs CSD: Diferencias Clave",
    excerpt: "Entiende para qué sirve cada archivo y cómo mantenerlos vigentes.",
    content: "La e.firma (antes FIEL) es tu firma autógrafa digital para trámites ante el SAT. El CSD (Certificado de Sello Digital) es exclusivo para sellar facturas. En CONTA App Pro, necesitas cargar ambos para automatizar la descarga de XML y la emisión de facturas respectivamente.",
    tags: ["efirma", "csd", "seguridad", "sat"]
  },
  // Laws & Taxes
  {
    id: "law-isr-deductions",
    category: "Leyes Tributarias",
    title: "Deducciones Autorizadas ISR",
    excerpt: "Qué gastos puedes deducir según tu actividad económica.",
    content: "Para que un gasto sea deducible debe ser estrictamente indispensable para tu actividad. Analizamos las reglas para la deducción de gasolina (pago electrónico obligatorio), inversiones en equipo de cómputo, gastos médicos (solo en anual) y viáticos operativos.",
    tags: ["isr", "deducciones", "leyes", "gastos"]
  },
  {
    id: "law-iva-accreditation",
    category: "Leyes Tributarias",
    title: "Acreditamiento de IVA",
    excerpt: "Reglas para recuperar el IVA pagado en tus compras.",
    content: "El IVA es un impuesto de flujo de efectivo. Solo puedes acreditar el IVA que ya hayas pagado efectivamente y que esté amparado por un CFDI válido. Explicamos el tratamiento del IVA en operaciones con tasa 0% (exportaciones) y exentas.",
    tags: ["iva", "leyes", "impuestos", "flujo"]
  },
  // New Articles for Quick Access
  {
    id: "tool-calculators",
    category: "Herramientas",
    title: "Calculadoras Fiscales",
    excerpt: "Herramientas de precisión para determinar IVA, ISR y retenciones.",
    content: "Nuestras calculadoras están actualizadas con las tablas y tarifas vigentes para 2026. Permiten realizar proyecciones de pagos provisionales, calcular el impuesto cedular y determinar las retenciones exactas en operaciones entre personas físicas y morales. Incluye soporte para el cálculo de recargos y actualizaciones automáticas.",
    tags: ["calculadora", "isr", "iva", "retenciones"]
  },
  {
    id: "law-miscellaneous-2026",
    category: "Leyes Tributarias",
    title: "Miscelánea Fiscal 2026",
    excerpt: "Resumen de los cambios más importantes en la normativa fiscal este año.",
    content: "La Resolución Miscelánea Fiscal (RMF) para 2026 introduce cambios significativos en la fiscalización electrónica. Destacan las nuevas reglas para la validación de beneficiarios controladores, ajustes en los plazos de cancelación de CFDI y la simplificación administrativa para contribuyentes en zonas fronterizas. Mantente al día para evitar sanciones.",
    tags: ["leyes", "rmf", "2026", "sat"]
  },
  {
    id: "training-cfo-ai",
    category: "Capacitación",
    title: "IA Training: Domina tu CFO Virtual",
    excerpt: "Guía para interactuar efectivamente con tu asistente financiero inteligente.",
    content: "Aprende a realizar consultas complejas a tu CFO Virtual. Desde pedir un análisis de rentabilidad por producto hasta solicitar una proyección de flujo de efectivo para el próximo trimestre. La IA aprende de tus datos históricos para ofrecerte consejos cada vez más precisos y personalizados.",
    tags: ["ia", "cfo", "entrenamiento", "estrategia"]
  },
  {
    id: "security-csd-fiel",
    category: "Seguridad",
    title: "Gestión de CSD y FIEL",
    excerpt: "Mejores prácticas para la administración de tus certificados digitales.",
    content: "La seguridad de tus archivos .cer y .key es primordial. Explicamos cómo renovar tu e.firma antes de que venza, cómo revocar certificados en caso de compromiso y cómo configurar alertas de vencimiento dentro de la app para que nunca te quedes sin poder facturar.",
    tags: ["seguridad", "csd", "fiel", "certificados"]
  }
];

export function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const [showSATCatalog, setShowSATCatalog] = useState(false);

  const categories = ["Todos", ...Array.from(new Set(KNOWLEDGE_BASE_CONTENT.map(a => a.category)))];

  const filteredArticles = useMemo(() => {
    return KNOWLEDGE_BASE_CONTENT.filter(article => {
      const matchesSearch = 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = activeCategory === "Todos" || article.category === activeCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Header Section */}
      <div className="text-center space-y-4 py-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-navy/5 text-brand-navy text-xs font-bold uppercase tracking-widest border border-brand-navy/10"
        >
          <Book size={14} className="text-brand-gold" />
          Base de Conocimientos
        </motion.div>
        <h1 className="text-4xl font-bold text-brand-navy tracking-tight">¿Cómo podemos ayudarte hoy?</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Explora nuestra documentación completa sobre la plataforma, normativas del SAT, leyes tributarias y guías estratégicas para tu negocio.
        </p>
        
        <div className="max-w-2xl mx-auto relative mt-8">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Busca por función, ley, trámite o palabra clave..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-14 pr-6 py-5 bg-white border-2 border-slate-100 rounded-3xl shadow-xl shadow-slate-200/50 outline-none focus:border-brand-navy transition-all text-lg"
          />
          {searchQuery && (
            <div className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
              {filteredArticles.length} resultados
            </div>
          )}
        </div>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setShowSATCatalog(false);
            }}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
              activeCategory === cat && !showSATCatalog
                ? "bg-brand-navy text-white shadow-lg shadow-brand-navy/20" 
                : "bg-white text-slate-500 border border-slate-200 hover:border-brand-navy/30 hover:text-brand-navy"
            }`}
          >
            {cat}
          </button>
        ))}
        <button
          onClick={() => setShowSATCatalog(true)}
          className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
            showSATCatalog 
              ? "bg-brand-gold text-brand-navy shadow-lg shadow-brand-gold/20" 
              : "bg-white text-slate-500 border border-slate-200 hover:border-brand-gold/30 hover:text-brand-gold"
          }`}
        >
          <Hash size={14} />
          Catálogo SAT
        </button>
      </div>

      {showSATCatalog ? (
        <SATCatalog />
      ) : (
        <>
          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedArticle(article)}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-brand-navy/20 transition-all cursor-pointer group flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold text-[10px] font-black uppercase tracking-widest">
                  {article.category}
                </span>
                <div className="h-8 w-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-all">
                  <ArrowRight size={16} />
                </div>
              </div>
              <h3 className="text-lg font-bold text-brand-navy mb-2 group-hover:text-brand-gold transition-colors">{article.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-1">{article.excerpt}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {article.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[10px] font-bold text-slate-400">#{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <div className="h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mx-auto mb-6">
                <Search size={40} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy">No encontramos resultados</h3>
              <p className="text-slate-500 mt-2">Intenta con otras palabras clave o explora las categorías.</p>
              <button 
                onClick={() => {setSearchQuery(""); setActiveCategory("Todos"); setShowSATCatalog(false);}}
                className="mt-6 text-brand-navy font-bold border-b-2 border-brand-gold"
              >
                Limpiar búsqueda
              </button>
            </div>
          )}
        </>
      )}

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-3xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[85vh]"
            >
              <div className="bg-brand-navy p-8 text-white relative shrink-0">
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="absolute right-8 top-8 p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <AlertCircle size={20} className="rotate-45" />
                </button>
                <span className="px-3 py-1 rounded-full bg-brand-gold text-brand-navy text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                  {selectedArticle.category}
                </span>
                <h2 className="text-3xl font-bold tracking-tight">{selectedArticle.title}</h2>
              </div>
              
              <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                <div className="prose prose-slate max-w-none">
                  <p className="text-xl text-slate-600 font-medium mb-8 leading-relaxed italic border-l-4 border-brand-gold pl-6">
                    {selectedArticle.excerpt}
                  </p>
                  <div className="text-slate-700 leading-loose space-y-6">
                    {selectedArticle.content.split('\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                  
                  <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                      <h4 className="font-bold text-brand-navy flex items-center gap-2 mb-3">
                        <CheckCircle2 size={18} className="text-emerald-500" />
                        Beneficios Clave
                      </h4>
                      <ul className="text-sm text-slate-600 space-y-2">
                        <li>• Automatización de procesos repetitivos.</li>
                        <li>• Reducción de errores humanos en cálculos.</li>
                        <li>• Cumplimiento total con normativas SAT.</li>
                      </ul>
                    </div>
                    <div className="p-6 rounded-3xl bg-brand-navy/5 border border-brand-navy/10">
                      <h4 className="font-bold text-brand-navy flex items-center gap-2 mb-3">
                        <Info size={18} className="text-brand-navy" />
                        Recursos Relacionados
                      </h4>
                      <div className="space-y-2">
                        <button className="text-xs font-bold text-brand-navy hover:underline flex items-center gap-2">
                          <Download size={14} /> Descargar Guía PDF
                        </button>
                        <button className="text-xs font-bold text-brand-navy hover:underline flex items-center gap-2">
                          <ExternalLink size={14} /> Ver en Portal SAT
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                <div className="flex gap-2">
                  {selectedArticle.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="px-8 py-3 bg-brand-navy text-white rounded-xl font-bold text-sm hover:bg-brand-gold hover:text-brand-navy transition-all"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        <QuickLink 
          icon={<Calculator size={24} />} 
          title="Calculadoras" 
          desc="IVA, ISR y Retenciones" 
          color="bg-blue-500"
          onClick={() => setSelectedArticle(KNOWLEDGE_BASE_CONTENT.find(a => a.id === "tool-calculators") || null)}
        />
        <QuickLink 
          icon={<Scale size={24} />} 
          title="Leyes" 
          desc="Miscelánea Fiscal 2026" 
          color="bg-purple-500"
          onClick={() => setSelectedArticle(KNOWLEDGE_BASE_CONTENT.find(a => a.id === "law-miscellaneous-2026") || null)}
        />
        <QuickLink 
          icon={<Bot size={24} />} 
          title="IA Training" 
          desc="Aprende a usar tu CFO" 
          color="bg-brand-gold"
          onClick={() => setSelectedArticle(KNOWLEDGE_BASE_CONTENT.find(a => a.id === "training-cfo-ai") || null)}
        />
        <QuickLink 
          icon={<Lock size={24} />} 
          title="Seguridad" 
          desc="Gestión de CSD y FIEL" 
          color="bg-emerald-500"
          onClick={() => setSelectedArticle(KNOWLEDGE_BASE_CONTENT.find(a => a.id === "security-csd-fiel") || null)}
        />
      </div>
    </div>
  );
}

function QuickLink({ icon, title, desc, color, onClick }: { icon: React.ReactNode, title: string, desc: string, color: string, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
    >
      <div className={`h-12 w-12 rounded-2xl ${color} text-white flex items-center justify-center mb-4 shadow-lg shadow-current/20 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h4 className="font-bold text-brand-navy">{title}</h4>
      <p className="text-xs text-slate-500 mt-1">{desc}</p>
    </div>
  );
}
