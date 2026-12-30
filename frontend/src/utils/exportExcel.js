import {
  TAGLIA_UNICA,
  TAGLIE_SHORTS_UNISEX,
  TAGLIE_TSHIRT_UNISEX_COMPLETO,
  TAGLIE_PN_COSTUME_DONNA_COMPLETO,
  TAGLIE_NUOTO_COSTUME_DONNA_COMPLETO,
  TAGLIE_PN_COSTUME_UOMO,
  TAGLIE_NUOTO_COSTUME_UOMO
} from './taglie';

const loadXlsx = async () => {
  const mod = await import('xlsx-js-style');
  return mod.default || mod;
};

export async function generaFileXlsxOrdini(ordiniDaElaborare, settoreAttivo) {
  const tuttiArticoli = [];
  ordiniDaElaborare.forEach(ord => {
    if (ord.articoli && ord.articoli.length > 0) {
      ord.articoli.forEach(art => tuttiArticoli.push({
        ...art,
        atleta: art.atleta || ord.atleta || "-"
      }));
    } else {
      tuttiArticoli.push({
        nomeProdotto: ord.nomeProdotto,
        taglia: ord.taglia,
        atleta: ord.atleta || "-",
        nomePersonalizzato: ord.nomePersonalizzato,
        numeroPersonalizzato: ord.numeroPersonalizzato,
        colorePersonalizzato: ord.colorePersonalizzato
      });
    }
  });

  const isNuoto = settoreAttivo === 'nuoto';
  const nomeSettoreTitolo = isNuoto ? 'NUOTO' : 'PALLANUOTO';
  const XLSX = await loadXlsx();
  const wb = XLSX.utils.book_new();

  const sequenzaCanonicaTaglie = Array.from(new Set([
    ...TAGLIA_UNICA,
    ...TAGLIE_TSHIRT_UNISEX_COMPLETO.filter(t => t.toLowerCase().includes('junior')),
    ...TAGLIE_PN_COSTUME_DONNA_COMPLETO.filter(t => t.toLowerCase().includes('junior')),
    ...TAGLIE_NUOTO_COSTUME_DONNA_COMPLETO.filter(t => t.toLowerCase().includes('junior')),
    ...TAGLIE_SHORTS_UNISEX,
    ...TAGLIE_NUOTO_COSTUME_UOMO,
    ...TAGLIE_PN_COSTUME_UOMO,
    ...TAGLIE_TSHIRT_UNISEX_COMPLETO,
    ...TAGLIE_PN_COSTUME_DONNA_COMPLETO,
    ...TAGLIE_NUOTO_COSTUME_DONNA_COMPLETO
  ]));

  const confrontaTaglie = (tagliaA, tagliaB) => {
    const a = (tagliaA || "Taglia Unica").trim();
    const b = (tagliaB || "Taglia Unica").trim();

    if (a === b) return 0;

    const idxA = sequenzaCanonicaTaglie.findIndex(t => t.toLowerCase() === a.toLowerCase());
    const idxB = sequenzaCanonicaTaglie.findIndex(t => t.toLowerCase() === b.toLowerCase());

    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;

    return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
  };

  const blackBorders = {
    top: { style: "thin", color: { rgb: "000000" } },
    bottom: { style: "thin", color: { rgb: "000000" } },
    left: { style: "thin", color: { rgb: "000000" } },
    right: { style: "thin", color: { rgb: "000000" } }
  };

  const styleBanner = {
    font: { name: "Calibri", sz: 12, bold: true, color: { rgb: "FFFFFF" } },
    fill: { fgColor: { rgb: "001F54" } },
    alignment: { horizontal: "center", vertical: "center" },
    border: blackBorders
  };

  const styleSezioneTitle = {
    font: { name: "Calibri", sz: 11, bold: true, color: { rgb: "FFFFFF" } },
    fill: { fgColor: { rgb: "1E3A8A" } },
    alignment: { horizontal: "left", vertical: "center" },
    border: blackBorders
  };

  const styleHeaderCol = {
    font: { name: "Calibri", sz: 10, bold: true, color: { rgb: "0F172A" } },
    fill: { fgColor: { rgb: "E2E8F0" } },
    alignment: { horizontal: "center", vertical: "center" },
    border: blackBorders
  };

  const styleHeaderTotal = {
    font: { name: "Calibri", sz: 10, bold: true, color: { rgb: "001F54" } },
    fill: { fgColor: { rgb: "BFDBFE" } },
    alignment: { horizontal: "center", vertical: "center" },
    border: blackBorders
  };

  const styleCella = (alt, align = "center", bold = false, isDimmed = false) => ({
    font: {
      name: "Calibri",
      sz: 10,
      bold: bold,
      color: { rgb: isDimmed ? "64748B" : (bold ? "0F172A" : "1E293B") }
    },
    fill: { fgColor: { rgb: alt ? "F8FAFC" : "FFFFFF" } },
    alignment: { horizontal: align, vertical: "center" },
    border: blackBorders
  });

  const styleCellaZero = {
    font: { name: "Calibri", sz: 10, color: { rgb: "94A3B8" } },
    fill: { fgColor: { rgb: "F1F5F9" } },
    alignment: { horizontal: "center", vertical: "center" },
    border: blackBorders
  };

  const nomiProdottiUnivoci = Array.from(new Set(tuttiArticoli.map(a => a.nomeProdotto || "Capo")));
  const numCols1 = nomiProdottiUnivoci.length + 2;

  const tagliePresentiSet = new Set(tuttiArticoli.map(a => (a.taglia || "Taglia Unica").trim()));
  const elencoTaglieOrdinate = Array.from(tagliePresentiSet).sort(confrontaTaglie);

  const dataWs1 = [
    [{ v: `CIRCOLO NUOTO LUCCA - ${nomeSettoreTitolo}`, s: styleBanner }, ...Array(numCols1 - 1).fill({ v: "", s: styleBanner })],
    [{ v: "Taglia", s: styleHeaderCol }, ...nomiProdottiUnivoci.map(p => ({ v: p, s: styleHeaderCol })), { v: "Totale", s: styleHeaderTotal }]
  ];

  const totaliPerProdotto = {};
  nomiProdottiUnivoci.forEach(p => { totaliPerProdotto[p] = 0; });
  let totaleGenerale = 0;

  elencoTaglieOrdinate.forEach((taglia, idx) => {
    const alt = idx % 2 !== 0;
    let sommaRiga = 0;
    const riga = [{ v: taglia, s: styleCella(alt, "left", true) }];

    nomiProdottiUnivoci.forEach(nomeProd => {
      const conteggio = tuttiArticoli.filter(a => {
        const tagliaArt = (a.taglia || "Taglia Unica").trim().toLowerCase();
        return a.nomeProdotto === nomeProd && tagliaArt === taglia.toLowerCase();
      }).length;
      totaliPerProdotto[nomeProd] += conteggio;
      sommaRiga += conteggio;

      if (conteggio === 0) {
        riga.push({ v: "-", t: "s", s: styleCellaZero });
      } else {
        riga.push({ v: conteggio, t: "n", s: styleCella(alt, "center", false) });
      }
    });

    totaleGenerale += sommaRiga;
    riga.push({ v: sommaRiga, t: "n", s: styleHeaderTotal });
    dataWs1.push(riga);
  });

  dataWs1.push([
    { v: "TOTALE", s: styleHeaderTotal },
    ...nomiProdottiUnivoci.map(p => ({ v: totaliPerProdotto[p], t: "n", s: styleHeaderTotal })),
    { v: totaleGenerale, t: "n", s: styleHeaderTotal }
  ]);

  const ws1 = XLSX.utils.aoa_to_sheet(dataWs1);
  ws1['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: numCols1 - 1 } }];
  ws1['!cols'] = [{ wch: 18 }, ...nomiProdottiUnivoci.map(() => ({ wch: 22 })), { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, ws1, "Riepilogo Taglie");

  const NUM_COLS_2 = 4;
  const dataWs2 = [
    [{ v: `CIRCOLO NUOTO LUCCA - ${nomeSettoreTitolo}`, s: styleBanner }, ...Array(NUM_COLS_2 - 1).fill({ v: "", s: styleBanner })]
  ];
  let rigaCorrente = 1;
  const mergesWs2 = [{ s: { r: 0, c: 0 }, e: { r: 0, c: NUM_COLS_2 - 1 } }];

  const gruppiPersonalizzatiPerArticolo = new Map();

  tuttiArticoli.forEach(art => {
    const haNome = Boolean(art.nomePersonalizzato && String(art.nomePersonalizzato).trim() !== "");
    const haNumero = Boolean(art.numeroPersonalizzato && String(art.numeroPersonalizzato).trim() !== "");
    const haColore = Boolean(art.colorePersonalizzato && String(art.colorePersonalizzato).trim() !== "");

    if (haNome || haNumero || haColore) {
      const nomeArticolo = (art.nomeProdotto || "Articolo").trim();
      if (!gruppiPersonalizzatiPerArticolo.has(nomeArticolo)) {
        gruppiPersonalizzatiPerArticolo.set(nomeArticolo, []);
      }
      gruppiPersonalizzatiPerArticolo.get(nomeArticolo).push(art);
    }
  });

  if (gruppiPersonalizzatiPerArticolo.size === 0) {
    dataWs2.push([
      { v: "Nessun articolo con personalizzazioni registrato per questo ordine.", s: styleCella(false, "left") },
      ...Array(NUM_COLS_2 - 1).fill({ v: "", s: styleCella(false) })
    ]);
    mergesWs2.push({ s: { r: rigaCorrente, c: 0 }, e: { r: rigaCorrente, c: NUM_COLS_2 - 1 } });
  } else {
    let sezioneIndex = 1;

    gruppiPersonalizzatiPerArticolo.forEach((listaCapi, nomeArticolo) => {
      listaCapi.sort((a, b) => {
        const cmpTaglia = confrontaTaglie(a.taglia, b.taglia);
        if (cmpTaglia !== 0) return cmpTaglia;

        const numA = parseInt(a.numeroPersonalizzato, 10);
        const numB = parseInt(b.numeroPersonalizzato, 10);
        const hasNumA = !isNaN(numA);
        const hasNumB = !isNaN(numB);

        if (hasNumA && hasNumB) {
          if (numA !== numB) return numA - numB;
        } else if (hasNumA) {
          return -1;
        } else if (hasNumB) {
          return 1;
        }

        const atlA = (a.atleta || '').trim();
        const atlB = (b.atleta || '').trim();
        return atlA.localeCompare(atlB, 'it', { sensitivity: 'base' });
      });

      const articoloUsaNome = listaCapi.some(a => a.nomePersonalizzato && String(a.nomePersonalizzato).trim() !== "");
      const articoloUsaNumero = listaCapi.some(a => a.numeroPersonalizzato && String(a.numeroPersonalizzato).trim() !== "");
      const articoloUsaColore = listaCapi.some(a => a.colorePersonalizzato && String(a.colorePersonalizzato).trim() !== "");

      dataWs2.push([
        { v: `${sezioneIndex}. ${nomeArticolo.toUpperCase()} (${listaCapi.length} CAPI)`, s: styleSezioneTitle },
        ...Array(NUM_COLS_2 - 1).fill({ v: "", s: styleSezioneTitle })
      ]);
      mergesWs2.push({ s: { r: rigaCorrente, c: 0 }, e: { r: rigaCorrente, c: NUM_COLS_2 - 1 } });
      rigaCorrente++;

      dataWs2.push([
        { v: "Taglia", s: styleHeaderCol },
        { v: "Nome Stampato", s: articoloUsaNome ? styleHeaderTotal : styleHeaderCol },
        { v: "N° Calotta", s: articoloUsaNumero ? styleHeaderTotal : styleHeaderCol },
        { v: "Colore Calotta", s: articoloUsaColore ? styleHeaderTotal : styleHeaderCol }
      ]);
      rigaCorrente++;

      listaCapi.forEach((art, idx) => {
        const alt = idx % 2 !== 0;

        const valoreNome = articoloUsaNome
          ? (art.nomePersonalizzato ? String(art.nomePersonalizzato).toUpperCase().trim() : "-")
          : "-";

        const valoreNumero = articoloUsaNumero
          ? (art.numeroPersonalizzato ? `N° ${art.numeroPersonalizzato}` : "-")
          : "-";

        const valoreColore = articoloUsaColore
          ? (art.colorePersonalizzato ? String(art.colorePersonalizzato).toUpperCase().trim() : "BIANCA")
          : "-";

        dataWs2.push([
          { v: art.taglia || "Taglia Unica", s: styleCella(alt, "center", true) },
          { v: valoreNome, s: styleCella(alt, "center", articoloUsaNome && valoreNome !== "-", !articoloUsaNome) },
          { v: valoreNumero, s: styleCella(alt, "center", articoloUsaNumero && valoreNumero !== "-", !articoloUsaNumero) },
          { v: valoreColore, s: styleCella(alt, "center", articoloUsaColore && valoreColore !== "-", !articoloUsaColore) }
        ]);
        rigaCorrente++;
      });

      sezioneIndex++;
    });
  }

  const ws2 = XLSX.utils.aoa_to_sheet(dataWs2);
  ws2['!merges'] = mergesWs2;
  ws2['!cols'] = [
    { wch: 14 },
    { wch: 32 },
    { wch: 16 },
    { wch: 20 }
  ];
  XLSX.utils.book_append_sheet(wb, ws2, "Personalizzazioni");

  return { wb, XLSX };
}
