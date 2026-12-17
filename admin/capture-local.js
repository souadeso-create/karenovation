// Fichier temporaire (non publié) : chantier de démonstration et scènes pour capturer les écrans du tuto vidéo.
const q = new URLSearchParams(location.search);
if (q.get("film")) Object.defineProperty(window, "devicePixelRatio", { get: () => 1, configurable: true }); // 3D plus légère pendant le film
const attendre = ms => new Promise(r => setTimeout(r, ms));
const jour = (j, h = 9, m = 0) => { const d = new Date(); d.setDate(d.getDate() - j); d.setHours(h, m, 0, 0); return d.toISOString(); };
const L = "c1a00000-0000-4000-8000-00000000000a", R = "c1a00000-0000-4000-8000-00000000000b", B = "c1a00000-0000-4000-8000-00000000000c";
const DL = "d0c00000-0000-4000-8000-00000000000a", DR = "d0c00000-0000-4000-8000-00000000000b", DB = "d0c00000-0000-4000-8000-00000000000c";
const ecrire = (t, v) => localStorage.setItem("ka_admin_" + t, JSON.stringify(v));
let n = 0; const id = () => `e0e00000-0000-4000-8000-${String(++n).padStart(12, "0")}`;

async function enDataURL(nom) {
  const b = await (await fetch("capture-photos/" + nom + ".jpg")).blob();
  return new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); });
}
function signature() {
  const c = document.createElement("canvas"); c.width = 600; c.height = 260; const g = c.getContext("2d");
  g.fillStyle = "#fff"; g.fillRect(0, 0, 600, 260); g.strokeStyle = "#1b1a18"; g.lineWidth = 5; g.lineCap = g.lineJoin = "round";
  g.beginPath(); g.moveTo(60, 170); g.bezierCurveTo(110, 40, 150, 230, 200, 120); g.bezierCurveTo(240, 40, 260, 200, 320, 140);
  g.bezierCurveTo(360, 100, 380, 180, 430, 130); g.lineTo(540, 110); g.stroke(); return c.toDataURL("image/png");
}
async function semer() {
  localStorage.clear();
  const cl = (i, civ, nom, ville, tel) => ({ id: i, created_at: jour(20), civilite: civ, nom, ville, cp: "78700", adresse: "12 rue des Lilas", tel, archive: false });
  ecrire("clients", [cl(L, "M. et Mme", "Lambert", "Conflans-Sainte-Honorine", "06 12 34 56 78"), cl(R, "Mme", "Roux", "Poissy", "06 22 33 44 55"), cl(B, "M.", "Benali", "Andrésy", "06 98 76 54 32")]);
  const devis = (i, c, num, total, cli) => ({ id: i, created_at: jour(15), updated_at: jour(15), type: "devis", numero: num, date: jour(15).slice(0, 10), statut: "signe", objet: `Chantier - ${cli.civilite} ${cli.nom}`,
    sections: [{ titre: "Rénovation salle de bain", lignes: [{ designation: "Rénovation complète de la salle de bain", description: "", qte: 1, unite: "forfait", pu: total }] }],
    acompte_pct: 30, deja_regle: 0, client_id: c, client: { civilite: cli.civilite, nom: cli.nom, adresse: cli.adresse, cp: cli.cp, ville: cli.ville, tel: cli.tel }, total_ht: total, jeton: id(), signe_le: jour(14), signe_nom: cli.nom });
  const cls = { [L]: cl(L, "M. et Mme", "Lambert", "Conflans-Sainte-Honorine", "06 12 34 56 78"), [R]: cl(R, "Mme", "Roux", "Poissy", "06 22 33 44 55"), [B]: cl(B, "M.", "Benali", "Andrésy", "06 98 76 54 32") };
  ecrire("documents", [devis(DL, L, "DE-2610-31", 6480, cls[L]), devis(DR, R, "DE-2610-32", 4250, cls[R]), devis(DB, B, "DE-2609-27", 3100, cls[B])]);
  const ph = {}; for (const nom of ["bleu-avant", "etape-demolition", "etape-plomberie", "etape-etancheite", "etape-carrelage", "bleu-ensemble", "bleu-douche"]) ph[nom] = await enDataURL(nom);
  const e = (client_id, created_at, o) => ({ id: id(), client_id, created_at, etape: "pendant", fait: false, ...o });
  ecrire("carnet", [
    e(L, jour(6, 9), { type: "photo", etape: "avant", image: ph["bleu-avant"] }),
    e(L, jour(6, 9, 5), { type: "paiement", montant: 1944, texte: "Acompte par virement" }),
    e(L, jour(5, 8), { type: "photo", image: ph["etape-demolition"] }),
    e(L, jour(5, 10), { type: "imprevu", texte: "Tuyau en plomb derrière la baignoire, à remplacer" }),
    e(L, jour(5, 8), { type: "heures", fait: true, montant: 8 }),
    e(L, jour(5, 12), { type: "depense", montant: 35, categorie: "decharge", texte: "Gravats" }),
    e(L, jour(5, 12, 30), { type: "depense", montant: 48, categorie: "location", texte: "Perforateur" }),
    e(L, jour(4, 9), { type: "photo", image: ph["etape-plomberie"] }),
    e(L, jour(4, 11), { type: "note", texte: "Arrivée d'eau déplacée de 20 cm vers la gauche" }),
    e(L, jour(4, 8), { type: "heures", fait: true, montant: 7.5 }),
    e(L, jour(4, 17), { type: "depense", montant: 186.4, categorie: "fournitures", texte: "Colle, joints et primaire" }),
    e(L, jour(3, 9), { type: "photo", image: ph["etape-etancheite"] }),
    e(L, jour(3, 8), { type: "heures", fait: true, montant: 8 }),
    e(L, jour(3, 18), { type: "depense", montant: 62.3, categorie: "carburant", texte: "Plein du camion" }),
    e(L, jour(1, 10), { type: "photo", image: ph["etape-carrelage"] }),
    e(L, jour(1, 8), { type: "heures", fait: true, montant: 6.5 }),
    e(L, jour(1, 18), { type: "avancement", montant: 70 }),
    e(L, jour(2, 9), { type: "tache", texte: "Commander le meuble vasque 80 cm", fait: true }),
    e(L, jour(1, 12), { type: "tache", texte: "Poser les joints silicone" }),
    e(L, jour(1, 12, 5), { type: "tache", texte: "Prévenir Mme Lambert pour la livraison" }),
    e(L, jour(0, 15), { type: "photo", etape: "apres", image: ph["bleu-ensemble"] }),
    e(L, jour(0, 15, 2), { type: "photo", etape: "apres", image: ph["bleu-douche"] }),
    e(L, new Date(Date.now() - 2.25 * 3.6e6).toISOString(), { type: "heures", texte: "Pointage" }),
    e(R, jour(8), { type: "paiement", montant: 1275, texte: "Acompte" }),
    e(R, jour(7), { type: "depense", montant: 120, categorie: "fournitures", texte: "Colle et joints" }),
    e(B, jour(12), { type: "paiement", montant: 3100, texte: "Solde" }),
    e(B, jour(12), { type: "avancement", montant: 100 }),
    e(B, jour(13), { type: "photo", etape: "apres", image: ph["bleu-ensemble"] }),
    e(null, jour(2), { type: "depense", montant: 74.9, categorie: "carburant", texte: "Plein de la semaine" }),
    e(R, jour(-1, 9), { type: "rdv", texte: "Visite" }),
    e(B, jour(-4, 14), { type: "rdv", texte: "Passage sur le chantier" })
  ]);
  ecrire("receptions", [{ id: id(), created_at: jour(12), document_id: DB, data: { date: jour(12).slice(0, 10), sans_reserve: true, reserves: "", delai: "30 jours",
    photos: [ph["bleu-ensemble"], ph["bleu-douche"]], client_nom: "M. Benali", signature: signature(), signature_ent: null, signe_le: jour(12, 17) } }]);
  ecrire("simulations", []);
  ecrire("demandes", [
    { id: "de0a0000-0000-4000-8000-000000000001", created_at: jour(18, 19, 42), nom: "Mme Lambert", tel: "06 12 34 56 78", email: "lambert@exemple.fr", cp: "78700", ville: "Conflans-Sainte-Honorine",
      message: "Bonjour, nous voudrions refaire notre salle de bain : remplacer la baignoire par une douche à l'italienne, nouveau carrelage et meuble vasque. Pièce d'environ 2,60 × 2 m.", photos: [], statut: "nouvelle", client_id: null },
    { id: "de0a0000-0000-4000-8000-000000000002", created_at: jour(19, 11), nom: "M. Garcia", tel: "06 44 55 66 77", cp: "78300", ville: "Poissy", message: "Devis pour un WC suspendu.", photos: [], statut: "nouvelle", client_id: null }]);
}

