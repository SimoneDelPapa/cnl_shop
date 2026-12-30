import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHalved, faCookieBite, faXmark } from '@fortawesome/free-solid-svg-icons';
import { PRIVACY_VERSION, PRIVACY_LAST_UPDATED, TITOLARE_DATI } from '../utils/privacyConfig';

export default function ModalPrivacyPolicy({
  isOpen,
  initialTab = 'privacy',
  onClose
}) {
  const [tab, setTab] = useState(initialTab);
  const [prevInitialTab, setPrevInitialTab] = useState(initialTab);

  if (prevInitialTab !== initialTab) {
    setPrevInitialTab(initialTab);
    setTab(initialTab);
  }

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-80 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3.5 sm:p-5 animate-in fade-in duration-150 overflow-y-auto"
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
              <FontAwesomeIcon icon={tab === 'cookie' ? faCookieBite : faShieldHalved} />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#002b80] block">
                Versione {PRIVACY_VERSION} • Agg. {PRIVACY_LAST_UPDATED}
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                Privacy & Cookie Policy
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-xs transition-colors cursor-pointer shrink-0"
            aria-label="Chiudi informativa"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* SWITCH TAB */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200/80 mb-3 shrink-0">
          <button
            type="button"
            onClick={() => setTab('privacy')}
            className={`py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
              tab === 'privacy'
                ? 'bg-white text-[#002b80] shadow-2xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Informativa Privacy
          </button>
          <button
            type="button"
            onClick={() => setTab('cookie')}
            className={`py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
              tab === 'cookie'
                ? 'bg-white text-[#002b80] shadow-2xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Cookie Policy
          </button>
        </div>

        {/* CORPO SCORREVOLE */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3.5 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed custom-scrollbar">
          {tab === 'privacy' ? (
            <>
              <section className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  1. Titolare del trattamento
                </h4>
                <p>
                  <strong>{TITOLARE_DATI.nome}</strong><br />
                  Sede: {TITOLARE_DATI.sede}<br />
                  CF / P.IVA: {TITOLARE_DATI.cfPiva}<br />
                  Email: <strong>{TITOLARE_DATI.email}</strong>
                </p>
              </section>

              <section className="space-y-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  2. Dati raccolti
                </h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Account</strong>: nome, cognome, indirizzo email.</li>
                  <li><strong>Profili atleti</strong>: nome, cognome, disciplina e categoria.</li>
                  <li><strong>Ordini</strong>: articoli, taglie, personalizzazioni (nome/numero/colore), stato pagamento e consegna.</li>
                  <li><strong>Notifiche push</strong> (facoltative): token dispositivo, salvato solo se attivi le notifiche.</li>
                </ul>
              </section>

              <section className="space-y-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  3. Finalità e base giuridica (GDPR)
                </h4>
                <p>
                  I dati sono trattati esclusivamente per gestire gli ordini di abbigliamento e forniture sociali/tecniche dell'associazione e le relative comunicazioni di consegna o saldo (art. 6, par. 1, lett. b del Reg. UE 2016/679). Non vengono usati per marketing né ceduti a terzi per scopi commerciali.
                </p>
              </section>

              <section className="space-y-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  4. Profili di minori
                </h4>
                <p>
                  La registrazione dell'account è riservata a utenti maggiorenni. L'inserimento di profili riferiti ad atleti minorenni è effettuato dal genitore o da chi esercita la responsabilità genitoriale.
                </p>
              </section>

              <section className="space-y-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  5. Destinatari e servizi esterni
                </h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Google Firebase</strong> (autenticazione, database e hosting dell'app).</li>
                  <li><strong>Fornitore abbigliamento</strong>: riceve solo riepiloghi taglie ed eventuali stampe richieste (senza email degli utenti).</li>
                  <li><strong>PayPal</strong>: gestisce autonomamente i pagamenti sul proprio sito esterno.</li>
                </ul>
              </section>

              <section className="space-y-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  6. Conservazione e diritti
                </h4>
                <p>
                  I dati sono conservati per la durata del rapporto associativo/stagione sportiva e per gli obblighi contabili. Puoi in ogni momento accedere, modificare o eliminare il tuo account direttamente da <strong>Profilo → Elimina Account</strong> (in assenza di ordini non saldati), oppure scrivere a <strong>{TITOLARE_DATI.email}</strong>. Resta salvo il diritto di reclamo al Garante per la protezione dei dati personali.
                </p>
              </section>
            </>
          ) : (
            <>
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 text-xs font-bold leading-relaxed">
                CNL Shop utilizza <strong>esclusivamente cookie e strumenti di archiviazione tecnici</strong> strettamente necessari al funzionamento dell'app. Non vengono usati cookie di profilazione, pubblicitari o di tracciamento di terze parti.
              </div>

              <section className="space-y-1.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  Strumenti tecnici utilizzati
                </h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>Firebase Authentication (IndexedDB / LocalStorage)</strong>: mantiene attiva la sessione di accesso dell'utente autenticato.</li>
                  <li><strong>SessionStorage</strong> (<code>cnl_settore_richiesto</code>, <code>cnl_admin_tab</code>): ricorda il settore scelto (Pallanuoto/Nuoto) durante la navigazione.</li>
                  <li><strong>LocalStorage</strong> (<code>cnl_guida_vista_*</code>, <code>cnl_cookie_notice_ok</code>, <code>cnl_fcm_token</code>): memorizza la chiusura delle guide/avvisi e l'eventuale preferenza push.</li>
                  <li><strong>Service Worker (Cache)</strong>: salva i file statici dell'app per velocizzare il caricamento e mostrare la schermata offline.</li>
                </ul>
              </section>

              <section className="space-y-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
                  Gestione dal browser
                </h4>
                <p>
                  Trattandosi di soli strumenti tecnici necessari, secondo le Linee Guida del Garante Privacy non è richiesto consenso preventivo. Puoi comunque cancellarli in qualsiasi momento dalle impostazioni del tuo browser (questo comporterà la disconnessione dall'app).
                </p>
              </section>
            </>
          )}
        </div>

        {/* PIÈ DI PAGINA */}
        <div className="pt-3 mt-3 border-t border-slate-100 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full h-11 bg-[#002b80] hover:bg-[#002060] text-white font-black rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
}
