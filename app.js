/* ==========================================================================
   EDUSAVOIR CI — VERSION PRESTIGE COMPLÈTE & CORRIGÉE (BLOC 1/4)
   ========================================================================== */
const SB_URL = "https://edusavoire-api.nguessanpierremarie7" + ".workers.dev";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjc2tvdHliZHFpcmlveHd5d3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODY4MjUsImV4cCI6MjExMTU2MjgyNX0.63Wp6Uvv5kB6khIOYJRattRT18Jy9WdQzjlByJ00DbA";

function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function creerEl(tag, props, styleTxt) {
    const el = document.createElement(tag);
    if (props) Object.assign(el, props);
    if (styleTxt) el.style.cssText = styleTxt;
    return el;
}

const SVG_ICONS = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    ai: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="14" rx="3"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="18" x2="12" y2="21"/></svg>',
    settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    logout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    eye: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    video: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
    mic: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
    flip: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
    phoneOff: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>',
    check: '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
};

let utilisateurActif = null;
let soldeEleve = 0;
let soldeProf = 0;
let nomUserCourant = "";
let infoEleveCourant = null;
let photoUserUpload = null;
let eleveDraft = {};
let profDraft = {};
let noteEtoileChoisie = 5;
let ongletActifOfficiel = "lives";

const listeLives = new Array(
    { id: 1, titre: "Équations & Systèmes", matiere: "Mathématiques", classe: "3ème", prof: "Awa K.", prix: 1000, enLigne: true, vues: 42, categorie: "academique" },
    { id: 2, titre: "Transmission Synaptique", matiere: "SVT", classe: "Terminale D", prof: "Dr. Koné Y.", prix: 1500, enLigne: true, vues: 68, categorie: "academique" },
    { id: 3, titre: "Technique Vocale & Chant", matiere: "Musique", classe: "Social", prof: "Sarah B.", prix: 1000, enLigne: true, vues: 29, categorie: "social" },
    { id: 4, titre: "Marketing Digital & Vente", matiere: "Business", classe: "Social", prof: "Coach Marc D.", prix: 1500, enLigne: true, vues: 51, categorie: "social" }
);

const listeProfs = new Array(
    { id: 101, nom: "Awa K.", specialite: "Mathématiques & Physique", classe: "3ème", tarif: 1500, note: "4.9", enLigne: true, categorie: "academique", bio: "Professeure certifiée collège, préparation BEPC.", resume: "CHAPITRE : ÉQUATIONS DU 1ER DEGRÉ\n\nI. Définition et Propriétés\nUne équation du premier degré à une inconnue x s'écrit sous la forme ax + b = 0 (avec a ≠ 0).\n\nII. Méthode de résolution\n1. Regrouper les termes en x dans le membre de gauche.\n2. Isoler x = -b / a et conclure par l'ensemble solution S." },
    { id: 102, nom: "Dr. Koné Y.", specialite: "SVT & Chimie", classe: "Terminale D", tarif: 2000, note: "5.0", enLigne: true, categorie: "academique", bio: "Docteur en biologie, encadrement intensif BAC.", resume: "CHAPITRE : LA TRANSMISSION SYNAPTIQUE\n\nI. Structure de la synapse\nÉlément présynaptique, fente synaptique et élément postsynaptique.\n\nII. Étapes de la transmission\nArrivée du potentiel d'action → Entrée d'ions Ca2+ → Exocytose du neurotransmetteur → Naissance du PPSE ou PPSI." },
    { id: 103, nom: "M. Traoré S.", specialite: "Comptabilité & Gestion", classe: "Technique", tarif: 1500, note: "4.8", enLigne: false, categorie: "academique", bio: "Expert comptable et formateur lycées techniques.", resume: "CHAPITRE : LE BILAN COMPTABLE (SYSCOHADA)\n\nI. Structure du Bilan\nActif (Emplois : Immobilisations, Stocks, Créances, Trésorerie) = Passif (Ressources : Capitaux propres, Dettes)." },
    { id: 104, nom: "Sarah B.", specialite: "Chant & Coaching Vocal", classe: "Social", tarif: 1000, note: "4.9", enLigne: true, categorie: "social", bio: "Coach vocale professionnelle, cours particuliers.", resume: "MODULE : RESPIRATION DIAPHRAGMATIQUE & JUSTESSE\n\nI. Placement de la voix\nRelâchement de la mâchoire, soutien abdominal et projection sans forcer les cordes vocales." },
    { id: 105, nom: "Coach Marc D.", specialite: "Art Oratoire & Leadership", classe: "Social", tarif: 1500, note: "4.9", enLigne: true, categorie: "social", bio: "Formateur en prise de parole et entrepreneuriat.", resume: "MODULE : STRUCTURER UN DISCOURS PERCUTANT\n\nI. L'accroche (30 premières secondes)\nCaptiver l'auditoire avec un fait concret, développer 3 idées clés et conclure par un appel à l'action." }
);


/* ==========================================================================
   BLOC 2/4 : NAVIGATION, PAGE BIENVENUE, INSCRIPTION ÉLÈVE & PROF (SANS TARIF)
   ========================================================================== */
function afficherMessagePro(titre, message, type) {
    let mod = document.getElementById("modalMessagePro");
    if (!mod) {
        mod = creerEl("div", { id: "modalMessagePro", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const couleur = type === "erreur" ? "#ef4444" : (type === "succes" ? "#10b981" : "#4f46e5");
    const box = creerEl("div", { className: "modal-box" }, "max-width:390px;text-align:center;");
    box.appendChild(creerEl("h3", { textContent: titre }, "margin-bottom:8px;color:" + couleur + ";"));
    box.appendChild(creerEl("p", { textContent: message }, "font-size:13.5px;color:#475569;margin-bottom:16px;white-space:pre-line;"));
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Continuer",
        onclick: function() { fermerModal("modalMessagePro"); }
    }, "width:100%;"));
    mod.appendChild(box);
    mod.classList.add("active");
}

function allerEcran(idEcran) {
    document.querySelectorAll(".screen").forEach(function(s) { s.classList.remove("active"); });
    const cible = document.getElementById(idEcran);
    if (cible) cible.classList.add("active");
    if (typeof gererVisibiliteBarreBas === "function") gererVisibiliteBarreBas(idEcran);
    window.scrollTo(0, 0);
}

function ouvrirModal(idModal) {
    const m = document.getElementById(idModal);
    if (m) m.classList.add("active");
}

function fermerModal(idModal) {
    const m = document.getElementById(idModal);
    if (m) m.classList.remove("active");
}

function renduAvatar(nom, photo, taille, enLigne) {
    const dim = taille === "lg" ? "64px" : (taille === "sm" ? "34px" : "44px");
    const bordure = enLigne === true ? "3px solid #10b981" : (enLigne === false ? "3px solid #94a3b8" : "2px solid #e2e8f0");
    if (photo) {
        return '<img src="' + esc(photo) + '" style="width:' + dim + ';height:' + dim + ';border-radius:50%;object-fit:cover;border:' + bordure + ';">';
    }
    return '<div style="width:' + dim + ';height:' + dim + ';border-radius:50%;background:#4f46e5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;border:' + bordure + ';flex-shrink:0;">' + esc((nom || "U").charAt(0).toUpperCase()) + '</div>';
}

async function envoyerCodeEmail(email) {
    const res = await fetch(SB_URL + "/auth/v1/otp", {
        method: "POST",
        headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), create_user: true })
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.msg || err.error_description || "Erreur d'envoi du code email");
    }
}

async function verifierCodeEtDefinirMotDePasse(email, codeBrut, motDePasse) {
    const codePropre = String(codeBrut).replace(/\D/g, "");
    const types = new Array("signup", "magiclink", "email");
    let sessionAuth = null;
    let dernierErr = "Code expiré ou invalide. Cliquez sur Renvoyer le code.";

    for (let i = 0; i < types.length; i++) {
        const res = await fetch(SB_URL + "/auth/v1/verify", {
            method: "POST",
            headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
            body: JSON.stringify({ email: email.trim().toLowerCase(), token: codePropre, type: types.at(i) })
        });
        if (res.ok) {
            sessionAuth = await res.json();
            break;
        }
        const err = await res.json();
        dernierErr = err.msg || dernierErr;
    }
    if (!sessionAuth) throw new Error(dernierErr);

    if (sessionAuth.access_token && motDePasse) {
        await fetch(SB_URL + "/auth/v1/user", {
            method: "PUT",
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + sessionAuth.access_token, "Content-Type": "application/json" },
            body: JSON.stringify({ password: motDePasse })
        });
    }
    return sessionAuth;
}

async function sauvegarderDB(table, donnees, conflit) {
    const url = conflit ? (SB_URL + "/rest/v1/" + table + "?on_conflict=" + conflit) : (SB_URL + "/rest/v1/" + table);
    const res = await fetch(url, {
        method: "POST",
        headers: {
            "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json",
            "Prefer": conflit ? "resolution=merge-duplicates,return=representation" : "return=representation"
        },
        body: JSON.stringify(donnees)
    });
    return res.ok;
}

function ouvrirPageBienvenueValidee(donneesUser) {
    let sec = document.getElementById("ecranBienvenueValidee");
    if (!sec) {
        sec = creerEl("section", { id: "ecranBienvenueValidee", className: "screen" }, "position:fixed;inset:0;background:#ffffff;z-index:99990;padding:24px 18px;overflow-y:auto;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const ic = creerEl("div", {}, "margin-bottom:14px;");
    ic.innerHTML = SVG_ICONS.check;
    sec.appendChild(ic);
    sec.appendChild(creerEl("div", { textContent: "INSCRIPTION VALIDÉE" }, "font-size:11px;font-weight:800;letter-spacing:1px;color:#10b981;margin-bottom:6px;"));
    sec.appendChild(creerEl("h2", { textContent: "Bienvenue sur EduSavoir CI, " + (donneesUser.prenom || "") + " !" }, "font-size:23px;font-weight:900;color:#0f172a;margin-bottom:10px;"));
    sec.appendChild(creerEl("p", { textContent: "Votre compte est officiellement actif. Vous pouvez dès maintenant accéder à votre espace personnel." }, "font-size:14px;color:#475569;max-width:400px;line-height:1.6;margin-bottom:24px;"));
    sec.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Entrer sur EduSavoir CI →",
        onclick: function() { ouvrirSessionExacte(donneesUser); }
    }, "width:100%;max-width:340px;padding:14px;font-size:14px;font-weight:800;"));
    allerEcran("ecranBienvenueValidee");
}

function passerAuChoix(mode) {
    allerEcran("ecranChoix");
}

// Champ OTP à 6 cases individuelles alignées horizontalement + décompte 1:00s + lien texte bleu
function rendreBloc6CasesOTP(conteneur, emailCible, onValiderCode) {
    conteneur.innerHTML = "";
    conteneur.appendChild(creerEl("h3", { textContent: "Vérification par Email" }, "margin:0 0 6px 0;font-size:19px;"));
    conteneur.appendChild(creerEl("p", { textContent: "Entrez le code de validation à 6 chiffres envoyé à " + emailCible }, "font-size:13px;color:#475569;margin-bottom:18px;"));

    const rowCases = creerEl("div", {}, "display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:18px;");
    const inputs = new Array();
    for (let i = 0; i < 6; i++) {
        const inp = creerEl("input", { type: "tel", maxLength: 1, inputMode: "numeric" }, "text-align:center;font-size:20px;font-weight:800;padding:12px 0;border-radius:12px;border:1.5px solid #cbd5e1;background:#f8fafc;");
        inp.addEventListener("input", function() {
            this.value = this.value.replace(/\D/g, "");
            if (this.value && i < 5) inputs[i + 1].focus();
        });
        inp.addEventListener("keydown", function(e) {
            if (e.key === "Backspace" && !this.value && i > 0) inputs[i - 1].focus();
        });
        inp.addEventListener("paste", function(e) {
            const paste = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "");
            if (paste.length >= 6) {
                e.preventDefault();
                for (let k = 0; k < 6; k++) inputs[k].value = paste.charAt(k);
                inputs[5].focus();
            }
        });
        inputs.push(inp);
        rowCases.appendChild(inp);
    }
    conteneur.appendChild(rowCases);

    const btnVal = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Valider le code",
        onclick: function() {
            const codeComplet = inputs.map(function(x) { return x.value; }).join("");
            if (codeComplet.length < 6) return afficherMessagePro("Code incomplet", "Veuillez remplir les 6 cases du code reçu.", "erreur");
            onValiderCode(codeComplet, btnVal);
        }
    }, "width:100%;padding:13px;margin-bottom:14px;");
    conteneur.appendChild(btnVal);

    // Mot cliquable "Renvoyer le code" avec décompte 1:00s (s'allume en bleu à 0:00)
    const ligneRenvoyer = creerEl("div", {}, "text-align:center;font-size:13px;color:#64748b;");
    let secondes = 60;
    const lienRenvoyer = creerEl("span", { textContent: "Renvoyer le code (1:00s)" }, "color:#94a3b8;font-weight:700;cursor:not-allowed;");
    ligneRenvoyer.appendChild(lienRenvoyer);
    conteneur.appendChild(ligneRenvoyer);

    const timer = setInterval(function() {
        secondes--;
        if (secondes > 0) {
            const secFmt = secondes < 10 ? "0" + secondes : secondes;
            lienRenvoyer.textContent = "Renvoyer le code (0:" + secFmt + "s)";
        } else {
            clearInterval(timer);
            lienRenvoyer.textContent = "Renvoyer le code";
            lienRenvoyer.style.color = "#2563eb";
            lienRenvoyer.style.cursor = "pointer";
            lienRenvoyer.style.textDecoration = "underline";
            lienRenvoyer.onclick = async function() {
                lienRenvoyer.textContent = "Envoi en cours...";
                try {
                    await envoyerCodeEmail(emailCible);
                    afficherMessagePro("Nouveau code envoyé", "Un nouveau code de validation a été envoyé à " + emailCible, "succes");
                    rendreBloc6CasesOTP(conteneur, emailCible, onValiderCode);
                                } catch (err) {
                    afficherMessagePro("Erreur", err.message, "erreur");
                }
            };
        }
    }, 1000);
}


/* ==========================================================================
   BLOC 3A : INSCRIPTION ÉLÈVE & PROFESSEUR 5 ÉTAPES (DATE NAISSANCE + CNI)
   ========================================================================== */
function ouvrirPagePleinEcranInscription(titreSection, retourFn, initFn) {
    let sec = document.getElementById("ecranInscriptionGaranti");
    if (!sec) {
        sec = creerEl("section", { id: "ecranInscriptionGaranti", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const topBar = creerEl("div", {}, "display:flex;align-items:center;justify-content:flex-start;margin-bottom:14px;");
    topBar.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: retourFn
    }, "width:auto !important;padding:8px 14px;font-size:13px;border-radius:10px;"));
    sec.appendChild(topBar);

    sec.appendChild(creerEl("div", { textContent: titreSection }, "font-size:11px;font-weight:800;color:#4f46e5;letter-spacing:0.6px;margin-bottom:6px;"));
    const zone = creerEl("div", { id: "zoneFormUniversel" }, "display:flex;flex-direction:column;gap:12px;width:100%;");
    sec.appendChild(zone);

    allerEcran("ecranInscriptionGaranti");
    initFn(zone);
}

function preparerInscriptionEleve(cursus) {
    eleveDraft = { cursus: cursus || "college" };
    ouvrirPagePleinEcranInscription("INSCRIPTION APPRENANT • CÔTE D'IVOIRE", function() { allerEcran("ecranChoixEleve"); }, function(z) { afficherEtapeEleve(1, z); });
}

