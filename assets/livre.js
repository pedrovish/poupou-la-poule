/* Moteur du livre illustré de Poupou — partagé par toutes les histoires. */
(function () {
  const SPRITE = '/assets/personnages.svg';
  // hauteur / largeur de chaque dessin de la planche
  const RATIO = {
    poupou: 1, caramel: 180 / 220, marguerite: 240 / 300, coincoin: 1, hamid: 256 / 160,
    chapeau: 0.5, grange: 240 / 260, soleil: 1, nuage: 0.55, arbre: 1.2, fleur: 1.5,
    mare: 126 / 360, barriere: 0.4, graines: 0.5, coeur: 0.9, etoile: 1, lune: 1,
    luciole: 1, lanterne: 1.5, buisson: 0.55,
    citrouille: 0.85, citrouillesourire: 0.85, feuille: 1, feuillerouge: 1, tasfeuilles: 110 / 240,
    arbreautomne: 1.2, brouette: 130 / 240, soupe: 0.8,
    herisson: 0.75, herissondort: 100 / 140, cabane: 0.9, bottefoin: 0.65, pomme: 1,
    escargot: 0.75, parapluie: 140 / 120, salade: 110 / 160, arcenciel: 210 / 400, flaque: 0.25, panier: 110 / 140,
    mouton: 0.85, pelote: 1, touffe: 40 / 60, flocon: 1, betterave: 1.2, bassine: 110 / 200, tricot: 0.75,
    souris: 100 / 120, gateau: 160 / 200, part: 0.8, oeuf: 1.25, seau: 1, sacfarine: 140 / 120, saladier: 110 / 180, four: 170 / 200, guirlande: 70 / 400,
    hibou: 130 / 120, hibouchante: 130 / 120, hiboutriste: 130 / 120, vieilarbre: 420 / 320, branche: 120 / 400, note: 80 / 60,
    ecureuil: 160 / 150, ecureuiltriste: 160 / 150, gland: 100 / 80, tasglands: 90 / 160, carte: 180 / 240, pousse: 140 / 120,
    lapin: 180 / 150, lapintimide: 180 / 150, lapincorps: 180 / 150, lampion: 170 / 120, lampionjaune: 170 / 120, lampionbleu: 170 / 120, lampionbaton: 170 / 120,
    bocal: 140 / 110, lanternefeuilles: 140 / 110,
    rougegorge: 110 / 120, rougegorgefroid: 110 / 120, rougegorgechante: 110 / 120, mesange: 110 / 120, mangeoire: 180 / 140, arbrenu: 300 / 240, planches: 90 / 200,
    chevre: 180 / 170, chevretimide: 180 / 170, chevresaute: 180 / 170, chevrecorps: 180 / 170, chevretete: 180 / 170, cerfvolant: 200 / 120,
    bonhommenu: 320 / 240, bonhommedeux: 320 / 240, bonhommevisage: 320 / 240, bonhommeneige: 320 / 240, bouleneige: 1, carotte: 60 / 140, cailloux: 0.5, brindilles: 60 / 140, chocolat: 1,
    boitesavon: 120 / 100, bulles: 120 / 160, mousse: 160 / 280, chemise: 120 / 140, chaussette: 100 / 50, calecon: 90 / 120, cordelinge: 200 / 420,
    poupououps: 1, hamidsurpris: 256 / 160, poupoumousse: 1, barbemousse: 1, tachesboue: 180 / 220, caramelcalecon: 180 / 220, coincoinchaussette: 1, margueritelinge: 240 / 300,
    plume: 100 / 40, oreiller: 130 / 200, oreillercrac: 130 / 200, plumes: 140 / 200, potmiel: 110 / 100,
    hamiddort: 256 / 160, hamidplumes: 256 / 160, caramelplumes: 180 / 220, coincoinplumes: 1, margueriteplumes: 240 / 300,
    potrouge: 1, potbleu: 1, potjaune: 1, pinceau: 170 / 60, poupoupeinture: 1, caramelrouge: 180 / 220, coincoinbleu: 1, margueritepois: 240 / 300, moutonpois: 170 / 200,
    barrierebarbouillee: 0.4, barrierecouleurs: 0.4,
    balai: 200 / 60, mais: 120 / 70, botte: 1.2, margueritebottes: 240 / 300, margueritefoin: 240 / 300, flaqueboue: 0.25, poupouboue: 1,
    potconfiture: 110 / 100, potouvert: 110 / 100, potrenverse: 100 / 160, poupouconfiture: 1, coincoinconfiture: 1, caramelconfiture: 180 / 220,
    papillon: 100 / 120, papillonbleu: 100 / 120, table: 150 / 240, tartine: 90 / 120, baguette: 50 / 200, fraise: 90 / 80,
    ballonrouge: 1.7, ballonbleu: 1.7, ballonjaune: 1.7, ballonvert: 1.7, ballonviolet: 1.7, ballonsouffle: 100 / 120, ballonfile: 90 / 140,
    ballonpop: 0.6, noeud: 80 / 120, poupousouffle: 1, caramelcadeau: 180 / 220,
    chapeaupaille: 90 / 160, epouvantail: 280 / 200, epouvantailnu: 280 / 200, corbeau: 110 / 120, corbeaurit: 110 / 120, corbeauvole: 100 / 140,
    poupouchemise: 1, potager: 90 / 320, sacgraines: 120 / 100,
    levure: 1.3, pate: 200 / 300, patemonte: 1.2, caramelpate: 180 / 220, margueritepate: 240 / 300, poupoupate: 1, petitspains: 140 / 300,
    arrosoir: 120 / 160, chapeaugeant: 1, grossesbottes: 1, moutonbouffant: 200 / 240, chapeaumarche: 130 / 160, carameleau: 180 / 220,
    feuillejaune: 1, rateau: 200 / 80, sacfeuilles: 140 / 120, poupoufeuilles: 1, caramelfeuilles: 180 / 220, margueritefeuilles: 240 / 300,
    herissonfeuilles: 120 / 160, hamidfeuilles: 256 / 160, tasgeant: 220 / 400,
    casserole: 110 / 220, couvercle: 0.5, cuillerebois: 4, passoire: 100 / 160, marmite: 0.8,
    caramelcasserole: 180 / 220, coincoinpassoire: 1, flaquelait: 0.25, seaulait: 1, caramelendormi: 180 / 220,
    pommiervide: 280 / 240, pommesarbre: 280 / 240, bellepomme: 280 / 240, carameljoues: 180 / 220, tartepommes: 120 / 220,
    pullviolet: 180 / 200, pulldefait: 180 / 200, hamidminipull: 256 / 160, hamidpullneuf: 256 / 160, caramellaine: 180 / 220, margueritelaine: 240 / 300,
    pelotevio: 1, coincoinpelote: 1, poupoupelote: 1, moutonlaine: 170 / 200, poupouecharpe: 1,
    lunettes: 50 / 120, hamidlunettes: 256 / 160, hamidplisse: 256 / 160, poupoulunettes: 1, poupoulunettesrouges: 1, caramellait: 180 / 220,
    rouleau: 1.1, rouleauvide: 1.25, rouleaurond: 0.3, paquetrouleaux: 0.875, papiers: 0.5, caramelmomie: 180 / 220, coincoinpapier: 1,
    margueritevoile: 240 / 300, hamidpapier: 256 / 160, poupoupapier: 1,
    potpaillettes: 1.2, potpaillettesouvert: 1.2, nuageor: 0.6, poupouor: 1, caramelor: 180 / 220, coincoinor: 1, margueriteor: 240 / 300,
    moutonor: 170 / 200, hamidor: 256 / 160, pommepin: 1.2, pommepinor: 1.2, oeufor: 1.25, sapin: 1.3,
    hamidpyjama: 256 / 160, hamidpyjamarit: 256 / 160, poupoucocorico: 1, poupoudort: 1, margueritedort: 240 / 300, coincoindort: 1,
    pleinelune: 1, poulailler: 220 / 240, plaid: 110 / 200,
    grosseboule: 1, boulepaille: 1, boulepois: 1, pfouf: 160 / 240, hamidneige: 256 / 160, caramelneige: 180 / 220, coincoinneige: 1,
    drappendu: 170 / 200, couettependue: 180 / 220, nappe: 130 / 200, couette: 140 / 240, pattesboue: 140 / 240, couettesale: 140 / 240, couverturevache: 120 / 200,
    coincoindrap: 1, petitecabane: 160 / 220, cabanegeante: 320 / 400, cabaneboue: 320 / 400, cabaneyeux: 320 / 400, cabanefesses: 320 / 400, cabanepattes: 320 / 400, tasdraps: 170 / 420,
    balle: 1, poupoulance: 1, caramelsurpris: 180 / 220, margueritesurprise: 240 / 300, pailles: 60 / 160,
    peigne: 50 / 140, brosse: 70 / 170, pince: 3, pincebleue: 3, ruban: 0.5, rubanbleu: 0.5, rubanjaune: 0.5, panneau: 0.9,
    coincoinpompon: 1, margueritetresse: 240 / 300, caramelmeche: 180 / 220, couronnepinces: 180 / 220, poupourubans: 1, hamidnoeuds: 256 / 160, boitecoiffure: 120 / 170,
    calendrier: 300 / 240, calendrierouvert: 300 / 240, choco: 1, chocorouge: 1, chocovert: 1, chocos: 90 / 160, mandarine: 1, flaquechoco: 0.25,
    poupouchoco: 1, poupoujoues: 1, poupourit: 1, nidchocos: 80 / 200, margueritechoco: 240 / 300, caramelchoco: 180 / 220, coincoinchoco: 1, traceschoco: 60 / 300, moutonpattes: 170 / 200,
    patate: 0.7, sacpatates: 1.2, bois: 0.7, boislinge: 0.7, bonnetpoupou: 1, caramelnez: 180 / 220, grelot: 1, traineau: 130 / 240, caramelcroc: 180 / 240,
    poupouvache: 1, coincoinboue: 1, caramelnid: 180 / 220, bassinedevant: 110 / 200, eclabousse: 120 / 200, perchoir: 140 / 240, perchoircasse: 140 / 240, nid: 80 / 160,
    potcolle: 1.2, cartenoel: 0.7, cartebleue: 0.7, flaquecolle: 0.25, tabouret: 100 / 120, poupoucolle: 1, coincoincolle: 1, monstrefoin: 260 / 300,
    trognon: 1.5, sapindecore: 1.5, boitedeco: 0.75, poupoufarine: 1, caramelfarine: 180 / 220, coincoinfarine: 1, sapinfarine: 1.3,
    appareilphoto: 240 / 140, flash: 1, hamidpullsurpris: 256 / 160, caramelroi: 180 / 220, margueriteboules: 240 / 300,
    aimant: 1, cuillere: 3.5, fourchette: 3.5, gamelle: 0.5, gamellevide: 0.5, caramelsoupe: 180 / 220, margueritecloche: 240 / 300,
    cle: 50 / 120, coffre: 0.8, coffreouvert: 0.8, biscuit: 1, boiteoutils: 110 / 180,
    boitegrelots: 140 / 200, couronnenoel: 170 / 160,
    petitbonhomme: 1.25, petitbonhommefond: 1.25, petitbonhommemi: 1.25, pbbonnet: 1.25, pbbonnetfond: 1.25, bonnetpapi: 0.8,
    fauteuil: 220 / 240, pantoufles: 70 / 160, serpilliere: 200 / 70,
    paquetrouge: 106 / 100, paquetjaune: 106 / 100, paquetvert: 106 / 100, rouleauxcadeau: 100 / 200, papierderoule: 104 / 280, scotch: 80 / 90, paquetbalai: 206 / 82, paquetbotte: 122 / 104,
    paquetseau: 126 / 120, paquetfauteuil: 216 / 240, cochonpaquet: 128 / 142, margueritecadeau: 240 / 300, paquetcanard: 152 / 150, paquetcarton: 142 / 150, paquetsapin: 260 / 200,
    paquetbrouette: 136 / 240, grangecadeau: 262 / 260, boutspapier: 84 / 240, paquetpatch: 106 / 100, paquetpatchbleu: 106 / 100, paquetpatchor: 106 / 100, paquetvide: 120 / 120,
    buche: 110 / 240, buchenneige: 150 / 260, pelle: 200 / 80, tasneige: 220 / 320, igloo: 180 / 300, caramelenneige: 180 / 220, coincoinenneige: 1, margueriteenneige: 240 / 300, poupouenneige: 1,
    rayons: 1, lampetorche: 0.5
  };

  // planches supplémentaires (une par enfant) : id du dessin -> fichier SVG
  const FICHIER = {};
  /* ajouterPlanche('/assets/enfants/axel.svg', {loup: 1.1, ...}) — déclare les dessins d'une autre planche et leur ratio */
  window.ajouterPlanche = function (fichier, ratios) {
    for (const k in ratios) { RATIO[k] = ratios[k]; FICHIER[k] = fichier; }
  };

  /* u(id, x, y, largeur, {flip, rot, op}) — place un dessin de la planche dans la scène 800×560 */
  window.u = function (id, x, y, w, o = {}) {
    const h = w * (RATIO[id] || 1);
    let t = '';
    if (o.rot) t += `rotate(${o.rot} ${x + w / 2} ${y + h / 2}) `;
    if (o.flip) t += `translate(${2 * x + w} 0) scale(-1 1)`;
    return `<use href="${FICHIER[id] || SPRITE}#${id}" x="${x}" y="${y}" width="${w}" height="${h}"` +
      (t ? ` transform="${t.trim()}"` : '') + (o.op ? ` opacity="${o.op}"` : '') + '/>';
  };

  /* decor(moment, derriere) — ciel + collines. moment : 'jour' | 'coucher' | 'nuit' | 'pluie'
     `derriere` est dessiné entre le ciel et les collines (soleil couchant, lune basse…) */
  window.decor = function (m = 'jour', derriere = '') {
    const ciel = { jour: ['#8FD3FF', '#E4F6FF'], coucher: ['#FF8C5A', '#FFD98A'], nuit: ['#1B2554', '#3B4C8A'], pluie: ['#8C9DB0', '#CBD6E0'] }[m] || ['#8FD3FF', '#E4F6FF'];
    const c1 = m === 'nuit' ? '#2E5B3A' : m === 'coucher' ? '#8CC25A' : '#9BD36A';
    const c2 = m === 'nuit' ? '#234A2E' : m === 'coucher' ? '#6FAE45' : '#7CC24F';
    const etoiles = m === 'nuit' ? [[80, 60], [200, 120], [330, 50], [470, 100], [560, 40], [700, 140], [140, 200], [620, 210]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2.5 : 3.5}" fill="#FFF6C8"/>`).join('') : '';
    return `<defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ciel[0]}"/><stop offset="1" stop-color="${ciel[1]}"/></linearGradient></defs>` +
      `<rect width="800" height="560" fill="url(#ciel)"/>${etoiles}${derriere}` +
      `<path d="M0 380 C150 330 300 362 420 342 C560 316 680 350 800 330 L800 560 L0 560Z" fill="${c1}"/>` +
      `<path d="M0 432 C200 402 400 442 800 412 L800 560 L0 560Z" fill="${c2}"/>` +
      `<g stroke="${c1}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M60 500 l6 -16 l6 16 M300 470 l6 -16 l6 16 M520 520 l6 -16 l6 16 M720 470 l6 -16 l6 16"/></g>`;
  };

  /* vent(x, y, échelle) — tourbillons de vent blancs */
  window.vent = function (x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9">` +
      `<path d="M0 30 Q90 0 170 30 q35 12 25 -14 q-8 -18 -28 -2"/><path d="M30 78 Q120 52 220 80"/><path d="M-10 124 Q70 104 140 126 q30 8 22 -12"/></g>`;
  };

  /* confettis(n) — fête ! */
  window.confettis = function (n = 26) {
    const cols = ['#FF5C7A', '#FFD43B', '#3F8EDB', '#4CAF50', '#FF9F1C', '#B36BD9'];
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = (i * 137) % 780 + 10, y = (i * 89) % 300 + 20, r = (i * 47) % 180;
      s += `<rect x="${x}" y="${y}" width="14" height="8" rx="2" fill="${cols[i % cols.length]}" transform="rotate(${r} ${x + 7} ${y + 4})"/>`;
    }
    return s;
  };

  /* bulle(x, y, texte) — petite bulle de parole */
  window.bulle = function (x, y, txt, w = 150) {
    return `<g><rect x="${x}" y="${y}" width="${w}" height="54" rx="27" fill="#fff" stroke="#6B3A1E" stroke-width="3"/>` +
      `<path d="M${x + 30} ${y + 52} l-8 22 l26 -22Z" fill="#fff" stroke="#6B3A1E" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="${x + 20}" y="${y + 44}" width="34" height="8" fill="#fff"/>` +
      `<text x="${x + w / 2}" y="${y + 36}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="24" font-weight="600" fill="#6B3A1E">${txt}</text></g>`;
  };

  window.lancerHistoire = function (h) {
    const app = document.getElementById('app');
    const total = h.pages.length + 2; // couverture + pages + fin
    let i = 0, lectureAuto = false;
    const enfant = h.enfant || 'chadia';
    const prenom = h.prenom || 'Chadia';
    const maison = `/?enfant=${enfant}`;
    document.title = h.titre + ' — Les histoires de ' + prenom;

    const sceneFin = () => decor('coucher', u('soleil', 300, 250, 200)) + confettis(18) +
      u('coeur', 100, 90, 80, { rot: -12 }) + u('coeur', 620, 80, 70, { rot: 12 }) + u('poupou', 290, 280, 220);

    function scene(k) {
      if (k === 0) return h.couverture ? h.couverture() : h.pages[0].scene();
      if (k === total - 1) return h.fin ? h.fin() : sceneFin();
      return h.pages[k - 1].scene();
    }
    function texte(k) {
      if (k === 0) return `<h1>${h.titre}</h1><p class="sous">${h.sous || 'Une aventure de Poupou la poule'} · n°${h.numero}</p>`;
      if (k === total - 1) return `<h2>Fin</h2><p class="morale">${h.morale || ''}</p>` +
        `<div class="fin-btns"><button id="encore" class="bouton">↺ Relire</button><a class="bouton bleu" href="${maison}">📚 Les histoires de ${prenom}</a></div>`;
      return `<p>${h.pages[k - 1].texte}</p>`;
    }

    function parler() {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const el = document.querySelector('.texte');
      const t = el ? el.innerText.replace('↺ Relire', '').replace(/📚 Les histoires de \S+/, '') : '';
      const ut = new SpeechSynthesisUtterance(t);
      ut.lang = 'fr-FR'; ut.rate = 0.88; ut.pitch = 1.1;
      const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('fr'));
      if (v) ut.voice = v;
      speechSynthesis.speak(ut);
    }

    function rendre() {
      const dots = Array.from({ length: total }, (_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('');
      app.innerHTML =
        `<header class="barre"><a href="${maison}" class="retour">🏠 Mes histoires</a>` +
        `<button id="lire" class="lire ${lectureAuto ? 'actif' : ''}" aria-pressed="${lectureAuto}">${lectureAuto ? '🔊 Lecture en cours' : '🔈 Écouter l’histoire'}</button></header>` +
        `<main class="page ${i === 0 ? 'couv' : ''}"><div class="illu"><svg viewBox="0 0 800 560" role="img" aria-label="Illustration">${scene(i)}</svg></div>` +
        `<div class="texte">${texte(i)}</div></main>` +
        `<nav class="nav"><button id="prev" class="fleche" ${i === 0 ? 'disabled' : ''} aria-label="Page précédente">◀</button>` +
        `<div class="points">${dots}</div>` +
        `<button id="next" class="fleche" ${i === total - 1 ? 'disabled' : ''} aria-label="Page suivante">▶</button></nav>`;
      document.getElementById('prev').onclick = () => aller(i - 1);
      document.getElementById('next').onclick = () => aller(i + 1);
      document.getElementById('lire').onclick = () => { lectureAuto = !lectureAuto; if (lectureAuto) { rendre(); parler(); } else { speechSynthesis && speechSynthesis.cancel(); rendre(); } };
      const enc = document.getElementById('encore'); if (enc) enc.onclick = () => aller(0);
    }
    function aller(k) {
      if (k < 0 || k >= total) return;
      i = k; if ('speechSynthesis' in window) speechSynthesis.cancel();
      rendre(); window.scrollTo({ top: 0, behavior: 'smooth' });
      if (lectureAuto) setTimeout(parler, 250);
    }
    document.addEventListener('keydown', e => { if (e.key === 'ArrowRight') aller(i + 1); if (e.key === 'ArrowLeft') aller(i - 1); });
    let x0 = null;
    document.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    document.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 60) aller(i + (dx < 0 ? 1 : -1)); x0 = null; });
    rendre();
  };
})();
