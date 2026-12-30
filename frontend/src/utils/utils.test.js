import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  getOpzioniScaleSettore,
  getTaglieByScalaId,
  getInfoScalaById,
  TAGLIA_UNICA
} from './taglie.js';
import { ottimizzaImmagine } from './cloudinary.js';
import { calcolaRegoleCalotta, risolviColoreCalotta } from './calotta.js';
import { PRIVACY_VERSION, haAccettatoPrivacyCorrente } from './privacyConfig.js';

describe('utils/taglie', () => {
  it('restituisce le scale corrette per pallanuoto e nuoto', () => {
    const pn = getOpzioniScaleSettore('pallanuoto');
    const nuoto = getOpzioniScaleSettore('nuoto');

    assert.ok(pn.some(s => s.id === 'pn_calotta_maschile'));
    assert.ok(nuoto.some(s => s.id === 'nuoto_costume_uomo'));
    assert.ok(!nuoto.some(s => s.id === 'pn_calotta_maschile'));
  });

  it('risolve le taglie Junior + Senior per tshirt e fallback a Taglia Unica', () => {
    const tshirt = getTaglieByScalaId('pn_tshirt');
    assert.ok(tshirt.includes('Junior XS'));
    assert.ok(tshirt.includes('3XL'));

    const fallback = getTaglieByScalaId('scala_inesistente');
    assert.deepEqual(fallback, TAGLIA_UNICA);
  });

  it('restituisce info scala valida anche con id sconosciuto', () => {
    const info = getInfoScalaById('inesistente');
    assert.ok(info && info.id);
  });
});

describe('utils/cloudinary', () => {
  it('inserisce trasformazioni f_auto,q_auto sugli URL Cloudinary', () => {
    const raw = 'https://res.cloudinary.com/vygiohsj/image/upload/v123456/cnl_shop/foto.jpg';
    const opt = ottimizzaImmagine(raw, 600);
    assert.equal(
      opt,
      'https://res.cloudinary.com/vygiohsj/image/upload/f_auto,q_auto,w_600,c_limit/v123456/cnl_shop/foto.jpg'
    );
  });

  it('non duplica le trasformazioni se già presenti', () => {
    const already = 'https://res.cloudinary.com/vygiohsj/image/upload/f_auto,q_auto,w_600,c_limit/foto.jpg';
    assert.equal(ottimizzaImmagine(already, 600), already);
  });

  it('lascia invariati URL esterni o vuoti', () => {
    const other = 'https://example.com/img.png';
    assert.equal(ottimizzaImmagine(other), other);
    assert.equal(ottimizzaImmagine(null), null);
    assert.equal(ottimizzaImmagine(''), '');
  });
});

describe('utils/calotta', () => {
  it('forza ROSSA per numero 1 in ogni categoria', () => {
    const res = calcolaRegoleCalotta('1', 'Maschile');
    assert.equal(res.isPortiereRossoObbligatorio, true);
    assert.deepEqual(res.opzioniColori, ['ROSSA']);
    assert.equal(risolviColoreCalotta('BIANCA', '1', 'U14'), 'ROSSA');
  });

  it('forza ROSSA per numero 13 in Maschile/U16 ma lascia scelta in U14/U18', () => {
    const senior = calcolaRegoleCalotta('13', 'Maschile');
    assert.equal(senior.isPortiereRossoObbligatorio, true);
    assert.equal(risolviColoreCalotta('NERA', '13', 'U16'), 'ROSSA');

    const u14 = calcolaRegoleCalotta('13', 'U14');
    assert.equal(u14.isPortiereRossoObbligatorio, false);
    assert.equal(u14.isRossoConsentito, true);
    assert.deepEqual(u14.opzioniColori, ['BIANCA', 'NERA', 'ROSSA']);
    assert.equal(risolviColoreCalotta('NERA', '13', 'U14'), 'NERA');
  });

  it('vieta ROSSA per giocatori di movimento (es. numero 7)', () => {
    const field = calcolaRegoleCalotta('7', 'Maschile');
    assert.equal(field.isPortiereRossoObbligatorio, false);
    assert.equal(field.isRossoConsentito, false);
    assert.deepEqual(field.opzioniColori, ['BIANCA', 'NERA']);
    assert.equal(risolviColoreCalotta('ROSSA', '7', 'Maschile'), 'BIANCA');
  });
});

describe('utils/privacyConfig', () => {
  it('richiede privacy_accettata=true e versione corrente', () => {
    assert.equal(haAccettatoPrivacyCorrente(null), false);
    assert.equal(haAccettatoPrivacyCorrente({}), false);
    assert.equal(haAccettatoPrivacyCorrente({ privacy_accettata: true, privacy_versione: '0.9' }), false);
    assert.equal(haAccettatoPrivacyCorrente({ privacy_accettata: false, privacy_versione: PRIVACY_VERSION }), false);
    assert.equal(haAccettatoPrivacyCorrente({ privacy_accettata: true, privacy_versione: PRIVACY_VERSION }), true);
  });
});
