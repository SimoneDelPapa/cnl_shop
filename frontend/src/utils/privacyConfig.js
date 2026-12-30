export const PRIVACY_VERSION = '1.0';
export const PRIVACY_LAST_UPDATED = '30/12/2026';

/**
 * Compila questi dati con i riferimenti ufficiali dell'associazione.
 */
export const TITOLARE_DATI = {
  nome: 'ASD Circolo Nuoto Lucca',
  sede: '[Inserire indirizzo sede legale, Lucca]',
  cfPiva: '[Inserire Codice Fiscale / P.IVA]',
  email: '[Inserire email privacy, es. info@circolonuotolucca.it]'
};

export function haAccettatoPrivacyCorrente(utente) {
  if (!utente || typeof utente !== 'object') return false;
  return Boolean(utente.privacy_accettata === true && utente.privacy_versione === PRIVACY_VERSION);
}