// anneau « doigt » sur l'élément touché
function doigt(el) {
  if (!el) return; const r = el.getBoundingClientRect();
  const d = document.createElement("div");
  d.style.cssText = `position:fixed;z-index:9999;left:${r.left + r.width / 2 - 32}px;top:${r.top + r.height / 2 - 32}px;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.18);border:4px solid #fff;box-shadow:0 0 0 3px rgba(27,26,24,.4),0 6px 18px rgba(0,0,0,.3);pointer-events:none`;
  document.body.appendChild(d);
}
const voir = (el, marge = 90) => { if (!el) return; el.scrollIntoView({ block: "start" }); window.scrollBy(0, -marge); };
const $ = s => document.querySelector(s);
async function ouvrir(hash) { location.hash = hash; await attendre(1500); const e = document.getElementById("etat"); if (e) e.style.visibility = "hidden"; }
async function styliser() { // douche en zellige vert pour la démonstration
  const cb = $("#accentActif"); if (cb && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event("change", { bubbles: true })); }
  [...document.querySelectorAll("[data-mat-accent]")].find(x => /zellige vert/i.test(x.title))?.click();
  const f = $('[data-format="accent"]'); if (f) { f.value = "7.5x15"; f.dispatchEvent(new Event("change", { bubbles: true })); }
  await attendre(1200);
}

