// Thèmes partagés par la feuille d'objectifs et le calendrier.
// couleurs : une par mois · motifs : numéro de motif par mois (0 = aucun)
// motifObjectifs : motif des titres de la feuille d'objectifs
const THEMES = [
  {
    id: 'original', nom: 'Original',
    couleurs: ['#3a6ea5', '#b5487a', '#3f9b6e', '#2e9aa6', '#6aa843', '#e2862f', '#d9473f', '#c98f12', '#9a5b3c', '#c75a28', '#5f5294', '#1f6f5c'],
    motifs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], motifObjectifs: 0,
    texte: '#fff', titre: '#222', accent: '#1f3a5f', police: '"Segoe UI", system-ui, Arial, sans-serif'
  },
  {
    id: 'pastel', nom: 'Pastel douceur', clair: true,
    couleurs: ['#a8c8e8', '#f4b6c8', '#b8e0c8', '#a8dcd8', '#cde6a8', '#f8c8a0', '#f4a8a0', '#f4d890', '#d8bca8', '#f0b898', '#c8bce8', '#a8d0c0'],
    motifs: [2, 5, 2, 5, 2, 5, 2, 5, 2, 5, 2, 12], motifObjectifs: 2,
    texte: '#2d3440', titre: '#5a6b8c', accent: '#b8cfe8', police: '"Segoe UI", system-ui, Arial, sans-serif'
  },
  {
    id: 'nature', nom: 'Nature & forêt',
    couleurs: ['#4f6f52', '#5d7a45', '#6f8f3a', '#4f8a5b', '#3f7a4a', '#6b8e23', '#7d7a32', '#957438', '#8b5e3c', '#9c5a2c', '#6e5a45', '#3e5c4a'],
    motifs: [9, 7, 5, 7, 5, 7, 9, 7, 9, 7, 9, 12], motifObjectifs: 7,
    texte: '#fff', titre: '#3f5f42', accent: '#4f6f52', police: 'Georgia, "Times New Roman", serif'
  },
  {
    id: 'ocean', nom: 'Océan',
    couleurs: ['#1b4f72', '#1f618d', '#2471a3', '#148f9a', '#17a2b8', '#0e8a9c', '#127fa8', '#0f6f8f', '#1a5d7a', '#22577a', '#2c3e70', '#1b3a5c'],
    motifs: [7, 5, 7, 5, 7, 5, 7, 5, 7, 5, 7, 5], motifObjectifs: 7,
    texte: '#fff', titre: '#1b4f72', accent: '#1f618d', police: '"Segoe UI", system-ui, Arial, sans-serif'
  },
  {
    id: 'elegant', nom: 'Élégant noir & or',
    couleurs: ['#1c1c1c', '#2a2024', '#1f2629', '#202620', '#26231b', '#2a1f1f', '#1c1c1c', '#2a2024', '#1f2629', '#202620', '#26231b', '#2a1f1f'],
    motifs: [9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1], motifObjectifs: 9,
    texte: '#d4af37', titre: '#1c1c1c', accent: '#1c1c1c', police: 'Georgia, "Times New Roman", serif'
  },
  {
    id: 'enfants', nom: 'Arc-en-ciel (enfants)',
    couleurs: ['#ff595e', '#ff924c', '#e0a800', '#8ac926', '#52a675', '#1982c4', '#4267ac', '#6a4c93', '#e85d9b', '#ff7b54', '#36b5a2', '#f15bb5'],
    motifs: [2, 8, 3, 4, 5, 6, 7, 8, 2, 3, 4, 12], motifObjectifs: 2,
    texte: '#fff', titre: '#ff595e', accent: '#1982c4', police: '"Comic Sans MS", "Chalkboard SE", "Segoe Print", cursive'
  },
  {
    id: 'eco', nom: 'Éco-encre (noir & blanc)', eco: true,
    couleurs: Array(12).fill('#333333'),
    motifs: Array(12).fill(0), motifObjectifs: 0,
    texte: '#222', titre: '#222', accent: '#333333', police: '"Segoe UI", system-ui, Arial, sans-serif'
  }
];

