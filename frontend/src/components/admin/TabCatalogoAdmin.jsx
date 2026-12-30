import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faXmark,
  faCamera,
  faSignature,
  faHashtag,
  faPalette,
  faCheck,
  faStore,
  faPenToSquare,
  faEye,
  faEyeSlash,
  faTrashCan
} from '@fortawesome/free-solid-svg-icons';
import { getOpzioniScaleSettore, getTaglieByScalaId } from '../../utils/taglie';
import { ottimizzaImmagine } from '../../utils/cloudinary';

export default function TabCatalogoAdmin({
  nuovoProd,
  onSetNuovoProd,
  settoreUtente,
  isNuoto,
  anteprimaImmagine,
  onRimuoviFile,
  fileInputRef,
  onFileChange,
  fileImmagine,
  onCreaProdotto,
  uploadingImage,
  prodotti,
  setMostraAnteprimaCatalogo,
  onZoomFoto,
  setProdottoInModifica,
  onToggleVisibilitaProdotto,
  onEliminaProdotto
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-150">
      <div className="lg:col-span-1 bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3.5 flex items-center justify-between">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[#002b80] block">Aggiungi Capo</span>
            <h3 className="text-base font-black text-slate-900">Nuovo Articolo</h3>
          </div>
        </div>

        <div>
          <label className="text-xs font-black uppercase tracking-wider text-slate-600 mb-1.5 block">Nome</label>
          <input
            type="text"
            value={nuovoProd.nome}
            onChange={e => onSetNuovoProd({ ...nuovoProd, nome: e.target.value })}
            placeholder="Es. Zaino Sociale CNL"
            className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-[#002b80]"
          />
        </div>

        <div>
          <label className="text-xs font-black uppercase tracking-wider text-slate-600 mb-1.5 block">Prezzo (€)</label>
          <input
            type="number"
            step="1"
            value={nuovoProd.prezzo}
            onChange={e => onSetNuovoProd({ ...nuovoProd, prezzo: e.target.value })}
            placeholder="0"
            className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 text-base font-black tabular-nums text-[#002b80] focus:outline-none focus:border-[#002b80]"
          />
        </div>

        <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
              Tipologia Articolo & Taglie
            </label>
            <span className="text-[10px] font-black uppercase text-[#002b80] bg-blue-50 px-2 py-0.5 rounded">
              {isNuoto ? "Nuoto" : "Pallanuoto"}
            </span>
          </div>

          {(() => {
            const scaleSettore = getOpzioniScaleSettore(settoreUtente);
            const scalaCorrente = nuovoProd.scala_taglie_id || scaleSettore[0].id;

            return (
              <div>
                <select
                  value={scalaCorrente}
                  onChange={(e) => {
                    const sceltaId = e.target.value;
                    const lista = getTaglieByScalaId(sceltaId);
                    const isUnica = lista.length === 1 && lista[0] === "Taglia Unica";
                    onSetNuovoProd({
                      ...nuovoProd,
                      scala_taglie_id: sceltaId,
                      taglia_unica: isUnica,
                      taglie_disponibili: lista
                    });
                  }}
                  className="w-full h-11 bg-white border border-slate-200 hover:border-[#002b80] focus:border-[#002b80] rounded-xl px-3 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none transition-colors cursor-pointer"
                >
                  {scaleSettore.map(scala => (
                    <option key={scala.id} value={scala.id}>
                      {scala.label}
                    </option>
                  ))}
                </select>

                <p className="text-[11px] text-slate-400 font-semibold mt-1.5 px-0.5">
                  Taglie disponibili: <strong className="text-slate-700">{getTaglieByScalaId(scalaCorrente).join(', ')}</strong>
                </p>
              </div>
            );
          })()}
        </div>

        <div>
          <label className="text-xs font-black uppercase tracking-wider text-slate-600 mb-1.5 block">Immagine</label>
          {anteprimaImmagine ? (
            <div className="relative w-full h-36 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 p-2.5 flex items-center justify-center">
              <img src={anteprimaImmagine} alt="Anteprima" className="w-full h-full object-contain" />
              <button
                type="button"
                onClick={onRimuoviFile}
                className="absolute top-2.5 right-2.5 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full w-7 h-7 flex items-center justify-center text-xs cursor-pointer"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-32 rounded-2xl border border-dashed border-slate-300 hover:border-[#002b80] bg-slate-50 transition-colors flex flex-col items-center justify-center cursor-pointer p-2 text-slate-400 hover:text-[#002b80]"
            >
              <FontAwesomeIcon icon={faCamera} className="text-2xl mb-1.5" />
              <span className="text-xs sm:text-sm font-bold text-slate-700">Carica foto</span>
            </div>
          )}

          <input ref={fileInputRef} type="file" accept="image/*" onChange={onFileChange} className="hidden" />

          {!fileImmagine && (
            <input
              type="text"
              value={nuovoProd.immagine_url}
              onChange={e => onSetNuovoProd({ ...nuovoProd, immagine_url: e.target.value })}
              placeholder="Oppure incolla URL..."
              className="w-full mt-2.5 h-11 bg-slate-50 border border-slate-200 rounded-xl px-3.5 text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-[#002b80]"
            />
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
              Personalizzazioni Abilitate
            </label>
          </div>

          {isNuoto ? (
            <div
              onClick={() => onSetNuovoProd(prev => ({ ...prev, personalizzabile_nome: !prev.personalizzabile_nome }))}
              className={`w-full p-3.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer select-none active:scale-[0.99] ${
                nuovoProd.personalizzabile_nome
                  ? 'bg-blue-50/80 border-[#002b80] ring-1 ring-[#002b80]/20 shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black shrink-0 transition-colors ${
                  nuovoProd.personalizzabile_nome ? 'bg-[#002b80] text-white shadow-xs' : 'bg-slate-200 text-slate-500'
                }`}>
                  <FontAwesomeIcon icon={faSignature} />
                </div>
                <div>
                  <span className={`text-sm font-black block leading-tight ${
                    nuovoProd.personalizzabile_nome ? 'text-[#002b80]' : 'text-slate-800'
                  }`}>
                    Nome
                  </span>
                  <span className="text-xs font-semibold text-slate-400 block mt-0.5">
                    Maiuscolo
                  </span>
                </div>
              </div>

              <div className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out shrink-0 ${
                nuovoProd.personalizzabile_nome ? 'bg-[#002b80]' : 'bg-slate-300'
              }`}>
                <div className={`w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform duration-200 ease-in-out ${
                  nuovoProd.personalizzabile_nome ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'personalizzabile_nome', titolo: 'Nome', desc: 'Maiuscolo', icon: faSignature },
                { key: 'personalizzabile_numero', titolo: 'Numero', desc: '1-15', icon: faHashtag },
                { key: 'personalizzabile_colore', titolo: 'Colore', desc: 'Calotta', icon: faPalette }
              ].map(({ key, titolo, desc, icon }) => {
                const attivo = Boolean(nuovoProd[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSetNuovoProd({ ...nuovoProd, [key]: !attivo })}
                    className={`p-2.5 rounded-2xl border transition-all text-left flex flex-col justify-between gap-2.5 cursor-pointer select-none active:scale-[0.97] min-w-0 overflow-hidden ${
                      attivo
                        ? 'bg-blue-50/80 border-[#002b80] ring-1 ring-[#002b80]/20 shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 transition-colors ${
                        attivo ? 'bg-[#002b80] text-white' : 'bg-slate-200 text-slate-500'
                      }`}>
                        <FontAwesomeIcon icon={icon} />
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[8px] shrink-0 transition-colors ${
                        attivo ? 'bg-[#002b80] border-[#002b80] text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {attivo && <FontAwesomeIcon icon={faCheck} />}
                      </div>
                    </div>
                    <div className="min-w-0 w-full">
                      <span className={`text-xs font-black block leading-tight truncate ${attivo ? 'text-[#002b80]' : 'text-slate-800'}`}>
                        {titolo}
                      </span>
                      <span className="text-[9px] font-semibold text-slate-400 block mt-0.5 truncate">
                        {desc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          onClick={onCreaProdotto}
          disabled={uploadingImage}
          className="w-full h-12 bg-[#002b80] hover:bg-[#002060] text-white font-black rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xs disabled:opacity-50 mt-2 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{uploadingImage ? "Caricamento..." : "Pubblica Articolo"}</span>
        </button>
      </div>

      <div className="lg:col-span-2 bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400">Catalogo Staff</span>
            <span className="text-xs sm:text-sm font-black text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg">
              {prodotti.length} capi inseriti
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMostraAnteprimaCatalogo(true)}
            className="h-10 px-4 text-xs sm:text-sm font-black bg-[#002b80] hover:bg-[#002060] text-white rounded-xl flex items-center justify-center gap-2 transition-all shadow-2xs cursor-pointer"
          >
            <FontAwesomeIcon icon={faStore} className="text-xs" />
            <span>Anteprima Negozio</span>
          </button>
        </div>

        {prodotti.length === 0 ? (
          <div className="p-16 text-center bg-slate-50 rounded-2xl">
            <p className="text-sm text-slate-400 font-bold">Nessun capo inserito finora nel catalogo.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {prodotti.map(p => {
              const visibile = p.attivo !== false;
              return (
                <div
                  key={`cat-prod-${p.id}`}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 border p-4 rounded-2xl transition-colors ${
                    visibile ? 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-50' : 'bg-amber-50/40 border-amber-200'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {p.immagine_url ? (
                      <div
                        onClick={() => onZoomFoto && onZoomFoto(p.immagine_url, p.nome)}
                        className="w-14 h-14 rounded-2xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center p-1 shrink-0 cursor-zoom-in shadow-2xs"
                        title="Ingrandisci"
                      >
                        <img src={ottimizzaImmagine(p.immagine_url, 200)} alt="" loading="lazy" decoding="async" className="w-full h-full object-contain" />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-300 text-xs font-black shrink-0">N/D</div>
                    )}
                    <div className="truncate">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-black text-slate-900 text-sm sm:text-base leading-tight truncate">{p.nome}</h4>
                        {p.taglia_unica ? (
                          <span className="text-xs font-black uppercase px-2 py-0.5 bg-blue-50 text-[#002b80] border border-blue-200 rounded-md">
                            Unica
                          </span>
                        ) : (
                          <span className="text-xs font-black uppercase px-2 py-0.5 bg-slate-100 text-slate-700 border border-slate-200 rounded-md">
                            {Array.isArray(p.taglie_disponibili) && p.taglie_disponibili.length > 0
                              ? `${p.taglie_disponibili[0]} — ${p.taglie_disponibili[p.taglie_disponibili.length - 1]}`
                              : "Standard"}
                          </span>
                        )}
                        {!visibile && (
                          <span className="text-xs font-black uppercase px-2 py-0.5 bg-amber-100 text-amber-800 border border-amber-200 rounded-md">
                            Nascosto
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2.5 mt-1">
                        <span className="text-[#002b80] font-black text-base tabular-nums">€{Number(p.prezzo || 0).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => setProdottoInModifica({
                        ...p,
                        scala_taglie_id: p.scala_taglie_id || (p.taglia_unica ? (isNuoto ? "nuoto_zaino" : "pn_zaino") : (isNuoto ? "nuoto_shorts" : "pn_shorts"))
                      })}
                      className="h-9 w-9 sm:w-auto sm:px-3 text-xs sm:text-sm font-bold text-[#002b80] hover:bg-blue-50 border border-blue-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                      title="Modifica articolo"
                    >
                      <FontAwesomeIcon icon={faPenToSquare} />
                      <span className="hidden sm:inline">Modifica</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleVisibilitaProdotto(p.id, !visibile)}
                      className={`h-9 w-9 sm:w-auto sm:px-3 text-xs sm:text-sm font-bold border rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0 ${
                        visibile
                          ? 'text-slate-600 hover:bg-slate-200/60 border-slate-200'
                          : 'text-amber-800 bg-amber-100/70 hover:bg-amber-200/70 border-amber-300'
                      }`}
                      title={visibile ? "Nascondi articolo" : "Mostra articolo"}
                    >
                      <FontAwesomeIcon icon={visibile ? faEyeSlash : faEye} />
                      <span className="hidden sm:inline">{visibile ? "Nascondi" : "Mostra"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onEliminaProdotto(p.id)}
                      className="h-9 px-3 text-xs sm:text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs shrink-0"
                      title="Elimina articolo"
                    >
                      <FontAwesomeIcon icon={faTrashCan} className="text-xs sm:text-sm" />
                      <span className="hidden sm:inline font-bold">Elimina</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
