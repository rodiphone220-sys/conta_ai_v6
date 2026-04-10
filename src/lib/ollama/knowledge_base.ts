export async function loadKB(): Promise<Record<string, string>> {
  try {
    // Intentar cargar desde ruta relativa (funciona en tsx/Node)
    if (typeof window === 'undefined') {
      const fs = await import('fs');
      const path = await import('path');
      const kbPath = path.join(process.cwd(), 'public', 'knowledge_base.json');
      if (fs.existsSync(kbPath)) {
        return JSON.parse(fs.readFileSync(kbPath, 'utf-8'));
      }
    }
    // Fallback: fetch para navegador/Vite
    const res = await fetch('/knowledge_base.json');
    if (!res.ok) throw new Error('KB no accesible');
    return await res.json();
  } catch (e) {
    console.warn('⚠️ KB fallback a objeto vacío:', e);
    return {};
  }
}

// Normalizar: lowercase, quitar acentos, solo alfanumérico
function norm(t: string): string {
  return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

export function buscarContexto(q: string, kb: Record<string, string>, max: number = 3): string {
  const qN = norm(q);
  const qWords = new Set(qN.split(" ").filter(w => w.length >= 3));
  const matches: {term: string, def: string, score: number}[] = [];
  
  for (const [term, def] of Object.entries(kb)) {
    const tN = norm(term);
    let score = 0;
    
    // Match exacto o contenido
    if (qN.includes(tN) || tN.includes(qN)) score += 20;
    
    // Match por palabras clave (bidireccional)
    const tWords = new Set(tN.split(" ").filter(w => w.length >= 3));
    for (const w of qWords) {
      if (tWords.has(w)) score += 10;
      for (const tw of tWords) {
        if (w.includes(tw) || tw.includes(w)) score += 5;
      }
    }
    
    if (score > 0) {
      matches.push({ term, def, score });
    }
  }
  
  return matches.sort((a,b) => b.score - a.score).slice(0, max)
    .map(m => `• ${m.term.replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase())}: ${m.def}`).join('\n');
}