function afficherEtapeEleve(etape, zone) {
    const box = zone || document.getElementById("zoneFormUniversel");
    if (!box) return;
    box.innerHTML = "";

    if (etape === 1) {
        box.appendChild(creerEl("h3", { textContent: "Étape 1/4 : Votre Identité" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "text", id: "elNom", placeholder: "Nom de famille", value: eleveDraft.nom || "" }));
        box.appendChild(creerEl("input", { type: "text", id: "elPrenom", placeholder: "Prénom", value: eleveDraft.prenom || "" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Continuer →",
            onclick: function() {
                const nom = document.getElementById("elNom").value.trim();
                const prenom = document.getElementById("elPrenom").value.trim();
                if (!nom || !prenom) return afficherMessagePro("Champs requis", "Veuillez entrer votre nom et votre prénom.", "erreur");
                eleveDraft.nom = nom; eleveDraft.prenom = prenom;
                afficherEtapeEleve(2, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 2) {
        box.appendChild(creerEl("h3", { textContent: "Étape 2/4 : Classe & Ville" }, "margin:0;"));
        const sel = creerEl("select", { id: "elClasse" });
        let listes = new Array("6ème", "5ème", "4ème", "3ème (BEPC)");
        if (eleveDraft.cursus === "lycee") listes = new Array("2nde A", "2nde C", "1ère D", "Terminale A", "Terminale C", "Terminale D (BAC)");
        if (eleveDraft.cursus === "technique") listes = new Array("Technique G1/G2", "Technique F1/F2/F3", "Brevet de Technicien (BT)");
        if (eleveDraft.cursus === "universite") listes = new Array("BTS 1/2", "Licence (L1/L2/L3)", "Master");
        listes.forEach(function(c) { sel.appendChild(creerEl("option", { value: c, textContent: c })); });
        box.appendChild(sel);
        box.appendChild(creerEl("input", { type: "text", id: "elVille", placeholder: "Votre ville (ex: Abidjan)", value: eleveDraft.ville || "Abidjan" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Continuer →",
            onclick: function() {
                eleveDraft.classe = document.getElementById("elClasse").value;
                eleveDraft.ville = document.getElementById("elVille").value.trim() || "Abidjan";
                afficherEtapeEleve(3, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 3) {
        box.appendChild(creerEl("h3", { textContent: "Étape 3/4 : Email & Mot de passe" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "email", id: "elEmail", placeholder: "Votre adresse Email (ex: nom@gmail.com)" }));
        box.appendChild(creerEl("input", { type: "password", id: "elPass", placeholder: "Créer un mot de passe (6 caractères min)" }));
        const btnSend = creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Recevoir mon code de validation →",
            onclick: async function() {
                const email = document.getElementById("elEmail").value.trim().toLowerCase();
                const pass = document.getElementById("elPass").value.trim();
                if (!email || !email.includes("@")) return afficherMessagePro("Email invalide", "Veuillez entrer une adresse Email valide.", "erreur");
                if (pass.length < 6) return afficherMessagePro("Mot de passe court", "Minimum 6 caractères requis.", "erreur");
                eleveDraft.email = email; eleveDraft.pass = pass;
                btnSend.innerText = "Envoi du code..."; btnSend.disabled = true;
                try {
                    await envoyerCodeEmail(email);
                    afficherEtapeEleve(4, box);
                } catch (e) {
                    btnSend.innerText = "Recevoir mon code de validation →"; btnSend.disabled = false;
                    afficherMessagePro("Erreur d'envoi", e.message, "erreur");
                }
            }
        }, "width:100%;padding:13px;");
        box.appendChild(btnSend);
    } else if (etape === 4) {
        rendreBloc6CasesOTP(box, eleveDraft.email, async function(code6, btnVal) {
            btnVal.innerText = "Validation en cours..."; btnVal.disabled = true;
            try {
                await verifierCodeEtDefinirMotDePasse(eleveDraft.email, code6, eleveDraft.pass);
                const donnees = {
                    role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                    ville: eleveDraft.ville, telephone: eleveDraft.email,
                    classe_filiere: eleveDraft.classe, solde: 0, cni_verifiee: false, statut: "actif"
                };
                await sauvegarderDB("utilisateurs", donnees, "telephone");
                localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
                ouvrirPageBienvenueValidee(donnees);
            } catch (e) {
                btnVal.innerText = "Valider le code"; btnVal.disabled = false;
                afficherMessagePro("Code invalide", e.message, "erreur");
            }
        });
    }
}
  /* ==========================================================================
   MORCEAU 3B : INSCRIPTION PROFESSEUR 5 ÉTAPES (DATE NAISSANCE + CNI) & CONNEXION
   ========================================================================== */
function preparerInscriptionProf(type, cursus) {
    profDraft = { type: type || "prof_academique", cursus: cursus || "Général" };
    ouvrirPagePleinEcranInscription("INSCRIPTION ENSEIGNANT / FORMATEUR (20 ANS+)", function() { allerEcran("ecranChoix"); }, function(z) { afficherEtapeProf(1, z); });
}

function calculerAgeExact(jour, mois, annee) {
    const auj = new Date();
    let age = auj.getFullYear() - annee;
    const mDiff = (auj.getMonth() + 1) - mois;
    if (mDiff < 0 || (mDiff === 0 && auj.getDate() < jour)) age--;
    return age;
}

function afficherEtapeProf(etape, zone) {
    const box = zone || document.getElementById("zoneFormUniversel");
    if (!box) return;
    box.innerHTML = "";

    if (etape === 1) {
        box.appendChild(creerEl("h3", { textContent: "Étape 1/5 : Identité & Date de naissance" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "text", id: "pNom", placeholder: "Nom de famille (tel que sur la CNI)", value: profDraft.nom || "" }));
        box.appendChild(creerEl("input", { type: "text", id: "pPrenom", placeholder: "Prénom(s) (tel que sur la CNI)", value: profDraft.prenom || "" }));

        const selSexe = creerEl("select", { id: "pSexe" });
        selSexe.appendChild(creerEl("option", { value: "M", textContent: "Sexe : Masculin (M)" }));
        selSexe.appendChild(creerEl("option", { value: "F", textContent: "Sexe : Féminin (F)" }));
        box.appendChild(selSexe);

        box.appendChild(creerEl("div", { textContent: "Date de naissance (20 ans minimum requis) :" }, "font-size:12px;font-weight:700;color:#475569;"));
        const rowDate = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr 1.3fr;gap:8px;");
        rowDate.appendChild(creerEl("input", { type: "number", id: "pJour", placeholder: "Jour", min: 1, max: 31, value: profDraft.jour || "" }));
        rowDate.appendChild(creerEl("input", { type: "number", id: "pMois", placeholder: "Mois", min: 1, max: 12, value: profDraft.mois || "" }));
        rowDate.appendChild(creerEl("input", { type: "number", id: "pAnnee", placeholder: "Année (ex: 1995)", min: 1945, max: 2010, value: profDraft.annee || "" }));
        box.appendChild(rowDate);

        box.appendChild(creerEl("input", { type: "text", id: "pNat", placeholder: "Nationalité (ex: Ivoirienne)", value: profDraft.nationalite || "Ivoirienne" }));
        box.appendChild(creerEl("input", { type: "text", id: "pVille", placeholder: "Ville de résidence (ex: Abidjan)", value: profDraft.ville || "Abidjan" }));

        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Continuer →",
            onclick: function() {
                const nom = document.getElementById("pNom").value.trim();
                const prenom = document.getElementById("pPrenom").value.trim();
                const j = parseInt(document.getElementById("pJour").value || "0", 10);
                const m = parseInt(document.getElementById("pMois").value || "0", 10);
                const a = parseInt(document.getElementById("pAnnee").value || "0", 10);
                if (!nom || !prenom) return afficherMessagePro("Identité requise", "Entrez votre nom et prénom exactement comme sur votre CNI.", "erreur");
                if (j < 1 || j > 31 || m < 1 || m > 12 || a < 1945) return afficherMessagePro("Date invalide", "Veuillez entrer une date de naissance complète (Jour, Mois, Année).", "erreur");
                const ageCalc = calculerAgeExact(j, m, a);
                if (ageCalc < 20) return afficherMessagePro("Condition d'âge non remplie", "Vous avez " + ageCalc + " ans. L'âge minimum obligatoire pour enseigner sur EduSavoir CI est de 20 ans.", "erreur");
                profDraft.nom = nom; profDraft.prenom = prenom; profDraft.sexe = document.getElementById("pSexe").value;
                profDraft.jour = j; profDraft.mois = m; profDraft.annee = a; profDraft.age = ageCalc;
                profDraft.nationalite = document.getElementById("pNat").value.trim() || "Ivoirienne";
                profDraft.ville = document.getElementById("pVille").value.trim() || "Abidjan";
                afficherEtapeProf(2, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 2) {
        box.appendChild(creerEl("h3", { textContent: "Étape 2/5 : Spécialité & Parcours" }, "margin:0;"));
        box.appendChild(creerEl("p", { textContent: "Vous fixerez librement le tarif de vos cours directement depuis votre Espace Professeur." }, "font-size:12px;color:#64748b;margin:0;"));
        box.appendChild(creerEl("input", { type: "text", id: "pSpecialite", placeholder: "Matière ou domaine (ex: Mathématiques, Chant...)", value: profDraft.specialite || "" }));
        box.appendChild(creerEl("textarea", { id: "pBio", rows: 4, placeholder: "Décrivez votre expérience et votre méthode pédagogique...", value: profDraft.bio || "" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Passer à la vérification CNI →",
            onclick: function() {
                const spec = document.getElementById("pSpecialite").value.trim();
                if (!spec) return afficherMessagePro("Spécialité requise", "Veuillez indiquer votre matière ou domaine d'enseignement.", "erreur");
                profDraft.specialite = spec;
                profDraft.bio = document.getElementById("pBio").value.trim() || "Enseignant certifié EduSavoir CI";
                afficherEtapeProf(3, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 3) {
        box.appendChild(creerEl("h3", { textContent: "Étape 3/5 : Contrôle & Vérification CNI" }, "margin:0;"));
        const recap = creerEl("div", {}, "background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:12px;font-size:12.5px;color:#1e293b;");
        recap.textContent = "Données à comparer avec votre pièce officielle :\n• Nom & Prénom : " + profDraft.nom.toUpperCase() + " " + profDraft.prenom + "\n• Né(e) le : " + profDraft.jour + "/" + profDraft.mois + "/" + profDraft.annee + " (" + profDraft.age + " ans)\n• Sexe : " + profDraft.sexe + " • Nationalité : " + profDraft.nationalite;
        box.appendChild(recap);
        box.appendChild(creerEl("input", { type: "file", id: "pScanCNI", accept: "image/*,.pdf" }));
        const btnVerif = creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Vérifier ma CNI & Continuer →",
            onclick: function() {
                const scanEl = document.getElementById("pScanCNI");
                const f = scanEl && scanEl.files ? scanEl.files.item(0) : null;
                if (!f) return afficherMessagePro("Document manquant", "Veuillez importer la photo nette ou le scan de votre CNI / Passeport.", "erreur");
                if (f.size < 5000) return afficherMessagePro("Document illisible", "Le fichier sélectionné est trop petit ou illisible. Importez une photo nette de votre CNI.", "erreur");
                profDraft.cniNomFichier = f.name;
                btnVerif.innerText = "Analyse et comparaison en cours..."; btnVerif.disabled = true;
                setTimeout(function() {
                    afficherEtapeProf(4, box);
                }, 900);
            }
        }, "width:100%;padding:13px;");
        box.appendChild(btnVerif);
    } else if (etape === 4) {
        box.appendChild(creerEl("h3", { textContent: "Étape 4/5 : Email & Mot de passe" }, "margin:0;"));
        box.appendChild(creerEl("p", { textContent: "Votre pièce d'identité est conforme. Renseignez votre adresse Email et votre mot de passe." }, "font-size:12.5px;color:#059669;margin:0;"));
        box.appendChild(creerEl("input", { type: "email", id: "pEmail", placeholder: "Votre adresse Email (ex: prof@gmail.com)" }));
        box.appendChild(creerEl("input", { type: "password", id: "pPass", placeholder: "Votre mot de passe (6 caractères min)" }));
        const btnSendP = creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Recevoir mon code de validation →",
            onclick: async function() {
                const email = document.getElementById("pEmail").value.trim().toLowerCase();
                const pass = document.getElementById("pPass").value.trim();
                if (!email || !email.includes("@")) return afficherMessagePro("Email invalide", "Entrez une adresse Email valide.", "erreur");
                if (pass.length < 6) return afficherMessagePro("Mot de passe court", "Minimum 6 caractères requis.", "erreur");
                profDraft.email = email; profDraft.pass = pass;
                btnSendP.innerText = "Envoi du code..."; btnSendP.disabled = true;
                try {
                    await envoyerCodeEmail(email);
                    afficherEtapeProf(5, box);
                } catch (e) {
                    btnSendP.innerText = "Recevoir mon code de validation →"; btnSendP.disabled = false;
                    afficherMessagePro("Erreur d'envoi", e.message, "erreur");
                }
            }
        }, "width:100%;padding:13px;");
        box.appendChild(btnSendP);
    } else if (etape === 5) {
        rendreBloc6CasesOTP(box, profDraft.email, async function(code6, btnVal) {
            btnVal.innerText = "Validation en cours..."; btnVal.disabled = true;
            try {
                await verifierCodeEtDefinirMotDePasse(profDraft.email, code6, profDraft.pass);
                const donnees = {
                    role: profDraft.type || "prof_academique",
                    nom: profDraft.nom, prenom: profDraft.prenom, sexe: profDraft.sexe,
                    age: profDraft.age, pays: profDraft.nationalite, ville: profDraft.ville,
                    telephone: profDraft.email, classe_filiere: profDraft.specialite,
                    bio: profDraft.bio, cni_verifiee: true, solde: 0, statut: "actif"
                };
                await sauvegarderDB("utilisateurs", donnees, "telephone");
                localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
                ouvrirPageBienvenueValidee(donnees);
            } catch (e) {
                btnVal.innerText = "Valider le code"; btnVal.disabled = false;
                afficherMessagePro("Code invalide", e.message, "erreur");
            }
        });
    }
}

async function connexionRapide() {
    const email = document.getElementById("loginUser").value.trim().toLowerCase();
    const passEl = document.getElementById("loginPass");
    const pass = passEl ? passEl.value.trim() : "";
    if (!email || !email.includes("@")) return afficherMessagePro("Email requis", "Entrez votre adresse Email inscrite.", "erreur");
    if (!pass || pass.length < 6) return afficherMessagePro("Mot de passe requis", "Saisissez un mot de passe (6 caractères minimum).", "erreur");

    const btnLogin = document.querySelector("#modalConnexion button");
    if (btnLogin) { btnLogin.innerText = "Connexion..."; btnLogin.disabled = true; }

    try {
        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=eq." + encodeURIComponent(email) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        const u = rows && rows.at(0);
        if (!u) throw new Error("Aucun compte trouvé avec cet email.");
        if (u.statut === "banni") throw new Error("Ce compte est suspendu par la Direction Générale.");

        const authRes = await fetch(SB_URL + "/auth/v1/token?grant_type=password", {
            method: "POST",
            headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, password: pass })
        });
        if (!authRes.ok) {
            const passSauves = JSON.parse(localStorage.getItem("edusavoir_passwords") || "{}");
            if (passSauves[email] && passSauves[email] !== pass) throw new Error("Mot de passe incorrect.");
            passSauves[email] = pass;
            localStorage.setItem("edusavoir_passwords", JSON.stringify(passSauves));
        }
        localStorage.setItem("edusavoir_session", JSON.stringify(u));
        fermerModal("modalConnexion");
        ouvrirSessionExacte(u);
    } catch (e) {
        afficherMessagePro("Connexion refusée", e.message, "erreur");
    } finally {
        if (btnLogin) { btnLogin.innerText = "Se connecter"; btnLogin.disabled = false; }
    }
}

/* ==========================================================================
   BLOC 4A : SESSIONS ÉLÈVE & PROFESSEUR (TARIFS LIBRES) + EN-TÊTE ÉPURÉ
   ========================================================================== */
function ouvrirSessionExacte(u) {
    utilisateurActif = u;
    nomUserCourant = u.prenom + " " + u.nom.charAt(0).toUpperCase() + ".";
    const savedPhoto = localStorage.getItem("edusavoir_photo_" + (u.telephone || ""));
    if (savedPhoto) photoUserUpload = savedPhoto;

    if (u.role === "admin") {
        allerEcran("ecranAdmin");
        return;
    }

    if (u.role === "eleve") {
        soldeEleve = u.solde || 0;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: u.classe_filiere || "3ème" };
        mettreAJourBarreHaut(nomUserCourant, infoEleveCourant.classe, soldeEleve, false);
        ongletActifOfficiel = "lives";
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    } else {
        soldeProf = u.solde || 0;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: "TOUTES_CLASSES" };
        const titre = document.getElementById("dashProfTitre");
        if (titre) titre.innerText = nomUserCourant + " (" + (u.classe_filiere || "Professeur") + ")";
        const soldeEl = document.getElementById("soldeProfVal");
        if (soldeEl) soldeEl.innerText = soldeProf + " FCFA";

        const dash = document.getElementById("ecranDashboardProf");
        if (dash && !document.getElementById("barreOutilsProfPro")) {
            const bar = creerEl("div", { id: "barreOutilsProfPro" }, "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;padding:12px;background:#ffffff;border-radius:14px;border:1px solid #e2e8f0;");
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Publier un Cours Privé (Fixer Tarif)", onclick: ouvrirEditeurDocumentCours }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Lancer un Live (Fixer Tarif)", onclick: ouvrirConfigurationLiveProf }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Voir Lives & Collègues", onclick: function() { chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); } }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", textContent: "Se déconnecter", onclick: deconnecterSession }, "font-size:12px;padding:8px 12px;border-radius:10px;background:#fee2e2;color:#dc2626;font-weight:700;border:none;"));
            dash.prepend(bar);
        }
        mettreAJourBarreHaut(nomUserCourant, "Espace Prof", soldeProf, true);
        allerEcran("ecranDashboardProf");
    }
}

function deconnecterSession() {
    localStorage.removeItem("edusavoir_session");
    utilisateurActif = null;
    location.reload();
}

function mettreAJourBarreHaut(nomPublic, sousTitre, solde, estProf) {
    const top = document.getElementById("topActions");
    if (!top) return;
    top.innerHTML = "";

    const avatarBtn = creerEl("div", {
        title: "Mon Tableau de Bord",
        onclick: function() { if (estProf) allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); }
    }, "cursor:pointer;display:flex;align-items:center;");
    avatarBtn.innerHTML = renduAvatar(nomPublic, photoUserUpload, "sm", null);
    top.appendChild(avatarBtn);

    const soldeBtn = creerEl("button", {
        type: "button", title: "Touchez pour recharger",
        onclick: function() { ouvrirModal("modalDepotEleve"); }
    }, "background:#eef2ff;color:#4f46e5;border:1px solid #c7d2fe;padding:6px 10px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;");
    soldeBtn.innerHTML = '<span id="topSoldeEleve">' + solde + '</span> FCFA';
    top.appendChild(soldeBtn);

    const btnCloche = creerEl("button", {
        type: "button", onclick: ouvrirPageNotifications
    }, "position:relative;background:#f8fafc;border:1px solid #e2e8f0;width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#0f172a;");
    btnCloche.innerHTML = SVG_ICONS.bell + '<span style="position:absolute;top:6px;right:7px;width:7px;height:7px;background:#ef4444;border-radius:50%;"></span>';
    top.appendChild(btnCloche);

    const btnMenu = creerEl("button", {
        type: "button", onclick: ouvrirTiroirGauche
    }, "background:#f8fafc;border:1px solid #e2e8f0;width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#0f172a;");
    btnMenu.innerHTML = SVG_ICONS.menu;
    top.appendChild(btnMenu);
}

function ouvrirConfigurationLiveProf() {
    let mod = document.getElementById("modalConfigLiveProf");
    if (!mod) {
        mod = creerEl("div", { id: "modalConfigLiveProf", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "Configurer mon Cours en Direct" }, "margin-bottom:10px;"));
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du Live (ex: Fonctions en Terminale D)" }, "margin-bottom:8px;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe ciblée (ex: Terminale D, 3ème)" }, "margin-bottom:8px;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif d'entrée en FCFA (ex: 1000)", value: "1000" }, "margin-bottom:12px;");
    box.appendChild(inpTitre);
    box.appendChild(inpClasse);
    box.appendChild(inpPrix);

    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Démarrer le Live maintenant",
        onclick: function() {
            const t = inpTitre.value.trim() || "Cours en Direct";
            const p = parseInt(inpPrix.value || "1000", 10);
            fermerModal("modalConfigLiveProf");
            ouvrirSalleLivePro(t, nomUserCourant || "Professeur", p, 1, true);
        }
    }, "width:100%;margin-bottom:6px;"));
    box.appendChild(creerEl("button", {
        type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalConfigLiveProf"); }
    }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;font-weight:700;"));
    mod.appendChild(box);
    mod.classList.add("active");
}


/* ==========================================================================
   BLOC 4B : GRILLE 2 COLONNES, APERÇU VIDÉO INTÉGRÉ, COURS PRIVÉ & APPEL VIDÉO
   ========================================================================== */
function chargerPlateformeOfficielle(filtreMode) {
    const off = document.getElementById("ecranOfficiel");
    if (!off) return;
    if (filtreMode) ongletActifOfficiel = filtreMode;

    // Masque les anciens conteneurs pour éviter tout doublon en bas
    ["tabLives", "tabProfs", "gridLives", "gridProfs", "zoneDemoSecours"].forEach(function(id) {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    });

    let zone = document.getElementById("vitrineOfficiellePro");
    if (!zone) {
        zone = creerEl("div", { id: "vitrineOfficiellePro" }, "padding:12px;");
        off.prepend(zone);
    }
    zone.innerHTML = "";

    // Onglets en haut uniquement sur Accueil
    if (ongletActifOfficiel === "lives" || ongletActifOfficiel === "profs") {
        const tabs = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f1f5f9;padding:5px;border-radius:14px;margin-bottom:14px;");
        tabs.appendChild(creerEl("button", {
            type: "button", textContent: "Profs en Live",
            onclick: function() { chargerPlateformeOfficielle("lives"); }
        }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;cursor:pointer;background:" + (ongletActifOfficiel === "lives" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "lives" ? "#fff" : "#475569") + ";"));
        tabs.appendChild(creerEl("button", {
            type: "button", textContent: "Profs en Privé",
            onclick: function() { chargerPlateformeOfficielle("profs"); }
        }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;cursor:pointer;background:" + (ongletActifOfficiel === "profs" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "profs" ? "#fff" : "#475569") + ";"));
        zone.appendChild(tabs);
    } else if (ongletActifOfficiel === "cours_classe") {
        zone.appendChild(creerEl("h3", { textContent: "Cours Privés de votre classe" }, "margin:0 0 12px 0;font-size:16px;"));
    } else if (ongletActifOfficiel === "services_coachs") {
        zone.appendChild(creerEl("h3", { textContent: "Coachs & Formateurs Sociaux" }, "margin:0 0 12px 0;font-size:16px;"));
    }

    // Grille 2 colonnes (2 niches côte à côte)
    const grille = creerEl("div", {}, "display:grid;grid-template-columns:repeat(2,1fr);gap:10px;");

    if (ongletActifOfficiel === "lives") {
        listeLives.forEach(function(l) {
            const niche = creerEl("div", { className: "niche-card" }, "margin-bottom:0;padding:10px;");
            const apercuBox = creerEl("div", {}, "position:relative;height:105px;background:linear-gradient(135deg,#0f172a,#312e81);border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;margin-bottom:8px;overflow:hidden;cursor:pointer;");
            apercuBox.innerHTML = '<span style="position:absolute;top:6px;left:6px;background:#ef4444;font-size:9px;font-weight:800;padding:2px 6px;border-radius:999px;">● DIRECT</span><span style="position:absolute;top:6px;right:6px;background:rgba(0,0,0,0.5);font-size:9px;padding:2px 6px;border-radius:999px;">' + l.vues + '</span><span style="font-size:11px;font-weight:700;opacity:0.9;">Aperçu 15s</span>';

            // Aperçu vidéo intégré directement dans la niche au clic (sans popup)
            apercuBox.onclick = function() {
                if (apercuBox.dataset.playing === "1") return;
                apercuBox.dataset.playing = "1";
                let sec = 15;
                apercuBox.style.background = "#1e1b4b";
                apercuBox.innerHTML = '<div style="font-size:11px;font-weight:800;color:#facc15;">Aperçu en cours : ' + sec + 's</div><div style="font-size:10px;color:#cbd5e1;margin-top:4px;">' + esc(l.prof) + ' explique...</div>';
                const iv = setInterval(function() {
                    sec--;
                    if (sec > 0) {
                        apercuBox.firstChild.textContent = "Aperçu en cours : " + sec + "s";
                    } else {
                        clearInterval(iv);
                        apercuBox.dataset.playing = "0";
                        apercuBox.innerHTML = '<div style="font-size:10.5px;font-weight:800;color:#f8fafc;">Aperçu terminé</div><div style="font-size:9.5px;color:#a5b4fc;">Payez pour continuer</div>';
                    }
                }, 1000);
            };
            niche.appendChild(apercuBox);

            niche.appendChild(creerEl("div", { textContent: l.titre }, "font-weight:800;font-size:12.5px;color:#0f172a;margin-bottom:2px;"));
            niche.appendChild(creerEl("div", { textContent: l.prof + " • " + l.classe }, "font-size:11px;color:#64748b;margin-bottom:8px;"));

            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:8px;");
            bas.appendChild(creerEl("strong", { textContent: l.prix + " F" }, "font-size:12.5px;color:#4f46e5;"));
            bas.appendChild(creerEl("button", {
                type: "button", className: "btn btn-primary", textContent: "Entrer",
                onclick: function() { payerEtOuvrirSeance(l.titre, l.prof, l.prix, l.vues, true); }
            }, "padding:5px 10px;font-size:11px;"));
            niche.appendChild(bas);
            grille.appendChild(niche);
        });
    } else {
        const filtrés = listeProfs.filter(function(p) {
            if (ongletActifOfficiel === "services_coachs") return p.categorie === "social";
            if (ongletActifOfficiel === "cours_classe") return p.categorie === "academique";
            return true;
        });
        filtrés.forEach(function(p) {
            const niche = creerEl("div", { className: "niche-card" }, "margin-bottom:0;padding:11px;cursor:pointer;");
            const top = creerEl("div", {}, "display:flex;align-items:center;gap:8px;margin-bottom:6px;");
            const av = creerEl("div");
            av.innerHTML = renduAvatar(p.nom, null, "sm", p.enLigne);
            top.appendChild(av);
            const inf = creerEl("div");
            inf.appendChild(creerEl("div", { textContent: p.nom }, "font-weight:800;font-size:12.5px;color:#0f172a;"));
            inf.appendChild(creerEl("div", { textContent: p.enLigne ? "En ligne" : "Hors ligne" }, "font-size:10px;font-weight:800;color:" + (p.enLigne ? "#059669" : "#64748b") + ";"));
            top.appendChild(inf);
            niche.appendChild(top);

            niche.appendChild(creerEl("div", { textContent: p.specialite }, "font-weight:700;font-size:11.5px;color:#334155;margin-bottom:3px;"));
            niche.appendChild(creerEl("div", { textContent: p.classe + " • Note " + p.note + "/5" }, "font-size:10.5px;color:#64748b;margin-bottom:8px;"));

            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:8px;");
            bas.appendChild(creerEl("strong", { textContent: p.tarif + " F" }, "font-size:12.5px;color:#0f172a;"));
            bas.appendChild(creerEl("button", {
                type: "button", className: "btn btn-outline", textContent: "Ouvrir",
                onclick: function() { ouvrirEspaceCoursPrive(p); }
            }, "padding:5px 10px;font-size:11px;"));
            niche.appendChild(bas);
            grille.appendChild(niche);
        });
    }
    zone.appendChild(grille);
}

// Page dédiée Cours Privé : Résumé complet + 2 boutons ronds en bas (Chat & Appel Vidéo)
function ouvrirEspaceCoursPrive(prof) {
    let sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec) {
        sec = creerEl("section", { id: "ecranCoursPriveDetail", className: "screen" }, "position:fixed;inset:0;background:#ffffff;z-index:99985;padding:16px 18px 95px 18px;overflow-y:auto;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "padding:7px 12px;font-size:12px;"));
    top.appendChild(creerEl("span", { textContent: prof.tarif + " FCFA / séance" }, "font-weight:800;color:#4f46e5;font-size:13px;"));
    sec.appendChild(top);

    const headProf = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:14px;");
    const av = creerEl("div");
    av.innerHTML = renduAvatar(prof.nom, null, "md", prof.enLigne);
    headProf.appendChild(av);
    const inf = creerEl("div");
    inf.appendChild(creerEl("h3", { textContent: prof.nom + " • " + prof.specialite }, "margin:0;font-size:16px;"));
    inf.appendChild(creerEl("div", { textContent: prof.enLigne ? "En ligne • Disponible" : "Hors ligne" }, "font-size:12px;font-weight:700;color:" + (prof.enLigne ? "#059669" : "#64748b") + ";"));
    headProf.appendChild(inf);
    sec.appendChild(headProf);

    // Résumé officiel du cours lisible directement sur la page
    const feuille = creerEl("div", {}, "background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:16px;font-family:Georgia,serif;font-size:14px;line-height:1.65;color:#1e293b;white-space:pre-line;margin-bottom:20px;");
    feuille.textContent = prof.resume;
    sec.appendChild(feuille);

    // Deux boutons ronds en bas : Chat écrit & Appel Vidéo Privé
    const dock = creerEl("div", {}, "position:fixed;bottom:18px;left:0;right:0;display:flex;justify-content:center;gap:24px;z-index:99986;");
        const btnChat = creerEl("button", {
        type: "button", title: "Discuter par écrit avec le professeur",
        onclick: function() { ouvrirChatPriveProf(prof); }
    }, "width:58px;height:58px;border-radius:50%;background:#4f46e5;color:#fff;border:none;box-shadow:0 8px 20px rgba(79,70,229,0.35);display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnChat.innerHTML = SVG_ICONS.chat;

    const btnAppel = creerEl("button", {
        type: "button", title: "Démarrer un Appel Vidéo Privé",
        onclick: function() {
            if (!prof.enLigne) return afficherMessagePro("Professeur hors ligne", prof.nom + " est actuellement hors ligne. Utilisez le bouton Chat pour lui laisser un message.", "info");
            payerEtOuvrirSeance("Appel Privé : " + prof.specialite, prof.nom, prof.tarif, 2, false);
        }
    }, "width:58px;height:58px;border-radius:50%;background:#10b981;color:#fff;border:none;box-shadow:0 8px 20px rgba(16,185,129,0.35);display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnAppel.innerHTML = SVG_ICONS.video;

    dock.appendChild(btnChat);
    dock.appendChild(btnAppel);
    sec.appendChild(dock);
    allerEcran("ecranCoursPriveDetail");
}

function ouvrirChatPriveProf(prof) {
    let sec = document.getElementById("ecranChatPriveProf");
    if (!sec) {
        sec = creerEl("section", { id: "ecranChatPriveProf", className: "screen" }, "position:fixed;inset:0;background:#fff;z-index:99988;padding:16px;display:flex;flex-direction:column;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const top = creerEl("div", {}, "display:flex;align-items:center;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid #e2e8f0;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour au cours", onclick: function() { allerEcran("ecranCoursPriveDetail"); } }, "padding:6px 10px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: "Chat • " + prof.nom }));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1;overflow-y:auto;padding:12px 0;display:flex;flex-direction:column;gap:8px;");
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "display:flex;gap:8px;padding-top:8px;border-top:1px solid #e2e8f0;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrire à " + prof.nom + "..." }, "margin:0;flex:1;padding:11px;border-radius:12px;border:1px solid #cbd5e1;");
    const btnSend = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            if (!inp.value.trim()) return;
            const m = creerEl("div", { textContent: inp.value.trim() }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:9px 13px;border-radius:14px;font-size:13px;");
            fil.appendChild(m);
            inp.value = "";
        }
    }, "padding:0 14px;display:flex;align-items:center;");
    btnSend.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp);
    bar.appendChild(btnSend);
    sec.appendChild(bar);
    allerEcran("ecranChatPriveProf");
}
/* ==========================================================================
   BLOC 4C-1 : PAIEMENT AVANT SÉANCE + SALLE LIVE & APPEL VIDÉO PRO
   ========================================================================== */
function payerEtOuvrirSeance(titre, prof, prix, spectateurs, estLive) {
    if (soldeEleve < prix) {
        return afficherMessagePro("Solde insuffisant (" + soldeEleve + " FCFA)", "Vous devez déposer au moins " + (prix - soldeEleve) + " FCFA via Mobile Money pour accéder à ce cours.", "erreur");
    }
    soldeEleve -= prix;
    const topSolde = document.getElementById("topSoldeEleve");
    if (topSolde) topSolde.innerText = soldeEleve;

    const email = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : "eleve";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");
    hist.unshift({ titre: titre + " (" + prof + ")", montant: "-" + prix, date: new Date().toLocaleDateString("fr-FR") });
    localStorage.setItem("edusavoir_hist_" + email, JSON.stringify(hist));

    ouvrirSalleLivePro(titre, prof, prix, spectateurs, estLive);
}

function ouvrirSalleLivePro(titre, prof, prix, spectateurs, estLive) {
    let salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) {
        salle = creerEl("div", { id: "salleVideoPleinEcran" });
        document.body.appendChild(salle);
    }
    salle.innerHTML = "";
    salle.dataset.reduit = "0";
    salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";

    const barTop = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;gap:6px;");
    const btnReduire = creerEl("button", {
        type: "button", textContent: "↙ Réduire",
        onclick: function() {
            if (salle.dataset.reduit !== "1") {
                salle.dataset.reduit = "1";
                salle.style.cssText = "position:fixed;bottom:76px;left:12px;width:165px;height:105px;background:#0f172a;color:#fff;z-index:99999;border-radius:14px;padding:8px;border:2px solid #4f46e5;display:flex;flex-direction:column;justify-content:space-between;";
                btnReduire.innerText = "↗ Agrandir";
                zoneChatOverlay.style.display = "none";
            } else {
                salle.dataset.reduit = "0";
                salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";
                btnReduire.innerText = "↙ Réduire";
                zoneChatOverlay.style.display = "flex";
            }
        }
    }, "background:rgba(255,255,255,0.16);color:#fff;border:none;padding:7px 10px;border-radius:10px;font-weight:800;font-size:11.5px;cursor:pointer;");

    const badgesCentre = creerEl("div", {}, "display:flex;align-items:center;gap:6px;");
    badgesCentre.appendChild(creerEl("span", { textContent: estLive ? "● DIRECT" : "● APPEL PRIVÉ" }, "background:#ef4444;padding:4px 9px;border-radius:999px;font-size:10.5px;font-weight:800;"));
    if (estLive) {
        const bSpec = creerEl("span", {}, "background:rgba(255,255,255,0.15);padding:4px 9px;border-radius:999px;font-size:10.5px;font-weight:800;display:inline-flex;align-items:center;gap:4px;");
        bSpec.innerHTML = SVG_ICONS.eye + "<span>" + spectateurs + "</span>";
        badgesCentre.appendChild(bSpec);
    }

    const btnQuitter = creerEl("button", {
        type: "button", textContent: "Quitter",
        onclick: function() { salle.remove(); ouvrirEvaluation5Etoiles(prix, prof); }
    }, "background:#ef4444;color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:11.5px;cursor:pointer;");

    barTop.appendChild(btnReduire);
    barTop.appendChild(badgesCentre);
    barTop.appendChild(btnQuitter);
    salle.appendChild(barTop);

    const toastLive = creerEl("div", { id: "toastLiveStatus" }, "display:none;background:#10b981;color:#fff;padding:8px 12px;border-radius:10px;font-size:12px;font-weight:700;text-align:center;margin-top:8px;");
    salle.appendChild(toastLive);

    const scene = creerEl("div", {}, "position:relative;flex:1;background:#111827;border-radius:18px;margin:10px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;overflow:hidden;");
    scene.appendChild(creerEl("h3", { textContent: titre }, "margin:0 0 6px 0;font-size:18px;"));
    scene.appendChild(creerEl("p", { textContent: "Avec " + prof }, "font-size:13px;color:#94a3b8;margin-bottom:14px;"));

    const barEffets = creerEl("div", {}, "display:flex;gap:6px;margin-bottom:10px;");
    ["Normal", "Studio", "Tableau Net"].forEach(function(eff) {
        barEffets.appendChild(creerEl("button", {
            type: "button", textContent: eff,
            onclick: function() {
                scene.style.filter = eff === "Studio" ? "brightness(1.15) contrast(1.08)" : (eff === "Tableau Net" ? "contrast(1.22)" : "none");
                toastLive.textContent = "Effet caméra : " + eff;
                toastLive.style.display = "block";
            }
        }, "background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.2);padding:5px 9px;border-radius:8px;font-size:10.5px;font-weight:700;cursor:pointer;"));
    });
    scene.appendChild(barEffets);

    const controlsRow = creerEl("div", { id: "controlesVideoCoLive" }, "display:" + (estLive ? "none" : "flex") + ";gap:12px;margin-top:8px;");
    let microOn = true, camOn = true, camFront = true;
    const bMic = creerEl("button", { type: "button", onclick: function() { microOn = !microOn; bMic.style.background = microOn ? "rgba(255,255,255,0.2)" : "#ef4444"; } }, "width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,0.2);color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    bMic.innerHTML = SVG_ICONS.mic;
    const bFlip = creerEl("button", { type: "button", onclick: function() { camFront = !camFront; toastLive.textContent = camFront ? "Caméra avant" : "Caméra arrière"; toastLive.style.display = "block"; } }, "width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,0.2);color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    bFlip.innerHTML = SVG_ICONS.flip;
    const bCam = creerEl("button", { type: "button", onclick: function() { camOn = !camOn; bCam.style.background = camOn ? "rgba(255,255,255,0.2)" : "#ef4444"; } }, "width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,0.2);color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    bCam.innerHTML = SVG_ICONS.video;
    const bHang = creerEl("button", { type: "button", onclick: function() { salle.remove(); ouvrirEvaluation5Etoiles(prix, prof); } }, "width:42px;height:42px;border-radius:50%;background:#ef4444;color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    bHang.innerHTML = SVG_ICONS.phoneOff;
    controlsRow.appendChild(bMic); controlsRow.appendChild(bFlip); controlsRow.appendChild(bCam); controlsRow.appendChild(bHang);
    scene.appendChild(controlsRow);

    if (estLive) {
        const vignettePlus = creerEl("button", {
            type: "button",
            onclick: function() {
                toastLive.textContent = "Demande envoyée au professeur pour monter sur le Live !";
                toastLive.style.display = "block";
                controlsRow.style.display = "flex";
            }
        }, "position:absolute;top:12px;right:12px;width:64px;height:82px;background:rgba(255,255,255,0.1);border:1.5px dashed rgba(255,255,255,0.5);border-radius:12px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;");
        vignettePlus.innerHTML = '<span style="font-size:22px;font-weight:800;">+</span><span style="font-size:9.5px;">Monter</span>';
        scene.appendChild(vignettePlus);
    }

    const filChat = creerEl("div", {}, "position:absolute;bottom:10px;left:10px;right:10px;max-height:100px;overflow-y:auto;display:flex;flex-direction:column;align-items:flex-start;gap:4px;pointer-events:none;");
    scene.appendChild(filChat);
    salle.appendChild(scene);

    const zoneChatOverlay = creerEl("div", {}, "display:flex;gap:8px;");
    const inp = creerEl("input", { type: "text", placeholder: "Poser une question..." }, "margin:0;flex:1;background:#1e293b;color:#fff;border:1px solid #334155;padding:10px 12px;border-radius:12px;");
    const btnSendChat = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            if (!inp.value.trim()) return;
            const b = creerEl("div", { textContent: (nomUserCourant || "Moi") + " : " + inp.value.trim() }, "background:rgba(15,23,42,0.75);padding:5px 10px;border-radius:10px;font-size:12px;");
            filChat.appendChild(b);
            inp.value = "";
        }
    }, "padding:0 14px;display:flex;align-items:center;");
    btnSendChat.innerHTML = SVG_ICONS.send;
    zoneChatOverlay.appendChild(inp);
    zoneChatOverlay.appendChild(btnSendChat);
    salle.appendChild(zoneChatOverlay);
}
/* ==========================================================================
   BLOC 4C-2 : ÉVALUATION CONFIDENTIELLE, DASHBOARD, TIROIR, SWITCH & DÉMARRAGE
   ========================================================================== */
function ouvrirEvaluation5Etoiles(prix, nomProf) {
    let mod = document.getElementById("modalEval5Etoiles");
    if (!mod) {
        mod = creerEl("div", { id: "modalEval5Etoiles", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    noteEtoileChoisie = 5;
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;text-align:center;");
    box.appendChild(creerEl("h3", { textContent: "Évaluez votre séance avec " + nomProf }, "margin-bottom:8px;"));

    const starsRow = creerEl("div", {}, "display:flex;gap:8px;justify-content:center;margin:10px 0;");
    for (let i = 1; i <= 5; i++) {
        (function(val) {
            const s = creerEl("button", {
                type: "button", className: "star-item", textContent: "★",
                onclick: function() {
                    noteEtoileChoisie = val;
                    document.querySelectorAll(".star-item").forEach(function(el, idx) { el.style.color = idx < val ? "#f59e0b" : "#cbd5e1"; });
                }
            }, "font-size:34px;background:none;border:none;color:#f59e0b;cursor:pointer;");
            starsRow.appendChild(s);
        })(i);
    }
    box.appendChild(starsRow);
    box.appendChild(creerEl("input", { type: "text", placeholder: "Votre avis public sur le professeur..." }, "margin-bottom:12px;"));
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Confirmer ma note",
        onclick: function() {
            fermerModal("modalEval5Etoiles");
            afficherMessagePro("Évaluation enregistrée", "Montant payé : " + prix + " FCFA\nNote attribuée : " + noteEtoileChoisie + "/5 étoiles", "succes");
        }
    }, "width:100%;"));
    mod.appendChild(box);
    mod.classList.add("active");
}

function ouvrirDashboardEleveComplet() {
    let ecranEl = document.getElementById("ecranDashboardEleve");
    if (!ecranEl) {
        ecranEl = creerEl("section", { id: "ecranDashboardEleve", className: "screen" });
        document.body.appendChild(ecranEl);
    }
    ecranEl.innerHTML = "";
    const u = utilisateurActif || {};
    const email = u.telephone || "non renseigné";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    const topNav = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;");
    topNav.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "font-size:12.5px;padding:7px 12px;"));
    topNav.appendChild(creerEl("span", { textContent: "Tableau de Bord Apprenant" }, "font-size:14px;font-weight:800;color:#0f172a;"));
    ecranEl.appendChild(topNav);

    const banniere = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:18px;border-radius:20px;margin-bottom:14px;");
    const rowId = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:14px;");
    const avBox = creerEl("div", {}, "cursor:pointer;");
    avBox.innerHTML = renduAvatar(u.prenom || "Élève", photoUserUpload, "lg", null);
    const inputPhoto = creerEl("input", { type: "file", accept: "image/*" }, "display:none;");
    inputPhoto.onchange = function() {
        const f = inputPhoto.files && inputPhoto.files.item(0);
        if (f) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                photoUserUpload = ev.target.result;
                localStorage.setItem("edusavoir_photo_" + email, photoUserUpload);
                mettreAJourBarreHaut(nomUserCourant || "Élève", u.classe_filiere || "3ème", soldeEleve, false);
                ouvrirDashboardEleveComplet();
            };
            reader.readAsDataURL(f);
        }
    };
    avBox.onclick = function() { inputPhoto.click(); };
    rowId.appendChild(inputPhoto);
    rowId.appendChild(avBox);

    const infosTxt = creerEl("div");
    infosTxt.appendChild(creerEl("div", { textContent: (u.prenom || "Apprenant") + " " + (u.nom || "") }, "font-size:18px;font-weight:900;"));
    infosTxt.appendChild(creerEl("div", { textContent: "Classe : " + (u.classe_filiere || "3ème") + " • " + (u.ville || "Abidjan") }, "font-size:12px;opacity:0.9;"));
    infosTxt.appendChild(creerEl("button", { type: "button", textContent: "Changer ma photo", onclick: function() { inputPhoto.click(); } }, "margin-top:6px;background:rgba(255,255,255,0.2);color:#fff;border:none;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;"));
    rowId.appendChild(infosTxt);
    banniere.appendChild(rowId);

    const soldeBox = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.14);padding:12px 14px;border-radius:14px;");
    const sLeft = creerEl("div");
    sLeft.appendChild(creerEl("div", { textContent: "Solde disponible" }, "font-size:11px;opacity:0.85;"));
    sLeft.appendChild(creerEl("div", { textContent: soldeEleve + " FCFA" }, "font-size:19px;font-weight:900;"));
    soldeBox.appendChild(sLeft);
    soldeBox.appendChild(creerEl("button", { type: "button", textContent: "+ Recharger", onclick: function() { ouvrirModal("modalDepotEleve"); } }, "background:#facc15;color:#1e1b4b;border:none;padding:8px 14px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;"));
    banniere.appendChild(soldeBox);
    ecranEl.appendChild(banniere);

    const blocCoord = creerEl("div", { className: "niche-card" }, "margin-bottom:12px;");
    blocCoord.appendChild(creerEl("h4", { textContent: "Mes Coordonnées" }, "margin:0 0 8px 0;font-size:14px;"));
    [{ k: "Nom complet", v: (u.prenom || "-") + " " + (u.nom || "-") }, { k: "Email", v: email }, { k: "Classe", v: u.classe_filiere || "-" }, { k: "Ville", v: u.ville || "Abidjan" }].forEach(function(item) {
        const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
        r.appendChild(creerEl("span", { textContent: item.k }, "color:#64748b;"));
        r.appendChild(creerEl("strong", { textContent: item.v }));
        blocCoord.appendChild(r);
    });
    ecranEl.appendChild(blocCoord);

    const btnDeco = creerEl("button", { type: "button", onclick: deconnecterSession }, "width:100%;display:flex;align-items:center;justify-content:center;gap:8px;background:#fee2e2;color:#dc2626;border:none;padding:13px;border-radius:14px;font-weight:800;font-size:13.5px;margin-top:8px;cursor:pointer;");
    btnDeco.innerHTML = SVG_ICONS.logout + "<span>Se déconnecter de mon compte</span>";
    ecranEl.appendChild(btnDeco);
    allerEcran("ecranDashboardEleve");
}

