import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faMagnifyingGlass,
  faXmark,
  faChevronUp,
  faChevronDown,
  faUserPlus,
  faCartPlus,
  faPenToSquare,
  faTrashCan,
  faCartShopping,
  faShirt
} from '@fortawesome/free-solid-svg-icons';
import { ottimizzaImmagine } from '../../utils/cloudinary';

export default function TabUtentiAdmin({
  settoreUtente,
  accountFiltrati,
  ricercaUtentiTab,
  setRicercaUtentiTab,
  accountEspansi,
  toggleEspandiAccount,
  categorieSettore,
  setProfiloInCreazione,
  setAccountPerOrdine,
  separaNomeCognome,
  setAccountInModifica,
  handleRichiestaEliminaAccount,
  setProfiloInModifica,
  handleRichiestaEliminaProfilo,
  onZoomFoto,
  setCapoCarrelloInModifica,
  chiediConferma,
  onRimuoviCapoCarrelloUtente
}) {
  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center text-xl shadow-2xs shrink-0">
            <FontAwesomeIcon icon={faUsers} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
              Gestione Utenti & Profili
            </h3>
            <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">
              Visualizza tutti gli account con profili registrati in {settoreUtente.toUpperCase()} ({accountFiltrati.length}) e i carrelli attivi
            </p>
          </div>
        </div>

        <div className="relative flex-1 md:w-80">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" />
          <input
            type="text"
            value={ricercaUtentiTab}
            onChange={e => setRicercaUtentiTab(e.target.value)}
            placeholder="Cerca per email, nominativo o atleta..."
            className="h-11 w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-9 text-xs sm:text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002b80] transition-all"
          />
          {ricercaUtentiTab && (
            <button
              type="button"
              onClick={() => setRicercaUtentiTab('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs cursor-pointer"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          )}
        </div>
      </div>

      {accountFiltrati.length === 0 ? (
        <div className="p-16 text-center bg-white border border-slate-200/80 rounded-3xl shadow-xs">
          <p className="text-sm font-bold text-slate-400 italic">
            Nessun account con profili in {settoreUtente.toUpperCase()} trovato per i criteri di ricerca impostati.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {accountFiltrati.map(account => {
            const isAperto = accountEspansi.has(account.id);

            return (
              <div
                key={account.id}
                className={`bg-white border rounded-3xl transition-all overflow-hidden ${
                  isAperto
                    ? 'border-slate-300 shadow-sm'
                    : 'border-slate-200/90 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div
                  onClick={() => toggleEspandiAccount(account.id)}
                  className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none transition-colors ${
                    isAperto ? 'bg-slate-50/80 border-b border-slate-200/80' : 'hover:bg-slate-50/40'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-black shrink-0 transition-colors ${
                      isAperto ? 'bg-[#002b80] text-white shadow-2xs' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <FontAwesomeIcon icon={isAperto ? faChevronUp : faChevronDown} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-base sm:text-lg font-black text-slate-900 leading-snug break-words">
                          {account.nomeCompleto}
                        </h4>
                        <span className="text-xs font-semibold text-slate-400 break-all">
                          ({account.email})
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 block mt-0.5">
                        {account.profili.length} {account.profili.length === 1 ? 'profilo' : 'profili'} • Carrello: {account.carrello.length} {account.carrello.length === 1 ? 'capo' : 'capi'}
                      </span>
                    </div>
                  </div>

                  <div
                    onClick={e => e.stopPropagation()}
                    className="flex items-center gap-2 shrink-0 self-end sm:self-auto"
                  >
                    <button
                      type="button"
                      onClick={() => setProfiloInCreazione({
                        utenteId: account.id,
                        nome: '',
                        cognome: '',
                        categoria: categorieSettore[0] || 'Extra'
                      })}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center text-sm transition-all shadow-2xs active:scale-[0.98] cursor-pointer"
                      title="Aggiungi nuovo profilo atleta a questo account"
                    >
                      <FontAwesomeIcon icon={faUserPlus} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setAccountPerOrdine(account)}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center justify-center text-sm transition-all shadow-2xs active:scale-[0.98] cursor-pointer"
                      title="Crea ordine per questo account"
                    >
                      <FontAwesomeIcon icon={faCartPlus} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const { nome, cognome } = separaNomeCognome(account.nome, account.cognome, account.nomeCompleto);
                        setAccountInModifica({
                          id: account.id,
                          nome,
                          cognome,
                          email: account.email
                        });
                      }}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#002b80] border border-blue-200 flex items-center justify-center text-sm transition-all shadow-2xs active:scale-[0.98] cursor-pointer"
                      title="Modifica nominativo account"
                    >
                      <FontAwesomeIcon icon={faPenToSquare} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRichiestaEliminaAccount(account)}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 flex items-center justify-center text-sm transition-all shadow-2xs active:scale-[0.98] cursor-pointer"
                      title="Elimina definitivamente l'account"
                    >
                      <FontAwesomeIcon icon={faTrashCan} />
                    </button>
                  </div>
                </div>

                {isAperto && (
                  <div className="p-4 sm:p-6 space-y-5 bg-white animate-in slide-in-from-top-1 duration-150">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-2.5">
                        Profili Registrati ({account.profili.length})
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {account.profili.map((prof, pIdx) => (
                          <div
                            key={`acc-prof-${pIdx}`}
                            className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 flex items-center justify-between gap-2.5 hover:border-slate-300 transition-all"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="text-xs sm:text-sm font-black text-slate-900 leading-snug break-words block">
                                {prof.nomeCompleto}
                              </span>
                              <span className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-md inline-block mt-1">
                                {prof.categoria}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  const { nome, cognome } = separaNomeCognome(prof.nome, prof.cognome, prof.nomeCompleto);
                                  setProfiloInModifica({
                                    utenteId: account.id,
                                    nomeVecchio: prof.nomeCompleto,
                                    nome,
                                    cognome,
                                    categoria: prof.categoria
                                  });
                                }}
                                className="w-8 h-8 rounded-xl bg-white hover:bg-slate-100 text-[#002b80] border border-slate-200 flex items-center justify-center text-xs transition-colors cursor-pointer shadow-2xs"
                                title="Modifica dati del profilo"
                              >
                                <FontAwesomeIcon icon={faPenToSquare} />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleRichiestaEliminaProfilo(account.id, prof, account.email)}
                                className="w-8 h-8 rounded-xl bg-white hover:bg-red-50 text-red-600 border border-slate-200 hover:border-red-200 flex items-center justify-center text-xs transition-colors cursor-pointer shadow-2xs"
                                title="Elimina questo profilo"
                              >
                                <FontAwesomeIcon icon={faTrashCan} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2 flex-wrap mb-2.5">
                        <div className="flex items-center gap-2">
                          <FontAwesomeIcon icon={faCartShopping} className="text-xs text-[#002b80]" />
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-700">
                            Carrello Attivo ({account.carrello.length} {account.carrello.length === 1 ? 'capo' : 'capi'})
                          </span>
                        </div>
                        {account.carrello.length > 0 && (
                          <span className="text-xs font-black text-[#002b80] tabular-nums">
                            Totale: €{account.totaleCarrello.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {account.carrello.length === 0 ? (
                        <p className="text-xs text-slate-400 italic">Il carrello di questo utente è vuoto.</p>
                      ) : (
                        <div className="space-y-2.5">
                          {account.carrello.map((capo, cIdx) => {
                            const etichettaTaglia = capo.taglia && String(capo.taglia).startsWith("Junior ")
                              ? `JUNIOR ${String(capo.taglia).replace("Junior ", "")}`
                              : (capo.taglia || "Taglia Unica");

                            return (
                              <div
                                key={`cart-item-${account.id}-${cIdx}`}
                                className="p-3.5 sm:p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-300 transition-colors"
                              >
                                <div className="flex items-start gap-3 min-w-0 flex-1">
                                  {capo.immagine_url ? (
                                    <div
                                      onClick={() => onZoomFoto && onZoomFoto(capo.immagine_url, capo.nomeProdotto)}
                                      className="w-12 h-12 rounded-xl bg-white border border-slate-200 p-0.5 flex items-center justify-center shrink-0 cursor-zoom-in"
                                      title="Ingrandisci foto"
                                    >
                                      <img src={ottimizzaImmagine(capo.immagine_url, 200)} alt="" loading="lazy" decoding="async" className="w-full h-full object-contain" />
                                    </div>
                                  ) : (
                                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-300 flex items-center justify-center shrink-0 text-sm">
                                      <FontAwesomeIcon icon={faShirt} />
                                    </div>
                                  )}

                                  <div className="min-w-0 flex-1 space-y-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="text-xs sm:text-sm font-black text-slate-900 leading-snug break-words">
                                        {capo.nomeProdotto}
                                      </span>
                                      <span className="text-[10px] font-black uppercase text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded-md whitespace-nowrap">
                                        Taglia: {etichettaTaglia}
                                      </span>
                                    </div>

                                    <p className="text-xs font-semibold text-slate-500 leading-snug break-words">
                                      Intestato a: <strong className="text-slate-800 font-bold">{capo.atleta || 'Profilo'}</strong>
                                    </p>

                                    {(capo.nomePersonalizzato || capo.numeroPersonalizzato || capo.colorePersonalizzato) && (
                                      <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                                        {capo.nomePersonalizzato && (
                                          <span className="text-[10px] font-black text-[#002b80] bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                                            "{capo.nomePersonalizzato}"
                                          </span>
                                        )}
                                        {capo.numeroPersonalizzato && (
                                          <span className="text-[10px] font-black text-[#002b80] bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                                            N° {capo.numeroPersonalizzato}
                                          </span>
                                        )}
                                        {capo.colorePersonalizzato && (
                                          <span className="text-[10px] font-black text-[#002b80] bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                                            {capo.colorePersonalizzato}
                                          </span>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-2.5 pt-2.5 sm:pt-0 border-t sm:border-t-0 border-slate-200/70 shrink-0">
                                  <span className="text-sm font-black text-[#002b80] tabular-nums">
                                    €{Number(capo.prezzo || 0).toFixed(2)}
                                  </span>

                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setCapoCarrelloInModifica({ ...capo, utenteIdPadre: account.id })}
                                      className="w-8 h-8 rounded-xl bg-white hover:bg-blue-50 text-[#002b80] border border-blue-200 flex items-center justify-center text-xs transition-all shadow-2xs active:scale-95 cursor-pointer"
                                      title="Modifica articolo nel carrello"
                                    >
                                      <FontAwesomeIcon icon={faPenToSquare} />
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (chiediConferma) {
                                          chiediConferma(
                                            "Rimuovi dal Carrello",
                                            `Confermi la rimozione dell'articolo "${capo.nomeProdotto}" (${capo.atleta || 'Profilo'}) dal carrello di ${account.nomeCompleto}?`,
                                            () => onRimuoviCapoCarrelloUtente && onRimuoviCapoCarrelloUtente(account.id, capo.idUnivoco),
                                            "Rimuovi Capo"
                                          );
                                        }
                                      }}
                                      className="w-8 h-8 rounded-xl bg-white hover:bg-red-50 text-red-600 border border-red-200 flex items-center justify-center text-xs transition-all shadow-2xs active:scale-95 cursor-pointer"
                                      title="Rimuovi dal carrello"
                                    >
                                      <FontAwesomeIcon icon={faTrashCan} />
                                    </button>
                                  </div>
                                </div>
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
          })}
        </div>
      )}
    </div>
  );
}
