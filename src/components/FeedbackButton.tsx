import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import FeedbackModal from '@/components/FeedbackModal';

export default function FeedbackButton() {
  const { t } = useApp();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // Lift the button above the sticky booking bar (/route/:id) and modal footers.
  const onDetail = location.pathname.startsWith('/route/');

  return (
    <>
      <button
        type="button"
        id="sayakat-feedback-trigger"
        onClick={() => setOpen(true)}
        aria-label={t('fb.title')}
        className={`fixed right-4 z-40 flex items-center gap-2 rounded-full bg-[#C8102E] font-bold text-white shadow-lg shadow-brand-navy/25 transition-all hover:bg-[#A80D26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red motion-safe:animate-[fadeIn_300ms_ease-out] ${
          onDetail ? 'bottom-24 sm:bottom-24' : 'bottom-5'
        } h-14 w-14 justify-center sm:bottom-6 sm:h-auto sm:w-auto sm:px-5 sm:py-3 sm:text-sm [bottom:calc(env(safe-area-inset-bottom)+1.25rem)] sm:[bottom:calc(env(safe-area-inset-bottom)+1.5rem)]`}
        style={onDetail ? { bottom: 'calc(env(safe-area-inset-bottom) + 6.5rem)' } : undefined}
      >
        <MessageSquare size={20} aria-hidden />
        <span className="hidden sm:inline">{t('footer.feedback')}</span>
      </button>
      <FeedbackModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
