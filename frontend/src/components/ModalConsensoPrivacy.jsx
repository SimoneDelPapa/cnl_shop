import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHalved, faRightFromBracket, faCheck } from '@fortawesome/free-solid-svg-icons';

export default function ModalConsensoPrivacy({
  isOpen,
  onAccetta,
  onLogout,
  onApriPolicy
}) {
  const [accettato, setAccettato] = useState(false);
  const [inSalvataggio, setInSalvataggio] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConferma = async () => {
    if (!accettato || inSalvataggio) return;
    setInSalvataggio(true);
    try {
      await onAccetta();
    } finally {
      setInSalvataggio(false);
    }
  };

  return (
    <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[90dvh] flex flex-col my-auto animate-in zoom-in-95 duration-150">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3.5 mb-3.5 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#002b80] flex items-center justify-center text-base shrink-0">
            <FontAwesomeIcon icon={faShieldHalved} />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#002b80] block">
              Privacy & GDPR
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
              Aggiornamento Informativa
            </h3>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 space-y-3.5 text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed">
          <p>
            Per continuare a usare CNL Shop, conferma di aver preso visione dell'Informativa Privacy e Cookie Policy.
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onApriPolicy('privacy')}
              className="text-xs font-black text-[#002b80] bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
            >
              Leggi Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onApriPolicy('cookie')}
              className="text-xs font-black text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
            >
              Cookie Policy
            </button>
          </div>

          <label className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={accettato}
              onChange={e => setAccettato(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded accent-[#002b80] cursor-pointer shrink-0"
            />
            <span className="text-xs font-bold text-slate-700 leading-snug">
              Ho letto l'Informativa Privacy e confermo di essere maggiorenne (o genitore/tutore per eventuali profili di minori).
            </span>
          </label>
        </div>

        <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col gap-2 shrink-0">
          <button
            type="button"
            disabled={!accettato || inSalvataggio}
            onClick={handleConferma}
            className="w-full h-11 bg-[#002b80] hover:bg-[#002060] disabled:bg-slate-300 text-white font-black rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
          >
            <FontAwesomeIcon icon={faCheck} />
            <span>{inSalvataggio ? 'Salvataggio...' : 'Accetta e continua'}</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="w-full h-10 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <FontAwesomeIcon icon={faRightFromBracket} />
            <span>Esci</span>
          </button>
        </div>
      </div>
    </div>
  );
}
