import type { AssistantReply, AssistantContext, AssistantProvider, ChatMessage } from './types';
import { LocalProvider } from './LocalProvider';

const ENDPOINT = import.meta.env.VITE_ASSISTANT_ENDPOINT as string | undefined;
const TIMEOUT_MS = 12_000;

export class RemoteLlmProvider implements AssistantProvider {
  private fallback = new LocalProvider();

  async ask(question: string, ctx: AssistantContext, history: ChatMessage[]): Promise<AssistantReply> {
    if (!ENDPOINT) return this.fallback.ask(question, ctx, history);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          question: question.slice(0, 300),
          history: history.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          context: {
            lang: ctx.lang,
            path: ctx.path,
            route: ctx.route,
            tariff: ctx.tariff,
            wizard: ctx.wizard,
          },
        }),
      });
      clearTimeout(timer);
      if (!res.ok) return this.fallback.ask(question, ctx, history);
      const data: unknown = await res.json();
      if (
        typeof data === 'object' &&
        data !== null &&
        'text' in data &&
        typeof (data as { text: unknown }).text === 'string'
      ) {
        return { text: (data as { text: string }).text };
      }
      return this.fallback.ask(question, ctx, history);
    } catch {
      return this.fallback.ask(question, ctx, history);
    }
  }
}

export function getProvider(): AssistantProvider {
  return ENDPOINT ? new RemoteLlmProvider() : new LocalProvider();
}
