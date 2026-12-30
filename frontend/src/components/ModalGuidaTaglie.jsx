import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRuler, faXmark, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { getOpzioniScaleSettore } from '../utils/taglie';

const TABELLA_COSTUMI = [
  { taglia: '34 (Jr)', eta: '6–7 anni', altezza: '116–124 cm', torace: '58–62 cm', vita: '53–56 cm', fianchi: '62–66 cm' },
  { taglia: '36 (Jr)', eta: '8–9 anni', altezza: '125–134 cm', torace: '62–67 cm', vita: '56–60 cm', fianchi: '66–72 cm' },
  { taglia: '38 (Jr/S)', eta: '10–11 anni', altezza: '135–146 cm', torace: '68–73 cm', vita: '60–64 cm', fianchi: '73–79 cm' },
  { taglia: '40', eta: '12–13 anni / XS', altezza: '147–156 cm', torace: '74–80 cm', vita: '64–68 cm', fianchi: '80–86 cm' },
  { taglia: '42', eta: 'S', altezza: '157–165 cm', torace: '81–86 cm', vita: '68–73 cm', fianchi: '87–92 cm' },
  { taglia: '44', eta: 'M', altezza: '166–173 cm', torace: '87–92 cm', vita: '74–79 cm', fianchi: '93–98 cm' },
  { taglia: '46', eta: 'M/L', altezza: '174–179 cm', torace: '93–98 cm', vita: '80–85 cm', fianchi: '99–104 cm' },
  { taglia: '48', eta: 'L', altezza: '180–185 cm', torace: '99–104 cm', vita: '86–91 cm', fianchi: '105–110 cm' },
  { taglia: '50', eta: 'XL', altezza: '185–190 cm', torace: '105–110 cm', vita: '92–97 cm', fianchi: '111–116 cm' },
  { taglia: '52–56', eta: '2XL / 3XL', altezza: '190+ cm', torace: '111–122 cm', vita: '98–110 cm', fianchi: '117–126 cm' }
];

const TABELLA_ABBIGLIAMENTO = [
  { taglia: 'Junior XS–S (4XS–3XS)', eta: '6–8 anni', altezza: '116–130 cm', torace: '60–68 cm', vita: '55–60 cm' },
  { taglia: 'Junior M–L (2XS)', eta: '9–11 anni', altezza: '131–146 cm', torace: '69–76 cm', vita: '61–66 cm' },
  { taglia: 'Junior XL', eta: '12–13 anni', altezza: '147–158 cm', torace: '77–83 cm', vita: '67–72 cm' },
  { taglia: 'XS', eta: 'Senior', altezza: '158–166 cm', torace: '84–89 cm', vita: '72–77 cm' },
  { taglia: 'S', eta: 'Senior', altezza: '166–173 cm', torace: '90–95 cm', vita: '78–83 cm' },
  { taglia: 'M', eta: 'Senior', altezza: '173–180 cm', torace: '96–101 cm', vita: '84–89 cm' },
  { taglia: 'L', eta: 'Senior', altezza: '180–186 cm', torace: '102–108 cm', vita: '90–96 cm' },
  { taglia: 'XL', eta: 'Senior', altezza: '186–192 cm', torace: '109–115 cm', vita: '97–103 cm' },
  { taglia: '2XL–3XL', eta: 'Senior', altezza: '192+ cm', torace: '116–128 cm', vita: '104–116 cm' }
];

export default function ModalGuidaTaglie({
  isOpen,
  onClose,
  settoreUtente = 'pallanuoto',
  scalaEvidenziataId = null
}) {
  const [tabAttiva, setTabAttiva] = useState('misure');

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
        className="relative w-full max-w-2xl bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[90dvh] flex flex-col my-auto animate-in zoom-in-95 duration-150"
        onClick={e => e.stopPropagation()}
      >
        {/* TESTATA */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#002b80] flex items-center justify-center text-base shrink-0">
              <FontAwesomeIcon icon={faRuler} />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#002b80] block">
                {settoreUtente === 'nuoto' ? 'Settore Nuoto' : 'Settore Pallanuoto'}
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                Guida alle Taglie & Misure (cm)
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

        {/* SWITCH TAB */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200/80 mb-3 shrink-0">
          <button
            type="button"
            onClick={() => setTabAttiva('misure')}
            className={`py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
              tabAttiva === 'misure'
                ? 'bg-white text-[#002b80] shadow-2xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Tabella Misure (cm)
          </button>
          <button
            type="button"
            onClick={() => setTabAttiva('scale')}
            className={`py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
              tabAttiva === 'scale'
                ? 'bg-white text-[#002b80] shadow-2xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Scale per Articolo
          </button>
        </div>

        {/* CORPO SCORREVOLE */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4 custom-scrollbar">
          <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-2xl flex items-start gap-2.5 text-xs font-semibold text-[#002b80] leading-relaxed">
            <FontAwesomeIcon icon={faCircleInfo} className="mt-0.5 shrink-0" />
            <span>
              Le misure sono indicative per abbigliamento e costumi tecnici da piscina. I costumi da pallanuoto e nuoto vestono aderenti: se sei a cavallo tra due taglie, scegli quella superiore per maggiore comfort o l'inferiore per vestibilità da gara.
            </span>
          </div>

          {tabAttiva === 'misure' ? (
            <>
              {/* TABELLA COSTUMI */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-700">
                  Costumi Tecnici (Taglie Italiane 34 — 56)
                </h4>
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-wider">
                        <th className="py-2 px-2.5">Taglia</th>
                        <th className="py-2 px-2.5">Rif. / Età</th>
                        <th className="py-2 px-2.5">Altezza</th>
                        <th className="py-2 px-2.5">Torace</th>
                        <th className="py-2 px-2.5">Vita</th>
                        <th className="py-2 px-2.5">Fianchi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {TABELLA_COSTUMI.map((row, idx) => (
                        <tr key={row.taglia} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                          <td className="py-2 px-2.5 font-black text-[#002b80] whitespace-nowrap">{row.taglia}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-600 whitespace-nowrap">{row.eta}</td>
                          <td className="py-2 px-2.5 font-bold text-slate-800 whitespace-nowrap">{row.altezza}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-700 whitespace-nowrap">{row.torace}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-700 whitespace-nowrap">{row.vita}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-700 whitespace-nowrap">{row.fianchi}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* TABELLA T-SHIRT & SHORTS */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-700">
                  T-Shirt & Shorts Unisex (Junior & Senior)
                </h4>
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-wider">
                        <th className="py-2 px-2.5">Taglia</th>
                        <th className="py-2 px-2.5">Linea</th>
                        <th className="py-2 px-2.5">Altezza</th>
                        <th className="py-2 px-2.5">Torace</th>
                        <th className="py-2 px-2.5">Vita</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {TABELLA_ABBIGLIAMENTO.map((row, idx) => (
                        <tr key={row.taglia} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                          <td className="py-2 px-2.5 font-black text-[#002b80] whitespace-nowrap">{row.taglia}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-600 whitespace-nowrap">{row.eta}</td>
                          <td className="py-2 px-2.5 font-bold text-slate-800 whitespace-nowrap">{row.altezza}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-700 whitespace-nowrap">{row.torace}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-700 whitespace-nowrap">{row.vita}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            scaleSettore.map((scala) => {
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
            })
          )}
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