document.head.insertAdjacentHTML('beforeend', `<style>
  body { font-family: var(--police); }
  .p1  { background-image: repeating-linear-gradient(45deg, rgba(255,255,255,.16) 0 3mm, transparent 3mm 6mm); }
  .p2  { background-image: radial-gradient(rgba(255,255,255,.28) 22%, transparent 24%); background-size: 6mm 6mm; }
  .p3  { background-image: linear-gradient(135deg, rgba(255,255,255,.18) 25%, transparent 25%), linear-gradient(225deg, rgba(255,255,255,.18) 25%, transparent 25%),
                           linear-gradient(315deg, rgba(255,255,255,.18) 25%, transparent 25%), linear-gradient(45deg, rgba(255,255,255,.18) 25%, transparent 25%);
         background-size: 8mm 8mm; background-position: -4mm 0, -4mm 0, 0 0, 0 0; }
  .p4  { background-image: conic-gradient(rgba(255,255,255,.15) 25%, transparent 0 50%, rgba(255,255,255,.15) 0 75%, transparent 0); background-size: 8mm 8mm; }
  .p5  { background-image: radial-gradient(circle, transparent 35%, rgba(255,255,255,.25) 37% 47%, transparent 49%); background-size: 9mm 9mm; }
  .p6  { background-image: repeating-conic-gradient(from 0deg at 88% 50%, rgba(255,255,255,.14) 0 5deg, transparent 5deg 10deg); }
  .p7  { background-image: radial-gradient(circle at 50% 100%, transparent 45%, rgba(255,255,255,.25) 47% 57%, transparent 59%); background-size: 8mm 4mm; }
  .p8  { background-image: conic-gradient(from -30deg at 50% 0, rgba(255,255,255,.22) 60deg, transparent 0); background-size: 7mm 6mm; }
  .p9  { background-image: repeating-linear-gradient(45deg, rgba(255,255,255,.14) 0 .5mm, transparent .5mm 3.5mm), repeating-linear-gradient(-45deg, rgba(255,255,255,.14) 0 .5mm, transparent .5mm 3.5mm); }
  .p10 { background-image: linear-gradient(45deg, rgba(255,255,255,.17) 25%, transparent 25% 75%, rgba(255,255,255,.17) 75%),
                           linear-gradient(-45deg, rgba(255,255,255,.17) 25%, transparent 25% 75%, rgba(255,255,255,.17) 75%); background-size: 8mm 8mm; }
  .p11 { background-image: linear-gradient(rgba(255,255,255,.2) .5mm, transparent .5mm), linear-gradient(90deg, rgba(255,255,255,.2) .5mm, transparent .5mm); background-size: 5mm 5mm; }
  .p12 { background-image: radial-gradient(rgba(255,255,255,.45) 12%, transparent 14%), radial-gradient(rgba(255,255,255,.25) 18%, transparent 20%);
         background-size: 5mm 5mm, 11mm 11mm; background-position: 0 0, 2.5mm 3mm; }

  .installer.attention { animation: appel 1.1s ease-in-out 8; outline: 3px solid #fff; outline-offset: 2px; }
  @keyframes appel { 50% { transform: scale(1.08); } }

  body.clair .hd, body.clair .cell.we .d, body.clair .mini th, body.clair .mini td.we, body.clair .obj { color: color-mix(in srgb, var(--c) 50%, #000); }

  body.eco .ribbon { display: none; }
  body.eco .band, body.eco .mh, body.eco .page > h2 { background: #fff !important; color: #222 !important; border: .5mm solid #333; text-shadow: none; }
  body.eco .cell.we, body.eco .cell.fe, body.eco .mini td.fe { background: #fff !important; }
  /* Éco-encre : noir pur uniquement, car les gris sont tramés par une cartouche noire seule et paraissent flous. */
  body.eco, body.eco .page { color: #000; }
  body.eco * { text-shadow: none !important; }
  body.eco .band, body.eco .page > h2 { color: #000 !important; border: .6mm solid #000; }
  body.eco .mh { color: #000 !important; border: 0; border-bottom: .5mm solid #000; }
  body.eco .band .num { opacity: 1; color: #fff; -webkit-text-stroke: .5mm #000; }
  body.eco .band .side, body.eco .band .yr { color: #000; opacity: 1; font-size: 10.5pt; }
  body.eco .prog { background: #fff; border: .3mm solid #000; }
  body.eco .prog i { background: #000; }
  body.eco .hd { color: #000; border-bottom: .6mm solid #000; }
  body.eco .wk { color: #000; font-size: 8.5pt; font-weight: 600; }
  body.eco .cell { background: #fff !important; border: .5mm solid #000; }
  body.eco .cell .d, body.eco .cell.we .d { color: #000; }
  body.eco .cell .j { color: #000; font-size: 7pt; }
  body.eco .cell .f { color: #000; font-size: 8.5pt; }
  body.eco .cell.fe { border: 1mm solid #000; }
  body.eco .cell.fe::before { background: #000; }
  body.eco .cell.out { border: .35mm dashed #000; }
  body.eco .cell.out .d { color: #000; font-weight: 300; }
  body.eco .obj { color: #000; }
  body.eco .obj .ligne { border-bottom: .6mm solid #000; }
  body.eco .cover .sub, body.eco .leg { color: #000; }
  body.eco .mini { background: #fff; border: .3mm solid #000; }
  body.eco .mini th, body.eco .mini td { color: #000; }
  body.eco .mini td.fe { border: .4mm solid #000; border-radius: 1mm; font-weight: 800; text-decoration: underline; }
  body.eco .line { border-bottom-color: #000; }
  body.eco .box, body.eco th, body.eco td, body.eco .check { border-color: #000 !important; }
  body.eco th { background: #fff; }
  body.eco .sub, body.eco .tip, body.eco .small { color: #000; }
</style>`);

function themeActif() {
  let id = new URLSearchParams(location.search).get('theme');
  if (!id) { try { id = localStorage.getItem('theme'); } catch (e) {} }
  return THEMES.find(t => t.id === id) || THEMES[0];
}