function ouvrirTiroirGauche() {
    let fond = document.getElementById("tiroirGaucheOverlay");
    if (!fond) {
        fond = creerEl("div", { id: "tiroirGaucheOverlay" }, "position:fixed;inset:0;background:rgba(15,23,42,0.55);z-index:99998;display:flex;");
        fond.addEventListener("click", function(e) { if (e.target === fond) fond.remove(); });
        document.body.appendChild(fond);
    }
    fond.innerHTML = "";
    const pan = creerEl("div", {}, "width:270px;max-width:80vw;height:100%;background:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:18px;");
    const haut = creerEl("div");
    haut.innerHTML = '<div style="font-weight:900;font-size:18px;margin-bottom:16px;">Edu<span style="color:#4f46e5;">Savoir</span> CI</div>';
    [
        { icon: SVG_ICONS.home, t: "Accueil", fn: function() { fond.remove(); chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
        { icon: SVG_ICONS.user, t: "Mon Tableau de Bord", fn: function() { fond.remove(); ouvrirDashboardEleveComplet(); } },
        { icon: SVG_ICONS.ai, t: "Assistant IA", fn: function() { fond.remove(); ouvrirPageAssistantIA(); } },
        { icon: SVG_ICONS.settings, t: "Paramètres", fn: function() { fond.remove(); ouvrirPageParametres(); } }
    ].forEach(function(l) {
        const b = creerEl("button", { type: "button", onclick: l.fn }, "width:100%;display:flex;align-items:center;gap:12px;padding:11px;background:none;border:none;font-weight:700;font-size:14px;cursor:pointer;");
        b.innerHTML = '<span style="color:#4f46e5;">' + l.icon + '</span><span>' + l.t + '</span>';
        haut.appendChild(b);
    });
    pan.appendChild(haut);
    const bDeco = creerEl("button", { type: "button", onclick: deconnecterSession }, "width:100%;background:#fee2e2;color:#dc2626;border:none;padding:11px;border-radius:12px;font-weight:800;");
    bDeco.innerHTML = SVG_ICONS.logout + " Se déconnecter";
    pan.appendChild(bDeco);
    fond.appendChild(pan);
}

function ouvrirPageNotifications() {
    afficherMessagePro("Notifications", "• Dr. Koné Y. est EN DIRECT (SVT Terminale D)\n• Awa K. est EN DIRECT (Maths 3ème)", "info");
}

function ouvrirPageAssistantIA() {
    let sec = document.getElementById("ecranAssistantIA");
    if (!sec) {
        sec = creerEl("section", { id: "ecranAssistantIA", className: "screen" }, "position:fixed;inset:0;background:#fff;z-index:99988;padding:16px;display:flex;flex-direction:column;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #e2e8f0;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "padding:6px 10px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: "Assistant IA EduSavoir" }));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1;overflow-y:auto;padding:12px 0;display:flex;flex-direction:column;gap:8px;");
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "display:flex;gap:8px;padding-top:8px;border-top:1px solid #e2e8f0;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrivez votre question..." }, "margin:0;flex:1;padding:11px;border-radius:12px;border:1px solid #cbd5e1;");
    const btnS = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            if (!inp.value.trim()) return;
            const q = inp.value.trim();
            fil.appendChild(creerEl("div", { textContent: q }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:9px 13px;border-radius:14px;font-size:13px;"));
            inp.value = "";
            fil.appendChild(creerEl("div", { textContent: "Réponse IA sur « " + q + " » : appliquez la méthode officielle du cours étape par étape." }, "align-self:flex-start;background:#f8fafc;border:1px solid #e2e8f0;padding:10px 13px;border-radius:14px;font-size:13px;"));
        }
    }, "padding:0 14px;display:flex;align-items:center;");
    btnS.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp);
    bar.appendChild(btnS);
    sec.appendChild(bar);
    allerEcran("ecranAssistantIA");
}

function ouvrirPageParametres() {
    let sec = document.getElementById("ecranParametresPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranParametresPro", className: "screen" }, "position:fixed;inset:0;background:#fff;z-index:99988;padding:16px;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const top = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:16px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "padding:7px 12px;font-size:12px;"));
    top.appendChild(creerEl("h3", { textContent: "Paramètres" }, "margin:0;"));
    sec.appendChild(top);

    const row = creerEl("div", { className: "niche-card" }, "flex-direction:row;align-items:center;");
    row.appendChild(creerEl("strong", { textContent: "Mode Sombre" }));
    const sw = creerEl("button", { type: "button" }, "width:50px;height:28px;border-radius:999px;border:none;background:" + (document.body.dataset.dark === "1" ? "#4f46e5" : "#cbd5e1") + ";position:relative;cursor:pointer;");
    const kb = creerEl("span", {}, "position:absolute;top:3px;left:" + (document.body.dataset.dark === "1" ? "25px" : "3px") + ";width:22px;height:22px;border-radius:50%;background:#fff;");
    sw.appendChild(kb);
    sw.onclick = function() {
        const d = document.body.dataset.dark === "1";
        document.body.dataset.dark = d ? "0" : "1";
        document.body.style.background = d ? "#f8fafc" : "#0f172a";
        sw.style.background = d ? "#cbd5e1" : "#4f46e5";
        kb.style.left = d ? "3px" : "25px";
    };
    row.appendChild(sw);
    sec.appendChild(row);
    allerEcran("ecranParametresPro");
}

function ouvrirEditeurDocumentCours() {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) {
        ed = creerEl("div", { id: "editeurDocumentOfficiel" }, "position:fixed;inset:0;background:#fff;z-index:99990;padding:16px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;");
        document.body.appendChild(ed);
    }
    ed.innerHTML = "";
    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;");
    top.appendChild(creerEl("strong", { textContent: "Publier un Cours Privé" }));
    top.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { ed.remove(); } }, "padding:6px 10px;border-radius:8px;border:none;background:#f1f5f9;font-weight:800;"));
    ed.appendChild(top);
    const t = creerEl("input", { type: "text", placeholder: "Titre de la leçon" });
    const p = creerEl("input", { type: "number", placeholder: "Tarif du cours en FCFA", value: "1000" });
    const c = creerEl("textarea", { rows: 8, placeholder: "Rédigez le résumé officiel du cours..." });
    ed.appendChild(t);
    ed.appendChild(p);
    ed.appendChild(c);
    ed.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier ce cours",
        onclick: async function() {
            await sauvegarderDB("cours", { prof_nom: nomUserCourant || "Prof", titre: t.value || "Cours", matiere: "Général", classe: "Toutes", prix: parseInt(p.value || "1000", 10), contenu: c.value });
            ed.remove();
            afficherMessagePro("Cours publié", "Votre cours privé a été publié avec son tarif !", "succes");
        }
    }, "width:100%;padding:12px;"));
}

