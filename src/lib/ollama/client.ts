import axios from 'axios';

export class OllamaClient {
  private client = axios.create({ baseURL: 'http://localhost:11434/v1', timeout: 30000, headers: { 'Content-Type': 'application/json' } });

  async chat(params: { model: string; messages: { role: 'system' | 'user'; content: string }[]; temp?: number; maxTokens?: number }): Promise<string> {
    try {
      const res = await this.client.post('/chat/completions', {
        model: params.model, messages: params.messages, temperature: params.temp ?? 0.1, max_tokens: params.maxTokens ?? 150, keep_alive: '5m'
      });
      return res.data.choices?.[0]?.message?.content?.trim() || '';
    } catch (e: any) {
      console.error('❌ Error Ollama:', e.message);
      throw new Error('Asistente no disponible. Verifica que Ollama esté activo.');
    }
  }
}
export const ollama = new OllamaClient();
