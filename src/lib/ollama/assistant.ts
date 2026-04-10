import { ollama } from './client';
import { loadKB, buscarContexto } from './knowledge_base';

export interface RespAsistente { content: string; contextUsed: boolean; upgrade?: string; }

export async function consultarNivel1(pregunta: string, nivel: number = 1): Promise<RespAsistente> {
  const kb = await loadKB();
  const ctx = buscarContexto(pregunta, kb);
  
  const premium = ['conciliación','auditoría','69-b','efos','edos','predictivo','cfo','simulador','nómina','multiempresa','rentabilidad'];
  const esPremium = premium.some(p => pregunta.toLowerCase().includes(p));

  // Prompt con instrucciones ABSOLUTAS
  const sysPrompt = `Eres asistente fiscal mexicano (SAT/CFDI 4.0). 
REGLAS NO NEGOCIABLES:
${ctx ? `INFORMACIÓN OBLIGATORIA PARA RESPONDER:\n${ctx}\n\nUSA SOLO ESTO. Si la pregunta no se responde con esto, di: "Para esta consulta, consulta el Centro de Ayuda o contacta a soporte."` : `NO HAY INFORMACIÓN EN LA BASE SOBRE: "${pregunta.slice(0,60)}..."\n\nRESPONDE EXACTAMENTE: "Para esta consulta, consulta el Centro de Ayuda o contacta a soporte."`}
2) NUNCA inventes definiciones, artículos, fechas o siglas.
3) Para siglas (CFDI, RFC, SAT): usa SOLO la definición de la información obligatoria.
4) Máx. 3 oraciones. Tono profesional.
5) Si preguntan funciones avanzadas: "Disponible en planes superiores."
Nivel usuario: ${nivel}.`;

  let content = await ollama.chat({ 
    model: 'qwen2.5:0.5b', 
    messages: [{role:'system', content: sysPrompt}, {role:'user', content: pregunta}],
    temp: 0.05, maxTokens: 100
  });
  
  // Validación post-respuesta: ¿Coincide con el contexto proporcionado?
  if (ctx && ctx.length > 0) {
    const ctxLower = ctx.toLowerCase();
    const contentLower = content.toLowerCase();
    // Si la respuesta no contiene NINGUNA palabra clave del contexto, es sospechosa
    const palabrasClave = ctxLower.match(/[a-záéíóúñ]{4,}/g) || [];
    const coincide = palabrasClave.some(p => contentLower.includes(p) && p.length > 4);
    
    if (!coincide && !contentLower.includes('centro de ayuda') && !contentLower.includes('soporte')) {
      console.warn('⚠️ Respuesta no coincide con contexto, forzando fallback');
      content = "Para esta consulta, consulta el Centro de Ayuda o contacta a soporte.";
    }
  }
  
  // Si no hay contexto y la respuesta suena genérica/alucinada
  if (!ctx && !content.toLowerCase().includes('centro de ayuda') && !content.toLowerCase().includes('soporte')) {
    const genericas = ['herramienta', 'permite', 'facilita', 'sistema de', 'proceso para', 'se utiliza', 'manera de'];
    if (genericas.some(g => content.toLowerCase().includes(g))) {
      content = "Para esta consulta, consulta el Centro de Ayuda o contacta a soporte.";
    }
  }
  
  const resp: RespAsistente = { content, contextUsed: ctx.length > 0 };
  if (esPremium && nivel === 1) resp.upgrade = 'Nivel 2 (Operación Pro)';
  return resp;
}