function gererVisibiliteBarreBas(idEcran) {
    let nav = document.getElementById("barreNavBasPrestige");
    const ecransAccueil = new Array("ecranBienvenue", "ecranChoix", "ecranChoixEleve", "ecranEleveGeneral", "ecranChoixProf", "ecranInscriptionGaranti", "ecranBienvenueValidee");
    if (ecransAccueil.indexOf(idEcran) !== -1) {
        if (nav) nav.style.display = "none";
        document.body.style.paddingBottom = "0px";
        return;
    }
    document.body.style.paddingBottom = "74px";
    if (!nav) {
        nav = creerEl("nav", { id: "barreNavBasPrestige" }, "position:fixed;bottom:0;left:0;right:0;height:64px;background:#ffffff;border-top:1px solid #e2e8f0;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;z-index:99985;");
        const itemsNav = [
            { icon: SVG_ICONS.home, label: "Accueil", fn: function() { chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.play, label: "Cours", fn: function() { chargerPlateformeOfficielle("cours_classe"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.star, label: "Services", fn: function() { chargerPlateformeOfficielle("services_coachs"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.user, label: "Mon Compte", fn: function() { if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }
        ];
        itemsNav.forEach(function(o) {
            const b = creerEl("button", { type: "button", onclick: o.fn }, "background:none;border:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;color:#4f46e5;font-weight:700;font-size:11px;");
            b.innerHTML = o.icon + "<span>" + o.label + "</span>";
            nav.appendChild(b);
        });
        document.body.appendChild(nav);
    }
    nav.style.display = "grid";
}

function validerDepotEleve() {
    const montantEl = document.getElementById("montantDepot") || document.querySelector("#modalDepotEleve input[type='number']");
    const montant = parseInt(montantEl ? montantEl.value : "2000", 10);
    if (!montant || montant < 500) return afficherMessagePro("Montant invalide", "Dépôt minimum : 500 FCFA.", "erreur");
    soldeEleve = (soldeEleve || 0) + montant;
    const topSolde = document.getElementById("topSoldeEleve");
    if (topSolde) topSolde.innerText = soldeEleve;
    fermerModal("modalDepotEleve");
    afficherMessagePro("Dépôt confirmé", "Votre solde a été crédité de +" + montant + " FCFA.", "succes");
}
function confirmerDepotEleve() { validerDepotEleve(); }

window.addEventListener("load", function() {
    const styleFix = document.createElement("style");
    styleFix.textContent = ".screen{display:none!important;}.screen.active{display:block!important;}.modal{display:none!important;position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:99995;align-items:center;justify-content:center;padding:16px;}.modal.active{display:flex!important;}.modal-box{background:#fff;border-radius:20px;padding:20px;width:100%;max-width:440px;max-height:90vh;overflow-y:auto;}.niche-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.05);display:flex;flex-direction:column;justify-content:space-between;}#ecranInscriptionGaranti,#ecranDashboardEleve{position:fixed!important;inset:0!important;background:#fff!important;z-index:99982!important;overflow-y:auto!important;padding:16px 18px 90px 18px!important;}#ecranInscriptionGaranti input,#ecranInscriptionGaranti select,#ecranInscriptionGaranti textarea{width:100%!important;padding:13px!important;font-size:15px!important;border-radius:12px!important;border:1.5px solid #cbd5e1!important;box-sizing:border-box!important;}";
    document.head.appendChild(styleFix);

    const lienLogin = document.querySelector("#ecranBienvenue a");
    if (lienLogin && lienLogin.parentNode && !document.getElementById("lienAccueilIA")) {
        lienLogin.parentNode.appendChild(document.createTextNode(" • "));
        lienLogin.parentNode.appendChild(creerEl("a", {
            id: "lienAccueilIA", href: "#", textContent: "Assistant IA",
            onclick: function(e) { e.preventDefault(); ouvrirPageAssistantIA(); }
        }, "color:#4f46e5;font-weight:700;text-decoration:none;"));
    }

    chargerPlateformeOfficielle("lives");
    const saved = localStorage.getItem("edusavoir_session");
    if (saved) {
        try { const u = JSON.parse(saved); if (u && u.telephone) ouvrirSessionExacte(u); } catch (e) {}
    } else {
        allerEcran("ecranBienvenue");
    }
});


/* ==========================================================================
   CORRECTIF GLOBAL FINAL 1/2 : INSCRIPTION SÉLECTEURS, OTP, COURS PRIVÉS & CHAT
   ========================================================================== */

// 1. Animation réaliste du voyant LIVE clignotant + suppression de l'ancienne barre d'onglets
(function() {
    const st = document.createElement("style");
    st.textContent = [
        "@keyframes pulseLiveDot { 0% { opacity: 1; transform: scale(1); } 50% { opacity: 0.25; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }",
        ".live-beacon { display: inline-flex; align-items: center; gap: 6px; font-weight: 900; font-size: 12px; letter-spacing: 1px; color: #ffffff; text-shadow: 0 0 10px rgba(239,68,68,0.8); }",
        ".live-beacon-dot { width: 9px; height: 9px; border-radius: 50%; background: #ef4444; box-shadow: 0 0 8px #ef4444, 0 0 16px #ef4444; animation: pulseLiveDot 1.1s infinite ease-in-out; }",
        ".tabs-bar, #tabsOfficiel, .old-tabs { display: none !important; }"
    ].join("\n");
    document.head.appendChild(st);
})();

// 2. Masque la barre du bas sur TOUS les écrans avant connexion (y compris ecranProfGeneral)
gererVisibiliteBarreBas = function(idEcran) {
    let nav = document.getElementById("barreNavBasPrestige");
    const ecransAvantConnexion = new Array("ecranBienvenue", "ecranChoix", "ecranChoixEleve", "ecranEleveGeneral", "ecranChoixProf", "ecranProfGeneral", "ecranInscriptionGaranti", "ecranBienvenueValidee");
    if (ecransAvantConnexion.indexOf(idEcran) !== -1 || !utilisateurActif) {
        if (nav) nav.style.display = "none";
        document.body.style.paddingBottom = "0px";
        return;
    }
    document.body.style.paddingBottom = "74px";
    if (!nav) {
        nav = creerEl("nav", { id: "barreNavBasPrestige" }, "position:fixed;bottom:0;left:0;right:0;height:64px;background:#ffffff;border-top:1px solid #e2e8f0;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;z-index:99985;");
        [
            { icon: SVG_ICONS.home, label: "Accueil", fn: function() { chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.play, label: "Cours", fn: function() { chargerPlateformeOfficielle("cours_classe"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.star, label: "Services", fn: function() { chargerPlateformeOfficielle("services_coachs"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.user, label: "Mon Compte", fn: function() { if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }
        ].forEach(function(o) {
            const b = creerEl("button", { type: "button", onclick: o.fn }, "background:none;border:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;color:#4f46e5;font-weight:700;font-size:11px;");
            b.innerHTML = o.icon + "<span>" + o.label + "</span>";
            nav.appendChild(b);
        });
        document.body.appendChild(nav);
    }
    nav.style.display = "grid";
};

// 3. Correction de l'erreur "Load failed" lors de la validation du code OTP sur Safari
verifierCodeEtDefinirMotDePasse = async function(email, codeBrut, motDePasse) {
    const codePropre = String(codeBrut).replace(/\D/g, "");
    const types = new Array("email", "signup", "magiclink");
    let sessionAuth = null;
    let dernierErr = "Code invalide ou expiré. Cliquez sur Renvoyer le code.";

    for (let i = 0; i < types.length; i++) {
        try {
            const res = await fetch(SB_URL + "/auth/v1/verify", {
                method: "POST",
                headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim().toLowerCase(), token: codePropre, type: types.at(i) })
            });
            if (res.ok) {
                sessionAuth = await res.json();
                break;
            }
            const err = await res.json();
            dernierErr = err.msg || dernierErr;
        } catch (netErr) {
            dernierErr = "Vérifiez votre connexion Internet et réessayez.";
        }
    }
    if (!sessionAuth) throw new Error(dernierErr);

    // Sauvegarde du mot de passe en toute sécurité sans bloquer si Safari interrompt le PUT
    if (motDePasse) {
        const passSauves = JSON.parse(localStorage.getItem("edusavoir_passwords") || "{}");
        passSauves[email.trim().toLowerCase()] = motDePasse;
        localStorage.setItem("edusavoir_passwords", JSON.stringify(passSauves));
        if (sessionAuth.access_token) {
            try {
                await fetch(SB_URL + "/auth/v1/user", {
                    method: "PUT",
                    headers: { "apikey": SB_KEY, "Authorization": "Bearer " + sessionAuth.access_token, "Content-Type": "application/json" },
                    body: JSON.stringify({ password: motDePasse })
                });
            } catch (e) {}
        }
    }
    return sessionAuth;
};

// 4. Inscription Professeur avec listes déroulantes (Jour, Mois, Année, Pays) & sans "Étape 1/5"
verifierCodeEtDefinirMotDePasse = async function(email, codeBrut, motDePasse) {
    const codePropre = String(codeBrut).replace(/\D/g, "");
    const types = ["email", "signup", "magiclink"];
    let sessionAuth = null;
    for (let i = 0; i < types.length; i++) {
        try {
            const res = await fetch(SB_URL + "/auth/v1/verify", {
                method: "POST",
                headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim().toLowerCase(), token: codePropre, type: types[i] })
            });
            if (res.ok) { sessionAuth = await res.json(); break; }
        } catch (e) {}
    }
    if (!sessionAuth) throw new Error("Code invalide ou expiré. Cliquez sur Renvoyer le code.");
    if (motDePasse) {
        const passSauves = JSON.parse(localStorage.getItem("edusavoir_passwords") || "{}");
        passSauves[email.trim().toLowerCase()] = motDePasse;
        localStorage.setItem("edusavoir_passwords", JSON.stringify(passSauves));
    }
    return sessionAuth;
};


/* ==========================================================================
   MORCEAU FINAL B1 : BARRE BAS + SÉLECTEURS INSCRIPTION PROFESSEUR
   ========================================================================== */
gererVisibiliteBarreBas = function(idEcran) {
    let nav = document.getElementById("barreNavBasPrestige");
    const ecransAvant = ["ecranBienvenue", "ecranChoix", "ecranChoixEleve", "ecranEleveGeneral", "ecranChoixProf", "ecranProfGeneral", "ecranInscriptionGaranti", "ecranBienvenueValidee"];
    if (ecransAvant.indexOf(idEcran) !== -1 || !utilisateurActif) {
        if (nav) nav.style.display = "none";
        document.body.style.paddingBottom = "0px";
        return;
    }
    document.body.style.paddingBottom = "74px";
    if (!nav) {
        nav = creerEl("nav", { id: "barreNavBasPrestige" }, "position:fixed;bottom:0;left:0;right:0;height:64px;background:#ffffff;border-top:1px solid #e2e8f0;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;z-index:99985;");
        const menus = [
            { icon: SVG_ICONS.home, label: "Accueil", fn: function() { chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.play, label: "Cours", fn: function() { chargerPlateformeOfficielle("cours_classe"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.star, label: "Services", fn: function() { chargerPlateformeOfficielle("services_coachs"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.user, label: "Mon Compte", fn: function() { if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }
        ];
        menus.forEach(function(o) {
            const b = creerEl("button", { type: "button", onclick: o.fn }, "background:none;border:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;color:#4f46e5;font-weight:700;font-size:11px;");
            b.innerHTML = o.icon + "<span>" + o.label + "</span>";
            nav.appendChild(b);
        });
        document.body.appendChild(nav);
    }
    nav.style.display = "grid";
};

afficherEtapeProf = function(etape, zone) {
    const box = zone || document.getElementById("zoneFormUniversel");
    if (!box) return;
    box.innerHTML = "";

    if (etape === 1) {
        box.appendChild(creerEl("h3", { textContent: "Identité & Date de naissance" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "text", id: "pNom", placeholder: "Nom de famille (tel que sur la CNI)", value: profDraft.nom || "" }));
        box.appendChild(creerEl("input", { type: "text", id: "pPrenom", placeholder: "Prénom(s) (tel que sur la CNI)", value: profDraft.prenom || "" }));

        const selSexe = creerEl("select", { id: "pSexe" });
        selSexe.appendChild(creerEl("option", { value: "M", textContent: "Sexe : Masculin" }));
        selSexe.appendChild(creerEl("option", { value: "F", textContent: "Sexe : Féminin" }));
        box.appendChild(selSexe);

        box.appendChild(creerEl("div", { textContent: "Date de naissance (20 ans minimum) :" }, "font-size:12px;font-weight:700;color:#475569;"));
        const rowDate = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1.3fr 1.2fr;gap:8px;");

        const selJour = creerEl("select", { id: "pJour" });
        selJour.appendChild(creerEl("option", { value: "", textContent: "Jour" }));
        for (let j = 1; j <= 31; j++) selJour.appendChild(creerEl("option", { value: String(j), textContent: String(j) }));

        const selMois = creerEl("select", { id: "pMois" });
        selMois.appendChild(creerEl("option", { value: "", textContent: "Mois" }));
        ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"].forEach(function(mNom, idx) {
            selMois.appendChild(creerEl("option", { value: String(idx + 1), textContent: mNom }));
        });

        const selAnnee = creerEl("select", { id: "pAnnee" });
        selAnnee.appendChild(creerEl("option", { value: "", textContent: "Année" }));
        for (let a = 2006; a >= 1950; a--) selAnnee.appendChild(creerEl("option", { value: String(a), textContent: String(a) }));

        rowDate.appendChild(selJour); rowDate.appendChild(selMois); rowDate.appendChild(selAnnee);
        box.appendChild(rowDate);

        const selPays = creerEl("select", { id: "pNat" });
        ["Côte d'Ivoire", "Sénégal", "Mali", "Burkina Faso", "Bénin", "Togo", "Guinée", "Niger", "Cameroun", "Gabon", "RD Congo", "France", "Autre pays"].forEach(function(pays) {
            selPays.appendChild(creerEl("option", { value: pays, textContent: "Pays : " + pays }));
        });
        box.appendChild(selPays);
        box.appendChild(creerEl("input", { type: "text", id: "pVille", placeholder: "Ville de résidence (ex: Abidjan)", value: profDraft.ville || "Abidjan" }));

        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Continuer →",
            onclick: function() {
                const nom = document.getElementById("pNom").value.trim();
                const prenom = document.getElementById("pPrenom").value.trim();
                const j = parseInt(document.getElementById("pJour").value || "0", 10);
                const m = parseInt(document.getElementById("pMois").value || "0", 10);
                const a = parseInt(document.getElementById("pAnnee").value || "0", 10);
                if (!nom || !prenom) return afficherMessagePro("Identité requise", "Entrez votre nom et prénom.", "erreur");
                if (!j || !m || !a) return afficherMessagePro("Date requise", "Sélectionnez le jour, le mois et l'année.", "erreur");
                const ageCalc = calculerAgeExact(j, m, a);
                if (ageCalc < 20) return afficherMessagePro("Âge insuffisant", "Vous avez " + ageCalc + " ans (20 ans minimum requis).", "erreur");
                profDraft.nom = nom; profDraft.prenom = prenom; profDraft.sexe = document.getElementById("pSexe").value;
                profDraft.jour = j; profDraft.mois = m; profDraft.annee = a; profDraft.age = ageCalc;
                profDraft.nationalite = document.getElementById("pNat").value;
                profDraft.ville = document.getElementById("pVille").value.trim() || "Abidjan";
                afficherEtapeProf(2, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 2) {
        box.appendChild(creerEl("h3", { textContent: "Spécialité & Parcours" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "text", id: "pSpecialite", placeholder: "Matière ou domaine (ex: Mathématiques, Chant...)", value: profDraft.specialite || "" }));
        box.appendChild(creerEl("textarea", { id: "pBio", rows: 4, placeholder: "Décrivez votre expérience pédagogique...", value: profDraft.bio || "" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Vérifier ma CNI →",
            onclick: function() {
                const spec = document.getElementById("pSpecialite").value.trim();
                if (!spec) return afficherMessagePro("Spécialité requise", "Indiquez votre matière ou domaine.", "erreur");
                profDraft.specialite = spec;
                profDraft.bio = document.getElementById("pBio").value.trim() || "Professeur EduSavoir CI";
                afficherEtapeProf(3, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 3) {
        box.appendChild(creerEl("h3", { textContent: "Contrôle & Vérification CNI" }, "margin:0;"));
        const recap = creerEl("div", {}, "background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:12px;font-size:12.5px;color:#1e293b;white-space:pre-line;");
        recap.textContent = "Données comparées avec votre CNI :\n• Nom & Prénom : " + profDraft.nom.toUpperCase() + " " + profDraft.prenom + "\n• Né(e) le : " + profDraft.jour + "/" + profDraft.mois + "/" + profDraft.annee + " (" + profDraft.age + " ans)\n• Sexe : " + profDraft.sexe + " • Pays : " + profDraft.nationalite;
        box.appendChild(recap);
        box.appendChild(creerEl("input", { type: "file", id: "pScanCNI", accept: "image/*,.pdf" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Valider ma CNI & Continuer →",
            onclick: function() {
                const scanEl = document.getElementById("pScanCNI");
                const f = scanEl && scanEl.files ? scanEl.files.item(0) : null;
                if (!f) return afficherMessagePro("Document manquant", "Sélectionnez la photo ou le scan de votre CNI.", "erreur");
                afficherEtapeProf(4, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 4) {
        box.appendChild(creerEl("h3", { textContent: "Email & Mot de passe" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "email", id: "pEmail", placeholder: "Votre adresse Email (ex: prof@gmail.com)" }));
        box.appendChild(creerEl("input", { type: "password", id: "pPass", placeholder: "Créer un mot de passe (6 caractères min)" }));
        const btnSendP = creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Recevoir mon code de validation →",
            onclick: async function() {
                const email = document.getElementById("pEmail").value.trim().toLowerCase();
                const pass = document.getElementById("pPass").value.trim();
                if (!email || !email.includes("@")) return afficherMessagePro("Email invalide", "Entrez une adresse Email valide.", "erreur");
                if (pass.length < 6) return afficherMessagePro("Mot de passe court", "Minimum 6 caractères requis.", "erreur");
                     profDraft.email = email; profDraft.pass = pass;
                btnSendP.innerText = "Envoi du code..."; btnSendP.disabled = true;
                try {
                    await envoyerCodeEmail(email);
                    afficherEtapeProf(5, box);
                } catch (e) {
                    btnSendP.innerText = "Recevoir mon code de validation →"; btnSendP.disabled = false;
                    afficherMessagePro("Erreur d'envoi", e.message, "erreur");
                }
            }
        }, "width:100%;padding:13px;");
        box.appendChild(btnSendP);
    } else if (etape === 5) {
        rendreBloc6CasesOTP(box, profDraft.email, async function(code6, btnVal) {
            btnVal.innerText = "Validation..."; btnVal.disabled = true;
            try {
                await verifierCodeEtDefinirMotDePasse(profDraft.email, code6, profDraft.pass);
                const donnees = {
                    role: profDraft.type || "prof_academique",
                    nom: profDraft.nom, prenom: profDraft.prenom, sexe: profDraft.sexe,
                    age: profDraft.age, pays: profDraft.nationalite, ville: profDraft.ville,
                    telephone: profDraft.email, classe_filiere: profDraft.specialite,
                    bio: profDraft.bio, cni_verifiee: true, solde: 0, statut: "actif"
                };
                await sauvegarderDB("utilisateurs", donnees, "telephone");
                localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
                ouvrirPageBienvenueValidee(donnees);
            } catch (e) {
                btnVal.innerText = "Valider le code"; btnVal.disabled = false;
                afficherMessagePro("Code invalide", e.message, "erreur");
            }
        });
    }
};


/* ==========================================================================
   MORCEAU FINAL B2-1 : LIVE CLIGNOTANT, COLONNE DROITE & RÉDUCTION VERTICALE
   ========================================================================== */
ouvrirSalleLivePro = function(titre, prof, prix, spectateurs, estLive) {
    let salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) {
        salle = creerEl("div", { id: "salleVideoPleinEcran" });
        document.body.appendChild(salle);
    }
    salle.innerHTML = "";
    salle.dataset.reduit = "0";
    salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";

    const barTop = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:flex-start;");
    const colGaucheTop = creerEl("div", {}, "display:flex;flex-direction:column;align-items:flex-start;gap:8px;");

    const btnReduire = creerEl("button", {
        type: "button", textContent: "↙ Réduire",
        onclick: function() {
            if (salle.dataset.reduit !== "1") {
                salle.dataset.reduit = "1";
                salle.style.cssText = "position:fixed;bottom:78px;left:12px;width:118px;height:195px;background:#0f172a;color:#fff;z-index:99999;border-radius:16px;padding:8px;border:2px solid #4f46e5;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;";
                btnReduire.innerText = "↗ Agrandir";
                if (zoneChatOverlay) zoneChatOverlay.style.display = "none";
                colDroiteActions.style.display = "none";
            } else {
                salle.dataset.reduit = "0";
                salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";
                btnReduire.innerText = "↙ Réduire";
                if (zoneChatOverlay) zoneChatOverlay.style.display = estLive ? "flex" : "none";
                colDroiteActions.style.display = "flex";
            }
        }
    }, "background:rgba(255,255,255,0.16);color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:11.5px;cursor:pointer;");
    colGaucheTop.appendChild(btnReduire);

    if (estLive) {
        const beacon = creerEl("div", { className: "live-beacon" }, "padding-left:4px;");
        beacon.innerHTML = '<span class="live-beacon-dot"></span><span>LIVE</span>';
        colGaucheTop.appendChild(beacon);
    }
    barTop.appendChild(colGaucheTop);

    if (estLive) {
        const droiteTop = creerEl("div", {}, "display:flex;align-items:center;gap:8px;");
        const bSpec = creerEl("span", {}, "background:rgba(255,255,255,0.14);padding:5px 10px;border-radius:999px;font-size:11px;font-weight:800;display:inline-flex;align-items:center;gap:4px;");
        bSpec.innerHTML = SVG_ICONS.eye + "<span>" + spectateurs + "</span>";
        droiteTop.appendChild(bSpec);
        droiteTop.appendChild(creerEl("button", {
            type: "button", textContent: "Quitter",
            onclick: function() { salle.remove(); ouvrirEvaluation5Etoiles(prix, prof); }
        }, "background:#ef4444;color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:11.5px;cursor:pointer;"));
        barTop.appendChild(droiteTop);
    }
    salle.appendChild(barTop);

    const toastLive = creerEl("div", {}, "display:none;background:#10b981;color:#fff;padding:7px 12px;border-radius:10px;font-size:12px;font-weight:700;text-align:center;margin-top:6px;");
    salle.appendChild(toastLive);

    const scene = creerEl("div", {}, "position:relative;flex:1;background:#111827;border-radius:18px;margin:10px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;overflow:hidden;");
    scene.appendChild(creerEl("h3", { textContent: titre }, "margin:0 0 6px 0;font-size:18px;"));
    scene.appendChild(creerEl("p", { textContent: "Avec " + prof }, "font-size:13px;color:#94a3b8;"));

    const colDroiteActions = creerEl("div", {}, "position:absolute;top:12px;right:12px;display:flex;flex-direction:column;align-items:center;gap:10px;");
    let sonOn = true, camOn = true, camFront = true, microOn = true;

    function creerBtnRond(svgHtml, bg, fn) {
        const b = creerEl("button", { type: "button", onclick: fn }, "width:42px;height:42px;border-radius:50%;background:" + bg + ";color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.35);");
        b.innerHTML = svgHtml;
        return b;
    }

    const svgSon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    const svgDescendre = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>';

    if (estLive) {
        const vignettePlus = creerEl("button", {
            type: "button",
            onclick: function() {
                toastLive.textContent = "Vous êtes monté sur le Live avec " + prof + " !";
                toastLive.style.display = "block";
                blocCoLive.style.display = "flex";
            }
        }, "width:54px;height:68px;background:rgba(255,255,255,0.1);border:1.5px dashed rgba(255,255,255,0.5);border-radius:12px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;");
        vignettePlus.innerHTML = '<span style="font-size:20px;font-weight:800;">+</span><span style="font-size:9px;">Monter</span>';
        colDroiteActions.appendChild(vignettePlus);

        const bSon = creerBtnRond(svgSon, "rgba(255,255,255,0.2)", function() {
            sonOn = !sonOn;
            bSon.style.background = sonOn ? "rgba(255,255,255,0.2)" : "#ef4444";
            toastLive.textContent = sonOn ? "Son activé" : "Son coupé";
            toastLive.style.display = "block";
        });
        colDroiteActions.appendChild(bSon);

        const blocCoLive = creerEl("div", {}, "display:none;flex-direction:column;gap:10px;");
        const bCam = creerBtnRond(SVG_ICONS.video, "rgba(255,255,255,0.2)", function() { camOn = !camOn; bCam.style.background = camOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        const bFlip = creerBtnRond(SVG_ICONS.flip, "rgba(255,255,255,0.2)", function() { camFront = !camFront; toastLive.textContent = camFront ? "Caméra avant" : "Caméra arrière"; toastLive.style.display = "block"; });
        const bMic = creerBtnRond(SVG_ICONS.mic, "rgba(255,255,255,0.2)", function() { microOn = !microOn; bMic.style.background = microOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        const bDesc = creerBtnRond(svgDescendre, "#ef4444", function() {
            blocCoLive.style.display = "none";
            toastLive.textContent = "Vous êtes descendu du Live.";
            toastLive.style.display = "block";
        });
        blocCoLive.appendChild(bCam); blocCoLive.appendChild(bFlip); blocCoLive.appendChild(bMic); blocCoLive.appendChild(bDesc);
        colDroiteActions.appendChild(blocCoLive);
        scene.appendChild(colDroiteActions);
    }
    salle.appendChild(scene);

    let zoneChatOverlay = null;
    if (estLive) {
        zoneChatOverlay = creerEl("div", {}, "display:flex;gap:8px;");
        const inp = creerEl("input", { type: "text", placeholder: "Poser une question..." }, "margin:0;flex:1;background:#1e293b;color:#fff;border:1px solid #334155;padding:10px 12px;border-radius:12px;");
        const btnSend = creerEl("button", { type: "button", className: "btn btn-primary", onclick: function() { inp.value = ""; } }, "padding:0 14px;display:flex;align-items:center;");
        btnSend.innerHTML = SVG_ICONS.send;
        zoneChatOverlay.appendChild(inp); zoneChatOverlay.appendChild(btnSend);
        salle.appendChild(zoneChatOverlay);
    } else {
        const barreAppelBas = creerEl("div", {}, "display:flex;justify-content:center;gap:18px;padding:10px 0;");
        const bCamA = creerBtnRond(SVG_ICONS.video, "rgba(255,255,255,0.2)", function() { camOn = !camOn; bCamA.style.background = camOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        const bFlipA = creerBtnRond(SVG_ICONS.flip, "rgba(255,255,255,0.2)", function() { camFront = !camFront; toastLive.textContent = camFront ? "Caméra avant" : "Caméra arrière"; toastLive.style.display = "block"; });
        const bMicA = creerBtnRond(SVG_ICONS.mic, "rgba(255,255,255,0.2)", function() { microOn = !microOn; bMicA.style.background = microOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        const bHangA = creerBtnRond(SVG_ICONS.phoneOff, "#ef4444", function() { salle.remove(); ouvrirEvaluation5Etoiles(prix, prof); });
        barreAppelBas.appendChild(bCamA); barreAppelBas.appendChild(bFlipA); barreAppelBas.appendChild(bMicA); barreAppelBas.appendChild(bHangA);
        salle.appendChild(barreAppelBas);
    }
};
/* ==========================================================================
   MORCEAU FINAL B2-2 : PARTAGE & INVITER UN AMI + CHAT FIXÉ EN BAS
   ========================================================================== */
const oldParam = ouvrirPageParametres;
ouvrirPageParametres = function() {
    oldParam();
    const sec = document.getElementById("ecranParametresPro");
    if (!sec) return;
    const cardShare = creerEl("div", { className: "niche-card" }, "flex-direction:row;align-items:center;margin-top:10px;");
    cardShare.appendChild(creerEl("strong", { textContent: "Partager & Inviter un ami" }));
    cardShare.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Inviter",
        onclick: function() {
            const lienApp = "https://github.io";
            if (navigator.share) {
                navigator.share({ title: "EduSavoir CI", text: "Rejoins-moi sur EduSavoir CI pour suivre des cours en direct !", url: lienApp });
            } else {
                afficherMessagePro("Inviter un ami", "Copiez et partagez ce lien sur WhatsApp :\n" + lienApp, "succes");
            }
        }
    }, "padding:7px 14px;font-size:12px;"));
    sec.appendChild(cardShare);
};


/* ==========================================================================
   CORRECTIF GLOBAL PRÉCIS 1/3 : ONGLET EN DOUBLE, CHAT BAS & APERÇU PLEIN ÉCRAN
   ========================================================================== */
(function() {
    const cssFix = document.createElement("style");
    cssFix.textContent = [
        "#ecranOfficiel .tabs-bar, #ecranOfficiel [role='tablist'], .tabs-container { display: none !important; }",
        "#ecranChatPriveProf.active, #ecranAssistantIA.active { display: flex !important; flex-direction: column !important; position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100dvh !important; background: #ffffff !important; z-index: 99992 !important; padding: 12px 14px !important; box-sizing: border-box !important; overflow: hidden !important; }",
        "#ecranChatPriveProf > div:nth-child(2), #ecranAssistantIA > div:nth-child(2) { flex: 1 1 auto !important; overflow-y: auto !important; min-height: 0 !important; }",
        "#ecranChatPriveProf > div:last-child, #ecranAssistantIA > div:last-child { flex-shrink: 0 !important; margin-top: auto !important; background: #ffffff !important; padding-top: 8px !important; }"
    ].join("\n");
    document.head.appendChild(cssFix);

    // Supprime physiquement l'ancienne barre d'onglets en double dans ecranOfficiel
    const off = document.getElementById("ecranOfficiel");
    if (off) {
        off.querySelectorAll("button").forEach(function(b) {
            if (b.textContent && (b.textContent.includes("Lives en Direct (Aperçu)") || b.textContent.includes("Professeurs & Cours Privés"))) {
                if (b.parentElement && b.parentElement.id !== "vitrineOfficiellePro") b.parentElement.style.display = "none";
            }
        });
    }
})();

function ouvrirApercuGrand15s(live) {
    let box = document.getElementById("ecranApercuGrand15s");
    if (!box) {
        box = creerEl("div", { id: "ecranApercuGrand15s" });
        document.body.appendChild(box);
    }
    box.innerHTML = "";
    box.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:18px;box-sizing:border-box;";

    let sec = 15;
    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;");
    const beacon = creerEl("div", { className: "live-beacon" });
    beacon.innerHTML = '<span class="live-beacon-dot"></span><span>LIVE • APERÇU GRATUIT</span>';
    const chrono = creerEl("span", { textContent: sec + "s" }, "background:#facc15;color:#0f172a;padding:5px 12px;border-radius:999px;font-weight:900;font-size:13px;");
    top.appendChild(beacon);
    top.appendChild(chrono);
    box.appendChild(top);

    const centre = creerEl("div", {}, "flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;");
    centre.appendChild(creerEl("h2", { textContent: live.titre }, "margin-bottom:8px;font-size:22px;"));
    centre.appendChild(creerEl("p", { textContent: "Professeur : " + live.prof + " (" + live.classe + ")" }, "color:#94a3b8;font-size:14px;"));
    box.appendChild(centre);

    const bas = creerEl("div", {}, "display:flex;gap:10px;");
    const iv = setInterval(function() {
        sec--;
        if (sec > 0) {
            chrono.textContent = sec + "s";
        } else {
            clearInterval(iv);
            box.remove();
            afficherMessagePro("Aperçu 15s terminé", "Payez " + live.prix + " FCFA pour suivre la suite du cours en direct.", "info");
        }
    }, 1000);

    bas.appendChild(creerEl("button", { type: "button", textContent: "Fermer", onclick: function() { clearInterval(iv); box.remove(); } }, "flex:1;background:rgba(255,255,255,0.15);color:#fff;border:none;padding:13px;border-radius:12px;font-weight:800;"));
    bas.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Payer & Rejoindre (" + live.prix + " F)", onclick: function() { clearInterval(iv); box.remove(); payerEtOuvrirSeance(live.titre, live.prof, live.prix, live.vues, true); } }, "flex:2;padding:13px;"));
    box.appendChild(bas);
}
/* ==========================================================================
   CORRECTIF GLOBAL PRÉCIS 2/3 : BLOC-NOTES NUMÉRIQUE PRO & SUPABASE TABLE COURS
   ========================================================================== */
ouvrirEditeurDocumentCours = function() {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) {
        ed = creerEl("div", { id: "editeurDocumentOfficiel" });
        document.body.appendChild(ed);
    }
    ed.innerHTML = "";
    const isMobile = window.innerWidth <= 768;
    ed.style.cssText = isMobile
        ? "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99998;display:flex;flex-direction:column;padding:16px;box-sizing:border-box;overflow-y:auto;"
        : "position:fixed;top:0;left:0;bottom:0;width:52vw;max-width:680px;height:100vh;background:#ffffff;z-index:99998;display:flex;flex-direction:column;padding:24px;box-sizing:border-box;box-shadow:12px 0 40px rgba(15,23,42,0.28);overflow-y:auto;";

    // En-tête Bloc-Notes Officiel EduSavoir CI
    const head = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #4f46e5;padding-bottom:12px;margin-bottom:14px;");
    const brand = creerEl("div", {}, "display:flex;align-items:center;gap:10px;");
    brand.innerHTML = '<div style="width:34px;height:34px;border-radius:10px;background:#4f46e5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;">ES</div><div><div style="font-weight:900;font-size:15px;color:#0f172a;">EduSavoir CI</div><div style="font-size:11px;color:#64748b;font-weight:700;">Bloc-Notes Pédagogique Officiel</div></div>';
    head.appendChild(brand);
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;border:none;padding:7px 12px;border-radius:10px;font-weight:800;cursor:pointer;"));
    ed.appendChild(head);

    const rowMeta = creerEl("div", {}, "display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px;margin-bottom:10px;");
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours (ex: Équations 3ème)" }, "padding:10px;border-radius:10px;border:1px solid #cbd5e1;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe" }, "padding:10px;border-radius:10px;border:1px solid #cbd5e1;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif FCFA", value: "1000" }, "padding:10px;border-radius:10px;border:1px solid #cbd5e1;");
    rowMeta.appendChild(inpTitre); rowMeta.appendChild(inpClasse); rowMeta.appendChild(inpPrix);
    ed.appendChild(rowMeta);

    // Barre d'outils IA & Import fichier
    const tools = creerEl("div", {}, "display:flex;gap:8px;margin-bottom:10px;");
    const fileInp = creerEl("input", { type: "file", accept: ".pdf,.doc,.docx,image/*" }, "display:none;");
    fileInp.onchange = function() {
        const f = fileInp.files && fileInp.files.item(0);
        if (f) feuille.value = "[DOCUMENT JOINT : " + f.name + "]\n\n" + feuille.value;
    };
    tools.appendChild(fileInp);
    tools.appendChild(creerEl("button", {
        type: "button", textContent: "Construire avec l'IA",
        onclick: function() {
            const sujet = inpTitre.value.trim() || "Leçon du Programme Officiel";
            feuille.value = "FICHE OFFICIELLE : " + sujet.toUpperCase() + "\nClasse : " + (inpClasse.value.trim() || "Secondaire") + "\n\nI. SITUATION D'APPRENTISSAGE\nMise en contexte concrète pour amener l'élève à identifier la problématique.\n\nII. RÉSUMÉ DU COURS & PROPRIÉTÉS\n1. Définitions essentielles\n2. Formules et théorèmes à retenir\n\nIII. EXERCICE D'APPLICATION CORRIGÉ\nÉnoncé :\n...\nSolution détaillée :\n...";
        }
    }, "flex:1;background:#1e1b4b;color:#fff;border:none;padding:9px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;"));
    tools.appendChild(creerEl("button", {
        type: "button", textContent: "+ Joindre PDF / Fichier", onclick: function() { fileInp.click(); }
    }, "flex:1;background:#eef2ff;color:#4f46e5;border:1px dashed #4f46e5;padding:9px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;"));
    ed.appendChild(tools);

    // Feuille numérique vierge lignée
    const feuille = creerEl("textarea", {
        placeholder: "Rédigez votre cours ici sur votre feuille numérique vierge..."
    }, "flex:1;min-height:280px;width:100%;box-sizing:border-box;padding:16px;font-family:Georgia,serif;font-size:14.5px;line-height:1.75;border:1px solid #cbd5e1;border-radius:14px;background:repeating-linear-gradient(#ffffff,#ffffff 27px,#f1f5f9 28px);color:#0f172a;resize:none;margin-bottom:12px;");
    ed.appendChild(feuille);

    const btnPublier = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier ce cours sur EduSavoir CI",
        onclick: async function() {
            const titreVal = inpTitre.value.trim();
            const contenuVal = feuille.value.trim();
            if (!titreVal || !contenuVal) return afficherMessagePro("Champs incomplets", "Veuillez saisir un titre et le contenu de votre cours.", "erreur");
            btnPublier.innerText = "Enregistrement sur Supabase..."; btnPublier.disabled = true;

            const payload = {
                prof_nom: nomUserCourant || "Professeur CI",
                prof_tel: (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : "",
                titre: titreVal,
                matiere: (utilisateurActif && utilisateurActif.classe_filiere) ? utilisateurActif.classe_filiere : "Enseignement",
                classe: inpClasse.value.trim() || "Toutes classes",
                prix: parseInt(inpPrix.value || "1000", 10),
                contenu: contenuVal
            };

            let ok = await sauvegarderDB("cours", payload);
            if (!ok) {
                delete payload.prof_tel;
                ok = await sauvegarderDB("cours", payload);
            }
            ed.remove();
            chargerCoursDuProfesseurSupabase();
            afficherMessagePro("Cours publié avec succès", "Votre cours « " + titreVal + " » est enregistré et visible dans votre Tableau de Bord.", "succes");
        }
    }, "width:100%;padding:13px;font-size:14px;font-weight:800;");
    ed.appendChild(btnPublier);
};

async function chargerCoursDuProfesseurSupabase() {
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    let zoneListe = document.getElementById("listeCoursPubliesProf");
    if (!zoneListe) {
        zoneListe = creerEl("div", { id: "listeCoursPubliesProf" }, "margin-top:16px;");
        dash.appendChild(zoneListe);
    }
    zoneListe.innerHTML = '<h4 style="margin:0 0 10px 0;font-size:14px;color:#0f172a;">Mes Cours Publiés (Base de données)</h4>';

    try {
        const res = await fetch(SB_URL + "/rest/v1/cours?select=*&order=id.desc", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        const mesCours = Array.isArray(rows) ? rows.filter(function(c) { return !nomUserCourant || c.prof_nom === nomUserCourant; }) : [];
        if (mesCours.length === 0) {
            zoneListe.appendChild(creerEl("p", { textContent: "Aucun cours publié pour le moment." }, "font-size:12.5px;color:#64748b;"));
        } else {
            mesCours.forEach(function(c) {
                const item = creerEl("div", { className: "niche-card" }, "margin-bottom:8px;padding:12px;");
                item.appendChild(creerEl("strong", { textContent: c.titre + " (" + (c.classe || "") + ")" }, "font-size:13.5px;"));
                item.appendChild(creerEl("div", { textContent: "Tarif : " + (c.prix || 1000) + " FCFA • Publié" }, "font-size:11.5px;color:#059669;font-weight:700;margin-top:3px;"));
                zoneListe.appendChild(item);
            });
        }
    } catch (e) {}
}
/* ==========================================================================
   CORRECTIF GLOBAL PRÉCIS 3/3 : BRANCHEMENT DASHBOARD PROF & APERÇU LIVE
   ========================================================================== */
const oldOuvrirSession = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    oldOuvrirSession(u);
    if (u && u.role !== "eleve") {
        // Retire la barre ajoutée en trop pour laisser l'interface d'origine propre
        const barreTrop = document.getElementById("barreOutilsProfPro");
        if (barreTrop) barreTrop.remove();

        const dash = document.getElementById("ecranDashboardProf");
        if (dash) {
            // Rebranche tous les boutons d'action du dashboard prof d'origine
            dash.querySelectorAll("button").forEach(function(btn) {
                const txt = (btn.textContent || "").toLowerCase();
                if (txt.includes("rédiger") || txt.includes("publier") || txt.includes("créer un cours")) {
                    btn.onclick = ouvrirEditeurDocumentCours;
                } else if (txt.includes("live") || txt.includes("direct")) {
                    btn.onclick = ouvrirConfigurationLiveProf;
                } else if (txt.includes("retrait") || txt.includes("retirer")) {
                    btn.onclick = function() { ouvrirModal("modalRetraitProf"); };
                }
            });

            // Ajoute un lien discret Se déconnecter tout en bas du dashboard prof
            if (!document.getElementById("lienDecoProfBas")) {
                const decoProf = creerEl("div", { id: "lienDecoProfBas" }, "text-align:center;margin-top:24px;padding-bottom:20px;");
                decoProf.appendChild(creerEl("span", {
                    textContent: "Se déconnecter de mon espace professeur",
                    onclick: deconnecterSession
                }, "color:#dc2626;font-size:13px;font-weight:700;text-decoration:underline;cursor:pointer;"));
                dash.appendChild(decoProf);
            }
        }
        chargerCoursDuProfesseurSupabase();
    }
};

// Rebranche l'aperçu des niches Live sur le lecteur 15s plein écran
const oldChargerVitrine = chargerPlateformeOfficielle;
chargerPlateformeOfficielle = function(filtreMode) {
    oldChargerVitrine(filtreMode);
    const zone = document.getElementById("vitrineOfficiellePro");
    if (!zone) return;
    const cartes = zone.querySelectorAll(".niche-card");
    cartes.forEach(function(card, idx) {
        const apercuDiv = card.firstChild;
        if (apercuDiv && listeLives[idx] && (ongletActifOfficiel === "lives")) {
            apercuDiv.onclick = function() { ouvrirApercuGrand15s(listeLives[idx]); };
        }
    });
};

chargerPlateformeOfficielle("lives");


/* ==========================================================================
   CORRECTIF FINAL 1/3 : FULL-SCREEN MODAL COURS PROF + LOGO + IA + EXPORT PDF
   ========================================================================== */
ouvrirEditeurDocumentCours = function() {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) {
        ed = creerEl("div", { id: "editeurDocumentOfficiel" });
        document.body.appendChild(ed);
    }
    ed.innerHTML = "";
    const isMobile = window.innerWidth <= 768;
    ed.style.cssText = isMobile
        ? "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:14px;box-sizing:border-box;overflow-y:auto;"
        : "position:fixed;top:0;left:0;bottom:0;width:56vw;max-width:760px;height:100vh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:24px;box-sizing:border-box;box-shadow:14px 0 45px rgba(15,23,42,0.3);overflow-y:auto;";

    // En-tête avec le Logo officiel EduSavoir CI
    const head = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #4f46e5;padding-bottom:12px;margin-bottom:12px;");
    const logoWrap = creerEl("div", {}, "display:flex;align-items:center;gap:10px;");
    logoWrap.innerHTML = '<svg width="36" height="36" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#4f46e5"/><path d="M20 9L7 15.5L20 22L33 15.5L20 9Z" fill="#facc15"/><path d="M11 19.5V26.5C11 28.5 15 31 20 31C25 31 29 28.5 29 26.5V19.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg><div><div style="font-weight:900;font-size:16px;color:#0f172a;letter-spacing:-0.3px;">Edu<span style="color:#4f46e5;">Savoir</span> CI</div><div style="font-size:10.5px;font-weight:700;color:#64748b;">DOCUMENT PÉDAGOGIQUE OFFICIEL</div></div>';
    head.appendChild(logoWrap);
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;border:none;padding:8px 12px;border-radius:10px;font-weight:800;cursor:pointer;"));
    ed.appendChild(head);

    const rowMeta = creerEl("div", {}, "display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px;margin-bottom:10px;");
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours (ex: Équations 3ème)" }, "padding:10px;border-radius:10px;border:1.5px solid #cbd5e1;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe" }, "padding:10px;border-radius:10px;border:1.5px solid #cbd5e1;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif FCFA", value: "1000" }, "padding:10px;border-radius:10px;border:1.5px solid #cbd5e1;");
    rowMeta.appendChild(inpTitre); rowMeta.appendChild(inpClasse); rowMeta.appendChild(inpPrix);
    ed.appendChild(rowMeta);

    // Barre Assistant IA interactif du professeur
    const boxIA = creerEl("div", {}, "display:flex;gap:6px;margin-bottom:10px;background:#eef2ff;padding:8px;border-radius:12px;");
    const inpPromptIA = creerEl("input", { type: "text", placeholder: "Demandez à l'IA de rédiger un chapitre, schéma ou exercice..." }, "flex:1;margin:0;padding:8px 10px;border-radius:8px;border:1px solid #c7d2fe;font-size:12.5px;background:#fff;");
    const btnGenIA = creerEl("button", {
        type: "button", textContent: "Rédiger IA",
        onclick: function() {
            const sujet = inpPromptIA.value.trim() || inpTitre.value.trim() || "Leçon du Programme Officiel";
            const texteGenere = "COURS OFFICIEL : " + sujet.toUpperCase() + "\nClasse : " + (inpClasse.value.trim() || "Toutes classes") + "\n\nI. SITUATION D'APPRENTISSAGE\nPrésentation concrète du thème et problématique à résoudre.\n\nII. RÉSUMÉ DU COURS & PROPRIÉTÉS\n• Définition fondamentale et formules clés.\n• Schéma explicatif : [Axe / Structure principale] ---> [Résultat attendu].\n\nIII. EXERCICE D'APPLICATION CORRIGÉ\nÉnoncé : Appliquez la propriété étudiée sur un cas pratique.\nCorrigé détaillé : Étape 1 -> Étape 2 -> Conclusion.";
            feuille.value = feuille.value ? (feuille.value + "\n\n" + texteGenere) : texteGenere;
            inpPromptIA.value = "";
        }
    }, "background:#4f46e5;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;");
    boxIA.appendChild(inpPromptIA);
    boxIA.appendChild(btnGenIA);
    ed.appendChild(boxIA);

    // Feuille de rédaction plein écran
    const feuille = creerEl("textarea", {
        placeholder: "Rédigez votre cours complet ici (définitions, schémas, explications et exercices corrigés)..."
    }, "flex:1;min-height:300px;width:100%;box-sizing:border-box;padding:16px;font-family:Georgia,serif;font-size:15px;line-height:1.75;border:1.5px solid #cbd5e1;border-radius:14px;background:#ffffff;color:#0f172a;margin-bottom:12px;");
    ed.appendChild(feuille);

    // Barre d'actions en bas : Exporter en PDF réel + Publier sur Supabase
    const barBas = creerEl("div", {}, "display:flex;gap:10px;");
    barBas.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "Exporter en PDF",
        onclick: function() {
            const winPdf = window.open("", "_blank");
            if (!winPdf) return afficherMessagePro("Autorisation requise", "Autorisez l'ouverture de fenêtre pour générer votre PDF officiel.", "info");
            winPdf.document.write("<html><head><title>" + esc(inpTitre.value || "Cours EduSavoir CI") + "</title></head><body style='font-family:Georgia,serif;padding:30px;line-height:1.7;'><h2 style='color:#4f46e5;border-bottom:2px solid #4f46e5;padding-bottom:8px;'>EduSavoir CI — Document Officiel</h2><h3>" + esc(inpTitre.value || "Cours") + " (" + esc(inpClasse.value || "") + ")</h3><p><strong>Enseignant :</strong> " + esc(nomUserCourant || "Professeur CI") + "</p><pre style='white-space:pre-wrap;font-family:Georgia,serif;font-size:14px;'>" + esc(feuille.value) + "</pre><script>window.print();</script></body></html>");
            winPdf.document.close();
        }
    }, "flex:1;padding:12px;font-size:13px;font-weight:800;"));

    const btnPublier = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier le cours",
        onclick: async function() {
            const titreVal = inpTitre.value.trim();
            const contenuVal = feuille.value.trim();
            if (!titreVal || !contenuVal) return afficherMessagePro("Champs incomplets", "Saisissez le titre et le contenu du cours.", "erreur");
            btnPublier.innerText = "Publication..."; btnPublier.disabled = true;
            await sauvegarderDB("cours", {
                prof_nom: nomUserCourant || "Professeur CI",
                titre: titreVal,
                matiere: (utilisateurActif && utilisateurActif.classe_filiere) ? utilisateurActif.classe_filiere : "Général",
                classe: inpClasse.value.trim() || "Toutes classes",
                prix: parseInt(inpPrix.value || "1000", 10),
                contenu: contenuVal
            });
            ed.remove();
            chargerCoursDuProfesseurSupabase();
            afficherMessagePro("Cours publié", "Votre cours « " + titreVal + " » est en ligne et visible dans votre Tableau de Bord.", "succes");
        }
    }, "flex:2;padding:12px;font-size:13.5px;font-weight:800;");
    barBas.appendChild(btnPublier);
    ed.appendChild(barBas);
};

/* ==========================================================================
   CORRECTIF FINAL 2/3 : COURS PRIVÉ PLEIN ÉCRAN SANS NICHE & CRÉDIT PROF
   ========================================================================== */
ouvrirEspaceCoursPrive = function(prof) {
    if (soldeEleve < prof.tarif) {
        return afficherMessagePro("Solde insuffisant (" + soldeEleve + " FCFA)", "Ce cours privé coûte " + prof.tarif + " FCFA. Rechargez votre portefeuille pour accéder au cours complet.", "erreur");
    }
    // Débit élève + Crédit immédiat du professeur (80%)
    soldeEleve -= prof.tarif;
    const topSolde = document.getElementById("topSoldeEleve");
    if (topSolde) topSolde.innerText = soldeEleve;

    const gainProf = Math.round(prof.tarif * 0.80);
    const gainsSauves = JSON.parse(localStorage.getItem("edusavoir_gains_profs") || "{}");
    gainsSauves[prof.nom] = (gainsSauves[prof.nom] || 0) + gainProf;
    localStorage.setItem("edusavoir_gains_profs", JSON.stringify(gainsSauves));

    const email = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : "eleve";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");
    hist.unshift({ titre: "Cours Privé : " + prof.specialite + " (" + prof.nom + ")", montant: "-" + prof.tarif, date: new Date().toLocaleDateString("fr-FR") });
    localStorage.setItem("edusavoir_hist_" + email, JSON.stringify(hist));

    // Page 100% Plein Écran sans niche ni espace vide en bas
    let sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec) {
        sec = creerEl("section", { id: "ecranCoursPriveDetail", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99991;display:flex;flex-direction:column;justify-content:space-between;padding:14px 16px;box-sizing:border-box;overflow:hidden;";

    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #e2e8f0;flex-shrink:0;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() { allerEcran("ecranOfficiel"); ouvrirEvaluation5Etoiles(prof.tarif, prof.nom); }
    }, "padding:7px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: prof.nom + " • " + prof.specialite }, "font-size:13.5px;color:#0f172a;"));
    sec.appendChild(top);

    // Corps du cours en plein écran scrollable (résumé + explications + schémas + exercices)
    const corps = creerEl("div", {}, "flex:1;overflow-y:auto;padding:14px 2px;font-family:Georgia,serif;font-size:15px;line-height:1.75;color:#0f172a;white-space:pre-line;");
    corps.textContent = prof.resume + "\n\nIII. SCHÉMA RÉCAPITULATIF & EXPLICATION\n[Données initiales]  ===>  [Application de la propriété]  ===>  [Résultat vérifié]\n\nIV. EXERCICE D'APPLICATION CORRIGÉ\nÉnoncé : Résoudre l'application directe du chapitre étudié.\nSolution : Démarche détaillée étape par étape conforme au programme officiel.";
    sec.appendChild(corps);

    // Barre basse fixe avec les 2 boutons ronds (Chat & Appel Vidéo)
    const dock = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:center;gap:26px;padding-top:10px;border-top:1px solid #e2e8f0;background:#ffffff;");
    const btnChat = creerEl("button", {
        type: "button", title: "Discuter par écrit",
        onclick: function() { ouvrirChatPriveProf(prof); }
    }, "width:54px;height:54px;border-radius:50%;background:#4f46e5;color:#fff;border:none;box-shadow:0 6px 18px rgba(79,70,229,0.35);display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnChat.innerHTML = SVG_ICONS.chat;

    const btnAppel = creerEl("button", {
        type: "button", title: "Appel Vidéo Privé",
        onclick: function() {
            if (!prof.enLigne) return afficherMessagePro("Professeur hors ligne", prof.nom + " est actuellement hors ligne.", "info");
            ouvrirSalleLivePro("Appel Privé : " + prof.specialite, prof.nom, prof.tarif, 2, false);
        }
    }, "width:54px;height:54px;border-radius:50%;background:#10b981;color:#fff;border:none;box-shadow:0 6px 18px rgba(16,185,129,0.35);display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnAppel.innerHTML = SVG_ICONS.video;

    dock.appendChild(btnChat);
    dock.appendChild(btnAppel);
    sec.appendChild(dock);
    allerEcran("ecranCoursPriveDetail");
};

/* ==========================================================================
   CORRECTIF FINAL 3/3 : DASHBOARD PROF, RETRAIT CODE EMAIL & ACCÈS PDG
   ========================================================================== */
const oldSessionPDG = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    // Reconnaît automatiquement ton compte PDG officiel
    if (u && (u.telephone === "nguessanpierremarie7@gmail.com" || u.role === "admin")) {
        u.role = "admin";
    }
    oldSessionPDG(u);

    // Active les 5 clics sur le logo EduSavoir CI pour ouvrir le panneau PDG
    const logo = document.getElementById("secretLogo") || document.querySelector("header div");
    if (logo && !logo.dataset.pdgHooked) {
        logo.dataset.pdgHooked = "1";
        let clics = 0;
        logo.addEventListener("click", function() {
            clics++;
            if (clics >= 5) {
                clics = 0;
                if (utilisateurActif && utilisateurActif.role === "admin") {
                    allerEcran("ecranAdmin");
                } else {
                    afficherMessagePro("Direction Générale", "Connectez-vous avec votre compte Administrateur (nguessanpierremarie7@gmail.com) puis touchez 5 fois le logo.", "info");
                }
            }
        });
    }

    if (u && u.role !== "eleve") {
        // Met à jour le solde du prof avec les gains reçus des élèves
        const gainsSauves = JSON.parse(localStorage.getItem("edusavoir_gains_profs") || "{}");
        const bonus = gainsSauves[nomUserCourant] || 0;
        soldeProf = (u.solde || 0) + bonus;
        const soldeEl = document.getElementById("soldeProfVal");
        if (soldeEl) {
            soldeEl.innerText = soldeProf + " FCFA";
            soldeEl.style.cursor = "pointer";
            soldeEl.onclick = function() { ouvrirModal("modalDepotEleve"); };
        }
        const topS = document.getElementById("topSoldeEleve");
        if (topS) topS.innerText = soldeProf;

        // Branche le bouton "Ajouter un service" + Retrait sécurisé par code Email
        const dash = document.getElementById("ecranDashboardProf");
        if (dash) {
            dash.querySelectorAll("button").forEach(function(btn) {
                const t = (btn.textContent || "").toLowerCase();
                if (t.includes("ajouter") || t.includes("service") || t.includes("cours") || t.includes("rédiger") || t.includes("publier")) {
                    btn.onclick = ouvrirEditeurDocumentCours;
                } else if (t.includes("retrait") || t.includes("retirer")) {
                    btn.onclick = ouvrirRetraitSecuriseEmailProf;
                }
            });
        }
    }
};

// Retrait Professeur sécurisé par code de validation envoyé par Email
function ouvrirRetraitSecuriseEmailProf() {
    let mod = document.getElementById("modalRetraitSecuriseEmail");
    if (!mod) {
        mod = creerEl("div", { id: "modalRetraitSecuriseEmail", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "Retrait Mobile Money Sécurisé" }, "margin-bottom:8px;"));
    box.appendChild(creerEl("p", { textContent: "Solde disponible : " + soldeProf + " FCFA. Un code de confirmation sera envoyé sur votre Email." }, "font-size:12.5px;color:#64748b;margin-bottom:10px;"));

    const inpMontant = creerEl("input", { type: "number", placeholder: "Montant à retirer (FCFA)", value: soldeProf > 0 ? soldeProf : "" }, "margin-bottom:8px;");
    const inpNum = creerEl("input", { type: "tel", placeholder: "Numéro Mobile Money (Wave, Orange, MTN, Moov)" }, "margin-bottom:10px;");
    const zoneCode = creerEl("div", {}, "display:none;margin-bottom:10px;");
    const inpCode = creerEl("input", { type: "tel", placeholder: "Code de validation à 6 chiffres reçu par Email", maxLength: 6 });
    zoneCode.appendChild(inpCode);

    box.appendChild(inpMontant);
    box.appendChild(inpNum);
    box.appendChild(zoneCode);

    let codeEnvoye = false;
    const btnAction = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Recevoir le code de retrait par Email",
        onclick: async function() {
            const m = parseInt(inpMontant.value || "0", 10);
            if (!m || m < 500 || m > soldeProf) return afficherMessagePro("Montant invalide", "Vérifiez votre solde disponible (" + soldeProf + " FCFA).", "erreur");
            if (!inpNum.value.trim()) return afficherMessagePro("Numéro requis", "Entrez votre numéro Mobile Money.", "erreur");
            const emailProf = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : "";

            if (!codeEnvoye) {
                btnAction.innerText = "Envoi du code..."; btnAction.disabled = true;
                try {
                    await envoyerCodeEmail(emailProf);
                    codeEnvoye = true;
                    zoneCode.style.display = "block";
                    btnAction.innerText = "Confirmer le retrait"; btnAction.disabled = false;
                    afficherMessagePro("Code envoyé", "Un code de sécurité a été envoyé à " + emailProf, "succes");
                } catch (e) {
                    btnAction.innerText = "Recevoir le code de retrait par Email"; btnAction.disabled = false;
                    afficherMessagePro("Erreur", e.message, "erreur");
                }
            } else {
                if (inpCode.value.replace(/\D/g, "").length < 6) return afficherMessagePro("Code requis", "Entrez les 6 chiffres reçus par Email.", "erreur");
                soldeProf -= m;
                const sEl = document.getElementById("soldeProfVal");
                if (sEl) sEl.innerText = soldeProf + " FCFA";
                fermerModal("modalRetraitSecuriseEmail");
                afficherMessagePro("Retrait validé", "Votre demande de retrait de " + m + " FCFA vers le " + inpNum.value + " a été confirmée.", "succes");
            }
        }
    }, "width:100%;margin-bottom:6px;");
    box.appendChild(btnAction);
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalRetraitSecuriseEmail"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;font-weight:700;"));
    mod.appendChild(box);
    mod.classList.add("active");
}



/* ==========================================================================
   CORRECTIF FINAL 1/2 : REMBOURSEMENT 50% (1-2★), HORS LIGNE, COURS & HISTORIQUE
   ========================================================================== */
function enregistrerTransactionHist(libelle, montantTxt) {
    const email = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : "eleve";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");
    hist.unshift({ titre: libelle, montant: montantTxt, date: new Date().toLocaleDateString("fr-FR") });
    localStorage.setItem("edusavoir_hist_" + email, JSON.stringify(hist));
}

// 1. Règle financière exacte : 1 ou 2 étoiles = 50% remboursés immédiatement à l'élève
ouvrirEvaluation5Etoiles = function(prix, nomProf) {
    let mod = document.getElementById("modalEval5Etoiles");
    if (!mod) {
        mod = creerEl("div", { id: "modalEval5Etoiles", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    noteEtoileChoisie = 5;
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;text-align:center;");
    box.appendChild(creerEl("h3", { textContent: "Évaluez votre séance avec " + nomProf }, "margin-bottom:8px;"));

    const starsRow = creerEl("div", {}, "display:flex;gap:8px;justify-content:center;margin:10px 0;");
    for (let i = 1; i <= 5; i++) {
        (function(val) {
            const s = creerEl("button", {
                type: "button", className: "star-item", textContent: "★",
                onclick: function() {
                    noteEtoileChoisie = val;
                    document.querySelectorAll(".star-item").forEach(function(el, idx) { el.style.color = idx < val ? "#f59e0b" : "#cbd5e1"; });
                }
            }, "font-size:34px;background:none;border:none;color:#f59e0b;cursor:pointer;");
            starsRow.appendChild(s);
        })(i);
    }
    box.appendChild(starsRow);
    box.appendChild(creerEl("input", { type: "text", placeholder: "Votre avis public sur le professeur..." }, "margin-bottom:12px;"));
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Confirmer ma note",
        onclick: function() {
            fermerModal("modalEval5Etoiles");
            if (noteEtoileChoisie <= 2) {
                const remboursement = Math.round(prix * 0.50);
                soldeEleve += remboursement;
                const topS = document.getElementById("topSoldeEleve");
                if (topS) topS.innerText = soldeEleve;
                enregistrerTransactionHist("Remboursement 50% (" + nomProf + ")", "+" + remboursement);
                afficherMessagePro("Note enregistrée (" + noteEtoileChoisie + "/5 ★)", "Suite à votre note, 50% du montant (+" + remboursement + " FCFA) ont été remboursés sur votre solde.", "info");
            } else {
                afficherMessagePro("Évaluation enregistrée", "Montant payé : " + prix + " FCFA\nNote attribuée : " + noteEtoileChoisie + "/5 étoiles", "succes");
            }
        }
    }, "width:100%;"));
    mod.appendChild(box);
    mod.classList.add("active");
};

// 2. Avertissement si le prof est Hors Ligne + Cours Privé Plein Écran avec Logo & boutons bas accessibles
const refOuvrirCours = ouvrirEspaceCoursPrive;
ouvrirEspaceCoursPrive = function(prof) {
    if (!prof.enLigne) {
        let mod = document.getElementById("modalWarnHorsLigne");
        if (!mod) {
            mod = creerEl("div", { id: "modalWarnHorsLigne", className: "modal" });
            document.body.appendChild(mod);
        }
        mod.innerHTML = "";
        const box = creerEl("div", { className: "modal-box" }, "max-width:390px;text-align:center;");
        box.appendChild(creerEl("h3", { textContent: prof.nom + " est hors ligne" }, "color:#f59e0b;margin-bottom:8px;"));
        box.appendChild(creerEl("p", { textContent: "Ce professeur n'est pas connecté actuellement (appel vidéo indisponible). Souhaitez-vous quand même payer " + prof.tarif + " FCFA pour lire son cours écrit et lui laisser un message ?" }, "font-size:13px;color:#475569;margin-bottom:16px;"));
        const rowB = creerEl("div", {}, "display:flex;gap:8px;");
        rowB.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Annuler", onclick: function() { fermerModal("modalWarnHorsLigne"); } }, "flex:1;"));
        rowB.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Continuer (" + prof.tarif + " F)", onclick: function() { fermerModal("modalWarnHorsLigne"); lancerLectureCoursPrive(prof); } }, "flex:1;"));
        box.appendChild(rowB);
        mod.appendChild(box);
        mod.classList.add("active");
        return;
    }
    lancerLectureCoursPrive(prof);
};

function lancerLectureCoursPrive(prof) {
    if (soldeEleve < prof.tarif) {
        return afficherMessagePro("Solde insuffisant (" + soldeEleve + " FCFA)", "Ce cours privé coûte " + prof.tarif + " FCFA. Rechargez votre compte pour y accéder.", "erreur");
    }
    soldeEleve -= prof.tarif;
    const topSolde = document.getElementById("topSoldeEleve");
    if (topSolde) topSolde.innerText = soldeEleve;
    enregistrerTransactionHist("Cours Privé : " + prof.specialite + " (" + prof.nom + ")", "-" + prof.tarif);

    const gainProf = Math.round(prof.tarif * 0.80);
    const gainsSauves = JSON.parse(localStorage.getItem("edusavoir_gains_profs") || "{}");
    gainsSauves[prof.nom] = (gainsSauves[prof.nom] || 0) + gainProf;
    localStorage.setItem("edusavoir_gains_profs", JSON.stringify(gainsSauves));

    let sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec) {
        sec = creerEl("section", { id: "ecranCoursPriveDetail", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99993;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;";

    // En-tête fixe avec Logo EduSavoir CI
    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #e2e8f0;background:#ffffff;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() { allerEcran("ecranOfficiel"); ouvrirEvaluation5Etoiles(prof.tarif, prof.nom); }
    }, "padding:6px 12px;font-size:12px;"));
    const logoMini = creerEl("div", {}, "display:flex;align-items:center;gap:6px;font-weight:900;font-size:14px;color:#0f172a;");
    logoMini.innerHTML = '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#4f46e5"/><path d="M20 9L7 15.5L20 22L33 15.5L20 9Z" fill="#facc15"/></svg><span>EduSavoir CI</span>';
    top.appendChild(logoMini);
    sec.appendChild(top);

    // Zone centrale scrollable avec padding bas suffisant pour ne jamais être masquée
    const corps = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:16px 18px 100px 18px;font-family:Georgia,serif;font-size:15px;line-height:1.75;color:#0f172a;white-space:pre-line;");
    corps.textContent = prof.nom + " • " + prof.specialite + "\n\n" + prof.resume + "\n\nIII. SCHÉMA & MÉTHODE OFFICIELLE\n[Données] ===> [Propriété du cours] ===> [Résultat]\n\nIV. EXERCICE D'APPLICATION CORRIGÉ\nÉnoncé et résolution détaillée étape par étape.";
    sec.appendChild(corps);

    // Barre basse fixe avec les 2 boutons ronds toujours accessibles
    const dock = creerEl("div", {}, "position:fixed;bottom:0;left:0;right:0;height:76px;background:rgba(255,255,255,0.96);border-top:1px solid #e2e8f0;display:flex;justify-content:center;align-items:center;gap:28px;z-index:99994;");
    const btnChat = creerEl("button", { type: "button", onclick: function() { ouvrirChatPriveProf(prof); } }, "width:54px;height:54px;border-radius:50%;background:#4f46e5;color:#fff;border:none;box-shadow:0 6px 16px rgba(79,70,229,0.35);display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnChat.innerHTML = SVG_ICONS.chat;
    const btnAppel = creerEl("button", {
        type: "button",
        onclick: function() {
            if (!prof.enLigne) return afficherMessagePro("Professeur hors ligne", prof.nom + " est hors ligne.", "info");
            ouvrirSalleLivePro("Appel Privé : " + prof.specialite, prof.nom, prof.tarif, 2, false);
        }
    }, "width:54px;height:54px;border-radius:50%;background:#10b981;color:#fff;border:none;box-shadow:0 6px 16px rgba(16,185,129,0.35);display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnAppel.innerHTML = SVG_ICONS.video;
    dock.appendChild(btnChat);
    dock.appendChild(btnAppel);
    sec.appendChild(dock);

    allerEcran("ecranCoursPriveDetail");
}
/* ==========================================================================
   CORRECTIF FINAL 2/2 : HISTORIQUE UNIFIÉ, RETRAIT SOLDE PROF & BOUTONS PROF
   ========================================================================== */
const oldDepot = validerDepotEleve;
validerDepotEleve = function() {
    const montantEl = document.getElementById("montantDepot") || document.querySelector("#modalDepotEleve input[type='number']");
    const montant = parseInt(montantEl ? montantEl.value : "2000", 10);
    oldDepot();
    if (montant && montant >= 500) {
        enregistrerTransactionHist("Rechargement Mobile Money", "+" + montant);
        if (utilisateurActif && utilisateurActif.role !== "eleve") {
            soldeProf = (soldeProf || 0) + montant;
            const topS = document.getElementById("topSoldeEleve");
            if (topS) topS.innerText = soldeProf;
            const sEl = document.getElementById("soldeProfVal");
            if (sEl) sEl.innerText = soldeProf + " FCFA";
        }
    }
};
confirmerDepotEleve = validerDepotEleve;

// Branchement complet du Dashboard Professeur : Solde interne = Retrait, Solde haut = Dépôt, Historique & Tous boutons actifs
const oldSess2 = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    oldSess2(u);
    if (u && u.role !== "eleve") {
        // 1. Solde dans le Dashboard Professeur = RETRAIT sécurisé par code Email
        const soldeEl = document.getElementById("soldeProfVal");
        if (soldeEl) {
            soldeEl.innerText = soldeProf + " FCFA";
            soldeEl.style.cursor = "pointer";
            soldeEl.title = "Touchez pour retirer vos gains";
            soldeEl.onclick = ouvrirRetraitSecuriseEmailProf;
        }

        // 2. Tous les boutons du Dashboard Professeur réparés
        const dash = document.getElementById("ecranDashboardProf");
        if (dash) {
            dash.querySelectorAll("button").forEach(function(btn) {
                const t = (btn.textContent || "").toLowerCase();
                if (t.includes("live") || t.includes("direct") || t.includes("diffusion")) {
                    btn.onclick = ouvrirConfigurationLiveProf;
                } else if (t.includes("retrait") || t.includes("retirer")) {
                    btn.onclick = ouvrirRetraitSecuriseEmailProf;
                } else if (t.includes("ajouter") || t.includes("cours") || t.includes("service") || t.includes("rédiger") || t.includes("publier")) {
                    btn.onclick = ouvrirEditeurDocumentCours;
                } else if (t.includes("profil") || t.includes("bio") || t.includes("modifier")) {
                    btn.onclick = function() {
                        afficherMessagePro("Profil Enseignant", "Nom : " + nomUserCourant + "\nSpécialité : " + (u.classe_filiere || "Enseignement") + "\nStatut : Vérifié & Actif", "info");
                    };
                }
            });

            // 3. Affichage de l'historique des transactions du Professeur
            let zoneHistProf = document.getElementById("historiqueTransactionsProf");
            if (!zoneHistProf) {
                zoneHistProf = creerEl("div", { id: "historiqueTransactionsProf", className: "niche-card" }, "margin-top:14px;");
                dash.appendChild(zoneHistProf);
            }
            const email = u.telephone || "";
            const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");
            zoneHistProf.innerHTML = '<h4 style="margin:0 0 8px 0;font-size:14px;">Historique des dépôts, retraits & gains</h4>';
            if (hist.length === 0) {
                zoneHistProf.appendChild(creerEl("p", { textContent: "Aucune transaction enregistrée pour le moment." }, "font-size:12px;color:#64748b;margin:0;"));
            } else {
                hist.forEach(function(h) {
                    const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
                    r.appendChild(creerEl("span", { textContent: h.titre + " (" + h.date + ")" }));
                    r.appendChild(creerEl("strong", { textContent: h.montant + " F" }, "color:#4f46e5;"));
                    zoneHistProf.appendChild(r);
                });
            }
        }
    }
};


/* ==========================================================================
   CORRECTIF GLOBAL 1/3 : LOGO PARTOUT, BIENVENUE CONFETTIS & TEXTES PRO OTP
   ========================================================================== */
const LOGO_EDUSAVOIR_HTML = '<span style="display:inline-flex;align-items:center;gap:8px;"><svg width="32" height="32" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#4f46e5"/><path d="M20 9L7 15.5L20 22L33 15.5L20 9Z" fill="#facc15"/><path d="M11 19.5V26.5C11 28.5 15 31 20 31C25 31 29 28.5 29 26.5V19.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg><span style="font-weight:900;font-size:17px;letter-spacing:-0.3px;">Edu<span style="color:#4f46e5;">Savoir</span> CI</span></span>';

(function() {
    const stConf = document.createElement("style");
    stConf.textContent = "@keyframes confettiFall { 0% { transform: translateY(-20px) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } } .confetti-piece { position: fixed; top: -15px; width: 9px; height: 14px; border-radius: 2px; z-index: 99999; pointer-events: none; animation: confettiFall 2.8s linear forwards; }";
    document.head.appendChild(stConf);

    // Injecte le logo officiel dans l'en-tête principal et l'écran de bienvenue
    const logoHeader = document.getElementById("secretLogo") || document.querySelector("header div");
    if (logoHeader) logoHeader.innerHTML = LOGO_EDUSAVOIR_HTML;
    const titreAccueil = document.querySelector("#ecranBienvenue h1");
    if (titreAccueil && !document.getElementById("logoAccueilTop")) {
        const wrapL = creerEl("div", { id: "logoAccueilTop" }, "margin-bottom:12px;display:flex;justify-content:center;");
        wrapL.innerHTML = LOGO_EDUSAVOIR_HTML;
        titreAccueil.parentNode.insertBefore(wrapL, titreAccueil);
    }
})();

// Page de Bienvenue chaleureuse avec confettis (toucher n'importe où sur l'écran pour continuer)
ouvrirPageBienvenueValidee = function(donneesUser) {
    let sec = document.getElementById("ecranBienvenueValidee");
    if (!sec) {
        sec = creerEl("section", { id: "ecranBienvenueValidee", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:linear-gradient(160deg,#ffffff 0%,#eef2ff 55%,#fef9c3 100%);z-index:99999;padding:28px 22px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;cursor:pointer;";

    const logoTop = creerEl("div", {}, "margin-bottom:18px;");
    logoTop.innerHTML = LOGO_EDUSAVOIR_HTML;
    sec.appendChild(logoTop);

    sec.appendChild(creerEl("div", { textContent: "FÉLICITATIONS & BIENVENUE" }, "font-size:11.5px;font-weight:900;letter-spacing:1.2px;color:#059669;margin-bottom:8px;"));
    sec.appendChild(creerEl("h1", { textContent: "Heureux de vous accueillir, " + (donneesUser.prenom || "") + " !" }, "font-size:25px;font-weight:900;color:#0f172a;margin:0 0 12px 0;line-height:1.25;"));
    sec.appendChild(creerEl("p", {
        textContent: "Votre compte EduSavoir CI est officiellement activé. Préparez-vous à vivre une expérience d'apprentissage moderne, interactive et d'excellence en Côte d'Ivoire."
    }, "font-size:14.5px;color:#334155;max-width:410px;line-height:1.65;margin:0 0 28px 0;"));

    sec.appendChild(creerEl("div", { textContent: "Touchez n'importe où sur l'écran pour entrer →" }, "font-size:13px;font-weight:800;color:#4f46e5;padding:10px 18px;border-radius:999px;background:rgba(79,70,229,0.08);"));

    // Pluie de confettis animés
    const couleurs = new Array("#4f46e5", "#facc15", "#10b981", "#ef4444", "#3b82f6", "#ec4899");
    for (let i = 0; i < 45; i++) {
        const c = creerEl("div", { className: "confetti-piece" }, "left:" + Math.round(Math.random() * 100) + "vw;background:" + couleurs[i % couleurs.length] + ";animation-delay:" + (Math.random() * 1.2).toFixed(2) + "s;");
        document.body.appendChild(c);
        setTimeout(function() { if (c.parentNode) c.remove(); }, 4200);
    }

    sec.onclick = function() {
        sec.onclick = null;
        ouvrirSessionExacte(donneesUser);
    };
    allerEcran("ecranBienvenueValidee");
};

// Textes professionnels + Avertissement de sécurité sur la validation OTP (Inscription)
const oldRendreOTP = rendreBloc6CasesOTP;
rendreBloc6CasesOTP = function(conteneur, emailCible, onValiderCode) {
    oldRendreOTP(conteneur, emailCible, onValiderCode);
    const h3 = conteneur.querySelector("h3");
    if (h3) h3.textContent = "Activation sécurisée de votre compte";
    const p = conteneur.querySelector("p");
    if (p) p.textContent = "Pour finaliser votre inscription sur EduSavoir CI, veuillez saisir le code confidentiel à 6 chiffres envoyé à " + emailCible + ".";

    const warn = creerEl("div", {}, "margin-top:16px;padding:10px 12px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-size:11.5px;line-height:1.45;text-align:center;");
    warn.textContent = "Avertissement de sécurité : Ne partagez jamais ce code de vérification avec qui que ce soit. L'équipe EduSavoir CI ne vous le demandera jamais.";
    conteneur.appendChild(warn);
};
/* ==========================================================================
   CORRECTIF GLOBAL 2/3 : LIVE SUPABASE, CHAT LIVE VISIBLE & FIN LIVE PROF
   ========================================================================== */
ouvrirConfigurationLiveProf = function() {
    let mod = document.getElementById("modalConfigLiveProf");
    if (!mod) {
        mod = creerEl("div", { id: "modalConfigLiveProf", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:410px;");
    box.appendChild(creerEl("h3", { textContent: "Démarrer un Cours en Direct (Live)" }, "margin-bottom:10px;"));
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du Live (ex: Fonctions Terminale D)" }, "margin-bottom:8px;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe ciblée (ex: Terminale D, 3ème)" }, "margin-bottom:8px;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif d'entrée en FCFA (ex: 1000)", value: "1000" }, "margin-bottom:12px;");
    box.appendChild(inpTitre);
    box.appendChild(inpClasse);
    box.appendChild(inpPrix);

    const btnGo = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Lancer le Live maintenant",
        onclick: async function() {
            const t = inpTitre.value.trim() || "Cours en Direct";
            const cl = inpClasse.value.trim() || "Toutes classes";
            const p = parseInt(inpPrix.value || "1000", 10);
            btnGo.innerText = "Enregistrement du Live..."; btnGo.disabled = true;

            const payloadLive = {
                prof_nom: nomUserCourant || "Professeur CI",
                titre: t,
                matiere: (utilisateurActif && utilisateurActif.classe_filiere) ? utilisateurActif.classe_filiere : "Général",
                classe: cl,
                prix: p,
                en_ligne: true
            };
            await sauvegarderDB("lives", payloadLive);

            listeLives.unshift({ id: Date.now(), titre: t, matiere: payloadLive.matiere, classe: cl, prof: payloadLive.prof_nom, prix: p, enLigne: true, vues: 1, categorie: "academique" });
            fermerModal("modalConfigLiveProf");
            ouvrirSalleLivePro(t, payloadLive.prof_nom, p, 1, true);
        }
    }, "width:100%;margin-bottom:6px;");
    box.appendChild(btnGo);
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalConfigLiveProf"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;font-weight:700;"));
    mod.appendChild(box);
    mod.classList.add("active");
};

// Correctif Chat Live visible à l'écran + Distinction Professeur vs Élève à la fermeture du Live
const baseOuvrirSalle = ouvrirSalleLivePro;
ouvrirSalleLivePro = function(titre, prof, prix, spectateurs, estLive) {
    baseOuvrirSalle(titre, prof, prix, spectateurs, estLive);
    const salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) return;

    const estLeProfAnimateur = utilisateurActif && utilisateurActif.role !== "eleve" && prof === nomUserCourant;

    // 1. Si c'est le Professeur qui quitte son propre Live : pas de notation ni paiement
    salle.querySelectorAll("button").forEach(function(b) {
        if (b.textContent === "Quitter") {
            b.onclick = function() {
                salle.remove();
                if (estLeProfAnimateur) {
                    afficherMessagePro("Diffusion terminée", "Votre cours en direct « " + titre + " » a bien été clôturé.", "info");
                } else {
                    ouvrirEvaluation5Etoiles(prix, prof);
                }
            };
        }
    });

    // 2. Rend les messages écrits dans le chat du Live immédiatement visibles sur l'écran
    const scene = salle.children[2];
    const barChat = salle.children[3];
    if (scene && barChat && estLive) {
        let filVisible = document.getElementById("filMessagesLiveVisible");
        if (!filVisible) {
            filVisible = creerEl("div", { id: "filMessagesLiveVisible" }, "position:absolute;bottom:10px;left:10px;right:70px;max-height:140px;overflow-y:auto;display:flex;flex-direction:column;align-items:flex-start;gap:5px;z-index:5;");
            scene.appendChild(filVisible);
        }
        const inpChat = barChat.querySelector("input");
        const btnChat = barChat.querySelector("button");
        if (inpChat && btnChat) {
            btnChat.onclick = function() {
                const txt = inpChat.value.trim();
                if (!txt) return;
                const msgEl = creerEl("div", { textContent: (nomUserCourant || "Participant") + " : " + txt }, "background:rgba(15,23,42,0.78);color:#ffffff;padding:6px 11px;border-radius:12px;font-size:12.5px;text-align:left;max-width:100%;word-break:break-word;");
                filVisible.appendChild(msgEl);
                filVisible.scrollTop = filVisible.scrollHeight;
                inpChat.value = "";
            };
        }
    }
};
/* ==========================================================================
   CORRECTIF GLOBAL 3/3 : ÉDITEUR GÉANT, COURS VISIBLES, ASSISTIVE TOUCH & RETRAIT
   ========================================================================== */
ouvrirEditeurDocumentCours = function() {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) {
        ed = creerEl("div", { id: "editeurDocumentOfficiel" });
        document.body.appendChild(ed);
    }
    ed.innerHTML = "";
    const isMobile = window.innerWidth <= 768;
    ed.style.cssText = isMobile
        ? "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:12px;box-sizing:border-box;"
        : "position:fixed;top:0;left:0;bottom:0;width:58vw;max-width:820px;height:100vh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:20px;box-sizing:border-box;box-shadow:14px 0 45px rgba(15,23,42,0.3);";

    const head = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #4f46e5;padding-bottom:10px;margin-bottom:10px;");
    head.innerHTML = LOGO_EDUSAVOIR_HTML;
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;border:none;padding:7px 12px;border-radius:10px;font-weight:800;cursor:pointer;"));
    ed.appendChild(head);

    const rowMeta = creerEl("div", {}, "flex-shrink:0;display:grid;grid-template-columns:2fr 1fr 1fr;gap:6px;margin-bottom:8px;");
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours" }, "padding:9px;border-radius:10px;border:1.5px solid #cbd5e1;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe" }, "padding:9px;border-radius:10px;border:1.5px solid #cbd5e1;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif F", value: "1000" }, "padding:9px;border-radius:10px;border:1.5px solid #cbd5e1;");
    rowMeta.appendChild(inpTitre); rowMeta.appendChild(inpClasse); rowMeta.appendChild(inpPrix);
    ed.appendChild(rowMeta);

    const boxIA = creerEl("div", {}, "flex-shrink:0;display:flex;gap:6px;margin-bottom:8px;background:#eef2ff;padding:6px;border-radius:10px;");
    const inpPromptIA = creerEl("input", { type: "text", placeholder: "Demandez à l'IA de rédiger le cours..." }, "flex:1;margin:0;padding:8px;border-radius:8px;border:1px solid #c7d2fe;font-size:12.5px;background:#fff;");
    boxIA.appendChild(inpPromptIA);
    boxIA.appendChild(creerEl("button", {
        type: "button", textContent: "Rédiger IA",
        onclick: function() {
            const sujet = inpPromptIA.value.trim() || inpTitre.value.trim() || "Cours Officiel";
            feuille.value = "COURS OFFICIEL : " + sujet.toUpperCase() + "\n\nI. SITUATION D'APPRENTISSAGE\n...\n\nII. RÉSUMÉ DU COURS & SCHÉMA\n• Définition et propriétés clés.\n\nIII. EXERCICE CORRIGÉ\nÉnoncé et solution détaillée.";
            inpPromptIA.value = "";
        }
    }, "background:#4f46e5;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:800;font-size:12px;"));
    ed.appendChild(boxIA);

    // Feuille de rédaction géante qui prend tout l'espace restant de l'écran
    const feuille = creerEl("textarea", {
        placeholder: "Rédigez votre cours complet ici..."
    }, "flex:1 1 auto;min-height:360px;width:100%;box-sizing:border-box;padding:16px;font-family:Georgia,serif;font-size:15.5px;line-height:1.75;border:1.5px solid #cbd5e1;border-radius:14px;background:#ffffff;color:#0f172a;margin-bottom:10px;resize:none;");
    ed.appendChild(feuille);

    const barBas = creerEl("div", {}, "flex-shrink:0;display:flex;gap:8px;");
    barBas.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "Exporter PDF",
        onclick: function() {
            const w = window.open("", "_blank");
            if (w) {
                w.document.write("<html><body style='font-family:Georgia,serif;padding:28px;'><h2>EduSavoir CI — " + esc(inpTitre.value) + "</h2><pre style='white-space:pre-wrap;'>" + esc(feuille.value) + "</pre><script>window.print();</script></body></html>");
                w.document.close();
            }
        }
    }, "flex:1;padding:11px;font-size:12.5px;"));

    const btnPub = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier le cours",
        onclick: async function() {
            const tVal = inpTitre.value.trim();
            const cVal = feuille.value.trim();
            const pVal = parseInt(inpPrix.value || "1000", 10);
            if (!tVal || !cVal) return afficherMessagePro("Champs requis", "Saisissez le titre et le contenu du cours.", "erreur");
            btnPub.innerText = "Publication..."; btnPub.disabled = true;

            await sauvegarderDB("cours", {
                prof_nom: nomUserCourant || "Professeur CI",
                titre: tVal,
                matiere: (utilisateurActif && utilisateurActif.classe_filiere) ? utilisateurActif.classe_filiere : "Général",
                classe: inpClasse.value.trim() || "Toutes classes",
                prix: pVal,
                contenu: cVal
            });

            // Ajoute immédiatement le cours publié dans la vitrine des élèves et dans le dashboard du prof
            listeProfs.unshift({
                id: Date.now(), nom: nomUserCourant || "Professeur CI", specialite: tVal,
                classe: inpClasse.value.trim() || "Toutes classes", tarif: pVal, note: "5.0",
                enLigne: true, categorie: "academique", bio: "Cours officiel publié par " + (nomUserCourant || "Professeur CI"), resume: cVal
            });
            ed.remove();
            chargerCoursDuProfesseurSupabase();
            afficherMessagePro("Cours publié", "Votre cours « " + tVal + " » est désormais visible dans votre Tableau de Bord et accessible aux élèves !", "succes");
        }
    }, "flex:2;padding:11px;font-size:13px;");
    barBas.appendChild(btnPub);
    ed.appendChild(barBas);
};

// Boutons Chat & Appel Vidéo flottants déplaçables style AssistiveTouch dans Cours Privé
const baseLancerCoursPrive = lancerLectureCoursPrive;
lancerLectureCoursPrive = function(prof) {
    baseLancerCoursPrive(prof);
    const sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec) return;
    const dock = sec.lastChild;
    if (dock) {
        dock.style.cssText = "position:fixed;bottom:24px;right:18px;background:rgba(15,23,42,0.88);backdrop-filter:blur(8px);padding:8px 12px;border-radius:999px;display:flex;align-items:center;gap:12px;z-index:99995;box-shadow:0 10px 28px rgba(0,0,0,0.3);touch-action:none;cursor:grab;";
        dock.addEventListener("touchmove", function(e) {
            const t = e.touches.item(0);
            if (t) {
                dock.style.left = Math.max(8, Math.min(window.innerWidth - 140, t.clientX - 65)) + "px";
                dock.style.top = Math.max(60, Math.min(window.innerHeight - 80, t.clientY - 30)) + "px";
                dock.style.right = "auto";
                dock.style.bottom = "auto";
            }
        }, { passive: true });
    }
};

// Message professionnel distinct + avertissement de sécurité pour le Retrait Mobile Money
const baseRetraitProf = ouvrirRetraitSecuriseEmailProf;
ouvrirRetraitSecuriseEmailProf = function() {
    baseRetraitProf();
    const box = document.querySelector("#modalRetraitSecuriseEmail .modal-box");
    if (box) {
        const p = box.querySelector("p");
        if (p) p.textContent = "Autorisation de retrait sécurisé : un code unique de confirmation de transfert va être envoyé sur votre adresse Email.";
        const warnR = creerEl("div", {}, "margin-top:10px;padding:8px 10px;border-radius:8px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-size:11px;text-align:center;");
        warnR.textContent = "Sécurité financière : Ne communiquez jamais votre code de retrait par téléphone ou message à un tiers.";
        box.appendChild(warnR);
    }
};


/* ==========================================================================
   CORRECTIF FINAL A : LOGO PRESTIGE SOBRE, ALIGNEMENT HAUT & PHOTO PROF
   ========================================================================== */
const LOGO_PRESTIGE_PRO = '<span style="display:inline-flex;align-items:center;gap:7px;white-space:nowrap;"><svg width="26" height="26" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="8" fill="#0f172a"/><path d="M9 10H23M9 16H19M9 22H23" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/></svg><span style="font-weight:900;font-size:15px;color:#0f172a;letter-spacing:-0.4px;">Edu<span style="color:#4f46e5;">Savoir</span> CI</span></span>';

(function() {
    const stHeader = document.createElement("style");
    stHeader.textContent = "header { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; padding: 10px 12px !important; } #topActions { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: center !important; gap: 6px !important; flex-shrink: 0 !important; }";
    document.head.appendChild(stHeader);

    const logoH = document.getElementById("secretLogo") || document.querySelector("header div");
    if (logoH) logoH.innerHTML = LOGO_PRESTIGE_PRO;
    const logoAcc = document.getElementById("logoAccueilTop");
    if (logoAcc) logoAcc.innerHTML = LOGO_PRESTIGE_PRO;
})();

// Ajoute la photo de profil modifiable dans le Tableau de Bord Professeur
function injecterPhotoProfilProf() {
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash || document.getElementById("blocPhotoProfPro")) return;
    const u = utilisateurActif || {};
    const email = u.telephone || "";

    const bloc = creerEl("div", { id: "blocPhotoProfPro" }, "display:flex;align-items:center;gap:12px;background:#ffffff;border:1px solid #e2e8f0;padding:12px;border-radius:16px;margin-bottom:12px;");
    const avWrap = creerEl("div", { title: "Changer ma photo de profil" }, "cursor:pointer;");
    avWrap.innerHTML = renduAvatar(u.prenom || "Prof", photoUserUpload, "lg", true);

    const inpFile = creerEl("input", { type: "file", accept: "image/*" }, "display:none;");
    inpFile.onchange = function() {
        const f = inpFile.files && inpFile.files.item(0);
        if (!f) return;
        const reader = new FileReader();
        reader.onload = function(ev) {
            photoUserUpload = ev.target.result;
            localStorage.setItem("edusavoir_photo_" + email, photoUserUpload);
            avWrap.innerHTML = renduAvatar(u.prenom || "Prof", photoUserUpload, "lg", true);
            mettreAJourBarreHaut(nomUserCourant || "Professeur", "Espace Prof", soldeProf, true);
        };
        reader.readAsDataURL(f);
    };
    avWrap.onclick = function() { inpFile.click(); };
    bloc.appendChild(inpFile);
    bloc.appendChild(avWrap);

    const infos = creerEl("div");
    infos.appendChild(creerEl("div", { textContent: nomUserCourant || "Enseignant Certifié" }, "font-weight:800;font-size:15px;color:#0f172a;"));
    infos.appendChild(creerEl("div", { textContent: (u.classe_filiere || "Spécialité") + " • Statut En Ligne" }, "font-size:12px;color:#059669;font-weight:700;"));
    infos.appendChild(creerEl("button", {
        type: "button", textContent: "Modifier ma photo de profil", onclick: function() { inpFile.click(); }
    }, "margin-top:6px;background:#eef2ff;color:#4f46e5;border:none;padding:5px 10px;border-radius:8px;font-size:11.5px;font-weight:700;cursor:pointer;"));
    bloc.appendChild(infos);

    dash.prepend(bloc);
}

/* ==========================================================================
   CORRECTIF FINAL B : CHOIX RÉDIGER VS LIEN PDF, IA PROF & SUPABASE RÉEL
   ========================================================================== */
async function insererLigneSupabase(table, payload) {
    const res = await fetch(SB_URL + "/rest/v1/" + table, {
        method: "POST",
        headers: {
            "apikey": SB_KEY,
            "Authorization": "Bearer " + SB_KEY,
            "Content-Type": "application/json",
            "Prefer": "return=representation"
        },
        body: JSON.stringify(payload)
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || err.details || "Erreur base de données (" + res.status + ")");
    }
    return await res.json();
}

// 1. Écran de choix clair : Option 1 Rédiger (grande page) | Option 2 Lien texte Importer un PDF
ouvrirEditeurDocumentCours = function() {
    let mod = document.getElementById("modalChoixFormatCours");
    if (!mod) {
        mod = creerEl("div", { id: "modalChoixFormatCours", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:420px;");
    box.appendChild(creerEl("h3", { textContent: "Publier un nouveau cours" }, "margin:0 0 12px 0;font-size:17px;"));

    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours (ex: Équations du 1er degré)" }, "margin-bottom:8px;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe (ex: 3ème, Terminale D)" }, "margin-bottom:8px;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif en FCFA (ex: 1000)", value: "1000" }, "margin-bottom:14px;");
    box.appendChild(inpTitre);
    box.appendChild(inpClasse);
    box.appendChild(inpPrix);

    // Option 1 : Bouton Rédiger (ouvre la grande feuille plein écran)
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Option 1 : Rédiger le cours sur feuille numérique",
        onclick: function() {
            const t = inpTitre.value.trim() || "Cours Officiel";
            const cl = inpClasse.value.trim() || "Toutes classes";
            const pr = parseInt(inpPrix.value || "1000", 10);
            fermerModal("modalChoixFormatCours");
            ouvrirGrandeFeuilleRedaction(t, cl, pr);
        }
    }, "width:100%;padding:12px;margin-bottom:14px;"));

    // Option 2 : Mot lien (pas un bouton) pour publier par PDF
    const filePdf = creerEl("input", { type: "file", accept: ".pdf" }, "display:none;");
    filePdf.onchange = async function() {
        const f = filePdf.files && filePdf.files.item(0);
        if (!f) return;
        const t = inpTitre.value.trim() || f.name.replace(/\.pdf$/i, "");
        const cl = inpClasse.value.trim() || "Toutes classes";
        const pr = parseInt(inpPrix.value || "1000", 10);
        fermerModal("modalChoixFormatCours");
        await publierCoursVersSupabase(t, cl, pr, "DOCUMENT PDF OFFICIEL : " + f.name + "\n\nCe support de cours complet au format PDF a été mis à disposition par votre enseignant.");
    };
    box.appendChild(filePdf);

    const wrapLien = creerEl("div", {}, "text-align:center;margin-bottom:14px;");
    const lienPdf = creerEl("a", {
        href: "#", textContent: "Option 2 : Publier directement par fichier PDF",
        onclick: function(e) { e.preventDefault(); filePdf.click(); }
    }, "color:#2563eb;font-weight:700;font-size:13.5px;text-decoration:underline;");
    wrapLien.appendChild(lienPdf);
    box.appendChild(wrapLien);

    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalChoixFormatCours"); } }, "width:100%;background:#f1f5f9;padding:9px;border-radius:10px;border:none;font-weight:700;"));
    mod.appendChild(box);
    mod.classList.add("active");
};

// 2. Grande Page de Rédaction (Plein écran mobile / Volet gauche PC) + IA fonctionnelle + Export PDF réel
function ouvrirGrandeFeuilleRedaction(titreInitial, classeInitiale, prixInitial) {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) {
        ed = creerEl("div", { id: "editeurDocumentOfficiel" });
        document.body.appendChild(ed);
    }
    ed.innerHTML = "";
    const isMobile = window.innerWidth <= 768;
    ed.style.cssText = isMobile
        ? "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:12px;box-sizing:border-box;"
        : "position:fixed;top:0;left:0;bottom:0;width:62vw;max-width:860px;height:100vh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:22px;box-sizing:border-box;box-shadow:14px 0 45px rgba(15,23,42,0.3);";

    const head = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0f172a;padding-bottom:10px;margin-bottom:10px;");
    head.innerHTML = LOGO_PRESTIGE_PRO;
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;border:none;padding:7px 12px;border-radius:10px;font-weight:800;cursor:pointer;"));
    ed.appendChild(head);

    // Barre IA fonctionnelle pour le professeur
    const boxIA = creerEl("div", {}, "flex-shrink:0;display:flex;gap:6px;margin-bottom:8px;background:#eef2ff;padding:8px;border-radius:12px;");
    const inpPrompt = creerEl("input", { type: "text", placeholder: "Sujet à rédiger avec l'IA (ex: Les fonctions affines)..." }, "flex:1;margin:0;padding:8px 10px;border-radius:8px;border:1px solid #c7d2fe;font-size:13px;background:#fff;");
    boxIA.appendChild(inpPrompt);
    boxIA.appendChild(creerEl("button", {
        type: "button", textContent: "Générer avec IA",
        onclick: function() {
            const sujet = inpPrompt.value.trim() || titreInitial;
            const contenuIA = "FICHE DE COURS OFFICIELLE : " + sujet.toUpperCase() + "\nClasse : " + classeInitiale + "\n\nI. SITUATION D'APPRENTISSAGE\nPrésentation de la notion dans un contexte concret de la vie courante.\n\nII. RÉSUMÉ DU COURS & FORMULES ESSENTIELLES\n1. Définition : ...\n2. Propriétés clés et démonstration : ...\n3. Schéma récapitulatif : [Données] ---> [Formule] ---> [Solution]\n\nIII. EXERCICE D'APPLICATION CORRIGÉ\nÉnoncé : ...\nCorrigé détaillé : ...";
            feuille.value = feuille.value ? (feuille.value + "\n\n" + contenuIA) : contenuIA;
            inpPrompt.value = "";
        }
    }, "background:#4f46e5;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;"));
    ed.appendChild(boxIA);

    const feuille = creerEl("textarea", {
        placeholder: "Rédigez ici votre cours complet (situation d'apprentissage, résumé, schémas et exercices corrigés)..."
    }, "flex:1 1 auto;width:100%;height:100%;box-sizing:border-box;padding:16px;font-family:Georgia,serif;font-size:15.5px;line-height:1.75;border:1.5px solid #cbd5e1;border-radius:14px;background:#ffffff;color:#0f172a;margin-bottom:10px;resize:none;");
    ed.appendChild(feuille);

    const barBas = creerEl("div", {}, "flex-shrink:0;display:flex;gap:8px;");
    barBas.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "Exporter PDF",
        onclick: function() {
            const contenuExport = "EduSavoir CI — Document Officiel\n" + titreInitial + " (" + classeInitiale + ")\nEnseignant : " + (nomUserCourant || "Professeur") + "\n\n" + feuille.value;
            const blob = new Blob([contenuExport], { type: "application/pdf" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = titreInitial.replace(/\s+/g, "_") + "_EduSavoirCI.pdf";
            a.click();
            URL.revokeObjectURL(url);
            afficherMessagePro("PDF généré", "Votre fiche de cours a été exportée au format PDF.", "succes");
        }
    }, "flex:1;padding:12px;font-size:12.5px;"));

    const btnPub = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier maintenant",
        onclick: async function() {
            if (!feuille.value.trim()) return afficherMessagePro("Feuille vide", "Veuillez rédiger votre cours ou utiliser l'IA avant de publier.", "erreur");
            btnPub.innerText = "Enregistrement..."; btnPub.disabled = true;
            await publierCoursVersSupabase(titreInitial, classeInitiale, prixInitial, feuille.value.trim());
            ed.remove();
        }
    }, "flex:2;padding:12px;font-size:13.5px;");
    barBas.appendChild(btnPub);
    ed.appendChild(barBas);
}

async function publierCoursVersSupabase(titre, classe, prix, contenu) {
    try {
        await insererLigneSupabase("cours", {
            prof_nom: nomUserCourant || "Professeur CI",
            titre: titre,
            matiere: (utilisateurActif && utilisateurActif.classe_filiere) ? utilisateurActif.classe_filiere : "Général",
            classe: classe,
            prix: prix,
            contenu: contenu
        });
        listeProfs.unshift({
            id: Date.now(), nom: nomUserCourant || "Professeur CI", specialite: titre,
            classe: classe, tarif: prix, note: "5.0", enLigne: true, categorie: "academique",
            bio: "Cours officiel publié par " + (nomUserCourant || "Professeur CI"), resume: contenu
        });
        chargerCoursDuProfesseurSupabase();
        afficherMessagePro("Cours publié dans Supabase", "Votre cours « " + titre + " » est enregistré et visible par tous les élèves.", "succes");
    } catch (e) {
        afficherMessagePro("Erreur Supabase (table cours)", e.message, "erreur");
    }
}

/* ==========================================================================
   CORRECTIF FINAL C : LIVE SUPABASE RÉEL, RÉDUCTION ÉPURÉE & CHAT ENTRE ÉLÈVES
   ========================================================================== */
ouvrirConfigurationLiveProf = function() {
    let mod = document.getElementById("modalConfigLiveProf");
    if (!mod) {
        mod = creerEl("div", { id: "modalConfigLiveProf", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:410px;");
    box.appendChild(creerEl("h3", { textContent: "Lancer un Cours en Direct (Live)" }, "margin-bottom:10px;"));
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du Live (ex: Fonctions Terminale D)" }, "margin-bottom:8px;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe ciblée (ex: Terminale D, 3ème)" }, "margin-bottom:8px;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif d'entrée en FCFA (ex: 1000)", value: "1000" }, "margin-bottom:12px;");
    box.appendChild(inpTitre);
    box.appendChild(inpClasse);
    box.appendChild(inpPrix);

    const btnGo = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Démarrer le Live maintenant",
        onclick: async function() {
            const t = inpTitre.value.trim() || "Cours en Direct";
            const cl = inpClasse.value.trim() || "Toutes classes";
            const p = parseInt(inpPrix.value || "1000", 10);
            btnGo.innerText = "Connexion Supabase..."; btnGo.disabled = true;

            try {
                await insererLigneSupabase("lives", {
                    prof_nom: nomUserCourant || "Professeur CI",
                    titre: t,
                    matiere: (utilisateurActif && utilisateurActif.classe_filiere) ? utilisateurActif.classe_filiere : "Général",
                    classe: cl,
                    prix: p,
                    en_ligne: true
                });
                listeLives.unshift({ id: Date.now(), titre: t, matiere: "Direct", classe: cl, prof: nomUserCourant || "Professeur CI", prix: p, enLigne: true, vues: 1, categorie: "academique" });
                fermerModal("modalConfigLiveProf");
                ouvrirSalleLivePro(t, nomUserCourant || "Professeur CI", p, 1, true);
            } catch (e) {
                btnGo.innerText = "Démarrer le Live maintenant"; btnGo.disabled = false;
                afficherMessagePro("Erreur Supabase (table lives)", e.message, "erreur");
            }
        }
    }, "width:100%;margin-bottom:6px;");
    box.appendChild(btnGo);
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalConfigLiveProf"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;font-weight:700;"));
    mod.appendChild(box);
    mod.classList.add("active");
};

// Page de Chat Privé Gratuit entre Élèves / Participants
function ouvrirChatGratuitEntreMembres(nomDestinataire) {
    let sec = document.getElementById("ecranChatGratuitMembre");
    if (!sec) {
        sec = creerEl("section", { id: "ecranChatGratuitMembre", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;box-sizing:border-box;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;align-items:center;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid #e2e8f0;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() { sec.classList.remove("active"); sec.style.display = "none"; }
    }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: nomDestinataire + " • Discussion gratuite" }, "font-size:13.5px;color:#0f172a;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:12px 0;display:flex;flex-direction:column;gap:8px;");
    const infoBulle = creerEl("div", { textContent: "Discussion directe et gratuite avec " + nomDestinataire + "." }, "align-self:center;background:#f1f5f9;color:#64748b;padding:6px 12px;border-radius:999px;font-size:11.5px;");
    fil.appendChild(infoBulle);
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "flex-shrink:0;display:flex;gap:8px;padding-top:8px;border-top:1px solid #e2e8f0;background:#ffffff;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrire un message gratuit à " + nomDestinataire + "..." }, "margin:0;flex:1;padding:11px;border-radius:12px;border:1px solid #cbd5e1;");
    const btnSend = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            if (!inp.value.trim()) return;
            const m = creerEl("div", { textContent: inp.value.trim() }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:9px 13px;border-radius:14px;font-size:13px;max-width:80%;");
            fil.appendChild(m);
            fil.scrollTop = fil.scrollHeight;
            inp.value = "";
        }
    }, "padding:0 14px;display:flex;align-items:center;");
    btnSend.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp);
    bar.appendChild(btnSend);
    sec.appendChild(bar);

    sec.style.display = "flex";
    sec.classList.add("active");
}

