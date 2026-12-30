import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLayerGroup,
  faMagnifyingGlass,
  faXmark,
  faChevronUp,
  faChevronDown,
  faShirt,
  faLock,
  faCircleCheck
} from '@fortawesome/free-solid-svg-icons';
import { ottimizzaImmagine } from '../../utils/cloudinary';

export default function TabCategorieAdmin({
  ricercaCategorie,
  setRicercaCategorie,
  datiCategorie,
  tutteCategorieEspanse,
  toggleTutteCategorie,
  categorieEspanse,
  toggleCategoriaEspansa,
  profiliCategoriaEspansi,
  toggleProfiloCategoria,
  formattaDataOraConsegna,
  onZoomFoto,
  isNuoto,
  onToggleCompletatoArticolo
}) {
  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#002b80] flex items-center justify-center text-xl shadow-2xs shrink-0">
            <FontAwesomeIcon icon={faLayerGroup} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
              Riepilogo Categorie & Consegna Capi
            </h3>
            <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">
              Apri la categoria per vedere i profili e contrassegnare le consegne
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" />
            <input
              type="text"
              value={ricercaCategorie}
              onChange={e => setRicercaCategorie(e.target.value)}
              placeholder="Filtra categoria o atleta..."
              className="h-11 w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-9 text-xs sm:text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002b80] transition-all"
            />
            {ricercaCategorie && (
              <button
                type="button"
                onClick={() => setRicercaCategorie('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs cursor-pointer"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            )}
          </div>

          {datiCategorie.length > 0 && (
            <button
              type="button"
              onClick={toggleTutteCategorie}
              className="h-11 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {tutteCategorieEspanse ? "Comprimi Categorie" : "Espandi Categorie"}
            </button>
          )}
        </div>
      </div>

      {datiCategorie.length === 0 ? (
        <div className="p-16 text-center bg-white border border-slate-200/80 rounded-3xl shadow-xs">
          <p className="text-sm font-bold text-slate-400 italic">
            {ricercaCategorie ? "Nessun risultato corrispondente al filtro inserito." : "Nessun capo ordinato registrato per le categorie attive."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {datiCategorie.map(({ categoria, profili, totaleCapi, totaleConsegnati, totaleProntiRitiro }) => {
            const isCatAperta = categorieEspanse.has(categoria) || Boolean(ricercaCategorie);
            const haProntiCategoria = totaleProntiRitiro > 0;

            return (
              <div
                key={`cat-${categoria}`}
                className={`bg-white border rounded-3xl overflow-hidden transition-all ${
                  isCatAperta
                    ? 'border-slate-300 shadow-sm'
                    : 'border-slate-200/90 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div
                  onClick={() => toggleCategoriaEspansa(categoria)}
                  className={`p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer select-none transition-colors ${
                    isCatAperta ? 'bg-slate-50/80 border-b border-slate-200/80' : 'hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black shrink-0 transition-colors ${
                      isCatAperta ? 'bg-[#002b80] text-white shadow-2xs' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <FontAwesomeIcon icon={isCatAperta ? faChevronUp : faChevronDown} />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          haProntiCategoria ? 'bg-amber-500 animate-pulse ring-4 ring-amber-500/20' : 'bg-[#002b80]'
                        }`}
                        title={haProntiCategoria ? `${totaleProntiRitiro} capi pronti per il ritiro` : undefined}
                      ></span>
                      <h4 className="text-base sm:text-lg font-black text-slate-900 truncate">{categoria}</h4>
                      <span className="text-xs font-bold text-slate-400">
                        ({profili.length} {profili.length === 1 ? 'profilo' : 'profili'})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-black text-slate-700 bg-white border border-slate-200 px-3 py-1 rounded-xl shadow-2xs">
                      Consegnati: <strong className="text-emerald-700">{totaleConsegnati}</strong> / {totaleCapi}
                    </span>
                  </div>
                </div>

                {isCatAperta && (
                  <div className="p-4 sm:p-6 space-y-3 bg-white animate-in slide-in-from-top-1 duration-150">
                    {profili.map((profilo, pIdx) => {
                      const chiaveProfilo = `${categoria}_${profilo.nomeCompleto}_${profilo.email}`;
                      const isProfAperto = profiliCategoriaEspansi.has(chiaveProfilo) || Boolean(ricercaCategorie);
                      const capiConsegnatiProfilo = profilo.articoli.filter(a => a.completato).length;
                      const tuttiConsegnati = capiConsegnatiProfilo === profilo.articoli.length && profilo.articoli.length > 0;
                      const prontiRitiroProfilo = profilo.articoli.filter(
                        a => !a.completato && a.statoOrdine === 'Pronto per il ritiro'
                      ).length;
                      const haProntiProfilo = prontiRitiroProfilo > 0;

                      return (
                        <div
                          key={`prof-${categoria}-${pIdx}`}
                          className={`border rounded-2xl overflow-hidden transition-all ${
                            isProfAperto
                              ? 'bg-slate-50/70 border-slate-300 shadow-2xs'
                              : 'bg-white hover:bg-slate-50/40 border-slate-200'
                          }`}
                        >
                          <div
                            onClick={() => toggleProfiloCategoria(chiaveProfilo)}
                            className="p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer select-none transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs shrink-0 transition-colors ${
                                isProfAperto ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-500'
                              }`}>
                                <FontAwesomeIcon icon={isProfAperto ? faChevronUp : faChevronDown} />
                              </div>

                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  {haProntiProfilo && (
                                    <span
                                      className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse ring-4 ring-amber-500/20 shrink-0"
                                      title={`${prontiRitiroProfilo} ${prontiRitiroProfilo === 1 ? 'capo pronto' : 'capi pronti'} per il ritiro`}
                                    ></span>
                                  )}
                                  <h5 className="text-sm sm:text-base font-black text-slate-900 leading-tight truncate">
                                    {profilo.nomeCompleto}
                                  </h5>
                                </div>
                                <span className="text-[11px] text-slate-400 font-semibold truncate block mt-0.5">
                                  Acquirente: {profilo.acquirente}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className={`text-xs font-black px-2.5 py-0.5 rounded-lg border ${
                                tuttiConsegnati
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                  : 'bg-white text-slate-600 border-slate-200'
                              }`}>
                                {capiConsegnatiProfilo}/{profilo.articoli.length} capi
                              </span>
                            </div>
                          </div>

                          {isProfAperto && (
                            <div className="p-3 sm:p-4 pt-0 space-y-2.5 border-t border-slate-200/60 mt-1 animate-in slide-in-from-top-1 duration-150">
                              {profilo.articoli.map((art, aIdx) => {
                                const isConsegnato = Boolean(art.completato);
                                const statoReale = art.statoOrdine || "In attesa";
                                const isSaldato = Boolean(art.pagato);
                                const puoConsegnare = isConsegnato || (statoReale === "Pronto per il ritiro" && isSaldato);
                                const dataOraConsegna = formattaDataOraConsegna(art.consegnato_il || art.aggiornato_il);

                                return (
                                  <div
                                    key={`cat-art-${aIdx}`}
                                    className="bg-white border border-slate-200/80 rounded-2xl p-3 sm:p-4 shadow-2xs hover:border-slate-300 transition-all flex flex-col gap-3"
                                  >
                                    <div className="flex items-start gap-3 min-w-0">
                                      {art.immagine_url ? (
                                        <div
                                          onClick={() => onZoomFoto && onZoomFoto(art.immagine_url, art.nomeProdotto)}
                                          className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 p-0.5 flex items-center justify-center shrink-0 cursor-zoom-in shadow-2xs"
                                          title="Zoom"
                                        >
                                          <img src={ottimizzaImmagine(art.immagine_url, 200)} alt="" loading="lazy" decoding="async" className="w-full h-full object-contain" />
                                        </div>
                                      ) : (
                                        <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-400 flex items-center justify-center shrink-0 text-sm">
                                          <FontAwesomeIcon icon={faShirt} />
                                        </div>
                                      )}

                                      <div className="min-w-0 flex-1 space-y-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <span className="font-black text-slate-900 text-sm leading-tight">{art.nomeProdotto}</span>
                                          <span className="text-[10px] font-black uppercase text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                                            Taglia: {art.taglia}
                                          </span>
                                        </div>

                                        {(art.nomePersonalizzato || art.numeroPersonalizzato || art.colorePersonalizzato) && (
                                          <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                                            {art.nomePersonalizzato && (
                                              <span className="text-[10px] font-black text-[#002b80] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                                                "{art.nomePersonalizzato}"
                                              </span>
                                            )}
                                            {art.numeroPersonalizzato && (
                                              <span className="text-[10px] font-black text-[#002b80] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                                                N° {art.numeroPersonalizzato}
                                              </span>
                                            )}
                                            {!isNuoto && art.colorePersonalizzato && (art.nomeProdotto || '').toLowerCase().includes('calotta') && (
                                              <span className="text-[10px] font-black text-[#002b80] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                                                {art.colorePersonalizzato}
                                              </span>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    <div className="pt-2 border-t border-slate-100/90 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                                      <div className="flex items-center gap-2 w-full sm:w-auto">
                                        <span className={`flex-1 sm:flex-none justify-center h-8 px-2.5 text-[11px] font-black uppercase rounded-xl border flex items-center gap-1.5 whitespace-nowrap ${
                                          statoReale === 'Completato'
                                            ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                                            : statoReale === 'Pronto per il ritiro'
                                            ? 'bg-amber-50 text-amber-900 border-amber-300'
                                            : statoReale === 'In lavorazione'
                                            ? 'bg-blue-50 text-[#002b80] border-blue-300'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                        }`}>
                                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                            statoReale === 'Completato' ? 'bg-emerald-600' :
                                            statoReale === 'Pronto per il ritiro' ? 'bg-amber-500' :
                                            statoReale === 'In lavorazione' ? 'bg-[#002b80] animate-pulse' : 'bg-slate-400'
                                          }`}></span>
                                          <span className="truncate">{statoReale}</span>
                                        </span>

                                        <span className={`flex-1 sm:flex-none justify-center h-8 px-2.5 text-[11px] font-black rounded-xl border flex items-center whitespace-nowrap ${
                                          isSaldato
                                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                            : 'bg-amber-50 text-amber-900 border-amber-200'
                                        }`}>
                                          <span className="truncate">{isSaldato ? 'Saldato' : 'Non saldato'}</span>
                                        </span>
                                      </div>

                                      <div className="flex flex-col items-stretch sm:items-end gap-1 w-full sm:w-auto shrink-0">
                                        <button
                                          type="button"
                                          disabled={!puoConsegnare}
                                          onClick={() => onToggleCompletatoArticolo(art.idOrdine, art.idUnivoco)}
                                          className={`w-full sm:w-auto h-9 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all whitespace-nowrap select-none ${
                                            isConsegnato
                                              ? 'bg-emerald-600 text-white shadow-2xs hover:bg-emerald-700 active:scale-[0.99] cursor-pointer'
                                              : puoConsegnare
                                              ? 'bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 shadow-2xs active:scale-[0.99] cursor-pointer'
                                              : 'bg-slate-100 text-slate-400 border border-slate-200 opacity-60 cursor-not-allowed'
                                          }`}
                                          title={
                                            isConsegnato
                                              ? "Clicca per annullare la consegna e ripristinare 'Pronto per il ritiro'"
                                              : !isSaldato
                                              ? "Non consegnabile: l'articolo deve prima essere contrassegnato come saldato"
                                              : statoReale !== "Pronto per il ritiro"
                                              ? "Non consegnabile: l'articolo deve trovarsi nello stato 'Pronto per il ritiro'"
                                              : "Conferma consegna a bordo vasca"
                                          }
                                        >
                                          <FontAwesomeIcon icon={!puoConsegnare ? faLock : faCircleCheck} className="text-xs shrink-0" />
                                          <span>{isConsegnato ? "Consegnato" : "Consegna"}</span>
                                        </button>

                                        {isConsegnato && dataOraConsegna && (
                                          <span className="text-[10px] font-bold text-emerald-800/90 tabular-nums text-center sm:text-right leading-tight">
                                            Consegnato: {dataOraConsegna}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