const SCENES = {
  async demande() { await ouvrir("#/demande/de0a0000-0000-4000-8000-000000000001"); await attendre(500); window.scrollTo(0, 0); doigt($("#versClient")); },
  async demandes() { await ouvrir("#/demandes"); doigt($(".liste .ligne-liste")); },
  async sim3d() {
    await ouvrir(`#/3d?client=${L}`); await attendre(3500); await styliser();
    voir($("#scene"), 70);
  },
  async consommables() {
    await ouvrir(`#/3d?client=${L}`); await attendre(3000);
    await styliser(); const f = $(".deroule-fournitures"); if (f) f.open = true; voir($('[data-commande="envoyer"]'), 640); doigt($('[data-commande="envoyer"]'));
  },
  async valider() {
    await ouvrir(`#/3d?client=${L}`); await attendre(3500); await styliser();
    window.confirm = () => true; Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => {} }, configurable: true });
    $("#validerClient").click(); await attendre(1500);
    const sims = JSON.parse(localStorage.getItem("ka_admin_simulations") || "[]"), sm = sims[sims.length - 1];
    localStorage.setItem("__simTest", JSON.stringify({ nom: "Salle de bain des Lambert", image: sm.image, choix: sm.data.choix, achats: sm.data.achats, valide_le: null, valide_nom: null, client: "M. et Mme Lambert" }));
    voir($("#validerClient"), 420); doigt($("#validerClient"));
  },
  async devis() { await ouvrir(`#/document/${DL}`); await attendre(800); voir($(".signe-ok") || $(".actions-doc"), 330); doigt($(".signe-ok")); },
  async accueil() { await ouvrir("#/accueil"); voir($("#chantiers")?.closest(".carte"), 70); await attendre(200); doigt($(".ligne-chantier")); },
  async installer() { await ouvrir("#/plus"); doigt($("#installer")); },
  async fiche() { await ouvrir(`#/client/${L}`); await attendre(800); window.scrollTo(0, 0); doigt([...document.querySelectorAll(".section-fiche > summary")].find(s => s.textContent.includes("Carnet"))); },
  async pointage() { await ouvrir(`#/client/${L}?carnet=1`); await attendre(800); voir($(".pointage"), 70); doigt($("#cPars")); },
  async photos() { await ouvrir(`#/client/${L}?carnet=1`); await attendre(800); voir($(".jour-carnet"), 70); doigt($(".jour-carnet .vignette")); },
  async depense() {
    await ouvrir(`#/client/${L}?carnet=1`); await attendre(800);
    $('[data-saisie="depense"]').click(); await attendre(200);
    $("#cCategorie").value = "carburant"; $("#cMontant").value = "62.30"; $("#cTexte").value = "Plein du camion";
    voir($("#cCategorie")?.closest(".carte"), 70); doigt($("#cOk"));
  },
  async bilan() { await ouvrir(`#/client/${L}?carnet=1`); await attendre(800); $('.resume-carnet [data-filtre="depense"]').click(); await attendre(300); voir($(".resume-carnet"), 70); doigt($(".reste-carnet")); },
  async paiements() { await ouvrir(`#/client/${L}?carnet=1`); await attendre(800); voir($(".paiements-carnet"), 70); doigt($('.paiements-carnet [data-saisie="paiement"]')); },
  async pv() { await ouvrir(`#/reception/${DB}`); await attendre(500); voir([...document.querySelectorAll("img")].find(i => i.alt === "Signature")?.closest(".carte"), 70); doigt($("#avisR")); },
  async avis() { await ouvrir(`#/reception/${DB}`); await attendre(500); window.open = () => {}; $("#avisR").click(); await attendre(300); doigt($('[data-par="wa"]')); },
  async avantapres() {
    await ouvrir(`#/client/${L}?carnet=1`); await attendre(800);
    let fichier = null; Object.defineProperty(navigator, "canShare", { value: () => true, configurable: true });
    Object.defineProperty(navigator, "share", { value: async o => { fichier = o.files[0]; }, configurable: true });
    $("#cMontage").click(); await attendre(200); $("[data-montage]").click(); await attendre(200); $("[data-montage]").click();
    for (let i = 0; i < 40 && !fichier; i++) await attendre(100);
    const img = document.createElement("img"); img.src = URL.createObjectURL(fichier);
    img.style.cssText = "position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#1b1a18;z-index:9998"; document.body.appendChild(img); await attendre(500);
  }
};


