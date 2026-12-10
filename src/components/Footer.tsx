import { useNavigate } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { OrnamentBorder, Tumar } from './ornaments';

export default function Footer() {
  const { t, setWizard } = useApp();
  const navigate = useNavigate();

  const demo = () => {
    setWizard({ theme: 'trek', hours: 48, people: 2, budget: 25000 });
    navigate('/results', { state: { go: true } });
  };

  return (
    <footer className="mt-12 bg-brand-cream/80 backdrop-blur-md">
      <div style={{ backgroundColor: 'var(--navy)' }}>
        <OrnamentBorder height={32} color="var(--yellow)" />
      </div>
      <div className="border-t border-brand-navy/10">
        <div className="mx-auto max-w-5xl px-4 py-6 text-center">
          <Tumar size={28} color="var(--red)" className="mx-auto mb-3" />
          <p className="text-sm text-brand-navy/70">{t('footer.credits')}</p>
          <button
            type="button"
            onClick={demo}
            className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-brand-gold bg-brand-gold/20 px-4 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold/40"
          >
            <Zap size={16} aria-hidden /> {t('footer.demo')}
          </button>
          <div className="mt-3">
            <button
              type="button"
              onClick={() => document.getElementById('sayakat-feedback-trigger')?.click()}
              className="text-xs font-semibold text-brand-navy/50 hover:text-brand-red"
            >
              {t('footer.feedback')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
