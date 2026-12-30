/**
 * Regole ufficiali pallanuoto per numero e colore calotta:
 * - Numero 1: sempre ROSSA (portiere)
 * - Numero 13: ROSSA obbligatoria, eccetto U14/U18/Baby/Extra dove è consentita ma non obbligatoria
 * - Altri numeri: solo BIANCA o NERA
 */
export function calcolaRegoleCalotta(numeroRaw, categoria = '') {
  const num = parseInt(numeroRaw, 10);
  const haNumero = !isNaN(num) && numeroRaw !== '' && numeroRaw !== null && numeroRaw !== undefined;
  const isCategoriaFlessibile = ['U14', 'U18', 'Baby', 'Extra'].includes(categoria);

  const isPortiereRossoObbligatorio = haNumero && (num === 1 || (num === 13 && !isCategoriaFlessibile));
  const isRossoConsentito = !haNumero || isPortiereRossoObbligatorio || (num === 13 && isCategoriaFlessibile);

  const opzioniColori = isPortiereRossoObbligatorio
    ? ['ROSSA']
    : isRossoConsentito
    ? ['BIANCA', 'NERA', 'ROSSA']
    : ['BIANCA', 'NERA'];

  return {
    isPortiereRossoObbligatorio,
    isRossoConsentito,
    opzioniColori
  };
}

export function risolviColoreCalotta(coloreAttuale, numeroRaw, categoria = '') {
  const { isPortiereRossoObbligatorio, isRossoConsentito } = calcolaRegoleCalotta(numeroRaw, categoria);
  if (isPortiereRossoObbligatorio) return 'ROSSA';
  if (!isRossoConsentito && coloreAttuale === 'ROSSA') return 'BIANCA';
  return coloreAttuale || 'BIANCA';
}