// ---------- Films : un doigt qui bouge, touche, fait défiler et tape, en temps réel ----------
let main = null;
function doigtMobile() {
  if (main) return main;
  main = document.createElement("div");
  main.style.cssText = "position:fixed;z-index:10000;left:200px;top:900px;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:rgba(255,255,255,.28);border:4px solid #fff;box-shadow:0 0 0 2px rgba(27,26,24,.45),0 8px 20px rgba(0,0,0,.35);pointer-events:none;transition:left .45s cubic-bezier(.3,.7,.3,1),top .45s cubic-bezier(.3,.7,.3,1),transform .12s";
  document.body.appendChild(main); return main;
}
async function defiler(el, marge = 120) {
  if (!el) return; const r = el.getBoundingClientRect();
  window.scrollTo({ top: window.scrollY + r.top - marge, behavior: "smooth" }); await attendre(750);
}
async function toucher(el, { cliquer = true, marge = 220 } = {}) {
  if (!el) return; const r0 = el.getBoundingClientRect();
  if (r0.top < 70 || r0.bottom > innerHeight - 90) await defiler(el, marge);
  const r = el.getBoundingClientRect(), m = doigtMobile();
  m.style.left = r.left + r.width / 2 + "px"; m.style.top = r.top + r.height / 2 + "px"; await attendre(520);
  m.style.transform = "scale(.72)"; if (cliquer) console.log("TAP"); await attendre(130);
  if (cliquer) el.click();
  m.style.transform = "scale(1)"; await attendre(380);
}
Element.prototype.setPointerCapture = function () {}; // les évènements simulés n'ont pas de vrai pointeur à capturer
async function glisser(el, points, ms = 900) {
  const r = el.getBoundingClientRect(), m = doigtMobile();
  const P = points.map(([x, y]) => [r.left + x * r.width, r.top + y * r.height]);
  const ev = (type, [x, y]) => el.dispatchEvent(new PointerEvent(type, { pointerId: 1, pointerType: "mouse", isPrimary: true, button: 0, buttons: type === "pointerup" ? 0 : 1, clientX: x, clientY: y, bubbles: true }));
  m.style.left = P[0][0] + "px"; m.style.top = P[0][1] + "px"; await attendre(500);
  m.style.transition = "transform .12s"; m.style.transform = "scale(.72)"; ev("pointerdown", P[0]);
  const pas = 24;
  for (let i = 1; i < P.length; i++) for (let k = 1; k <= pas; k++) {
    const x = P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k / pas, y = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k / pas;
    ev("pointermove", [x, y]); m.style.left = x + "px"; m.style.top = y + "px"; await attendre(ms / (pas * (P.length - 1)));
  }
  ev("pointerup", P[P.length - 1]); m.style.transform = "scale(1)";
  m.style.transition = "left .45s cubic-bezier(.3,.7,.3,1),top .45s cubic-bezier(.3,.7,.3,1),transform .12s"; await attendre(300);
}
async function taper(el, texte) {
  await toucher(el, { cliquer: false }); el.focus();
  for (let i = 1; i <= texte.length; i++) {
    const v = texte.slice(0, i); if (el.type === "number" && v.endsWith(".")) continue; // un nombre ne s'affiche pas avec le point seul
    el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); await attendre(110);
  }
  await attendre(250);
}
const FILMS = {
  async choix() { // la page du client, chargée en plein écran : c'est elle qui joue la scène et dit DEBUT / FIN
    const f = document.createElement("iframe");
    f.src = "../choix/capture-local.html?c=00000000-0000-4000-8000-000000000000&film=1";
    f.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:0;z-index:10001;background:#f7f4ef";
    document.body.appendChild(f); await attendre(60000);
  },
  async demande() {
    await ouvrir("#/demandes"); await attendre(500);
    await toucher($(".liste .ligne-liste")); await attendre(1300);
    await defiler($("#versClient"), 380); await attendre(400);
    await toucher($("#versClient"), { cliquer: false }); await attendre(700);
  },
  async visite() {
    await ouvrir(`#/3d?client=${L}`); await attendre(2600);
    const sc = $("#scene canvas"); await glisser(sc, [[.25, .55], [.7, .5]], 1300); await attendre(500);
    const det = [...document.querySelectorAll(".deroule-couleur")].find(d => d.textContent.includes("Murs de la douche"));
    await toucher(det.querySelector("summary"), { marge: 300 }); await attendre(300);
    const cb = $("#accentActif"); if (!cb.checked) await toucher(cb); await attendre(200);
    await toucher([...document.querySelectorAll("[data-mat-accent]")].find(x => /zellige vert/i.test(x.title))); await attendre(300);
    const st = [...document.querySelectorAll(".groupe-ajout")].find(d => d.querySelector('[data-ajout="cloison"]'));
    await toucher(st.querySelector("summary")); await attendre(300);
    await toucher($('[data-ajout="cloison"]')); await attendre(500);
    await toucher($(".voile [data-valider]")); await attendre(600);
    await defiler($("#scene"), 70); await attendre(1800);
  },
  async agenda() {
    await ouvrir(`#/client/${L}?carnet=1`); await attendre(1200);
    window.open = () => {}; HTMLAnchorElement.prototype.click = function () {};
    await toucher($('.actions-doc [data-saisie="rdv"]')); await attendre(300);
    await toucher($("#cRdvObjet"), { cliquer: false }); $("#cRdvObjet").value = "Réception des travaux"; await attendre(300);
    const d = new Date(); d.setDate(d.getDate() + 3);
    await toucher($("#cRdvDate"), { cliquer: false }); $("#cRdvDate").value = d.toISOString().slice(0, 10); await attendre(300);
    await toucher($("#cOk")); await attendre(700);
    await defiler($(".note-carnet.rdv"), 160); await attendre(400);
    await toucher($(".note-carnet.rdv [data-rdv-agenda]")); await attendre(500);
    await toucher($(".note-carnet.rdv [data-rdv-confirmer]")); await attendre(500);
    await toucher($('[data-par="wa"]')); await attendre(400);
    await ouvrir("#/accueil"); await attendre(600);
    await toucher($("#rdvs [data-rdv-rappel]")); await attendre(500);
    await toucher($('[data-par="wa"]')); await attendre(700);
  },
  async consommables() {
    await ouvrir(`#/3d?client=${L}`); await attendre(2600);
    await defiler($("#metre"), 80); await attendre(300);
    await toucher($(".deroule-carrelage summary")); await attendre(900);
    await toucher($(".deroule-carrelage summary")); await attendre(200);
    await toucher($(".deroule-fournitures summary")); await attendre(500);
    await defiler($(".deroule-fournitures"), 60); window.scrollBy({ top: 420, behavior: "smooth" }); await attendre(1300);
    await toucher($('[data-commande="envoyer"]')); await attendre(1300);
  },
  async valider() {
    await ouvrir(`#/3d?client=${L}`); await attendre(2600);
    window.confirm = () => true; Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => {} }, configurable: true });
    await toucher($("#validerClient")); await attendre(1500);
    const sims = JSON.parse(localStorage.getItem("ka_admin_simulations") || "[]"), sm = sims[sims.length - 1];
    localStorage.setItem("__simTest", JSON.stringify({ nom: "Salle de bain des Lambert", image: sm.image, choix: sm.data.choix, achats: sm.data.achats, valide_le: null, valide_nom: null, client: "M. et Mme Lambert" }));
  },
  async devis() {
    await ouvrir(`#/document/${DL}`); await attendre(700);
    await defiler($("#lots"), 120); await attendre(900);
    await defiler($(".signe-ok"), 260); await attendre(400);
    await toucher($(".signe-ok"), { cliquer: false }); await attendre(900);
  },
  async chantier() {
    await ouvrir("#/accueil"); await attendre(400);
    await toucher([...document.querySelectorAll(".ligne-chantier")].find(x => x.textContent.includes("Lambert")));
    await attendre(1500);
    await toucher($("#cPars")); await attendre(700);
    await toucher($('.actions-doc [data-saisie="photo"]') || $(".pointage"), { cliquer: false });
    await defiler($(".jour-carnet"), 200); await attendre(900);
    await toucher($(".jour-carnet .vignette")); await attendre(1300);
    document.querySelector(".visionneuse")?.remove(); await attendre(300);
  },
  async depense() {
    await ouvrir(`#/client/${L}?carnet=1`); await attendre(1200);
    await toucher($('.actions-doc [data-saisie="depense"]')); await attendre(300);
    await toucher($("#cCategorie"), { cliquer: false }); $("#cCategorie").value = "carburant"; await attendre(300);
    await taper($("#cMontant"), "62.30");
    await taper($("#cTexte"), "Plein du camion");
    await toucher($("#cOk")); await attendre(500);
    await defiler($(".resume-carnet"), 110); await attendre(500);
    await toucher($('.resume-carnet [data-filtre="depense"]')); await attendre(400);
    await defiler($(".reste-carnet"), 150); await attendre(1200);
  },
  async paiements() {
    await ouvrir(`#/client/${L}?carnet=1`); await attendre(1200);
    await defiler($(".paiements-carnet"), 90); await attendre(900);
    await toucher($('.paiements-carnet [data-saisie="paiement"]')); await attendre(300);
    await taper($("#cMontant"), "2592");
    await taper($("#cTexte"), "Situation mi-travaux");
    await toucher($("#cOk")); await attendre(500);
    await defiler($(".paiements-carnet"), 90); await attendre(1600);
  },
  async tableau() {
    await ouvrir("#/accueil"); await attendre(500);
    await defiler($("#zoneDep")?.closest(".carte"), 80); await attendre(500);
    await toucher($("#depHors")); await attendre(300);
    await taper($("#hMontant"), "74.90");
    await taper($("#hTexte"), "Plein de la semaine");
    await toucher($("#hOk")); await attendre(1200);
    await defiler($("#zoneDep")?.closest(".carte"), 80); await attendre(300);
    await toucher($(".cat-dep summary")); await attendre(1500);
  },
  async avantapres() {
    await ouvrir(`#/client/${L}?carnet=1`); await attendre(1200);
    let fichier = null; Object.defineProperty(navigator, "canShare", { value: () => true, configurable: true });
    Object.defineProperty(navigator, "share", { value: async o => { fichier = o.files[0]; }, configurable: true });
    await toucher($("#cMontage")); await attendre(400);
    await toucher($("[data-montage]")); await attendre(300);
    await toucher($("[data-montage]"));
    for (let i = 0; i < 40 && !fichier; i++) await attendre(100);
    const img = document.createElement("img"); img.src = URL.createObjectURL(fichier);
    img.style.cssText = "position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#1b1a18;z-index:9998;opacity:0;transition:opacity .4s";
    document.body.appendChild(img); await attendre(50); img.style.opacity = 1; await attendre(1800);
  },
  async pv() {
    await ouvrir(`#/reception/${DL}`); await attendre(700);
    await toucher($('[data-reserve="0"]'), { marge: 300 }); await attendre(300);
    const pad = $("#pad"); await defiler(pad, 220); await attendre(200);
    await glisser(pad, [[.12, .65], [.25, .25], [.38, .75], [.52, .3], [.66, .6], [.88, .45]], 1400);
    await toucher($("#signerR")); await attendre(1000);
    window.open = () => {};
    await toucher($("#avisR")); await attendre(500);
    await toucher($('[data-par="wa"]')); await attendre(900);
  },
  async installer() {
    await ouvrir("#/plus"); await attendre(400);
    await toucher($("#installer")); await attendre(1600);
  }
};

(async () => {
  if (q.get("film")) {
    await attendre(900); const e = document.getElementById("etat"); if (e) e.style.visibility = "hidden";
    if (q.get("film") !== "choix") console.log("DEBUT"); await attendre(300);
    await FILMS[q.get("film")]();
    document.querySelectorAll(".toast").forEach(t => t.remove());
    console.log("FIN"); return;
  }
  if (q.get("seed")) { await semer(); document.documentElement.dataset.pret = "1"; return; }
  await attendre(1200);
  const s = SCENES[q.get("scene")]; if (s) await s();
  document.querySelectorAll(".toast").forEach(t => t.remove());
  document.documentElement.dataset.pret = "1";
})();
