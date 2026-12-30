import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faXmark, faArrowRight } from '@fortawesome/free-solid-svg-icons';

export default function ModalGuidaPrimoAccesso({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in duration-150 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-sm sm:max-w-md bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[90dvh] flex flex-col my-auto animate-in zoom-in-95 duration-150"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3.5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#002b80] flex items-center justify-center text-lg shadow-2xs shrink-0">
              <FontAwesomeIcon icon={faUsers} />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#002b80] block">
                Benvenuto
              </span>
              <h3 className="text-base font-black text-slate-900 leading-tight">
                Crea il primo profilo
              </h3>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-xs transition-colors cursor-pointer shrink-0"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed mb-3">
            Prima di ordinare, registra almeno un profilo atleta:
          </p>

          <div className="space-y-2 p-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#002b80] text-white text-[10px] font-black flex items-center justify-center shrink-0">1</span>
              <span>Apri <strong>Profili Atleti</strong> in alto e tocca <strong>Nuovo</strong>.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#002b80] text-white text-[10px] font-black flex items-center justify-center shrink-0">2</span>
              <span>Inserisci nome, cognome e categoria.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#002b80] text-white text-[10px] font-black flex items-center justify-center shrink-0">3</span>
              <span>Scegli i capi dal catalogo e aggiungili al carrello.</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full h-11 bg-[#002b80] hover:bg-[#002060] text-white font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer mt-4 shrink-0"
        >
          <span>Inizia</span>
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </button>
      </div>
    </div>
  );
}