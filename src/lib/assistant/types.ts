import type { Lang } from '@/i18n';
import type { Tariff } from '@/data/pricing';

export interface AssistantContext {
  lang: Lang;
  path: string;
  route?: { id: string; name: string; theme: string } | null;
  tariff?: Tariff | null;
  wizard: { theme: string | null; hours: number; budget: number; people: number };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  actions?: { label: string; href: string }[];
  feedbackPrefill?: string;
}

export interface AssistantReply {
  text: string;
  actions?: { label: string; href: string }[];
  feedbackPrefill?: string;
}

export interface AssistantProvider {
  ask(question: string, ctx: AssistantContext, history: ChatMessage[]): Promise<AssistantReply>;
}