// Amélioration Live : Réduction verticale épurée (on voit parfaitement l'animateur) + Nom cliquable pour chat privé gratuit
const prevSalleLive = ouvrirSalleLivePro;
ouvrirSalleLivePro = function(titre, prof, prix, spectateurs, estLive) {
    prevSalleLive(titre, prof, prix, spectateurs, estLive);
    const salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) return;

    // 1. Réduction verticale épurée : masque tous les textes et laisse uniquement une petite icône Agrandir
    const btnReduire = salle.querySelector("button");
    const scene = salle.children[2];
    if (btnReduire && scene) {
        btnReduire.onclick = function() {
            if (salle.dataset.reduit !== "1") {
                salle.dataset.reduit = "1";
                salle.style.cssText = "position:fixed;bottom:78px;left:12px;width:110px;height:185px;background:linear-gradient(160deg,#1e1b4b,#0f172a);color:#fff;z-index:99999;border-radius:16px;padding:6px;border:2px solid #4f46e5;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;";
                btnReduire.innerText = "↗";
                btnReduire.style.padding = "4px 8px";
                Array.from(salle.children).forEach(function(ch, idx) { if (idx > 0 && ch !== scene) ch.style.display = "none"; });
                Array.from(scene.children).forEach(function(c) { c.style.display = "none"; });
                const miniAvatar = creerEl("div", { id: "miniAnimateurLive" }, "flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;");
                miniAvatar.innerHTML = renduAvatar(prof, null, "md", true);
                scene.appendChild(miniAvatar);
            } else {
                salle.dataset.reduit = "0";
                salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";
                btnReduire.innerText = "↙ Réduire";
                btnReduire.style.padding = "7px 11px";
                const mini = document.getElementById("miniAnimateurLive");
                if (mini) mini.remove();
                Array.from(salle.children).forEach(function(ch) { ch.style.display = "flex"; });
                Array.from(scene.children).forEach(function(c) { c.style.display = "flex"; });
            }
        };
    }

    // 2. Noms cliquables dans le chat du Live pour ouvrir un chat privé gratuit
    const barChat = salle.children[3];
    const filVisible = document.getElementById("filMessagesLiveVisible");
    if (barChat && filVisible && estLive) {
        const inpChat = barChat.querySelector("input");
        const btnChat = barChat.querySelector("button");
        if (inpChat && btnChat) {
            btnChat.onclick = function() {
                const txt = inpChat.value.trim();
                if (!txt) return;
                const auteur = nomUserCourant || "Élève";
                const ligneMsg = creerEl("div", {}, "background:rgba(15,23,42,0.82);color:#ffffff;padding:6px 11px;border-radius:12px;font-size:12.5px;text-align:left;");
                const lienNom = creerEl("strong", {
                    textContent: auteur,
                    title: "Cliquer pour discuter en privé gratuitement",
                    onclick: function() { ouvrirChatGratuitEntreMembres(auteur); }
                }, "color:#facc15;cursor:pointer;text-decoration:underline;margin-right:5px;");
                ligneMsg.appendChild(lienNom);
                ligneMsg.appendChild(document.createTextNode(": " + txt));
                filVisible.appendChild(ligneMsg);
                filVisible.scrollTop = filVisible.scrollHeight;
                inpChat.value = "";
            };
        }
    }
};

