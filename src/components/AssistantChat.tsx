import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { Send, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { Lang } from '@/i18n';
import { KoshkarMuyuz } from '@/components/ornaments';
import { getProvider } from '@/lib/assistant/RemoteLlmProvider';
import type {
  AssistantContext,
  ChatMessage,
} from '@/lib/assistant/types';

const MAX_LEN = 300;
const STORAGE_KEY = 'sayakat:assistant:history';

const QUICK_HINTS: { id: string; ky: string; ru: string; en: string }[] = [
  { id: 'recommend', ky: 'Маршрут сунуштаңыз', ru: 'Посоветуй маршрут', en: 'Recommend a route' },
  { id: 'price', ky: 'Баа кантип эсептелет?', ru: 'Как считается цена?', en: 'How is the price calculated?' },
  { id: 'permit', ky: 'Чек ара уруксаты', ru: 'Пограничный пропуск', en: 'Border permit' },
  { id: 'ticket', ky: 'Билетти кантип колдонуу', ru: 'Как пользоваться QR-билетом', en: 'How to use the QR ticket' },
];

const GREETING: Record<Lang, string> = {
  ky: 'Салам! Мен SAYAKAT жардамчысымын. Маршрут тандоого, баага же уруксатка жардам берем.',
  ru: 'Привет! Я помощник SAYAKAT. Помогу с выбором маршрута, ценой и пропусками.',
  en: 'Hi! I am the SAYAKAT assistant. I can help with routes, prices and permits.',
};

const DISCLAIMER: Record<Lang, string> = {
  ky: 'Автоматтык жооптор ката болушу мүмкүн. Бааны брондоодо текшериңиз.',
  ru: 'Ответы автоматические и могут быть неточными. Проверяйте цену при бронировании.',
  en: 'Answers are automated and may be inaccurate. Double-check prices when booking.',
};

const TYPING: Record<Lang, string> = {
  ky: 'жазып жатат…',
  ru: 'печатает…',
  en: 'typing…',
};

interface AssistantChatProps {
  ctx: Omit<AssistantContext, 'lang'>;
  onFeedback: (prefill: string) => void;
}

function loadHistory(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ChatMessage[]) : [];
  } catch {
    return [];
  }
}

export default function AssistantChat({ ctx, onFeedback }: AssistantChatProps) {
  const { lang } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = loadHistory();
    return saved.length > 0
      ? saved
      : [{ id: 'greet', role: 'assistant', text: GREETING[lang] }];
  });
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const provider = useMemo(() => getProvider(), []);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim().slice(0, MAX_LEN);
      if (!trimmed || typing) return;
      const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
      const history = messages;
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setTyping(true);
      const delay = new Promise((res) => setTimeout(res, 600 + Math.random() * 400));
      const reply = await provider.ask(trimmed, { ...ctx, lang }, history);
      await delay;
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          actions: reply.actions,
          feedbackPrefill: reply.feedbackPrefill,
        },
      ]);
    },
    [ctx, lang, messages, provider, typing]
  );

  const clear = () => {
    setMessages([{ id: 'greet', role: 'assistant', text: GREETING[lang] }]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  };

  return (
    <div className="flex h-[60vh] flex-col sm:h-[65vh]">
      <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.role === 'assistant' && (
              <span className="mr-2 mt-1 shrink-0" aria-hidden="true">
                <KoshkarMuyuz size={22} color="var(--red)" />
              </span>
            )}
            <div
              className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'rounded-br-sm bg-brand-red text-white'
                  : 'rounded-bl-sm bg-brand-cream ring-1 ring-brand-navy/10'
              }`}
            >
              <p className="whitespace-pre-line text-brand-navy">{m.text}</p>
              {m.actions && m.actions.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {m.actions.map((a) =>
                    a.href === '#feedback' ? (
                      <button
                        key={a.href + a.label}
                        type="button"
                        onClick={() => onFeedback(m.feedbackPrefill ?? '')}
                        className="min-h-[36px] rounded-full bg-brand-gold/30 px-3 text-xs font-bold text-brand-navy hover:bg-brand-gold/50"
                      >
                        {a.label}
                      </button>
                    ) : (
                      <a
                        key={a.href + a.label}
                        href={a.href}
                        className="inline-flex min-h-[36px] items-center rounded-full bg-brand-red/10 px-3 text-xs font-bold text-brand-red hover:bg-brand-red/20"
                      >
                        {a.label}
                      </a>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <span className="mr-2 mt-1 shrink-0" aria-hidden="true">
              <KoshkarMuyuz size={22} color="var(--red)" />
            </span>
            <div className="rounded-2xl rounded-bl-sm bg-brand-cream px-4 py-3 ring-1 ring-brand-navy/10">
              <span className="flex gap-1" aria-label={TYPING[lang]}>
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-navy/50"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </span>
            </div>
          </div>
        )}
        {messages.length <= 1 && !typing && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {QUICK_HINTS.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => void send(h[lang])}
                className="min-h-[36px] rounded-full bg-white/80 px-3 text-xs font-semibold text-brand-navy ring-1 ring-brand-navy/15 transition-colors hover:bg-white"
              >
                {h[lang]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-brand-navy/10 bg-white/70 px-4 py-3 backdrop-blur-sm">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, MAX_LEN))}
            onKeyDown={onKeyDown}
            rows={1}
            aria-label={TYPING[lang] === 'печатает…' ? 'Сообщение' : 'Билдирүү'}
            className="max-h-28 min-h-[44px] flex-1 resize-none rounded-xl border-2 border-brand-navy/10 bg-white/90 px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand-red"
            placeholder={lang === 'ru' ? 'Ваш вопрос…' : lang === 'en' ? 'Your question…' : 'Сурофуңуз…'}
          />
          <button
            type="button"
            onClick={() => void send(input)}
            disabled={!input.trim() || typing}
            aria-label={lang === 'ru' ? 'Отправить' : 'Жөнөтүү'}
            className="btn-primary flex h-11 w-11 items-center justify-center !p-0 disabled:opacity-40"
          >
            <Send size={18} aria-hidden />
          </button>
          <button
            type="button"
            onClick={clear}
            aria-label={lang === 'ru' ? 'Очистить чат' : 'Сүйлөшүүнү тазалоо'}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-brand-navy/60 ring-1 ring-brand-navy/15 hover:bg-brand-navy/5 hover:text-brand-red"
          >
            <Trash2 size={18} aria-hidden />
          </button>
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-brand-navy/50">{DISCLAIMER[lang]}</p>
      </div>
    </div>
  );
}
