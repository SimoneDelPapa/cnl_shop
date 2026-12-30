import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCookieBite } from '@fortawesome/free-solid-svg-icons';

const STORAGE_KEY = 'cnl_cookie_notice_ok';

export default function BannerCookieTecnici({ onApriCookiePolicy }) {
  const [visibile, setVisibile] = useState(() => {
    try {
      return !localStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });

  if (!visibile) return null;

  const chiudi = () => {
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisibile(false);
  };

  return (
    <div
      role="region"
      aria-label="Informativa cookie tecnici"
      className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-lg animate-in fade-in slide-in-from-bottom-2 duration-200"
    >
      <div className="bg-slate-900/95 backdrop-blur-md text-white rounded-2xl px-4 py-3 shadow-xl border border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <FontAwesomeIcon icon={faCookieBite} className="text-sky-300 text-sm shrink-0" />
          <p className="text-[11px] sm:text-xs font-semibold text-slate-100 leading-snug">
            Usiamo solo cookie tecnici necessari al funzionamento.
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onApriCookiePolicy}
            className="h-8 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition-colors cursor-pointer"
          >
            Info
          </button>
          <button
            type="button"
            onClick={chiudi}
            className="h-8 px-3 rounded-lg bg-white text-[#002b80] hover:bg-blue-50 text-[11px] font-black transition-colors cursor-pointer"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