function appliquerTheme(t) {
  const s = document.body.style;
  s.setProperty('--police', t.police);
  s.setProperty('--t', t.texte);
  s.setProperty('--titre', t.titre);
  s.setProperty('--accent', t.accent);
  document.body.classList.toggle('eco', !!t.eco);
  document.body.classList.toggle('clair', !!t.clair);
  try { localStorage.setItem('theme', t.id); } catch (e) {}
  majUrl('theme', t.id);
}

function majUrl(cle, valeur) {
  try {
    const u = new URL(location.href);
    u.searchParams.set(cle, valeur);
    history.replaceState(null, '', u);
  } catch (e) {}
}

function menuThemes(select, surChangement) {
  select.innerHTML = THEMES.map(t => `<option value="${t.id}">🎨 Thème : ${t.nom}</option>`).join('');
  select.value = themeActif().id;
  select.onchange = () => surChangement(THEMES.find(t => t.id === select.value));
}

// Application installable (téléphone, tablette, ordinateur) et utilisable hors ligne.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
let invitationInstall = null;
addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  invitationInstall = e;
  document.querySelectorAll('.installer').forEach(b => b.hidden = false);
});
addEventListener('appinstalled', () => document.querySelectorAll('.installer').forEach(b => b.hidden = true));

// Sur téléphone, le bouton est toujours visible : le navigateur ne propose pas toujours l'installation
// automatique (refus précédent, iPhone, navigateur intégré à WhatsApp ou Gmail), on affiche alors la marche à suivre.
// Sur ordinateur, il n'apparaît que si l'installation automatique est possible (sinon l'appli est souvent déjà installée).
function boutonInstaller(bouton) {
  const ua = navigator.userAgent;
  const dejaInstalle = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const mobile = ios || /android|mobile/i.test(ua);
  bouton.hidden = dejaInstalle || location.protocol === 'file:' || !(invitationInstall || mobile);
  const adresse = new URL(location.href);
  if (adresse.searchParams.has('installer')) {
    adresse.searchParams.delete('installer');
    history.replaceState(null, '', adresse);
    if (!bouton.hidden) { bouton.classList.add('attention'); bouton.scrollIntoView({ block: 'center' }); }
  }
  bouton.onclick = async () => {
    if (invitationInstall) {
      invitationInstall.prompt();
      const { outcome } = await invitationInstall.userChoice;
      if (outcome === 'accepted') bouton.hidden = true;
      invitationInstall = null;
      return;
    }
    const integre = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Messenger|GSA\/|; wv\)/i.test(ua);
    if (integre) {
      // Les navigateurs intégrés (Facebook, WhatsApp…) ne savent pas installer d'appli : on rouvre la page dans le vrai navigateur.
      const u = new URL(location.href);
      u.hash = '';
      u.searchParams.set('installer', '1');
      if (/android/i.test(ua)) {
        location.href = 'intent://' + u.href.replace(/^https?:\/\//, '') +
          '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(u.href) + ';end';
        return;
      }
      if (ios) {
        location.href = 'x-safari-' + u.href;
        setTimeout(() => { if (!document.hidden) alert("Touche le menu ⋯ puis « Ouvrir dans Safari », et touche à nouveau « Installer l'appli »."); }, 1500);
        return;
      }
    }
    let aide;
    if (integre) aide = "Tu es dans le navigateur d'une autre appli (WhatsApp, Gmail, Facebook…), qui ne permet pas l'installation.\n\nTouche le menu ⋮ ou ⋯ puis « Ouvrir dans le navigateur » (Chrome ou Safari), et touche à nouveau « Installer l'appli ».";
    else if (ios && !/Safari/i.test(ua) || /CriOS|FxiOS|EdgiOS/i.test(ua)) aide = "Sur iPhone ou iPad :\n\n1. Touche le bouton Partager (carré avec une flèche vers le haut).\n2. Choisis « Sur l'écran d'accueil ».\n3. Touche « Ajouter ».\n\nSi tu ne le vois pas, ouvre ce lien dans Safari.";
    else if (ios) aide = "Sur iPhone ou iPad :\n\n1. Touche le bouton Partager (carré avec une flèche vers le haut) en bas de Safari.\n2. Choisis « Sur l'écran d'accueil ».\n3. Touche « Ajouter ».";
    else if (/SamsungBrowser/i.test(ua)) aide = "Sur Samsung Internet :\n\nTouche le menu ☰ en bas, puis « Ajouter page à » et « Écran d'accueil ».";
    else if (/Firefox/i.test(ua)) aide = "Sur Firefox :\n\nTouche le menu ⋮ puis « Installer » ou « Ajouter à l'écran d'accueil ».";
    else aide = "Sur Android (Chrome) :\n\nTouche le menu ⋮ en haut à droite, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».\n\nSi l'appli est déjà installée, elle est sur ton écran d'accueil.";
    alert(aide);
  };
}

// Les liens entre les deux pages n'existent qu'en ligne : en local, elles sont dans des dossiers séparés.
function lienEntrePages(a, page) {
  if (location.protocol === 'file:') { a.style.display = 'none'; return; }
  a.onclick = e => { e.preventDefault(); location.href = page + '?theme=' + themeActif().id; };
}