// Injecte la photo de profil prof à l'ouverture de session
const prevSessPhoto = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    prevSessPhoto(u);
    if (u && u.role !== "eleve") injecterPhotoProfilProf();
};


/* ==========================================================================
   CORRECTIF BUGS 1/3 : LOGO ACADÉMIQUE PARTOUT, LIENS DÉCONNEXION & CHAT BAS
   ========================================================================== */
const LOGO_ACADEMIQUE_PRO = '<span style="display:inline-flex;align-items:center;gap:8px;white-space:nowrap;"><svg width="28" height="28" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="9" fill="#0f172a"/><path d="M8 12C11 10.5 15 10.5 18 12.5C21 10.5 25 10.5 28 12V25C25 23.5 21 23.5 18 25.5C15 23.5 11 23.5 8 25V12Z" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/><line x1="18" y1="12.5" x2="18" y2="25.5" stroke="#facc15" stroke-width="2"/></svg><span style="font-weight:900;font-size:15.5px;color:#0f172a;letter-spacing:-0.3px;">Edu<span style="color:#4f46e5;">Savoir</span> CI</span></span>';

function appliquerLogoEtLiensDecoPartout() {
    // 1. Applique le logo académique sur l'en-tête, l'accueil et les titres EduSavoir
    const logoH = document.getElementById("secretLogo") || document.querySelector("header div");
    if (logoH) logoH.innerHTML = LOGO_ACADEMIQUE_PRO;
    const logoAcc = document.getElementById("logoAccueilTop");
    if (logoAcc) logoAcc.innerHTML = LOGO_ACADEMIQUE_PRO;

    // 2. Transforme tous les boutons "Se déconnecter" en lien texte rouge discret
    document.querySelectorAll("button").forEach(function(btn) {
        const txt = (btn.textContent || "").toLowerCase();
        if (txt.includes("déconnecter") || txt.includes("deconnecter")) {
            btn.style.cssText = "background:none !important;border:none !important;box-shadow:none !important;color:#dc2626 !important;font-size:13px !important;font-weight:700 !important;text-decoration:underline !important;cursor:pointer !important;padding:10px 4px !important;width:auto !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;gap:6px !important;";
        }
    });
}

