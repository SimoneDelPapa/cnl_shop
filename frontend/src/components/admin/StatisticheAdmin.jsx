import { useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartColumn,
  faChevronDown,
  faChevronUp,
  faShirt,
  faRuler,
  faBoxArchive
} from '@fortawesome/free-solid-svg-icons';

export default function StatisticheAdmin({
  tuttiGliOrdini = [],
  archivioOrdini = [],
  settoreUtente = 'pallanuoto'
}) {
  const [aperto, setAperto] = useState(false);

  const analisi = useMemo(() => {
    const capiAttivi = [];
    let valoreAttivo = 0;
    let incassoAttivo = 0;

    (tuttiGliOrdini || []).forEach((ord) => {
      if (ord.stato_pagamento === 'Annullato') return;
      const lista = Array.isArray(ord.articoli) && ord.articoli.length > 0 ? ord.articoli : [ord];
      lista.forEach((a) => {
        const prezzo = Number(a.prezzo ?? ord.prezzo ?? ord.totale ?? 0);
        valoreAttivo += prezzo;
        if (ord.pagato) incassoAttivo += prezzo;
        capiAttivi.push({
          nome: (a.nomeProdotto || ord.nomeProdotto || 'Capo').trim(),
          taglia: (a.taglia || ord.taglia || 'Taglia Unica').trim()
        });
      });
    });

    const conteggioProdotti = new Map();
    const conteggioTaglie = new Map();

    capiAttivi.forEach((c) => {
      conteggioProdotti.set(c.nome, (conteggioProdotti.get(c.nome) || 0) + 1);
      conteggioTaglie.set(c.taglia, (conteggioTaglie.get(c.taglia) || 0) + 1);
    });

    const topProdotti = Array.from(conteggioProdotti.entries())
      .map(([nome, count]) => ({ nome, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const topTaglie = Array.from(conteggioTaglie.entries())
      .map(([taglia, count]) => ({ taglia, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const lotti = [
      {
        id: 'corrente',
        titolo: 'Ordine Corrente',
        totaleCapi: capiAttivi.length,
        valoreTotale: valoreAttivo,
        incassoSaldato: incassoAttivo,
        isCorrente: true
      },
      ...(archivioOrdini || []).slice(0, 4).map((a) => ({
        id: a.id,
        titolo: a.titolo || 'Lotto archiviato',
        totaleCapi: Number(a.totale_capi || 0),
        valoreTotale: Number(a.valore_totale || 0),
        incassoSaldato: Number(a.incasso_saldato || 0),
        isCorrente: false
      }))
    ];

    const maxValoreLotto = Math.max(1, ...lotti.map((l) => l.valoreTotale));
    const percSaldatoAttivo = valoreAttivo > 0 ? Math.round((incassoAttivo / valoreAttivo) * 100) : 0;

    return {
      totaleCapiAttivi: capiAttivi.length,
      percSaldatoAttivo,
      topProdotti,
      topTaglie,
      lotti,
      maxValoreLotto
    };
  }, [tuttiGliOrdini, archivioOrdini]);

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs">
      <button
        type="button"
        onClick={() => setAperto(!aperto)}
        className={`w-full p-4 sm:px-5 flex items-center justify-between gap-3 text-left cursor-pointer select-none transition-colors ${
          aperto ? 'bg-slate-50/80 border-b border-slate-200/80' : 'hover:bg-slate-50/40'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-xs shrink-0 transition-colors ${
            aperto ? 'bg-[#002b80] text-white' : 'bg-blue-50 text-[#002b80]'
          }`}>
            <FontAwesomeIcon icon={faChartColumn} />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-black text-slate-900 leading-tight">
              Statistiche & Andamento ({settoreUtente.toUpperCase()})
            </h4>
            <span className="text-xs font-semibold text-slate-400 block truncate">
              {analisi.totaleCapiAttivi} capi attivi • {analisi.percSaldatoAttivo}% saldato • {archivioOrdini.length} lotti in archivio
            </span>
          </div>
        </div>

        <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center text-xs shrink-0">
          <FontAwesomeIcon icon={aperto ? faChevronUp : faChevronDown} />
        </div>
      </button>

      {aperto && (
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-5 animate-in slide-in-from-top-1 duration-150">
          {/* 1. CONFRONTO LOTTI */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faBoxArchive} className="text-xs text-indigo-700" />
              <h5 className="text-xs font-black uppercase tracking-wider text-slate-700">
                Confronto Lotti & Incassi
              </h5>
            </div>
            <div className="space-y-2.5">
              {analisi.lotti.map((l) => {
                const percBarra = Math.min(100, Math.round((l.valoreTotale / analisi.maxValoreLotto) * 100));
                const percIncasso = l.valoreTotale > 0 ? Math.round((l.incassoSaldato / l.valoreTotale) * 100) : 0;
                return (
                  <div key={l.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-black truncate ${l.isCorrente ? 'text-[#002b80]' : 'text-slate-800'}`}>
                        {l.titolo}
                      </span>
                      <span className="font-black text-slate-900 tabular-nums shrink-0">
                        €{l.valoreTotale.toFixed(0)}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${l.isCorrente ? 'bg-[#002b80]' : 'bg-indigo-500'}`}
                        style={{ width: `${Math.max(4, percBarra)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span>{l.totaleCapi} capi</span>
                      <span className="text-emerald-700 font-bold">Saldato {percIncasso}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. TOP CAPI PIÙ RICHIESTI */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faShirt} className="text-xs text-[#002b80]" />
              <h5 className="text-xs font-black uppercase tracking-wider text-slate-700">
                Capi più Richiesti (Attivi)
              </h5>
            </div>
            {analisi.topProdotti.length === 0 ? (
              <p className="text-xs font-semibold text-slate-400 italic">Nessun dato disponibile.</p>
            ) : (
              <div className="space-y-2.5">
                {analisi.topProdotti.map((p) => {
                  const perc = Math.round((p.count / Math.max(1, analisi.totaleCapiAttivi)) * 100);
                  return (
                    <div key={p.nome} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-slate-800 truncate">{p.nome}</span>
                        <span className="font-black text-[#002b80] tabular-nums shrink-0">
                          {p.count} ({perc}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#002b80] rounded-full" style={{ width: `${Math.max(5, perc)}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. DISTRIBUZIONE TAGLIE */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faRuler} className="text-xs text-emerald-700" />
              <h5 className="text-xs font-black uppercase tracking-wider text-slate-700">
                Taglie più Ordinate
              </h5>
            </div>
            {analisi.topTaglie.length === 0 ? (
              <p className="text-xs font-semibold text-slate-400 italic">Nessun dato disponibile.</p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {analisi.topTaglie.map((t) => {
                  const perc = Math.round((t.count / Math.max(1, analisi.totaleCapiAttivi)) * 100);
                  return (
                    <div key={t.taglia} className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-slate-900 truncate">{t.taglia}</span>
                      <span className="text-[11px] font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg tabular-nums shrink-0">
                        {t.count} · {perc}%
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
