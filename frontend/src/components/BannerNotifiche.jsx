import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTriangleExclamation, faXmark, faBoxesPacking, faCopy, faCheck } from '@fortawesome/free-solid-svg-icons';
import { faPaypal } from '@fortawesome/free-brands-svg-icons';

export default function BannerNotifiche({ notifiche = [], onConfermaPagamento }) {
  const [notificaAperta, setNotificaAperta] = useState(null);
  const [causaleCopiata, setCausaleCopiata] = useState(false);

  if (!notifiche || notifiche.length === 0) return null;

  const copiaCausaleNotifica = async () => {
    if (!notificaAperta) return;
    const testo = `CNL ${(notificaAperta.disciplina || 'PALLANUOTO').toUpperCase()} - Saldo forniture`;
    try {
      await navigator.clipboard.writeText(testo);
      setCausaleCopiata(true);
      setTimeout(() => setCausaleCopiata(false), 2200);
    } catch {
      // Fallback silenzioso
    }
  };

  const handlePagaClick = () => {
    if (!notificaAperta) return;
    
    const importoIntero = Math.round(Number(notificaAperta.totaleDovuto || 0));
    const baseLink = (notificaAperta.linkPaypal || '').replace("www.", "");

    // Estrae la radice dell'account PayPal (es. "https://paypal.me/CircoloNuotoLucca")
    const baseMatch = baseLink.match(/^(https?:\/\/paypal\.me\/[^/?]+)/i);
    const radicePaypal = baseMatch ? baseMatch[1] : baseLink.split('?')[0].replace(/\/+$/, '');

    // Accoda solo l'importo arrotondato all'intero, senza decimali e senza valuta
    const linkDinamico = importoIntero > 0 
      ? `${radicePaypal}/${importoIntero}` 
      : radicePaypal;

    if (onConfermaPagamento) {
      onConfermaPagamento(notificaAperta);
    }
    setNotificaAperta(null);

    if (linkDinamico) {
      const a = document.createElement('a');
      a.href = linkDinamico;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <>
      <div className="space-y-3 mb-5 animate-in fade-in duration-150">
        {notifiche.map((n) => {
          const isProntoRitiro = n.tipo === 'pronto_ritiro';
          const importoDovuto = Number(n.totaleDovuto || 0);

          if (isProntoRitiro) {
            return (
              <div
                key={n.id}
                className="p-3.5 sm:p-4 rounded-3xl bg-blue-500/10 border border-blue-500/30 text-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-2xl bg-[#002b80] text-white flex items-center justify-center shrink-0 text-sm shadow-xs mt-0.5 sm:mt-0">
                    <FontAwesomeIcon icon={faBoxesPacking} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-tight">
                        {n.titolo || "Materiale Pronto per il Ritiro"}
                      </h4>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#002b80] bg-blue-200/70 border border-blue-300 px-2 py-0.5 rounded-md">
                        {n.disciplina || 'Forniture'}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 mt-1 leading-snug break-words">
                      {n.messaggio}
                    </p>
                  </div>
                </div>

                {onConfermaPagamento && (
                  <button
                    type="button"
                    onClick={() => onConfermaPagamento(n)}
                    className="w-8 h-8 rounded-xl bg-white/80 hover:bg-white text-slate-500 hover:text-slate-800 border border-blue-200 flex items-center justify-center text-xs transition-colors cursor-pointer shrink-0 self-end sm:self-center"
                    title="Chiudi notifica"
                  >
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                )}
              </div>
            );
          }

          return (
            <div
              key={n.id}
              className="p-3.5 sm:p-4 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 text-sm shadow-xs mt-0.5 sm:mt-0">
                  <FontAwesomeIcon icon={faTriangleExclamation} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-tight">
                      {n.titolo || "Avviso Pagamento"}
                    </h4>
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 bg-amber-200/60 border border-amber-300 px-2 py-0.5 rounded-md">
                      {n.disciplina || 'Forniture'}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 mt-1 leading-snug break-words">
                    {n.messaggio}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-amber-500/20 shrink-0">
                <div className="bg-white/90 border border-amber-300 px-3 py-1 rounded-xl shadow-2xs text-right">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 block">Totale</span>
                  <span className="text-sm sm:text-base font-black text-amber-950 tabular-nums leading-none">
                    €{importoDovuto.toFixed(2)}
                  </span>
                </div>

                {n.linkPaypal && (
                  <button
                    type="button"
                    onClick={() => setNotificaAperta(n)}
                    className="h-10 px-3.5 rounded-xl bg-[#002b80] hover:bg-[#002060] active:scale-[0.98] text-white text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  >
                    <FontAwesomeIcon icon={faPaypal} className="text-sm" />
                    <span>Paga Ora</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* POPUP MODALE SALDO PAYPAL */}
      {notificaAperta && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4 animate-in fade-in duration-150 overflow-y-auto"
          onClick={() => setNotificaAperta(null)}
        >
          <div 
            className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 max-h-[90dvh] flex flex-col my-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#002b80] flex items-center justify-center text-base shrink-0">
                  <FontAwesomeIcon icon={faPaypal} />
                </div>
                <h3 className="text-lg font-black text-slate-900 leading-tight">
                  Saldo Ordini
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNotificaAperta(null)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-xs transition-colors cursor-pointer"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            <div className="py-5 space-y-4 flex-1 overflow-y-auto">
              <p className="text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed">
                Stai accedendo al canale PayPal ufficiale per <strong className="text-slate-900 uppercase font-black">{notificaAperta.disciplina || 'PALLANUOTO'}</strong>.
              </p>

              <div className="p-4 bg-amber-50/80 border border-amber-200/90 rounded-2xl flex items-center justify-between">
                <span className="text-xs font-black text-amber-900 uppercase tracking-wider">Da saldare:</span>
                <span className="text-2xl font-black text-amber-950 tabular-nums">
                  €{Number(notificaAperta.totaleDovuto || 0).toFixed(2)}
                </span>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                    Causale consigliata
                  </span>
                  <button
                    type="button"
                    onClick={copiaCausaleNotifica}
                    className={`text-[11px] font-black px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition-colors cursor-pointer ${
                      causaleCopiata
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-white text-[#002b80] border-blue-200 hover:bg-blue-50'
                    }`}
                  >
                    <FontAwesomeIcon icon={causaleCopiata ? faCheck : faCopy} className="text-[10px]" />
                    <span>{causaleCopiata ? 'Copiata!' : 'Copia'}</span>
                  </button>
                </div>
                <p className="text-xs font-black text-slate-800 break-words select-all">
                  CNL {(notificaAperta.disciplina || 'PALLANUOTO').toUpperCase()} - Saldo forniture
                </p>
                <p className="text-[11px] font-semibold text-slate-400">
                  Aggiungi il nominativo dell'atleta nella causale del versamento.
                </p>
              </div>
            </div>

            <div className="w-full pt-4 border-t border-slate-100 shrink-0">
              <button
                type="button"
                onClick={handlePagaClick}
                className="w-full h-12 bg-[#002b80] hover:bg-[#002060] active:scale-[0.98] text-white font-black rounded-2xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer text-center"
              >
                <FontAwesomeIcon icon={faPaypal} className="text-base" />
                <span>Procedi al Pagamento</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}