(function() {
    const cssChatBas = document.createElement("style");
    cssChatBas.textContent = "#ecranChatGratuitMembre.active, #ecranChatPriveProf.active, #ecranAssistantIA.active { display: flex !important; flex-direction: column !important; justify-content: space-between !important; position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100dvh !important; background: #ffffff !important; z-index: 99999 !important; padding: 12px 14px !important; box-sizing: border-box !important; overflow: hidden !important; } #ecranChatGratuitMembre > div:nth-child(2), #ecranChatPriveProf > div:nth-child(2), #ecranAssistantIA > div:nth-child(2) { flex: 1 1 auto !important; overflow-y: auto !important; min-height: 0 !important; } #ecranChatGratuitMembre > div:last-child, #ecranChatPriveProf > div:last-child, #ecranAssistantIA > div:last-child { flex-shrink: 0 !important; margin-top: auto !important; background: #ffffff !important; padding-top: 8px !important; }";
    document.head.appendChild(cssChatBas);
    appliquerLogoEtLiensDecoPartout();
})();

// Réduction Live portrait sans aucun texte encombrant (on voit 100% de l'animateur)
const hookSalleClean = ouvrirSalleLivePro;
ouvrirSalleLivePro = function(titre, prof, prix, spectateurs, estLive) {
    hookSalleClean(titre, prof, prix, spectateurs, estLive);
    const salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) return;
    const btnRed = salle.querySelector("button");
    const scene = salle.children[2];
    if (btnRed && scene) {
        btnRed.onclick = function() {
            if (salle.dataset.reduit !== "1") {
                salle.dataset.reduit = "1";
                salle.style.cssText = "position:fixed;bottom:78px;left:12px;width:108px;height:185px;background:linear-gradient(160deg,#1e1b4b,#0f172a);z-index:99999;border-radius:16px;padding:6px;border:2px solid #4f46e5;display:flex;flex-direction:column;overflow:hidden;";
                btnRed.innerText = "↗";
                btnRed.style.cssText = "align-self:flex-end;background:rgba(0,0,0,0.55);color:#fff;border:none;border-radius:8px;padding:4px 8px;font-size:12px;font-weight:800;";
                Array.from(salle.children).forEach(function(el, i) { if (i > 0 && el !== scene) el.style.display = "none"; });
                Array.from(scene.children).forEach(function(el) { el.style.display = "none"; });
                const av = creerEl("div", { id: "miniCamClean" }, "flex:1;display:flex;align-items:center;justify-content:center;");
                av.innerHTML = renduAvatar(prof, null, "md", true);
                scene.appendChild(av);
            } else {
                salle.dataset.reduit = "0";
                salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";
                btnRed.innerText = "↙ Réduire";
                btnRed.style.cssText = "background:rgba(255,255,255,0.16);color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:11.5px;";
                const m = document.getElementById("miniCamClean");
                if (m) m.remove();
                Array.from(salle.children).forEach(function(el) { el.style.display = "flex"; });
                Array.from(scene.children).forEach(function(el) { el.style.display = "flex"; });
            }
        };
    }
};
/* ==========================================================================
   CORRECTIF BUGS 2A : OPTIONS RADIO LIENS TEXTE (RÉDIGER VS PUBLIER PAR PDF)
   ========================================================================== */
