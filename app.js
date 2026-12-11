/* Moteur des leçons. Tout reste dans le navigateur de la personne : aucun envoi, aucun compte. */
const $ = document.getElementById('app');
const CLE = 'coreen-essai-1';
let etat = { lecons: {}, rappels: {} };
try { etat = { ...etat, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch {}
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch {} };
const jour = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const gras = (t) => t.replace(/\*\*(.+?)\*\*/g, '<em>$1</em>');
const trou = (t) => t.replace('____', '<span aria-label="à compléter">(　　　)</span>');
const melange = (a) => { a = [...a]; for (let n = a.length - 1; n > 0; n--) { const r = Math.floor(Math.random() * (n + 1)); [a[n], a[r]] = [a[r], a[n]]; } return a; };
const voix = 'speechSynthesis' in window;
function dire(t) { if (!voix) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.rate = 0.85; speechSynthesis.speak(u); }
function afficher(html, classe = '') { $.className = classe; if (voix) speechSynthesis.cancel(); $.innerHTML = html.replace(/ ([!?:»])/g, '\u00a0$1').replace(/du coup/g, 'du\u00a0coup').replace(/« /g, '«\u00a0'); scrollTo(0, 0); $.focus({ preventScroll: true }); }
const q = (s) => $.querySelector(s);
const qq = (s) => [...$.querySelectorAll(s)];

const photo = (l, petite) => `<div class="photo ${petite ? 'petite' : ''}"><div class="img">${SCENES[l.photo]}</div><div class="legende"><p class="ko" lang="ko">${l.cible.ko.join(' ')}</p><p class="doux">${l.cible.fr}</p></div></div>`;

function accueil() {
  const faites = LECONS.filter((l) => etat.lecons[l.id]);
  const anciennes = faites.filter((l) => etat.lecons[l.id].jour !== jour() && etat.rappels[l.id]?.jour !== jour());
  const suivante = LECONS.find((l) => !etat.lecons[l.id]);
  const n = faites.length;
  // Ce qu'on propose en grand : d'abord le rappel, puis la prochaine leçon, puis l'album.
  const [scene, titre, sous, bouton, action] = anciennes.length
    ? [SCENES[anciennes[0].scene], 'Tu t’en souviens encore ?', `${anciennes.length > 1 ? `${anciennes.length} phrases` : 'Une phrase'} à reconstruire, sans aide`, 'Vérifier', () => rappel(anciennes)]
    : suivante
      ? [SCENES[suivante.scene], suivante.cible.fr, 'Saurais-tu le dire ? Quelques minutes', 'Commencer', () => lecon(suivante)]
      : [SCENES.vol, 'Tes trois photos sont prêtes', 'Reviens demain pour voir ce qui est resté', 'Voir mon album', album];
  const autres = LECONS.filter((l) => anciennes.length || l !== suivante);
  afficher(`<div class="tete"><h1>On dit comment ?</h1>${n ? `<button class="lien" id="album">Mon album (${n})</button>` : '<span class="doux petit">Niveau intermédiaire</span>'}</div>
    <div class="scene">${scene}</div>
    <div class="corps"><h2 class="phrase-fr">${titre}</h2><p class="doux">${sous}</p><button class="btn" id="go">${bouton}</button>
    <p class="doux petit suite">${suivante || anciennes.length ? (n ? 'Les leçons' : 'Ensuite') : 'Refaire une leçon'}</p></div>
    <div class="liste">${autres.map((l) => `<button class="rang" data-id="${l.id}"><span class="vignette">${SCENES[l.scene]}</span><span class="t"><b>${l.titre}</b><span class="doux petit">${l.sous}</span></span>${etat.lecons[l.id] ? '<span class="fait"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="cache">Fait</span></span>' : ''}</button>`).join('')}</div>
    <div class="pousse"></div><div class="corps bas-page">${n ? '<button class="btn clair" id="avis">Donner mon avis</button>' : ''}<p class="doux petit">Version d’essai. Pas de compte, rien n’est envoyé.</p></div>`, 'accueil');
  q('#go').onclick = action;
  qq('.rang').forEach((b) => (b.onclick = () => lecon(LECONS.find((l) => l.id === b.dataset.id))));
  if (n) { q('#avis').onclick = avis; q('#album').onclick = album; }
}

function album() {
  const manquent = LECONS.some((l) => !etat.lecons[l.id]);
  afficher(`<h1>Ton album de phrases</h1><p class="doux">Une phrase apprise, une photo. Touche une photo pour la revoir.</p>
    <div class="grille">${LECONS.map((l) => etat.lecons[l.id] ? `<button class="carte" data-id="${l.id}">${photo(l, true)}</button>` : `<div class="photo petite vide"><div class="img"></div><div class="legende"><p class="doux">À venir</p></div></div>`).join('')}</div>
    <div class="pousse"></div><div class="bas"><button class="btn">${manquent ? 'Continuer l’album' : 'Retour à l’accueil'}</button></div>`);
  q('.bas .btn').onclick = accueil;
  qq('.carte').forEach((b) => (b.onclick = () => grande(LECONS.find((l) => l.id === b.dataset.id))));
}

/** Une photo en grand, avec écoute et partage. */
function grande(l) {
  afficher(`<h1 class="cache">${l.cible.fr}</h1>${photo(l)}<div class="pousse"></div><div class="bas">${voix ? '<button class="btn clair" id="son">Écouter</button>' : ''}<button class="btn clair" id="part">Partager la photo</button><button class="btn">Retour à l’album</button></div>`);
  if (voix) q('#son').onclick = () => dire(l.cible.ko.join(' '));
  q('#part').onclick = () => partager(l);
  q('.bas .btn:last-child').onclick = album;
}

/** Fabrique l'image (dessin + légende), puis la partage ou l'enregistre. */
async function partager(l) {
  await document.fonts.load('700 60px Pretendard', '가'); await document.fonts.load('400 34px Pretendard', 'a');
  const im = new Image();
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SCENES[l.photo].replace('<svg ', `<svg width="1000" height="750" `));
  await im.decode();
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1080;
  const x = c.getContext('2d'), st = getComputedStyle(document.documentElement), v = (n) => st.getPropertyValue(n).trim();
  x.fillStyle = v('--surface'); x.fillRect(0, 0, 1080, 1080); x.drawImage(im, 40, 40, 1000, 750);
  const ecrire = (t, taille, poids, y, coul) => { x.fillStyle = coul; x.textAlign = 'center'; do { x.font = `${poids} ${taille}px Pretendard, sans-serif`; taille -= 2; } while (x.measureText(t).width > 1000); x.fillText(t, 540, y); };
  ecrire(l.cible.ko.join(' '), 68, 700, 905, v('--texte')); ecrire(l.cible.fr, 36, 400, 980, v('--texte-2'));
  const b = await new Promise((r) => c.toBlob(r, 'image/png')), f = new File([b], 'ma-phrase.png', { type: 'image/png' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch {} return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

function cadre(part, html) {
  afficher(`<div class="haut"><div class="piste" role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(part * 100)}"><i style="width:${part * 100}%"></i></div><button class="fermer" aria-label="Quitter la leçon"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>${html}`);
  q('.fermer').onclick = accueil;
}

/** Réponse : message, son, bouton Continuer. */
function retour(juste, titre, texte, ko, suite) {
  const d = document.createElement('div');
  d.innerHTML = `<div class="retour ${juste ? 'juste' : ''}" role="status"><h2>${titre}</h2><p>${texte}</p></div><div class="bas"><button class="btn">Continuer</button></div>`;
  $.append(d);
  if (ko && voix) {
    const s = document.createElement('button'); s.className = 'son'; s.textContent = 'Écouter'; s.onclick = () => dire(ko);
    d.querySelector('.retour').append(s); dire(ko);
  }
  const b = d.querySelector('.btn'); b.onclick = suite; b.focus({ preventScroll: true });
  d.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}

function lecon(l) {
  const total = l.etapes.length + 2, debut = Date.now();
  let savait = false, justes = 0, notees = 0;
  // 1. La phrase à atteindre
  cadre(0.03, `<div class="photo"><div class="img">${SCENES[l.scene]}</div></div><p class="doux consigne">Saurais-tu dire ça en coréen ?</p><h1 class="phrase-fr">${l.cible.fr}</h1><p class="doux">Essaie à voix haute. Si tu bloques, c’est normal : on y arrive ensemble.</p><div class="pousse"></div><div class="bas duo"><button class="btn clair">Oui, je crois</button><button class="btn">Pas encore</button></div>`);
  const [oui, non] = qq('.bas .btn');
  oui.onclick = () => { savait = true; etape(0); };
  non.onclick = () => etape(0);

  function etape(n) {
    if (n === l.etapes.length) {
      return construire({ ...l.cible, scene: l.scene, y: l.fin }, (n + 1) / total, 'Ta phrase du début. À toi !', (ok) => bilan(ok));
    }
    const e = l.etapes[n], part = (n + 1) / total, suite = () => etape(n + 1);
    if (e.type === 'lecon') {
      cadre(part, `<div class="bloc"><h1 class="forme" lang="ko">${e.forme}</h1><p style="text-align:center;font-weight:600">${e.sens}</p></div>
        <p>${e.texte}</p>
        <div class="bloc"><p class="ko" lang="ko">${gras(e.ex[0])}</p><p class="doux">${e.ex[1]}</p>${voix ? '<button class="son gris">Écouter</button>' : ''}</div>
        <div class="bloc">${e.regles.map(([a, b], i) => `<h2 style="${i ? 'margin-top:14px' : ''}">${a}</h2><p class="conj">${b}</p>`).join('')}</div>
        <div class="pousse"></div><div class="bas"><button class="btn">J’essaie</button></div>`);
      if (q('.son')) q('.son').onclick = () => dire(e.ex[0].replaceAll('**', ''));
      q('.bas .btn').onclick = suite;
    } else if (e.type === 'choix') {
      const o = melange(e.o);
      cadre(part, `<h1>${e.q}</h1>
        ${e.ko ? `<div class="bloc"><p class="ko" lang="ko">${trou(e.ko)}</p></div>` : ''}
        ${e.mots ? `<div class="bloc mots">${e.mots.map(([a, b]) => `<span class="ko" lang="ko">${a}</span><span>${b}</span>`).join('')}</div>` : ''}
        ${e.blocs ? `<div class="bloc blocs">${e.blocs.map(([a, b]) => `<div><b lang="ko">${a}</b><span>${b}</span></div>`).join('')}</div>` : ''}
        ${e.aide ? `<p class="doux">${e.aide}</p>` : ''}
        <div class="choixs">${o.map((x) => `<button class="opt ${e.optKo ? 'k' : ''}" ${e.optKo ? 'lang="ko"' : ''}>${x}</button>`).join('')}</div>`);
      const bs = qq('.opt');
      bs.forEach((b, i) => (b.onclick = () => {
        const ok = o[i] === e.o[0]; notees++; if (ok) justes++;
        bs.forEach((x, k) => { x.disabled = true; if (o[k] === e.o[0]) x.classList.add('juste'); });
        if (!ok) b.classList.add('faux');
        const ko = e.ko ? e.ko.replace('____', e.o[0]) : e.optKo ? e.o[0] : e.blocs ? e.blocs.map((x) => x[0]).join('') : '';
        retour(ok, ok ? 'Bien vu !' : 'Pas cette fois', e.y, ko, suite);
      }));
    } else {
      construire(e, part, 'Construis la phrase', (ok) => { notees++; if (ok) justes++; suite(); });
    }
  }

  function bilan(ok) {
    const minutes = Math.max(1, Math.round((Date.now() - debut) / 60000));
    etat.lecons[l.id] = { jour: jour(), savait, ok, justes, notees, minutes };
    garder();
    cadre(1, `<h1>Nouvelle photo</h1>${photo(l)}<p class="centre">${savait ? 'Confirmé : tu sais la dire.' : ok ? 'Tout à l’heure, tu bloquais.<br>Plus maintenant.' : 'Tu l’as construite, elle va rentrer.'}</p>
      <div class="pousse"></div><div class="bas"><button class="btn clair">Partager la photo</button><button class="btn">Continuer</button></div>`);
    const [a, b] = qq('.bas .btn'); a.onclick = () => partager(l); b.onclick = accueil;
  }
}

/** Phrase à reconstruire avec des mots en désordre. `fini(reussiDuPremierCoup)` */
function construire(e, part, consigne, fini) {
  const mots = melange([...e.ko, ...e.pieges]);
  let choisis = [], essais = 0;
  cadre(part, `<div class="photo"><div class="img basse">${SCENES[e.scene]}</div><div class="ligne" role="group" aria-label="Ta phrase" lang="ko"></div></div>
    <p class="doux consigne">${consigne}</p><h1 class="phrase-fr">${e.fr}</h1>${e.aide ? `<p class="doux">${e.aide}</p>` : ''}
    <p class="ordre"><b>Touche les mots dans l’ordre.</b> <span class="doux">${e.pieges.length > 1 ? `${e.pieges.length} mots en trop.` : 'Un mot en trop.'}</span></p>
    <div class="reserve" lang="ko">${mots.map((m, i) => `<button class="mot" data-i="${i}">${m}</button>`).join('')}</div>
    <div id="msg" role="status"></div><div class="pousse"></div><div class="bas valider"><button class="btn" disabled>Vérifier</button></div>`);
  const ligne = q('.ligne'), ok = q('.valider .btn');
  const dessiner = () => {
    ligne.innerHTML = choisis.map((i) => `<button class="mot" data-i="${i}" aria-label="Retirer ${mots[i]}">${mots[i]}</button>`).join('') + e.ko.slice(choisis.length).map((_, k) => `<span class="trait ${k ? '' : 'actif'}"></span>`).join('');
    ligne.querySelectorAll('.mot').forEach((b) => (b.onclick = () => { const i = +b.dataset.i; choisis = choisis.filter((x) => x !== i); q('#msg').innerHTML = ''; dessiner(); q(`.reserve .mot[data-i="${i}"]`).focus(); }));
    qq('.reserve .mot').forEach((b) => (b.disabled = choisis.includes(+b.dataset.i)));
    ok.disabled = choisis.length !== e.ko.length;
  };
  qq('.reserve .mot').forEach((b) => (b.onclick = () => { if (choisis.length >= e.ko.length) return; choisis.push(+b.dataset.i); q('#msg').innerHTML = ''; dessiner(); (choisis.length === e.ko.length ? ok : q('.reserve .mot:not(:disabled)')).focus(); }));
  ok.onclick = () => {
    const juste = choisis.map((i) => mots[i]).join(' ') === e.ko.join(' ');
    essais++;
    if (!juste && essais < 2) { q('#msg').innerHTML = '<div class="retour"><h2>Presque</h2><p>Un mot n’est pas le bon, ou pas à sa place. Touche un mot de ta phrase pour le retirer.</p></div>'; q('.valider').scrollIntoView({ block: 'end' }); return; }
    q('#msg').innerHTML = ''; q('.valider').remove(); qq('.mot').forEach((b) => (b.disabled = true));
    const bon = e.ko.join(' ');
    if (!juste) ligne.innerHTML = e.ko.map((m) => `<button class="mot" disabled>${m}</button>`).join('');
    retour(juste, juste ? (essais === 1 ? 'Du premier coup !' : 'C’est ça !') : 'La bonne phrase est au-dessus', e.y, bon, () => fini(juste && essais === 1));
  };
  dessiner();
}

function rappel(liste) {
  let bons = 0;
  (function suivant(n) {
    if (n === liste.length) {
      garder();
      cadre(1, `<h1>${bons} sur ${liste.length} du premier coup</h1><p class="doux">${bons === liste.length ? 'C’est bien resté.' : 'Refais la leçon quand tu veux, ça reviendra vite.'}</p><div class="pousse"></div><div class="bas"><button class="btn">Retour à l’accueil</button><button class="btn clair">Donner mon avis</button></div>`);
      const [a, b] = qq('.bas .btn'); a.onclick = accueil; b.onclick = avis; return;
    }
    const l = liste[n];
    construire({ ...l.cible, scene: l.scene, y: l.fin }, n / liste.length, 'Comment dirais-tu ça ?', (ok) => { if (ok) bons++; etat.rappels[l.id] = { jour: jour(), ok }; garder(); suivant(n + 1); });
  })(0);
}

function avis() {
  const radio = (nom, o) => o.map((x) => `<label class="choix"><input type="radio" name="${nom}" value="${x}">${x}</label>`).join('');
  afficher(`<h1>Ton avis, même s’il pique</h1><p class="doux">C’est une version d’essai : ce qui était ennuyeux m’aide plus qu’un compliment.</p>
    <form><fieldset><legend>Tu aurais envie d’une quatrième leçon ?</legend>${radio('envie', ['Oui, tout de suite', 'Peut-être', 'Non'])}</fieldset>
    <fieldset><legend>C’était…</legend>${radio('niveau', ['Trop facile', 'Bien', 'Trop dur'])}</fieldset>
    <label class="lab" for="ennui">Qu’est-ce qui était ennuyeux ou gênant ?</label><textarea id="ennui"></textarea>
    <label class="lab" for="autre">Tu utilises quoi pour apprendre ? Qu’est-ce que ça fait mieux ?</label><textarea id="autre"></textarea></form>
    <div class="bas" style="margin-top:0"><button class="btn" id="env">Copier mes réponses</button><button class="btn clair" id="ret">Retour à l’accueil</button></div>
    <p class="doux petit" style="margin:14px 0 0">Le texte copié contient aussi tes résultats aux leçons. Colle-le à la personne qui t’a envoyé ce lien.</p><div id="msg" role="status"></div>`);
  q('#ret').onclick = accueil;
  q('#env').onclick = async () => {
    const v = (n) => q(`input[name=${n}]:checked`)?.value ?? '(sans réponse)';
    const t = ['Mon avis sur l’essai de coréen', `Envie d’une suite : ${v('envie')}`, `Niveau : ${v('niveau')}`, `Ennui, gêne : ${q('#ennui').value || '-'}`, `Ce que j’utilise : ${q('#autre').value || '-'}`, '',
      ...LECONS.map((l) => { const x = etat.lecons[l.id], r = etat.rappels[l.id]; return `${l.titre} : ${x ? `${x.justes}/${x.notees}, phrase finale ${x.ok ? 'réussie du premier coup' : 'pas du premier coup'}${x.savait ? ' (pensait déjà savoir)' : ''}, ${x.minutes} min` : 'pas faite'}${r ? `, rappel ${r.ok ? 'réussi du premier coup' : 'pas du premier coup'}` : ''}`; })].join('\n');
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch {}
    q('#msg').innerHTML = ok ? '<div class="retour juste"><h2>Copié !</h2><p>Tu peux maintenant le coller dans un message.</p></div>' : '<div class="retour juste"><h2>Copie ce texte</h2><textarea aria-label="Texte à copier" readonly rows="9" style="margin:8px 0 0"></textarea></div>';
    if (!ok) { const z = q('#msg textarea'); z.value = t; z.focus(); z.select(); }
    q('#msg').scrollIntoView({ block: 'end' });
  };
}

accueil();
