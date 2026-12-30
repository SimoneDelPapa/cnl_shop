import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRuler, faXmark, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { getOpzioniScaleSettore } from '../utils/taglie';

export default function ModalGuidaTaglie({
  isOpen,
  onClose,
  settoreUtente = 'pallanuoto',
  scalaEvidenziataId = null
}) {
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  if (!isOpen) return null;

  const scaleSettore = getOpzioniScaleSettore(settoreUtente).filter(
    s => !(s.taglie.length === 1 && s.taglie[0] === 'Taglia Unica')
  );

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3.5 sm:p-5 animate-in fade-in duration-150 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[90dvh] flex flex-col my-auto animate-in zoom-in-95 duration-150"
        onClick={e => e.stopPropagation()}
      >
        {/* TESTATA */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3.5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#002b80] flex items-center justify-center text-base shrink-0">
              <FontAwesomeIcon icon={faRuler} />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#002b80] block">
                {settoreUtente === 'nuoto' ? 'Settore Nuoto' : 'Settore Pallanuoto'}
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                Guida alle Taglie
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-xs transition-colors cursor-pointer shrink-0"
            aria-label="Chiudi guida taglie"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* CORPO SCORREVOLE */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3 custom-scrollbar">
          <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-2xl flex items-start gap-2.5 text-xs font-semibold text-[#002b80] leading-relaxed">
            <FontAwesomeIcon icon={faCircleInfo} className="mt-0.5 shrink-0" />
            <span>
              Le taglie <strong>Junior</strong> sono dedicate ai più giovani (vestibilità ridotta rispetto alle corrispondenti Senior). In caso di dubbio tra due taglie sui costumi, considera che il tessuto tecnico veste aderente.
            </span>
          </div>

          {scaleSettore.map((scala) => {
            const isHighlighted = scalaEvidenziataId && scala.id === scalaEvidenziataId;
            return (
              <div
                key={scala.id}
                className={`p-3.5 rounded-2xl border transition-colors ${
                  isHighlighted
                    ? 'bg-blue-50/50 border-[#002b80] ring-1 ring-[#002b80]/20'
                    : 'bg-slate-50/80 border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-xs sm:text-sm font-black text-slate-900">
                    {scala.label}
                  </h4>
                  {isHighlighted && (
                    <span className="text-[10px] font-black uppercase bg-[#002b80] text-white px-2 py-0.5 rounded-md shrink-0">
                      Capo selezionato
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {Object.entries(scala.sezioni).map(([nomeSezione, elenco]) => (
                    <div key={nomeSezione}>
                      {Object.keys(scala.sezioni).length > 1 && (
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-1">
                          {nomeSezione}
                        </span>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {elenco.map((t) => (
                          <span
                            key={`${nomeSezione}-${t}`}
                            className="text-[11px] font-black text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded-lg"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* PIÈ DI PAGINA */}
        <div className="pt-3 mt-3 border-t border-slate-100 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full h-11 bg-[#002b80] hover:bg-[#002060] text-white font-black rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            Ho capito
          </button>
        </div>
      </div>
    </div>
  );
}