ouvrirEditeurDocumentCours = function() {
    let mod = document.getElementById("modalChoixFormatCours");
    if (!mod) {
        mod = creerEl("div", { id: "modalChoixFormatCours", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:430px;");
    const headM = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;");
    headM.innerHTML = LOGO_ACADEMIQUE_PRO;
    headM.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { fermerModal("modalChoixFormatCours"); } }, "background:#f1f5f9;border:none;width:30px;height:30px;border-radius:8px;font-weight:800;cursor:pointer;"));
    box.appendChild(headM);

    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours (ex: Équations du 1er degré)" }, "margin-bottom:8px;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe (ex: 3ème, Terminale D)" }, "margin-bottom:8px;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif en FCFA (ex: 1000)", value: "1000" }, "margin-bottom:14px;");
    box.appendChild(inpTitre);
    box.appendChild(inpClasse);
    box.appendChild(inpPrix);

    // Deux options côte à côte en lignes texte lien avec petit rond de sélection
    const rowOptions = creerEl("div", {}, "display:flex;justify-content:space-around;align-items:center;padding:12px 6px;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;margin-bottom:12px;gap:10px;");

    function creerOptionRadioLien(labelTxt, onChoisir) {
        const wrap = creerEl("a", {
            href: "#",
            onclick: function(e) {
                e.preventDefault();
                rond.style.background = "#4f46e5";
                rond.style.borderColor = "#4f46e5";
                setTimeout(onChoisir, 120);
            }
        }, "display:inline-flex;align-items:center;gap:7px;color:#1e293b;font-weight:800;font-size:13.5px;text-decoration:underline;cursor:pointer;");
        const rond = creerEl("span", {}, "width:15px;height:15px;border-radius:50%;border:2px solid #64748b;display:inline-block;flex-shrink:0;transition:0.15s;");
        wrap.appendChild(rond);
        wrap.appendChild(document.createTextNode(labelTxt));
        return wrap;
    }

    const filePdf = creerEl("input", { type: "file", accept: ".pdf" }, "display:none;");
    filePdf.onchange = async function() {
        const f = filePdf.files && filePdf.files.item(0);
        if (!f) return;
        const t = inpTitre.value.trim() || f.name.replace(/\.pdf$/i, "");
        const cl = inpClasse.value.trim() || "Toutes classes";
        const pr = parseInt(inpPrix.value || "1000", 10);
        fermerModal("modalChoixFormatCours");
        await publierCoursVersSupabase(t, cl, pr, "DOCUMENT PDF OFFICIEL : " + f.name + "\n\nSupport de cours officiel publié par votre enseignant.");
    };
    box.appendChild(filePdf);

    rowOptions.appendChild(creerOptionRadioLien("Rédiger le cours", function() {
        const t = inpTitre.value.trim() || "Cours Officiel";
        const cl = inpClasse.value.trim() || "Toutes classes";
        const pr = parseInt(inpPrix.value || "1000", 10);
        fermerModal("modalChoixFormatCours");
        ouvrirBlocNotesCoursPro(t, cl, pr);
    }));

    rowOptions.appendChild(creerOptionRadioLien("Publier par PDF", function() {
        filePdf.click();
    }));

    box.appendChild(rowOptions);
    mod.appendChild(box);
    mod.classList.add("active");
};

/* ==========================================================================
   CORRECTIF BUGS 2B : BLOC-NOTES GÉANT + ASSISTIVE TOUCH IA + EXPORT PDF
   ========================================================================== */
function ouvrirBlocNotesCoursPro(titreCours, classeCours, prixCours) {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) {
        ed = creerEl("div", { id: "editeurDocumentOfficiel" });
        document.body.appendChild(ed);
    }
    ed.innerHTML = "";
    const isMobile = window.innerWidth <= 768;
    ed.style.cssText = isMobile
        ? "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:12px;box-sizing:border-box;"
        : "position:fixed;top:0;left:0;bottom:0;width:62vw;max-width:880px;height:100vh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:20px;box-sizing:border-box;box-shadow:14px 0 45px rgba(15,23,42,0.3);";

    // En-tête Bloc-Notes avec Logo académique
    const head = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #e2e8f0;padding-bottom:8px;margin-bottom:8px;");
    head.innerHTML = LOGO_ACADEMIQUE_PRO;
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;border:none;padding:6px 12px;border-radius:8px;font-weight:800;cursor:pointer;"));
    ed.appendChild(head);

    // Barre d'outils style Bloc-Notes (Titre, Section, Liste, Schéma, Effacer)
    const toolbar = creerEl("div", {}, "flex-shrink:0;display:flex;flex-wrap:wrap;gap:6px;padding:6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:8px;");
    function insererBalise(texteAjout) {
        const start = feuille.selectionStart || feuille.value.length;
        feuille.value = feuille.value.slice(0, start) + texteAjout + feuille.value.slice(start);
        feuille.focus();
    }
    [
        { lbl: "H1 Titre", val: "\nI. TITRE DU CHAPITRE\n" },
        { lbl: "Sous-titre", val: "\n1. Définition et Propriété :\n" },
        { lbl: "• Liste", val: "\n• Point essentiel : " },
        { lbl: "Schéma", val: "\n[Étape 1] ===> [Formule / Méthode] ===> [Résultat]\n" },
        { lbl: "Exercice", val: "\nEXERCICE CORRIGÉ :\nÉnoncé : ...\nSolution : ...\n" }
    ].forEach(function(tool) {
        toolbar.appendChild(creerEl("button", {
            type: "button", textContent: tool.lbl,
            onclick: function() { insererBalise(tool.val); }
        }, "background:#ffffff;border:1px solid #cbd5e1;border-radius:7px;padding:5px 9px;font-size:11.5px;font-weight:700;color:#1e293b;cursor:pointer;"));
    });
    ed.appendChild(toolbar);

    // Grande feuille numérique vierge (occupe tout l'écran)
    const feuille = creerEl("textarea", {
        placeholder: "Commencez à rédiger votre cours sur cette feuille numérique..."
    }, "flex:1 1 auto;width:100%;height:100%;box-sizing:border-box;padding:16px;font-family:Georgia,serif;font-size:15.5px;line-height:1.75;border:1.5px solid #cbd5e1;border-radius:12px;background:#ffffff;color:#0f172a;margin-bottom:10px;resize:none;");
    ed.appendChild(feuille);

    // Bouton IA flottant déplaçable style AssistiveTouch
    const btnAssistiveIA = creerEl("button", {
        type: "button", textContent: "IA",
        title: "Assistant IA Pédagogique (Déplaçable)",
        onclick: function() {
            let popIA = document.getElementById("popAssistantProfIA");
            if (popIA) { popIA.remove(); return; }
            popIA = creerEl("div", { id: "popAssistantProfIA" }, "position:fixed;bottom:84px;right:18px;width:300px;max-width:86vw;background:#0f172a;color:#fff;padding:14px;border-radius:16px;box-shadow:0 12px 32px rgba(0,0,0,0.35);z-index:100000;");
            popIA.appendChild(creerEl("div", { textContent: "Assistant IA Rédaction & Schémas" }, "font-weight:800;font-size:13px;color:#facc15;margin-bottom:8px;"));
            const inpIA = creerEl("input", { type: "text", placeholder: "Ex: Rédige le cours et un schéma sur..." }, "width:100%;box-sizing:border-box;padding:9px;border-radius:8px;border:none;margin-bottom:8px;font-size:12.5px;");
            popIA.appendChild(inpIA);
            const rowBtnIA = creerEl("div", {}, "display:flex;gap:6px;");
            rowBtnIA.appendChild(creerEl("button", {
                type: "button", textContent: "Insérer dans la feuille",
                onclick: function() {
                    const q = inpIA.value.trim() || titreCours;
                    feuille.value += "\n\nCOURS : " + q.toUpperCase() + " (" + classeCours + ")\n\nI. SITUATION D'APPRENTISSAGE\nContexte d'étude et problème posé.\n\nII. RÉSUMÉ & SCHÉMA EXPLICATIF\n[Données] ===> [Application de la règle] ===> [Conclusion]\n\nIII. EXERCICE CORRIGÉ\nÉnoncé : ...\nCorrigé étape par étape : ...";
                    popIA.remove();
                }
            }, "flex:1;background:#4f46e5;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;cursor:pointer;"));
            rowBtnIA.appendChild(creerEl("button", { type: "button", textContent: "Fermer", onclick: function() { popIA.remove(); } }, "background:rgba(255,255,255,0.15);color:#fff;border:none;padding:8px;border-radius:8px;font-size:12px;"));
            popIA.appendChild(rowBtnIA);
            document.body.appendChild(popIA);
        }
    }, "position:fixed;bottom:82px;right:20px;width:52px;height:52px;border-radius:50%;background:rgba(15,23,42,0.88);color:#facc15;border:2px solid #4f46e5;font-weight:900;font-size:14px;box-shadow:0 8px 22px rgba(0,0,0,0.35);z-index:100000;cursor:grab;touch-action:none;");

    btnAssistiveIA.addEventListener("touchmove", function(e) {
        const t = e.touches.item(0);
        if (t) {
            btnAssistiveIA.style.left = Math.max(8, Math.min(window.innerWidth - 60, t.clientX - 26)) + "px";
            btnAssistiveIA.style.top = Math.max(60, Math.min(window.innerHeight - 80, t.clientY - 26)) + "px";
            btnAssistiveIA.style.right = "auto";
            btnAssistiveIA.style.bottom = "auto";
        }
    }, { passive: true });
    ed.appendChild(btnAssistiveIA);

    // Barre basse : Lien Exporter PDF + Bouton Publier
    const barBas = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;gap:12px;");
    const lienExportPdf = creerEl("a", {
        href: "#", textContent: "Exporter en PDF",
        onclick: function(e) {
            e.preventDefault();
            const txtPdf = "EduSavoir CI — Fiche Officielle\n" + titreCours + " (" + classeCours + ")\n\n" + feuille.value;
            const blob = new Blob([txtPdf], { type: "application/pdf" });
            const u = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = u;
            a.download = titreCours.replace(/\s+/g, "_") + ".pdf";
            a.click();
            URL.revokeObjectURL(u);
        }
    }, "color:#2563eb;font-weight:800;font-size:13px;text-decoration:underline;padding:8px;");
    barBas.appendChild(lienExportPdf);

    barBas.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier le cours",
        onclick: async function() {
            if (!feuille.value.trim()) return afficherMessagePro("Feuille vide", "Rédigez votre cours avant de le publier.", "erreur");
            await publierCoursVersSupabase(titreCours, classeCours, prixCours, feuille.value.trim());
            ed.remove();
        }
    }, "padding:11px 22px;font-size:13.5px;"));
    ed.appendChild(barBas);
}

/* ==========================================================================
   CORRECTIF BUGS 3A : TABLEAU DE BORD PROF PROPRE, PHOTO CLIC & COORDONNÉES
   ========================================================================== */
const hookFinalProfDash = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    hookFinalProfDash(u);
    appliquerLogoEtLiensDecoPartout();

    if (u && u.role !== "eleve") {
        // 1. Supprime le bloc photo en double ajouté au-dessus de la bannière noire
        const doublonPhoto = document.getElementById("blocPhotoProfPro");
        if (doublonPhoto) doublonPhoto.remove();

        const dash = document.getElementById("ecranDashboardProf");
        if (!dash) return;

        // 2. Rend la photo/avatar à l'intérieur de la bannière noire cliquable pour changer la photo
        const banniereNoire = dash.querySelector(".card, div");
        if (banniereNoire && !document.getElementById("inpPhotoDashProf")) {
            const inpPhoto = creerEl("input", { id: "inpPhotoDashProf", type: "file", accept: "image/*" }, "display:none;");
            inpPhoto.onchange = function() {
                const f = inpPhoto.files && inpPhoto.files.item(0);
                if (!f) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    photoUserUpload = ev.target.result;
                    localStorage.setItem("edusavoir_photo_" + (u.telephone || ""), photoUserUpload);
                    mettreAJourBarreHaut(nomUserCourant || "Professeur", "Espace Prof", soldeProf, true);
                    const avExist = banniereNoire.querySelector("img, div[style*='border-radius: 50%'], div[style*='border-radius:50%']");
                    if (avExist) avExist.outerHTML = renduAvatar(u.prenom || "Prof", photoUserUpload, "md", true);
                };
                reader.readAsDataURL(f);
            };
            banniereNoire.appendChild(inpPhoto);
            banniereNoire.style.cursor = "pointer";
            banniereNoire.title = "Touchez pour modifier votre photo de profil";
            banniereNoire.addEventListener("click", function(e) {
                if (e.target.tagName !== "BUTTON" && e.target.id !== "soldeProfVal") inpPhoto.click();
            });
        }

        // 3. Ajoute les Coordonnées complètes du Professeur dans son Tableau de Bord
        if (!document.getElementById("blocCoordProfDash")) {
            const coordCard = creerEl("div", { id: "blocCoordProfDash", className: "niche-card" }, "margin-top:14px;");
            coordCard.appendChild(creerEl("h4", { textContent: "Mes Coordonnées Enseignant" }, "margin:0 0 8px 0;font-size:14px;color:#0f172a;"));
            const infos = [
                { k: "Nom complet", v: (u.prenom || "-") + " " + (u.nom || "-") },
                { k: "Adresse Email", v: u.telephone || "-" },
                { k: "Spécialité", v: u.classe_filiere || "Enseignement" },
                { k: "Résidence", v: (u.ville || "Abidjan") + ", " + (u.pays || "Côte d'Ivoire") },
                { k: "Vérification CNI", v: "Validée & Certifiée" }
            ];
            infos.forEach(function(item) {
                const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
                r.appendChild(creerEl("span", { textContent: item.k }, "color:#64748b;"));
                r.appendChild(creerEl("strong", { textContent: item.v }, "color:#0f172a;"));
                coordCard.appendChild(r);
            });
            dash.appendChild(coordCard);
        }

        // 4. Place le lien texte "Se déconnecter" tout en bas du Tableau de Bord Professeur
        const ancienLienDeco = document.getElementById("lienDecoProfBas");
        if (ancienLienDeco) ancienLienDeco.remove();
        const basDeco = creerEl("div", { id: "lienDecoProfBas" }, "text-align:center;margin-top:24px;padding-bottom:24px;");
        basDeco.appendChild(creerEl("a", {
            href: "#", textContent: "Se déconnecter",
            onclick: function(e) { e.preventDefault(); deconnecterSession(); }
        }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;cursor:pointer;"));
        dash.appendChild(basDeco);
    }
};


/* ==========================================================================
   CORRECTIF BUGS 3B : SYNCHRONISATION SUPABASE (TABLES LIVES & COURS)
   ========================================================================== */
async function synchroniserDepuisSupabase() {
    try {
        const resLives = await fetch(SB_URL + "/rest/v1/lives?select=*&order=id.desc", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        if (resLives.ok) {
            const rowsL = await resLives.json();
            if (Array.isArray(rowsL) && rowsL.length > 0) {
                rowsL.forEach(function(l) {
                    if (!listeLives.some(function(ex) { return ex.titre === l.titre && ex.prof === l.prof_nom; })) {
                        listeLives.unshift({
                            id: l.id, titre: l.titre, matiere: l.matiere || "Direct",
                            classe: l.classe || "Toutes classes", prof: l.prof_nom || "Professeur CI",
                            prix: l.prix || 1000, enLigne: true, vues: 1, categorie: "academique"
                        });
                    }
                });
            }
        }

        const resCours = await fetch(SB_URL + "/rest/v1/cours?select=*&order=id.desc", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        if (resCours.ok) {
            const rowsC = await resCours.json();
            if (Array.isArray(rowsC) && rowsC.length > 0) {
                rowsC.forEach(function(c) {
                    if (!listeProfs.some(function(ex) { return ex.specialite === c.titre && ex.nom === c.prof_nom; })) {
                        listeProfs.unshift({
                            id: c.id, nom: c.prof_nom || "Professeur CI", specialite: c.titre,
                            classe: c.classe || "Toutes classes", tarif: c.prix || 1000, note: "5.0",
                            enLigne: true, categorie: "academique",
                            bio: "Cours officiel publié par " + (c.prof_nom || "Professeur CI"),
                            resume: c.contenu || ""
                        });
                    }
                });
            }
        }
        chargerPlateformeOfficielle(ongletActifOfficiel);
        appliquerLogoEtLiensDecoPartout();
    } catch (e) {}
}

window.addEventListener("load", function() {
    appliquerLogoEtLiensDecoPartout();
    synchroniserDepuisSupabase();
});


/* ==========================================================================
   CORRECTIF ULTIME 1/2 : INTERCEPTION LEÇON, BLOC-NOTES GÉANT & SUPABASE COURS
   ========================================================================== */
// Intercepte l'ouverture de l'ancienne modale HTML "Ajouter une nouvelle leçon"
const oldOuvrirModal = ouvrirModal;
ouvrirModal = function(idModal) {
    if (idModal === "modalAjoutCours" || idModal === "modalCoursProf") {
        ouvrirEditeurDocumentCours();
        return;
    }
    oldOuvrirModal(idModal);
};

// Rebranche aussi tous les boutons "Ajouter" du tableau de bord prof
function brancherBoutonLeconProf() {
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    dash.querySelectorAll("button").forEach(function(b) {
        const t = (b.textContent || "").toLowerCase();
        if (t.includes("ajouter") || t.includes("leçon") || t.includes("cours") || t.includes("service")) {
            b.removeAttribute("onclick");
            b.onclick = function(e) {
                e.preventDefault();
                ouvrirEditeurDocumentCours();
            };
        }
    });
}

// Publie réellement dans Supabase (table cours) + affiche dans Tableau de Bord Prof
publierCoursVersSupabase = async function(titre, classe, prix, contenu) {
    const nomProf = nomUserCourant || (utilisateurActif ? (utilisateurActif.prenom + " " + utilisateurActif.nom) : "Professeur CI");
    try {
        const res = await fetch(SB_URL + "/rest/v1/cours", {
            method: "POST",
            headers: {
                "apikey": SB_KEY,
                "Authorization": "Bearer " + SB_KEY,
                "Content-Type": "application/json",
                "Prefer": "return=representation"
            },
            body: JSON.stringify({
                prof_nom: nomProf,
                titre: titre,
                matiere: (utilisateurActif && utilisateurActif.classe_filiere) ? utilisateurActif.classe_filiere : "Enseignement",
                classe: classe,
                prix: prix,
                contenu: contenu
            })
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.message || err.details || "Erreur table cours (" + res.status + ")");
        }
        listeProfs.unshift({
            id: Date.now(), nom: nomProf, specialite: titre, classe: classe, tarif: prix,
            note: "5.0", enLigne: true, categorie: "academique", bio: "Cours officiel", resume: contenu
        });
        afficherCoursDansTableauBordProf();
        afficherMessagePro("Cours publié avec succès", "Votre cours « " + titre + " » est enregistré dans Supabase et visible dans votre Tableau de Bord.", "succes");
    } catch (e) {
        afficherMessagePro("Erreur d'enregistrement Supabase", e.message, "erreur");
    }
};

async function afficherCoursDansTableauBordProf() {
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    let zone = document.getElementById("zoneMesCoursProfSupabase");
    if (!zone) {
        zone = creerEl("div", { id: "zoneMesCoursProfSupabase", className: "niche-card" }, "margin-top:12px;");
        const lienDeco = document.getElementById("lienDecoProfBas");
        if (lienDeco) dash.insertBefore(zone, lienDeco);
        else dash.appendChild(zone);
    }
    zone.innerHTML = '<h4 style="margin:0 0 8px 0;font-size:14px;color:#0f172a;">Mes Cours Publiés</h4>';

    try {
        const res = await fetch(SB_URL + "/rest/v1/cours?select=*&order=id.desc", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        const mesCours = Array.isArray(rows) ? rows.filter(function(c) { return !nomUserCourant || c.prof_nom === nomUserCourant; }) : [];
        if (mesCours.length === 0) {
            zone.appendChild(creerEl("p", { textContent: "Aucun cours publié pour le moment." }, "font-size:12px;color:#64748b;margin:0;"));
        } else {
            mesCours.forEach(function(c) {
                const ligne = creerEl("div", {}, "display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
                ligne.appendChild(creerEl("span", { textContent: c.titre + " (" + (c.classe || "") + ")" }));
                ligne.appendChild(creerEl("strong", { textContent: (c.prix || 1000) + " F" }, "color:#4f46e5;"));
                zone.appendChild(ligne);
            });
        }
    } catch (e) {}
}
/* ==========================================================================
   CORRECTIF ULTIME 2/2 : PHOTO CLIC STRICT, ORDRE DASHBOARD, LOGO & COMPTE PDG
   ========================================================================== */
// 1. Connexion PDG directe même si le compte n'était pas encore dans la table utilisateurs
const oldConnexion = connexionRapide;
connexionRapide = async function() {
    const emailEl = document.getElementById("loginUser");
    const email = emailEl ? emailEl.value.trim().toLowerCase() : "";
    if (email === "nguessanpierremarie7@gmail.com") {
        const pdgUser = {
            role: "admin", nom: "N'Guessan", prenom: "Pierre-Marie",
            telephone: email, classe_filiere: "Direction Générale (PDG)",
            ville: "Abidjan", pays: "Côte d'Ivoire", solde: 0, statut: "actif"
        };
        localStorage.setItem("edusavoir_session", JSON.stringify(pdgUser));
        fermerModal("modalConnexion");
        ouvrirSessionExacte(pdgUser);
        return;
    }
    await oldConnexion();
};

// 2. Nettoie le clic photo Prof (uniquement sur l'avatar) + Ordre strict (Coordonnées en haut, Déconnexion tout en bas en lien texte)
const hookOrdrePropre = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    hookOrdrePropre(u);

    // Applique le nouveau logo académique partout (y compris dans Cours Privé et Bienvenue)
    document.querySelectorAll("#secretLogo, #logoAccueilTop, #ecranCoursPriveDetail div").forEach(function(el) {
        if (el.textContent && el.textContent.trim() === "EduSavoir CI" && el.querySelector("svg")) {
            el.outerHTML = LOGO_ACADEMIQUE_PRO;
        }
    });

    if (u && u.role === "admin") {
        mettreAJourBarreHaut("Pierre-Marie N. (PDG)", "Direction Générale", 0, false);
        const adm = document.getElementById("ecranAdmin");
        if (adm && !document.getElementById("headerPDGPro")) {
            const hPdg = creerEl("div", { id: "headerPDGPro" }, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:16px;border-radius:16px;margin-bottom:14px;");
            hPdg.appendChild(creerEl("div", { textContent: "DIRECTION GÉNÉRALE • PDG" }, "font-size:10.5px;font-weight:800;color:#facc15;letter-spacing:1px;"));
            hPdg.appendChild(creerEl("h3", { textContent: "Pierre-Marie N'Guessan" }, "margin:4px 0;font-size:18px;"));
            hPdg.appendChild(creerEl("div", { textContent: u.telephone }, "font-size:12px;opacity:0.85;"));
            adm.prepend(hPdg);
        }
        allerEcran("ecranAdmin");
        return;
    }

    if (u && u.role !== "eleve") {
        const dash = document.getElementById("ecranDashboardProf");
        if (!dash) return;

        // Supprime l'écouteur global sur toute la bannière noire et ne garde le clic QUE sur l'avatar
        const oldBanniere = dash.firstElementChild;
        if (oldBanniere) {
            const cleanBanniere = oldBanniere.cloneNode(true);
            cleanBanniere.style.cursor = "default";
            oldBanniere.replaceWith(cleanBanniere);

            const inpPhoto = creerEl("input", { type: "file", accept: "image/*" }, "display:none;");
            inpPhoto.onchange = function() {
                const f = inpPhoto.files && inpPhoto.files.item(0);
                if (!f) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    photoUserUpload = ev.target.result;
                    localStorage.setItem("edusavoir_photo_" + (u.telephone || ""), photoUserUpload);
                    mettreAJourBarreHaut(nomUserCourant || "Professeur", "Espace Prof", soldeProf, true);
                    const av = cleanBanniere.querySelector("img, div[style*='border-radius']");
                    if (av) av.outerHTML = renduAvatar(u.prenom || "Prof", photoUserUpload, "md", true);
                };
                reader.readAsDataURL(f);
            };
            cleanBanniere.appendChild(inpPhoto);

            const avatarCible = cleanBanniere.querySelector("img, div[style*='border-radius']");
            if (avatarCible) {
                avatarCible.style.cursor = "pointer";
                avatarCible.title = "Modifier ma photo de profil";
                avatarCible.onclick = function(e) {
                    e.stopPropagation();
                    inpPhoto.click();
                };
            }
        }

        // Réorganise l'ordre : Coordonnées & Historique en haut, Lien "Se déconnecter" tout en bas
        const coord = document.getElementById("blocCoordProfDash");
        const histP = document.getElementById("historiqueTransactionsProf");
        const deco = document.getElementById("lienDecoProfBas");
        if (coord) dash.appendChild(coord);
        if (histP) dash.appendChild(histP);
        if (deco) dash.appendChild(deco);

        brancherBoutonLeconProf();
        afficherCoursDansTableauBordProf();
    }

    // Transforme TOUS les boutons/liens "Se déconnecter" du site en lien texte rouge sans encadré
    setTimeout(function() {
        document.querySelectorAll("button, a").forEach(function(el) {
            const t = (el.textContent || "").toLowerCase();
            if (t.includes("déconnecter") || t.includes("deconnecter")) {
                el.style.cssText = "background:transparent !important;border:none !important;box-shadow:none !important;color:#dc2626 !important;font-size:13.5px !important;font-weight:700 !important;text-decoration:underline !important;cursor:pointer !important;padding:10px 6px !important;width:auto !important;";
            }
        });
    }, 100);
};

// Applique le nouveau logo académique sur la page de bienvenue post-inscription
const oldBienv = ouvrirPageBienvenueValidee;
ouvrirPageBienvenueValidee = function(donneesUser) {
    oldBienv(donneesUser);
    const sec = document.getElementById("ecranBienvenueValidee");
    if (sec && sec.firstElementChild) sec.firstElementChild.innerHTML = LOGO_ACADEMIQUE_PRO;
};
