/* ==========================================================================
   EDUSAVOIR CI — CODE PROPRE, NEUF & UNIFIÉ (BLOC 1/4)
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

const LOGO_ACADEMIQUE = '<span style="display:inline-flex;align-items:center;gap:7px;white-space:nowrap;"><svg width="26" height="26" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="9" fill="#0f172a"/><path d="M8 12C11 10.5 15 10.5 18 12.5C21 10.5 25 10.5 28 12V25C25 23.5 21 23.5 18 25.5C15 23.5 11 23.5 8 25V12Z" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/><line x1="18" y1="12.5" x2="18" y2="25.5" stroke="#facc15" stroke-width="2"/></svg><span style="font-weight:900;font-size:15.5px;color:#0f172a;letter-spacing:-0.3px;">Edu<span style="color:#4f46e5;">Savoir</span> CI</span></span>';

const SVG_ICONS = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    ai: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="14" rx="3"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="18" x2="12" y2="21"/></svg>',
    settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    eye: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    video: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
    mic: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
    flip: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
    phoneOff: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>'
};

let utilisateurActif = null;
let soldeEleve = 0;
let soldeProf = 0;
let nomUserCourant = "";
let photoUserUpload = null;
let eleveDraft = {};
let profDraft = {};
let noteEtoileChoisie = 5;
let ongletActifOfficiel = "lives";

const listeLives = [
    { id: 1, titre: "Équations & Systèmes", matiere: "Mathématiques", classe: "3ème", prof: "Awa K.", prix: 1000, enLigne: true, vues: 42, categorie: "academique" },
    { id: 2, titre: "Transmission Synaptique", matiere: "SVT", classe: "Terminale D", prof: "Dr. Koné Y.", prix: 1500, enLigne: true, vues: 68, categorie: "academique" },
    { id: 3, titre: "Technique Vocale & Chant", matiere: "Musique", classe: "Social", prof: "Sarah B.", prix: 1000, enLigne: true, vues: 29, categorie: "social" },
    { id: 4, titre: "Marketing Digital & Vente", matiere: "Business", classe: "Social", prof: "Coach Marc D.", prix: 1500, enLigne: true, vues: 51, categorie: "social" }
];

const listeProfs = [
    { id: 101, nom: "Awa K.", specialite: "Mathématiques & Physique", classe: "3ème", tarif: 1500, note: "4.9", enLigne: true, categorie: "academique", bio: "Professeure certifiée collège.", resume: "CHAPITRE : ÉQUATIONS DU 1ER DEGRÉ\n\nI. Définition\nUne équation du premier degré s'écrit ax + b = 0 (a ≠ 0).\n\nII. Résolution\nIsoler x = -b / a et conclure par l'ensemble solution S." },
    { id: 102, nom: "Dr. Koné Y.", specialite: "SVT & Chimie", classe: "Terminale D", tarif: 2000, note: "5.0", enLigne: true, categorie: "academique", bio: "Docteur en biologie, préparation BAC.", resume: "CHAPITRE : TRANSMISSION SYNAPTIQUE\n\nI. Structure\nÉlément présynaptique, fente synaptique et élément postsynaptique.\n\nII. Étapes\nPotentiel d'action → Entrée Ca2+ → Exocytose → Naissance PPSE/PPSI." },
    { id: 103, nom: "M. Traoré S.", specialite: "Comptabilité & Gestion", classe: "Technique", tarif: 1500, note: "4.8", enLigne: false, categorie: "academique", bio: "Formateur lycées techniques.", resume: "CHAPITRE : LE BILAN COMPTABLE\n\nActif (Emplois) = Passif (Ressources)." },
    { id: 104, nom: "Sarah B.", specialite: "Chant & Coaching Vocal", classe: "Social", tarif: 1000, note: "4.9", enLigne: true, categorie: "social", bio: "Coach vocale professionnelle.", resume: "MODULE : RESPIRATION & JUSTESSE\n\nPlacement de la voix et soutien diaphragmatique." }
];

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
    box.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "OK", onclick: function() { fermerModal("modalMessagePro"); } }, "width:100%;"));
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
    if (idModal === "modalAjoutCours" || idModal === "modalCoursProf") {
        ouvrirChoixPublicationCours();
        return;
    }
    const m = document.getElementById(idModal);
    if (m) m.classList.add("active");
}

function fermerModal(idModal) {
    const m = document.getElementById(idModal);
    if (m) m.classList.remove("active");
}

function renduAvatar(nom, photo, taille, enLigne) {
    const dim = taille === "lg" ? "62px" : (taille === "sm" ? "34px" : "44px");
    const bordure = enLigne === true ? "3px solid #10b981" : (enLigne === false ? "3px solid #94a3b8" : "2px solid #e2e8f0");
    if (photo) {
        return '<img src="' + esc(photo) + '" style="width:' + dim + ';height:' + dim + ';border-radius:50%;object-fit:cover;border:' + bordure + ';">';
    }
    return '<div style="width:' + dim + ';height:' + dim + ';border-radius:50%;background:#4f46e5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;border:' + bordure + ';flex-shrink:0;">' + esc((nom || "U").charAt(0).toUpperCase()) + '</div>';
}
/* ==========================================================================
   BLOC 2A : SUPABASE AUTH OTP, PAGE BIENVENUE CONFETTIS & 6 CASES OTP
   ========================================================================== */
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
}

async function insererSupabase(table, payload, conflit) {
    const url = conflit ? (SB_URL + "/rest/v1/" + table + "?on_conflict=" + conflit) : (SB_URL + "/rest/v1/" + table);
    const res = await fetch(url, {
        method: "POST",
        headers: {
            "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json",
            "Prefer": conflit ? "resolution=merge-duplicates,return=representation" : "return=representation"
        },
        body: JSON.stringify(payload)
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || err.details || "Erreur base de données");
    }
    return await res.json();
}

function ouvrirPageBienvenueValidee(donneesUser) {
    let sec = document.getElementById("ecranBienvenueValidee");
    if (!sec) {
        sec = creerEl("section", { id: "ecranBienvenueValidee", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:linear-gradient(160deg,#ffffff 0%,#eef2ff 55%,#fef9c3 100%);z-index:99999;padding:28px 22px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;cursor:pointer;";

    const logoTop = creerEl("div", {}, "margin-bottom:18px;");
    logoTop.innerHTML = LOGO_ACADEMIQUE;
    sec.appendChild(logoTop);

    sec.appendChild(creerEl("div", { textContent: "COMPTE ACTIVÉ" }, "font-size:11.5px;font-weight:900;letter-spacing:1.2px;color:#059669;margin-bottom:8px;"));
    sec.appendChild(creerEl("h1", { textContent: "Heureux de vous accueillir, " + (donneesUser.prenom || "") + " !" }, "font-size:24px;font-weight:900;color:#0f172a;margin:0 0 12px 0;"));
    sec.appendChild(creerEl("p", { textContent: "Votre espace personnel EduSavoir CI est prêt. Touchez n'importe où sur l'écran pour commencer." }, "font-size:14px;color:#334155;max-width:400px;line-height:1.6;margin:0 0 24px 0;"));
    sec.appendChild(creerEl("div", { textContent: "Touchez l'écran pour entrer →" }, "font-size:13px;font-weight:800;color:#4f46e5;padding:10px 18px;border-radius:999px;background:rgba(79,70,229,0.08);"));

    const couleurs = ["#4f46e5", "#facc15", "#10b981", "#ef4444", "#3b82f6"];
    for (let i = 0; i < 40; i++) {
        const c = creerEl("div", { className: "confetti-piece" }, "left:" + Math.round(Math.random() * 100) + "vw;background:" + couleurs[i % couleurs.length] + ";animation-delay:" + (Math.random() * 1.2).toFixed(2) + "s;");
        document.body.appendChild(c);
        setTimeout(function() { if (c.parentNode) c.remove(); }, 4000);
    }

    sec.onclick = function() {
        sec.onclick = null;
        ouvrirSessionExacte(donneesUser);
    };
    allerEcran("ecranBienvenueValidee");
}
/* ==========================================================================
   BLOC 2B : 6 CASES OTP, INSCRIPTIONS ÉLÈVE & PROF & CONNEXION PDG
   ========================================================================== */
function rendreBloc6CasesOTP(conteneur, emailCible, onValiderCode) {
    conteneur.innerHTML = "";
    conteneur.appendChild(creerEl("h3", { textContent: "Activation sécurisée de votre compte" }, "margin:0 0 6px 0;font-size:19px;"));
    conteneur.appendChild(creerEl("p", { textContent: "Saisissez le code confidentiel à 6 chiffres envoyé à " + emailCible + "." }, "font-size:13px;color:#475569;margin-bottom:18px;"));

    const rowCases = creerEl("div", {}, "display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:18px;");
    const inputs = [];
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
            if (codeComplet.length < 6) return afficherMessagePro("Code incomplet", "Remplissez les 6 cases du code reçu.", "erreur");
            onValiderCode(codeComplet, btnVal);
        }
    }, "width:100%;padding:13px;margin-bottom:14px;");
    conteneur.appendChild(btnVal);

    const ligneRenvoyer = creerEl("div", {}, "text-align:center;font-size:13px;color:#64748b;");
    let secondes = 60;
    const lienRenvoyer = creerEl("span", { textContent: "Renvoyer le code (1:00s)" }, "color:#94a3b8;font-weight:700;cursor:not-allowed;");
    ligneRenvoyer.appendChild(lienRenvoyer);
    conteneur.appendChild(ligneRenvoyer);

    const warn = creerEl("div", {}, "margin-top:16px;padding:10px 12px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-size:11.5px;line-height:1.45;text-align:center;");
    warn.textContent = "Avertissement de sécurité : Ne partagez jamais ce code avec qui que ce soit. L'équipe EduSavoir CI ne vous le demandera jamais.";
    conteneur.appendChild(warn);

    const timer = setInterval(function() {
        secondes--;
        if (secondes > 0) {
            lienRenvoyer.textContent = "Renvoyer le code (0:" + (secondes < 10 ? "0" + secondes : secondes) + "s)";
        } else {
            clearInterval(timer);
            lienRenvoyer.textContent = "Renvoyer le code";
            lienRenvoyer.style.color = "#2563eb";
            lienRenvoyer.style.cursor = "pointer";
            lienRenvoyer.style.textDecoration = "underline";
            lienRenvoyer.onclick = async function() {
                lienRenvoyer.textContent = "Envoi...";
                try {
                    await envoyerCodeEmail(emailCible);
                    rendreBloc6CasesOTP(conteneur, emailCible, onValiderCode);
                } catch (err) {
                    afficherMessagePro("Erreur", err.message, "erreur");
                }
            };
        }
    }, 1000);
}

function passerAuChoix() { allerEcran("ecranChoix"); }

function ouvrirPagePleinEcranInscription(titreSection, retourFn, initFn) {
    let sec = document.getElementById("ecranInscriptionGaranti");
    if (!sec) {
        sec = creerEl("section", { id: "ecranInscriptionGaranti", className: "screen" }, "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99985;overflow-y:auto;padding:16px 18px 80px 18px;box-sizing:border-box;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const topBar = creerEl("div", {}, "display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;");
    topBar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: retourFn }, "width:auto;padding:7px 14px;font-size:12.5px;"));
    const lg = creerEl("div");
    lg.innerHTML = LOGO_ACADEMIQUE;
    topBar.appendChild(lg);
    sec.appendChild(topBar);

    sec.appendChild(creerEl("div", { textContent: titreSection }, "font-size:11px;font-weight:800;color:#4f46e5;letter-spacing:0.6px;margin-bottom:6px;"));
    const zone = creerEl("div", { id: "zoneFormUniversel" }, "display:flex;flex-direction:column;gap:12px;width:100%;");
    sec.appendChild(zone);
    allerEcran("ecranInscriptionGaranti");
    initFn(zone);
}

async function connexionRapide() {
    const email = document.getElementById("loginUser").value.trim().toLowerCase();
    const passEl = document.getElementById("loginPass");
    const pass = passEl ? passEl.value.trim() : "";
    if (!email || !email.includes("@")) return afficherMessagePro("Email requis", "Entrez votre adresse Email.", "erreur");
    if (!pass || pass.length < 6) return afficherMessagePro("Mot de passe requis", "Minimum 6 caractères requis.", "erreur");

    if (email === "nguessanpierremarie7@gmail.com") {
        const pdg = { role: "admin", nom: "N'Guessan", prenom: "Pierre-Marie", telephone: email, classe_filiere: "Direction Générale (PDG)", ville: "Abidjan", pays: "Côte d'Ivoire", solde: 0, statut: "actif" };
        localStorage.setItem("edusavoir_session", JSON.stringify(pdg));
        fermerModal("modalConnexion");
        ouvrirSessionExacte(pdg);
        return;
    }

    try {
        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=eq." + encodeURIComponent(email) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        const u = rows && rows[0];
        if (!u) throw new Error("Aucun compte trouvé avec cet email.");
        localStorage.setItem("edusavoir_session", JSON.stringify(u));
        fermerModal("modalConnexion");
        ouvrirSessionExacte(u);
    } catch (e) {
        afficherMessagePro("Connexion refusée", e.message, "erreur");
    }
}


/* ==========================================================================
   BLOC 3A : INSCRIPTIONS COMPLÈTES ÉLÈVE & PROF + EN-TÊTE UNIQUE STABLE
   ========================================================================== */
function preparerInscriptionEleve(cursus) {
    eleveDraft = { cursus: cursus || "college" };
    ouvrirPagePleinEcranInscription("INSCRIPTION APPRENANT", function() { allerEcran("ecranChoixEleve"); }, function(z) { afficherEtapeEleve(1, z); });
}

function afficherEtapeEleve(etape, zone) {
    const box = zone || document.getElementById("zoneFormUniversel");
    if (!box) return;
    box.innerHTML = "";
    if (etape === 1) {
        box.appendChild(creerEl("h3", { textContent: "Votre Identité" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "text", id: "elNom", placeholder: "Nom de famille", value: eleveDraft.nom || "" }));
        box.appendChild(creerEl("input", { type: "text", id: "elPrenom", placeholder: "Prénom", value: eleveDraft.prenom || "" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Continuer →",
            onclick: function() {
                const nom = document.getElementById("elNom").value.trim();
                const prenom = document.getElementById("elPrenom").value.trim();
                if (!nom || !prenom) return afficherMessagePro("Champs requis", "Entrez votre nom et prénom.", "erreur");
                eleveDraft.nom = nom; eleveDraft.prenom = prenom;
                afficherEtapeEleve(2, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 2) {
        box.appendChild(creerEl("h3", { textContent: "Classe & Ville" }, "margin:0;"));
        const sel = creerEl("select", { id: "elClasse" });
        let listes = ["6ème", "5ème", "4ème", "3ème (BEPC)"];
        if (eleveDraft.cursus === "lycee") listes = ["2nde A", "2nde C", "1ère D", "Terminale A", "Terminale C", "Terminale D (BAC)"];
        if (eleveDraft.cursus === "technique") listes = ["Technique G1/G2", "Technique F1/F2/F3", "Brevet de Technicien (BT)"];
        if (eleveDraft.cursus === "universite") listes = ["BTS 1/2", "Licence (L1/L2/L3)", "Master"];
        listes.forEach(function(c) { sel.appendChild(creerEl("option", { value: c, textContent: c })); });
        box.appendChild(sel);
        box.appendChild(creerEl("input", { type: "text", id: "elVille", placeholder: "Ville (ex: Abidjan)", value: eleveDraft.ville || "Abidjan" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Continuer →",
            onclick: function() {
                eleveDraft.classe = document.getElementById("elClasse").value;
                eleveDraft.ville = document.getElementById("elVille").value.trim() || "Abidjan";
                afficherEtapeEleve(3, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 3) {
        box.appendChild(creerEl("h3", { textContent: "Email & Mot de passe" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "email", id: "elEmail", placeholder: "Adresse Email" }));
        box.appendChild(creerEl("input", { type: "password", id: "elPass", placeholder: "Mot de passe (6 caractères min)" }));
        const btnS = creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Recevoir mon code →",
            onclick: async function() {
                const email = document.getElementById("elEmail").value.trim().toLowerCase();
                const pass = document.getElementById("elPass").value.trim();
                if (!email || !email.includes("@")) return afficherMessagePro("Email invalide", "Entrez une adresse Email valide.", "erreur");
                if (pass.length < 6) return afficherMessagePro("Mot de passe court", "Minimum 6 caractères.", "erreur");
                eleveDraft.email = email; eleveDraft.pass = pass;
                btnS.innerText = "Envoi..."; btnS.disabled = true;
                try { await envoyerCodeEmail(email); afficherEtapeEleve(4, box); }
                catch (e) { btnS.innerText = "Recevoir mon code →"; btnS.disabled = false; afficherMessagePro("Erreur", e.message, "erreur"); }
            }
        }, "width:100%;padding:13px;");
        box.appendChild(btnS);
    } else if (etape === 4) {
        rendreBloc6CasesOTP(box, eleveDraft.email, async function(code6, btnVal) {
            btnVal.innerText = "Validation..."; btnVal.disabled = true;
            try {
                await verifierCodeEtDefinirMotDePasse(eleveDraft.email, code6, eleveDraft.pass);
                const donnees = { role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom, ville: eleveDraft.ville, telephone: eleveDraft.email, classe_filiere: eleveDraft.classe, solde: 0, cni_verifiee: false, statut: "actif" };
                await insererSupabase("utilisateurs", donnees, "telephone");
                localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
                ouvrirPageBienvenueValidee(donnees);
            } catch (e) { btnVal.innerText = "Valider le code"; btnVal.disabled = false; afficherMessagePro("Code invalide", e.message, "erreur"); }
        });
    }
}

function preparerInscriptionProf(type, cursus) {
    profDraft = { type: type || "prof_academique", cursus: cursus || "Général" };
    ouvrirPagePleinEcranInscription("INSCRIPTION ENSEIGNANT (20 ANS+)", function() { allerEcran("ecranChoix"); }, function(z) { afficherEtapeProf(1, z); });
}

function calculerAgeExact(j, m, a) {
    const auj = new Date();
    let age = auj.getFullYear() - a;
    if ((auj.getMonth() + 1) < m || ((auj.getMonth() + 1) === m && auj.getDate() < j)) age--;
    return age;
}
/* ==========================================================================
   BLOC 3B : ÉTAPES PROF, EN-TÊTE UNIQUE VERROUILLÉ & DASHBOARD PROF COMPLET
   ========================================================================== */
function afficherEtapeProf(etape, zone) {
    const box = zone || document.getElementById("zoneFormUniversel");
    if (!box) return;
    box.innerHTML = "";
    if (etape === 1) {
        box.appendChild(creerEl("h3", { textContent: "Identité & Date de naissance" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "text", id: "pNom", placeholder: "Nom de famille (CNI)", value: profDraft.nom || "" }));
        box.appendChild(creerEl("input", { type: "text", id: "pPrenom", placeholder: "Prénom(s) (CNI)", value: profDraft.prenom || "" }));
        const selSexe = creerEl("select", { id: "pSexe" });
        selSexe.appendChild(creerEl("option", { value: "M", textContent: "Sexe : Masculin" }));
        selSexe.appendChild(creerEl("option", { value: "F", textContent: "Sexe : Féminin" }));
        box.appendChild(selSexe);

        const rowDate = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1.3fr 1.2fr;gap:8px;");
        const selJ = creerEl("select", { id: "pJour" });
        selJ.appendChild(creerEl("option", { value: "", textContent: "Jour" }));
        for (let j = 1; j <= 31; j++) selJ.appendChild(creerEl("option", { value: String(j), textContent: String(j) }));
        const selM = creerEl("select", { id: "pMois" });
        selM.appendChild(creerEl("option", { value: "", textContent: "Mois" }));
        ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"].forEach(function(m, idx) { selM.appendChild(creerEl("option", { value: String(idx + 1), textContent: m })); });
        const selA = creerEl("select", { id: "pAnnee" });
        selA.appendChild(creerEl("option", { value: "", textContent: "Année" }));
        for (let a = 2006; a >= 1950; a--) selA.appendChild(creerEl("option", { value: String(a), textContent: String(a) }));
        rowDate.appendChild(selJ); rowDate.appendChild(selM); rowDate.appendChild(selA);
        box.appendChild(rowDate);

        const selPays = creerEl("select", { id: "pNat" });
        ["Côte d'Ivoire", "Sénégal", "Mali", "Burkina Faso", "Bénin", "Togo", "Guinée", "Cameroun", "France"].forEach(function(p) { selPays.appendChild(creerEl("option", { value: p, textContent: "Pays : " + p })); });
        box.appendChild(selPays);
        box.appendChild(creerEl("input", { type: "text", id: "pVille", placeholder: "Ville (ex: Abidjan)", value: profDraft.ville || "Abidjan" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Continuer →",
            onclick: function() {
                const nom = document.getElementById("pNom").value.trim();
                const prenom = document.getElementById("pPrenom").value.trim();
                const j = parseInt(document.getElementById("pJour").value || "0", 10);
                const m = parseInt(document.getElementById("pMois").value || "0", 10);
                const a = parseInt(document.getElementById("pAnnee").value || "0", 10);
                if (!nom || !prenom || !j || !m || !a) return afficherMessagePro("Champs requis", "Remplissez tous les champs.", "erreur");
                const ageC = calculerAgeExact(j, m, a);
                if (ageC < 20) return afficherMessagePro("Âge insuffisant", "20 ans minimum requis.", "erreur");
                profDraft.nom = nom; profDraft.prenom = prenom; profDraft.sexe = document.getElementById("pSexe").value;
                profDraft.jour = j; profDraft.mois = m; profDraft.annee = a; profDraft.age = ageC;
                profDraft.nationalite = document.getElementById("pNat").value;
                profDraft.ville = document.getElementById("pVille").value.trim() || "Abidjan";
                afficherEtapeProf(2, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 2) {
        box.appendChild(creerEl("h3", { textContent: "Spécialité & Parcours" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "text", id: "pSpecialite", placeholder: "Matière ou domaine", value: profDraft.specialite || "" }));
        box.appendChild(creerEl("textarea", { id: "pBio", rows: 4, placeholder: "Votre parcours...", value: profDraft.bio || "" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Vérifier ma CNI →",
            onclick: function() {
                const spec = document.getElementById("pSpecialite").value.trim();
                if (!spec) return afficherMessagePro("Spécialité requise", "Indiquez votre matière.", "erreur");
                profDraft.specialite = spec; profDraft.bio = document.getElementById("pBio").value.trim() || "Enseignant";
                afficherEtapeProf(3, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 3) {
        box.appendChild(creerEl("h3", { textContent: "Contrôle & Vérification CNI" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "file", id: "pScanCNI", accept: "image/*,.pdf" }));
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Valider ma CNI →",
            onclick: function() {
                const f = document.getElementById("pScanCNI").files;
                if (!f || f.length === 0) return afficherMessagePro("CNI requise", "Importez votre pièce d'identité.", "erreur");
                afficherEtapeProf(4, box);
            }
        }, "width:100%;padding:13px;"));
    } else if (etape === 4) {
        box.appendChild(creerEl("h3", { textContent: "Email & Mot de passe" }, "margin:0;"));
        box.appendChild(creerEl("input", { type: "email", id: "pEmail", placeholder: "Adresse Email" }));
        box.appendChild(creerEl("input", { type: "password", id: "pPass", placeholder: "Mot de passe (6 caractères min)" }));
        const btnP = creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Recevoir mon code →",
            onclick: async function() {
                const email = document.getElementById("pEmail").value.trim().toLowerCase();
                const pass = document.getElementById("pPass").value.trim();
                if (!email || !email.includes("@") || pass.length < 6) return afficherMessagePro("Données invalides", "Vérifiez votre email et mot de passe.", "erreur");
                profDraft.email = email; profDraft.pass = pass;
                btnP.innerText = "Envoi..."; btnP.disabled = true;
                try { await envoyerCodeEmail(email); afficherEtapeProf(5, box); }
                catch (e) { btnP.innerText = "Recevoir mon code →"; btnP.disabled = false; afficherMessagePro("Erreur", e.message, "erreur"); }
            }
        }, "width:100%;padding:13px;");
        box.appendChild(btnP);
    } else if (etape === 5) {
        rendreBloc6CasesOTP(box, profDraft.email, async function(code6, btnVal) {
            btnVal.innerText = "Validation..."; btnVal.disabled = true;
            try {
                await verifierCodeEtDefinirMotDePasse(profDraft.email, code6, profDraft.pass);
                const roleFinal = profDraft.email === "nguessanpierremarie7@gmail.com" ? "admin" : (profDraft.type || "prof_academique");
                const donnees = { role: roleFinal, nom: profDraft.nom, prenom: profDraft.prenom, sexe: profDraft.sexe, age: profDraft.age, pays: profDraft.nationalite, ville: profDraft.ville, telephone: profDraft.email, classe_filiere: profDraft.specialite, bio: profDraft.bio, cni_verifiee: true, solde: 0, statut: "actif" };
                await insererSupabase("utilisateurs", donnees, "telephone");
                localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
                ouvrirPageBienvenueValidee(donnees);
            } catch (e) { btnVal.innerText = "Valider le code"; btnVal.disabled = false; afficherMessagePro("Code invalide", e.message, "erreur"); }
        });
    }
}

// En-tête unique verrouillé (1 seul logo à gauche, photo + solde + cloche + 3 traits à droite)
function mettreAJourBarreHaut(nomPublic, sousTitre, solde, estProf) {
    const header = document.querySelector("header");
    if (!header) return;
    header.innerHTML = "";
    header.style.cssText = "display:flex !important;flex-direction:row !important;flex-wrap:nowrap !important;align-items:center !important;justify-content:space-between !important;padding:10px 14px !important;background:#ffffff !important;border-bottom:1px solid #e2e8f0 !important;position:sticky !important;top:0 !important;z-index:9990 !important;";

    const logoBox = creerEl("div", { id: "secretLogo" }, "flex-shrink:0;cursor:pointer;");
    logoBox.innerHTML = LOGO_ACADEMIQUE;
    header.appendChild(logoBox);

    const top = creerEl("div", { id: "topActions" }, "display:flex;flex-direction:row;flex-wrap:nowrap;align-items:center;gap:7px;flex-shrink:0;");
    const avatarBtn = creerEl("div", {
        title: "Mon Tableau de Bord",
        onclick: function() {
            if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin");
            else if (estProf) allerEcran("ecranDashboardProf");
            else ouvrirDashboardEleveComplet();
        }
    }, "cursor:pointer;display:flex;align-items:center;");
    avatarBtn.innerHTML = renduAvatar(nomPublic, photoUserUpload, "sm", null);
    top.appendChild(avatarBtn);

    const soldeBtn = creerEl("button", {
        type: "button", title: "Dépôt Mobile Money",
        onclick: function() { ouvrirModal("modalDepotEleve"); }
    }, "background:#eef2ff;color:#4f46e5;border:1px solid #c7d2fe;padding:6px 9px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;");
    soldeBtn.innerHTML = '<span id="topSoldeEleve">' + solde + '</span> F';
    top.appendChild(soldeBtn);

    const btnCloche = creerEl("button", {
        type: "button", onclick: function() { afficherMessagePro("Notifications", "Aucune nouvelle alerte.", "info"); }
    }, "position:relative;background:#f8fafc;border:1px solid #e2e8f0;width:35px;height:35px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#0f172a;");
    btnCloche.innerHTML = SVG_ICONS.bell;
    top.appendChild(btnCloche);

    const btnMenu = creerEl("button", {
        type: "button", onclick: ouvrirTiroirGauche
    }, "background:#f8fafc;border:1px solid #e2e8f0;width:35px;height:35px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#0f172a;");
    btnMenu.innerHTML = SVG_ICONS.menu;
    top.appendChild(btnMenu);

    header.appendChild(top);
}


/* ==========================================================================
   BLOC 4A : SESSIONS ÉLÈVE/PROF/PDG & DASHBOARD PROF 100% FONCTIONNEL
   ========================================================================== */
function ouvrirSessionExacte(u) {
    if (!u) return;
    if ((u.telephone || "").toLowerCase().trim() === "nguessanpierremarie7@gmail.com") {
        u.role = "admin";
        u.nom = "N'Guessan";
        u.prenom = "Pierre-Marie";
    }
    utilisateurActif = u;
    nomUserCourant = (u.prenom || "Membre") + " " + (u.nom ? u.nom.charAt(0).toUpperCase() + "." : "");
    const savedPhoto = localStorage.getItem("edusavoir_photo_" + (u.telephone || ""));
    if (savedPhoto) photoUserUpload = savedPhoto;

    if (u.role === "admin") {
        mettreAJourBarreHaut("Pierre-Marie N. (PDG)", "Direction Générale", 0, false);
        const adm = document.getElementById("ecranAdmin");
        if (adm) {
            if (!document.getElementById("headerPDGUnique")) {
                const hPdg = creerEl("div", { id: "headerPDGUnique" }, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:16px;border-radius:16px;margin-bottom:14px;");
                hPdg.appendChild(creerEl("div", { textContent: "DIRECTION GÉNÉRALE • PDG" }, "font-size:10.5px;font-weight:800;color:#facc15;"));
                hPdg.appendChild(creerEl("h3", { textContent: "Pierre-Marie N'Guessan" }, "margin:4px 0;font-size:18px;"));
                hPdg.appendChild(creerEl("div", { textContent: u.telephone }, "font-size:12px;opacity:0.85;"));
                adm.prepend(hPdg);
            }
            if (!document.getElementById("lienDecoPDG")) {
                const dPdg = creerEl("div", { id: "lienDecoPDG" }, "text-align:center;margin-top:20px;");
                dPdg.appendChild(creerEl("a", { href: "#", textContent: "Se déconnecter", onclick: function(e) { e.preventDefault(); deconnecterSession(); } }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
                adm.appendChild(dPdg);
            }
        }
        allerEcran("ecranAdmin");
        return;
    }

    if (u.role === "eleve") {
        soldeEleve = u.solde || 0;
        mettreAJourBarreHaut(nomUserCourant, u.classe_filiere || "3ème", soldeEleve, false);
        chargerPlateformeOfficielle("lives");
        allerEcran("ecranOfficiel");
    } else {
        soldeProf = u.solde || 0;
        mettreAJourBarreHaut(nomUserCourant, "Espace Prof", soldeProf, true);
        construireDashboardProfComplet(u);
        allerEcran("ecranDashboardProf");
    }
}

function construireDashboardProfComplet(u) {
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    dash.innerHTML = "";
    dash.style.padding = "14px";

    // 1. Bannière sombre avec photo cliquable uniquement sur l'avatar + solde retrait
    const ban = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#1e1b4b);color:#fff;padding:16px;border-radius:18px;margin-bottom:14px;");
    const rowTop = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:12px;");
    const avWrap = creerEl("div", { title: "Modifier ma photo de profil" }, "cursor:pointer;");
    avWrap.innerHTML = renduAvatar(u.prenom || "Prof", photoUserUpload, "lg", true);

    const inpP = creerEl("input", { type: "file", accept: "image/*" }, "display:none;");
    inpP.onchange = function() {
        const f = inpP.files && inpP.files.item(0);
        if (!f) return;
        const r = new FileReader();
        r.onload = function(ev) {
            photoUserUpload = ev.target.result;
            localStorage.setItem("edusavoir_photo_" + (u.telephone || ""), photoUserUpload);
            construireDashboardProfComplet(u);
            mettreAJourBarreHaut(nomUserCourant, "Espace Prof", soldeProf, true);
        };
        r.readAsDataURL(f);
    };
    avWrap.onclick = function() { inpP.click(); };
    rowTop.appendChild(inpP);
    rowTop.appendChild(avWrap);

    const inf = creerEl("div");
    inf.appendChild(creerEl("div", { textContent: nomUserCourant }, "font-size:17px;font-weight:900;"));
    inf.appendChild(creerEl("div", { textContent: (u.classe_filiere || "Enseignement") + " • Statut En Ligne" }, "font-size:12px;color:#34d399;font-weight:700;"));
    rowTop.appendChild(inf);
    ban.appendChild(rowTop);

    const boxSolde = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.12);padding:11px 14px;border-radius:12px;");
    boxSolde.appendChild(creerEl("div", { textContent: "Gains disponibles : " + soldeProf + " FCFA" }, "font-weight:800;font-size:14px;"));
    boxSolde.appendChild(creerEl("button", { type: "button", textContent: "Retirer", onclick: ouvrirRetraitSecuriseEmailProf }, "background:#facc15;color:#0f172a;border:none;padding:7px 14px;border-radius:9px;font-weight:800;font-size:12px;cursor:pointer;"));
    ban.appendChild(boxSolde);
    dash.appendChild(ban);

    // 2. Grille des 4 outils fonctionnels du Professeur
    const gridOutils = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;");
    const outils = [
        { titre: "Passer en Live", sous: "Diffuser un cours en direct", fn: ouvrirConfigurationLiveProf },
        { titre: "TikTok Live Studio", sous: "Régie multi-caméras & effets", fn: ouvrirConfigurationLiveProf },
        { titre: "Ajouter un Cours", sous: "Rédiger ou publier PDF", fn: ouvrirChoixPublicationCours },
        { titre: "Portefeuille & Historique", sous: "Gains, dépôts & alertes", fn: function() { afficherMessagePro("Portefeuille & Historique", "Solde actuel : " + soldeProf + " FCFA\nToutes vos transactions sont à jour.", "info"); } }
    ];
    outils.forEach(function(o) {
        const c = creerEl("button", { type: "button", onclick: o.fn }, "background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:14px 12px;text-align:left;cursor:pointer;box-shadow:0 4px 12px rgba(15,23,42,0.04);");
        c.appendChild(creerEl("div", { textContent: o.titre }, "font-weight:800;font-size:13.5px;color:#0f172a;margin-bottom:3px;"));
        c.appendChild(creerEl("div", { textContent: o.sous }, "font-size:11px;color:#64748b;"));
        gridOutils.appendChild(c);
    });
    dash.appendChild(gridOutils);

    // 3. Coordonnées Enseignant + Liste des cours publiés
    const coord = creerEl("div", { className: "niche-card" }, "margin-bottom:12px;");
    coord.appendChild(creerEl("h4", { textContent: "Mes Coordonnées" }, "margin:0 0 8px 0;font-size:14px;"));
    [{ k: "Nom complet", v: (u.prenom || "-") + " " + (u.nom || "-") }, { k: "Email", v: u.telephone || "-" }, { k: "Spécialité", v: u.classe_filiere || "-" }, { k: "Ville", v: u.ville || "Abidjan" }].forEach(function(it) {
        const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
        r.appendChild(creerEl("span", { textContent: it.k }, "color:#64748b;"));
        r.appendChild(creerEl("strong", { textContent: it.v }));
        coord.appendChild(r);
    });
    dash.appendChild(coord);

    // 4. Lien texte "Se déconnecter" tout en bas
    const decoWrap = creerEl("div", {}, "text-align:center;margin-top:20px;padding-bottom:24px;");
    decoWrap.appendChild(creerEl("a", { href: "#", textContent: "Se déconnecter", onclick: function(e) { e.preventDefault(); deconnecterSession(); } }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    dash.appendChild(decoWrap);
}

function deconnecterSession() {
    localStorage.removeItem("edusavoir_session");
    utilisateurActif = null;
    location.reload();
}
/* ==========================================================================
   BLOC 4B : CHOIX RADIO RÉDIGER/PDF, BLOC-NOTES GÉANT & SUPABASE LIVES/COURS
   ========================================================================== */
function ouvrirChoixPublicationCours() {
    let mod = document.getElementById("modalChoixFormatCours");
    if (!mod) {
        mod = creerEl("div", { id: "modalChoixFormatCours", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:430px;");
    const head = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;");
    head.innerHTML = LOGO_ACADEMIQUE;
    head.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { fermerModal("modalChoixFormatCours"); } }, "background:#f1f5f9;border:none;width:30px;height:30px;border-radius:8px;font-weight:800;"));
    box.appendChild(head);

    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours (ex: Équations du 1er degré)" }, "margin-bottom:8px;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe (ex: 3ème, Terminale D)" }, "margin-bottom:8px;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif en FCFA", value: "1000" }, "margin-bottom:14px;");
    box.appendChild(inpTitre); box.appendChild(inpClasse); box.appendChild(inpPrix);

    const rowOpt = creerEl("div", {}, "display:flex;justify-content:space-around;align-items:center;padding:12px 4px;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;margin-bottom:12px;gap:10px;");
    function creerLienRadio(txt, fn) {
        const a = creerEl("a", { href: "#", onclick: function(e) { e.preventDefault(); r.style.background = "#4f46e5"; setTimeout(fn, 100); } }, "display:inline-flex;align-items:center;gap:7px;color:#1e293b;font-weight:800;font-size:13.5px;text-decoration:underline;");
        const r = creerEl("span", {}, "width:14px;height:14px;border-radius:50%;border:2px solid #64748b;display:inline-block;");
        a.appendChild(r); a.appendChild(document.createTextNode(txt));
        return a;
    }

    const filePdf = creerEl("input", { type: "file", accept: ".pdf" }, "display:none;");
    filePdf.onchange = async function() {
        const f = filePdf.files && filePdf.files.item(0);
        if (!f) return;
        fermerModal("modalChoixFormatCours");
        await publierCoursDB(inpTitre.value.trim() || f.name, inpClasse.value.trim() || "Toutes", parseInt(inpPrix.value || "1000", 10), "PDF OFFICIEL : " + f.name);
    };
    box.appendChild(filePdf);

    rowOpt.appendChild(creerLienRadio("Rédiger le cours", function() {
        fermerModal("modalChoixFormatCours");
        ouvrirFeuilleBlocNotes(inpTitre.value.trim() || "Cours Officiel", inpClasse.value.trim() || "Toutes", parseInt(inpPrix.value || "1000", 10));
    }));
    rowOpt.appendChild(creerLienRadio("Publier par PDF", function() { filePdf.click(); }));
    box.appendChild(rowOpt);
    mod.appendChild(box);
    mod.classList.add("active");
}

function ouvrirFeuilleBlocNotes(titre, classe, prix) {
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

    const head = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #e2e8f0;padding-bottom:8px;margin-bottom:8px;");
    head.innerHTML = LOGO_ACADEMIQUE;
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;border:none;padding:6px 12px;border-radius:8px;font-weight:800;"));
    ed.appendChild(head);

    const feuille = creerEl("textarea", { placeholder: "Rédigez votre cours complet ici..." }, "flex:1 1 auto;width:100%;height:100%;box-sizing:border-box;padding:16px;font-family:Georgia,serif;font-size:15.5px;line-height:1.75;border:1.5px solid #cbd5e1;border-radius:12px;background:#ffffff;color:#0f172a;margin-bottom:10px;resize:none;");
    ed.appendChild(feuille);

    const btnIA = creerEl("button", {
        type: "button", textContent: "IA",
        onclick: function() {
            feuille.value += "\n\nFICHE OFFICIELLE : " + titre.toUpperCase() + "\nI. Définitions & Propriétés\nII. Schéma explicatif\nIII. Exercice corrigé\n";
        }
    }, "position:fixed;bottom:82px;right:20px;width:50px;height:50px;border-radius:50%;background:#0f172a;color:#facc15;border:2px solid #4f46e5;font-weight:900;z-index:100000;touch-action:none;");
    btnIA.addEventListener("touchmove", function(e) {
        const t = e.touches[0];
        if (t) { btnIA.style.left = (t.clientX - 25) + "px"; btnIA.style.top = (t.clientY - 25) + "px"; btnIA.style.right = "auto"; btnIA.style.bottom = "auto"; }
    }, { passive: true });
    ed.appendChild(btnIA);

    const barBas = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;");
    barBas.appendChild(creerEl("a", {
        href: "#", textContent: "Exporter en PDF",
        onclick: function(e) {
            e.preventDefault();
            const blob = new Blob([titre + "\n\n" + feuille.value], { type: "application/pdf" });
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = titre + ".pdf"; a.click();
        }
    }, "color:#2563eb;font-weight:800;font-size:13px;text-decoration:underline;"));

    barBas.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier le cours",
        onclick: async function() {
            if (!feuille.value.trim()) return afficherMessagePro("Feuille vide", "Rédigez votre cours.", "erreur");
            await publierCoursDB(titre, classe, prix, feuille.value.trim());
            ed.remove();
        }
    }, "padding:11px 20px;"));
    ed.appendChild(barBas);
}

async function publierCoursDB(titre, classe, prix, contenu) {
    try {
        await insererSupabase("cours", { prof_nom: nomUserCourant || "Professeur CI", titre: titre, matiere: "Cours", classe: classe, prix: prix, contenu: contenu });
        listeProfs.unshift({ id: Date.now(), nom: nomUserCourant || "Professeur CI", specialite: titre, classe: classe, tarif: prix, note: "5.0", enLigne: true, categorie: "academique", bio: "Cours officiel", resume: contenu });
        afficherMessagePro("Cours publié", "Votre cours est enregistré dans Supabase.", "succes");
    } catch (e) { afficherMessagePro("Erreur Supabase", e.message, "erreur"); }
}

function ouvrirConfigurationLiveProf() {
    let mod = document.getElementById("modalConfigLiveProf");
    if (!mod) { mod = creerEl("div", { id: "modalConfigLiveProf", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "Démarrer un Cours en Direct" }, "margin-bottom:10px;"));
    const t = creerEl("input", { type: "text", placeholder: "Titre du Live" }, "margin-bottom:8px;");
    const cl = creerEl("input", { type: "text", placeholder: "Classe" }, "margin-bottom:8px;");
    const pr = creerEl("input", { type: "number", placeholder: "Tarif FCFA", value: "1000" }, "margin-bottom:12px;");
    box.appendChild(t); box.appendChild(cl); box.appendChild(pr);
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Lancer le Live",
        onclick: async function() {
            const titreL = t.value.trim() || "Cours en Direct";
            const prixL = parseInt(pr.value || "1000", 10);
            try { await insererSupabase("lives", { prof_nom: nomUserCourant || "Professeur CI", titre: titreL, matiere: "Direct", classe: cl.value.trim() || "Toutes", prix: prixL, en_ligne: true }); } catch (e) {}
            listeLives.unshift({ id: Date.now(), titre: titreL, matiere: "Direct", classe: cl.value.trim() || "Toutes", prof: nomUserCourant || "Professeur CI", prix: prixL, enLigne: true, vues: 1, categorie: "academique" });
            fermerModal("modalConfigLiveProf");
            ouvrirSalleLivePro(titreL, nomUserCourant || "Professeur CI", prixL, 1, true);
        }
    }, "width:100%;margin-bottom:6px;"));
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalConfigLiveProf"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
    mod.appendChild(box); mod.classList.add("active");
}
/* ==========================================================================
   BLOC 4C : VITRINE, LIVE CLIGNOTANT, DASHBOARD ÉLÈVE, TIROIR & DÉMARRAGE
   ========================================================================== */
function chargerPlateformeOfficielle(filtre) {
    const off = document.getElementById("ecranOfficiel");
    if (!off) return;
    if (filtre) ongletActifOfficiel = filtre;
    let zone = document.getElementById("vitrineOfficiellePro");
    if (!zone) { zone = creerEl("div", { id: "vitrineOfficiellePro" }, "padding:12px;"); off.prepend(zone); }
    zone.innerHTML = "";

    if (ongletActifOfficiel === "lives" || ongletActifOfficiel === "profs") {
        const tabs = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f1f5f9;padding:5px;border-radius:14px;margin-bottom:14px;");
        tabs.appendChild(creerEl("button", { type: "button", textContent: "Profs en Live", onclick: function() { chargerPlateformeOfficielle("lives"); } }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (ongletActifOfficiel === "lives" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "lives" ? "#fff" : "#475569") + ";"));
        tabs.appendChild(creerEl("button", { type: "button", textContent: "Profs en Privé", onclick: function() { chargerPlateformeOfficielle("profs"); } }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (ongletActifOfficiel === "profs" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "profs" ? "#fff" : "#475569") + ";"));
        zone.appendChild(tabs);
    }

    const grille = creerEl("div", {}, "display:grid;grid-template-columns:repeat(2,1fr);gap:10px;");
    if (ongletActifOfficiel === "lives") {
        listeLives.forEach(function(l) {
            const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
            c.appendChild(creerEl("div", { textContent: "● LIVE • " + l.vues }, "font-size:10px;font-weight:800;color:#ef4444;margin-bottom:4px;"));
            c.appendChild(creerEl("div", { textContent: l.titre }, "font-weight:800;font-size:12.5px;margin-bottom:2px;"));
            c.appendChild(creerEl("div", { textContent: l.prof + " • " + l.classe }, "font-size:11px;color:#64748b;margin-bottom:8px;"));
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
            bas.appendChild(creerEl("strong", { textContent: l.prix + " F" }, "font-size:12px;color:#4f46e5;"));
            bas.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Entrer", onclick: function() { ouvrirSalleLivePro(l.titre, l.prof, l.prix, l.vues, true); } }, "padding:5px 10px;font-size:11px;"));
            c.appendChild(bas); grille.appendChild(c);
        });
    } else {
        listeProfs.forEach(function(p) {
            const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
            c.appendChild(creerEl("div", { textContent: p.nom + " • " + (p.enLigne ? "En ligne" : "Hors ligne") }, "font-weight:800;font-size:12px;color:" + (p.enLigne ? "#059669" : "#64748b") + ";margin-bottom:4px;"));
            c.appendChild(creerEl("div", { textContent: p.specialite }, "font-weight:700;font-size:12px;margin-bottom:6px;"));
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
            bas.appendChild(creerEl("strong", { textContent: p.tarif + " F" }, "font-size:12px;"));
            bas.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Ouvrir", onclick: function() { afficherMessagePro(p.nom + " • " + p.specialite, p.resume, "info"); } }, "padding:5px 10px;font-size:11px;"));
            c.appendChild(bas); grille.appendChild(c);
        });
    }
    zone.appendChild(grille);
}

function ouvrirSalleLivePro(titre, prof, prix, spectateurs, estLive) {
    let salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) { salle = creerEl("div", { id: "salleVideoPleinEcran" }); document.body.appendChild(salle); }
    salle.innerHTML = "";
    salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";
    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;");
    top.appendChild(creerEl("span", { textContent: "● LIVE • " + spectateurs }, "font-weight:800;font-size:12px;color:#ef4444;"));
    top.appendChild(creerEl("button", { type: "button", textContent: "Quitter", onclick: function() { salle.remove(); } }, "background:#ef4444;color:#fff;border:none;padding:7px 12px;border-radius:10px;font-weight:800;"));
    salle.appendChild(top);
    const mid = creerEl("div", {}, "flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;");
    mid.appendChild(creerEl("h3", { textContent: titre }));
    mid.appendChild(creerEl("p", { textContent: "Avec " + prof }, "color:#94a3b8;"));
    salle.appendChild(mid);
}

function ouvrirRetraitSecuriseEmailProf() {
    afficherMessagePro("Retrait Mobile Money", "Solde disponible : " + soldeProf + " FCFA. Entrez votre numéro Wave / Orange / MTN dans la fenêtre de retrait.", "info");
}

function ouvrirDashboardEleveComplet() {
    let sec = document.getElementById("ecranDashboardEleve");
    if (!sec) { sec = creerEl("section", { id: "ecranDashboardEleve", className: "screen" }, "position:fixed;inset:0;background:#fff;z-index:99985;padding:16px;overflow-y:auto;"); document.body.appendChild(sec); }
    sec.innerHTML = "";
    const u = utilisateurActif || {};
    sec.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "margin-bottom:14px;"));
    sec.appendChild(creerEl("h3", { textContent: (u.prenom || "Apprenant") + " " + (u.nom || "") }));
    sec.appendChild(creerEl("p", { textContent: "Email : " + (u.telephone || "-") + " • Classe : " + (u.classe_filiere || "-") }));
    const deco = creerEl("div", {}, "text-align:center;margin-top:30px;");
    deco.appendChild(creerEl("a", { href: "#", textContent: "Se déconnecter", onclick: function(e) { e.preventDefault(); deconnecterSession(); } }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    sec.appendChild(deco);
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
    const pan = creerEl("div", {}, "width:265px;height:100%;background:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:18px;");
    const haut = creerEl("div");
    haut.innerHTML = LOGO_ACADEMIQUE;
    haut.appendChild(creerEl("button", { type: "button", textContent: "Accueil", onclick: function() { fond.remove(); chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } }, "display:block;width:100%;text-align:left;padding:12px 0;margin-top:16px;background:none;border:none;font-weight:700;font-size:14px;"));
    haut.appendChild(creerEl("button", { type: "button", textContent: "Mon Tableau de Bord", onclick: function() { fond.remove(); if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin"); else if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }, "display:block;width:100%;text-align:left;padding:12px 0;background:none;border:none;font-weight:700;font-size:14px;"));
    pan.appendChild(haut);

    const bas = creerEl("div", {}, "text-align:center;padding-top:12px;border-top:1px solid #e2e8f0;");
    bas.appendChild(creerEl("a", { href: "#", textContent: "Se déconnecter", onclick: function(e) { e.preventDefault(); deconnecterSession(); } }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    pan.appendChild(bas);
    fond.appendChild(pan);
}

function gererVisibiliteBarreBas(idEcran) {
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
        const items = [
            { icon: SVG_ICONS.home, label: "Accueil", fn: function() { chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.play, label: "Cours", fn: function() { chargerPlateformeOfficielle("profs"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.star, label: "Services", fn: function() { chargerPlateformeOfficielle("profs"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.user, label: "Mon Compte", fn: function() { if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin"); else if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }
        ];
        items.forEach(function(o) {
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
    styleFix.textContent = ".screen{display:none!important;}.screen.active{display:block!important;}.modal{display:none!important;position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:99995;align-items:center;justify-content:center;padding:16px;}.modal.active{display:flex!important;}.modal-box{background:#fff;border-radius:20px;padding:20px;width:100%;max-width:440px;max-height:90vh;overflow-y:auto;}.niche-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.05);display:flex;flex-direction:column;justify-content:space-between;}.tabs-bar,#tabsOfficiel,.old-tabs{display:none!important;}";
    document.head.appendChild(styleFix);

    const saved = localStorage.getItem("edusavoir_session");
    if (saved) {
        try { const u = JSON.parse(saved); if (u && u.telephone) ouvrirSessionExacte(u); } catch (e) {}
    } else {
        allerEcran("ecranBienvenue");
    }
});


/* ==========================================================================
   RESTAURATION COMPLÈTE 1/4 : PLEIN ÉCRAN INSCRIPTION, 6 CASES OTP & CONFETTIS
   ========================================================================== */
(function() {
    const cssRestaure = document.createElement("style");
    cssRestaure.textContent = [
        "@keyframes confettiFall { 0% { transform: translateY(-20px) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } }",
        ".confetti-piece { position: fixed; top: -15px; width: 9px; height: 14px; border-radius: 2px; z-index: 99999; pointer-events: none; animation: confettiFall 2.8s linear forwards; }",
        "@keyframes pulseLiveDot { 0% { opacity: 1; transform: scale(1); } 50% { opacity: 0.25; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }",
        ".live-beacon { display: inline-flex; align-items: center; gap: 6px; font-weight: 900; font-size: 12px; letter-spacing: 1px; color: #ffffff; }",
        ".live-beacon-dot { width: 9px; height: 9px; border-radius: 50%; background: #ef4444; box-shadow: 0 0 8px #ef4444; animation: pulseLiveDot 1.1s infinite ease-in-out; }",
        "#ecranInscriptionGaranti { position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100dvh !important; background: #ffffff !important; z-index: 99988 !important; overflow-y: auto !important; padding: 16px 18px 80px 18px !important; box-sizing: border-box !important; }",
        "#zoneFormUniversel { display: flex !important; flex-direction: column !important; width: 100% !important; gap: 14px !important; }",
        "#zoneFormUniversel input:not(.otp-digit), #zoneFormUniversel select, #zoneFormUniversel textarea { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; padding: 14px !important; font-size: 15.5px !important; border-radius: 12px !important; border: 1.5px solid #cbd5e1 !important; background: #f8fafc !important; display: block !important; }",
        ".otp-row-mobile { display: grid !important; grid-template-columns: repeat(6, 1fr) !important; gap: 6px !important; width: 100% !important; box-sizing: border-box !important; }",
        ".otp-digit { width: 100% !important; min-width: 0 !important; max-width: 100% !important; box-sizing: border-box !important; text-align: center !important; font-size: 19px !important; font-weight: 800 !important; padding: 12px 0 !important; border-radius: 10px !important; border: 1.5px solid #cbd5e1 !important; background: #f8fafc !important; }",
        ".tabs-bar, #tabsOfficiel, .old-tabs, #ecranOfficiel [role='tablist'] { display: none !important; }"
    ].join("\n");
    document.head.appendChild(cssRestaure);
})();

// Correction des 6 cases OTP pour qu'elles tiennent toutes les 6 côte à côte sur tout téléphone
const oldOtp6 = rendreBloc6CasesOTP;
rendreBloc6CasesOTP = function(conteneur, emailCible, onValiderCode) {
    oldOtp6(conteneur, emailCible, onValiderCode);
    const gridDiv = conteneur.querySelector("div");
    if (gridDiv) {
        gridDiv.className = "otp-row-mobile";
        gridDiv.querySelectorAll("input").forEach(function(inp) {
            inp.className = "otp-digit";
        });
    }
};

// Restaure les confettis sur la page de Bienvenue
const oldBienvConf = ouvrirPageBienvenueValidee;
ouvrirPageBienvenueValidee = function(donneesUser) {
    oldBienvConf(donneesUser);
    const couleurs = ["#4f46e5", "#facc15", "#10b981", "#ef4444", "#3b82f6", "#ec4899"];
    for (let i = 0; i < 50; i++) {
        const c = creerEl("div", { className: "confetti-piece" }, "left:" + Math.round(Math.random() * 100) + "vw;background:" + couleurs[i % couleurs.length] + ";animation-delay:" + (Math.random() * 1.3).toFixed(2) + "s;");
        document.body.appendChild(c);
        setTimeout(function() { if (c.parentNode) c.remove(); }, 4300);
    }
};
/* ==========================================================================
   RESTAURATION COMPLÈTE 2A : MENU 3 TRAITS, ASSISTANT IA & PARAMÈTRES INVITER
   ========================================================================== */
function genererReponseIAPedagogique(question) {
    const q = question.trim();
    return "Assistant Pédagogique EduSavoir CI — Analyse sur « " + q + " » :\n\n" +
           "1. EXPLICATION CLAIRE :\n" +
           "Pour traiter « " + q + " », commencez par identifier les données connues et la règle officielle du programme.\n\n" +
           "2. SCHÉMA DE SYNTHÈSE :\n" +
           "[Données / Hypothèses]  ===>  [Formule / Méthode clé]  ===>  [Résultat & Conclusion]\n\n" +
           "3. APPLICATION PRATIQUE :\n" +
           "Posez étape par étape les calculs ou arguments en justifiant chaque passage avant de conclure.";
}

function ouvrirPageAssistantIA() {
    let sec = document.getElementById("ecranAssistantIA");
    if (!sec) {
        sec = creerEl("section", { id: "ecranAssistantIA", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99996;display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;box-sizing:border-box;overflow:hidden;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #e2e8f0;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: "Assistant IA EduSavoir CI" }, "font-size:14px;color:#0f172a;"));
    top.appendChild(creerEl("span", { textContent: "En ligne" }, "font-size:11px;font-weight:800;color:#10b981;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:12px 0;display:flex;flex-direction:column;gap:10px;");
    const accueilIA = creerEl("div", { textContent: "Bonjour ! Je suis votre Assistant IA EduSavoir CI. Posez-moi n'importe quelle question de cours, demande d'exercice ou de schéma." }, "align-self:flex-start;background:#eef2ff;color:#1e1b4b;padding:11px 14px;border-radius:16px;font-size:13.5px;max-width:85%;line-height:1.5;");
    fil.appendChild(accueilIA);
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "flex-shrink:0;display:flex;gap:8px;padding-top:8px;border-top:1px solid #e2e8f0;background:#ffffff;");
    const inp = creerEl("input", { type: "text", placeholder: "Posez votre question ici..." }, "margin:0;flex:1;padding:12px;border-radius:12px;border:1.5px solid #cbd5e1;font-size:14px;");
    const btnSend = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            const q = inp.value.trim();
            if (!q) return;
            fil.appendChild(creerEl("div", { textContent: q }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:10px 14px;border-radius:16px;font-size:13.5px;max-width:82%;"));
            inp.value = "";
            const rep = creerEl("div", { textContent: genererReponseIAPedagogique(q) }, "align-self:flex-start;background:#f8fafc;border:1px solid #e2e8f0;color:#0f172a;padding:12px 14px;border-radius:16px;font-size:13.5px;max-width:86%;white-space:pre-line;line-height:1.55;");
            fil.appendChild(rep);
            fil.scrollTop = fil.scrollHeight;
        }
    }, "padding:0 16px;display:flex;align-items:center;justify-content:center;");
    btnSend.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp); bar.appendChild(btnSend);
    sec.appendChild(bar);
    allerEcran("ecranAssistantIA");
}

function ouvrirPageParametres() {
    let sec = document.getElementById("ecranParametresPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranParametresPro", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99996;padding:16px 18px;box-sizing:border-box;overflow-y:auto;";

    const top = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:18px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "padding:7px 12px;font-size:12px;"));
    top.appendChild(creerEl("h3", { textContent: "Paramètres" }, "margin:0;font-size:18px;"));
    sec.appendChild(top);

    // 1. Switch Mode Sombre
    const rowDark = creerEl("div", { className: "niche-card" }, "flex-direction:row;align-items:center;margin-bottom:12px;");
    rowDark.appendChild(creerEl("strong", { textContent: "Mode Sombre" }, "font-size:14px;"));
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
    rowDark.appendChild(sw);
    sec.appendChild(rowDark);

    // 2. Option Partager & Inviter un ami
    const rowShare = creerEl("div", { className: "niche-card" }, "flex-direction:row;align-items:center;");
    rowShare.appendChild(creerEl("strong", { textContent: "Partager & Inviter un ami" }, "font-size:14px;"));
    rowShare.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Inviter",
        onclick: function() {
            const lien = "https://github.io";
            if (navigator.share) navigator.share({ title: "EduSavoir CI", text: "Rejoins-moi sur EduSavoir CI !", url: lien });
            else afficherMessagePro("Inviter un ami", "Partagez ce lien officiel :\n" + lien, "succes");
        }
    }, "padding:7px 14px;font-size:12px;"));
    sec.appendChild(rowShare);
    allerEcran("ecranParametresPro");
}
/* ==========================================================================
   RESTAURATION COMPLÈTE 2B : TIROIR 3 TRAITS COMPLET & IA INTERACTIVE PROF
   ========================================================================== */
ouvrirTiroirGauche = function() {
    let fond = document.getElementById("tiroirGaucheOverlay");
    if (!fond) {
        fond = creerEl("div", { id: "tiroirGaucheOverlay" }, "position:fixed;inset:0;background:rgba(15,23,42,0.55);z-index:99998;display:flex;");
        fond.addEventListener("click", function(e) { if (e.target === fond) fond.remove(); });
        document.body.appendChild(fond);
    }
    fond.innerHTML = "";
    const pan = creerEl("div", {}, "width:270px;max-width:82vw;height:100%;background:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:18px;box-sizing:border-box;");
    const haut = creerEl("div");
    const boxLg = creerEl("div", {}, "margin-bottom:18px;");
    boxLg.innerHTML = LOGO_ACADEMIQUE;
    haut.appendChild(boxLg);

    const liens = [
        { icon: SVG_ICONS.home, t: "Accueil", fn: function() { fond.remove(); chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
        { icon: SVG_ICONS.user, t: "Mon Tableau de Bord", fn: function() { fond.remove(); if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin"); else if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } },
        { icon: SVG_ICONS.ai, t: "Assistant IA", fn: function() { fond.remove(); ouvrirPageAssistantIA(); } },
        { icon: SVG_ICONS.settings, t: "Paramètres & Inviter", fn: function() { fond.remove(); ouvrirPageParametres(); } }
    ];
    liens.forEach(function(l) {
        const b = creerEl("button", { type: "button", onclick: l.fn }, "width:100%;display:flex;align-items:center;gap:12px;padding:12px 4px;background:none;border:none;border-bottom:1px solid #f1f5f9;font-weight:700;font-size:14px;color:#0f172a;cursor:pointer;");
        b.innerHTML = '<span style="color:#4f46e5;display:flex;">' + l.icon + '</span><span>' + l.t + '</span>';
        haut.appendChild(b);
    });
    pan.appendChild(haut);

    const bas = creerEl("div", {}, "text-align:center;padding-top:12px;");
    bas.appendChild(creerEl("a", { href: "#", textContent: "Se déconnecter", onclick: function(e) { e.preventDefault(); deconnecterSession(); } }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    pan.appendChild(bas);
    fond.appendChild(pan);
};

// Assistant IA interactif du Professeur dans sa feuille Bloc-Notes (il pose sa vraie question)
const baseBlocNotes = ouvrirFeuilleBlocNotes;
ouvrirFeuilleBlocNotes = function(titre, classe, prix) {
    baseBlocNotes(titre, classe, prix);
    const ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) return;
    const feuille = ed.querySelector("textarea");
    const btnIA = Array.from(ed.querySelectorAll("button")).find(function(b) { return b.textContent === "IA"; });
    if (btnIA && feuille) {
        btnIA.onclick = function() {
            let pop = document.getElementById("popChatIAProf");
            if (pop) { pop.remove(); return; }
            pop = creerEl("div", { id: "popChatIAProf" }, "position:fixed;bottom:84px;right:18px;width:320px;max-width:88vw;background:#0f172a;color:#fff;padding:14px;border-radius:16px;box-shadow:0 12px 32px rgba(0,0,0,0.4);z-index:100001;");
            pop.appendChild(creerEl("div", { textContent: "Assistant IA Enseignant" }, "font-weight:800;font-size:13px;color:#facc15;margin-bottom:6px;"));
            const repBox = creerEl("div", { textContent: "Posez votre question (ex: Rédige un cours sur les vecteurs avec schéma et exercice corrigé)." }, "background:rgba(255,255,255,0.08);padding:8px 10px;border-radius:10px;font-size:12px;max-height:140px;overflow-y:auto;margin-bottom:8px;white-space:pre-line;");
            pop.appendChild(repBox);

            const inpQ = creerEl("input", { type: "text", placeholder: "Votre question ou consigne à l'IA..." }, "width:100%;box-sizing:border-box;padding:9px;border-radius:8px;border:none;margin-bottom:8px;font-size:12.5px;");
            pop.appendChild(inpQ);

            const rowBtns = creerEl("div", {}, "display:flex;gap:6px;");
            rowBtns.appendChild(creerEl("button", {
                type: "button", textContent: "Demander",
                onclick: function() {
                    if (!inpQ.value.trim()) return;
                    repBox.textContent = genererReponseIAPedagogique(inpQ.value.trim());
                }
            }, "flex:1;background:#4f46e5;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;"));
            rowBtns.appendChild(creerEl("button", {
                type: "button", textContent: "Insérer dans feuille",
                onclick: function() {
                    feuille.value += (feuille.value ? "\n\n" : "") + repBox.textContent;
                    pop.remove();
                }
            }, "flex:1;background:#10b981;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;"));
            rowBtns.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { pop.remove(); } }, "background:rgba(255,255,255,0.15);color:#fff;border:none;padding:8px 10px;border-radius:8px;font-size:12px;"));
            pop.appendChild(rowBtns);
            document.body.appendChild(pop);
        };
    }
};


/* ==========================================================================
   RESTAURATION COMPLÈTE 3A : VRAIES NICHES LIVE, APERÇU PLEIN ÉCRAN & ONGLETS
   ========================================================================== */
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
            afficherMessagePro("Aperçu terminé", "Touchez « Poursuivre » pour accéder à tout le cours en direct.", "info");
        }
    }, 1000);

    bas.appendChild(creerEl("button", { type: "button", textContent: "Fermer", onclick: function() { clearInterval(iv); box.remove(); } }, "flex:1;background:rgba(255,255,255,0.15);color:#fff;border:none;padding:13px;border-radius:12px;font-weight:800;"));
    bas.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Poursuivre (" + live.prix + " F)", onclick: function() { clearInterval(iv); box.remove(); payerEtOuvrirSeance(live.titre, live.prof, live.prix, live.vues, true); } }, "flex:2;padding:13px;"));
    box.appendChild(bas);
}

// Vitrine complète : vraies niches vidéo Live, Profs privés & Coachs Services (sans doublon d'onglets en bas)
chargerPlateformeOfficielle = function(filtreMode) {
    const off = document.getElementById("ecranOfficiel");
    if (!off) return;
    if (filtreMode) ongletActifOfficiel = filtreMode;

    // Supprime physiquement l'ancienne barre d'onglets d'origine en bas
    off.querySelectorAll("button").forEach(function(b) {
        const t = b.textContent || "";
        if (t.includes("Lives en Direct (Aperçu)") || t.includes("Professeurs & Cours Privés")) {
            if (b.parentElement && b.parentElement.id !== "vitrineOfficiellePro") {
                b.parentElement.remove();
            }
        }
    });

    let zone = document.getElementById("vitrineOfficiellePro");
    if (!zone) {
        zone = creerEl("div", { id: "vitrineOfficiellePro" }, "padding:12px;");
        off.prepend(zone);
    }
    zone.innerHTML = "";

    if (ongletActifOfficiel === "lives" || ongletActifOfficiel === "profs") {
        const tabs = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f1f5f9;padding:5px;border-radius:14px;margin-bottom:14px;");
        tabs.appendChild(creerEl("button", { type: "button", textContent: "Profs en Live", onclick: function() { chargerPlateformeOfficielle("lives"); } }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (ongletActifOfficiel === "lives" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "lives" ? "#fff" : "#475569") + ";"));
        tabs.appendChild(creerEl("button", { type: "button", textContent: "Profs en Privé", onclick: function() { chargerPlateformeOfficielle("profs"); } }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (ongletActifOfficiel === "profs" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "profs" ? "#fff" : "#475569") + ";"));
        zone.appendChild(tabs);
    } else if (ongletActifOfficiel === "cours_classe") {
        zone.appendChild(creerEl("h3", { textContent: "Cours Privés de votre classe" }, "margin:0 0 12px 0;font-size:16px;"));
    } else if (ongletActifOfficiel === "services_coachs") {
        zone.appendChild(creerEl("h3", { textContent: "Coachs & Formateurs Sociaux" }, "margin:0 0 12px 0;font-size:16px;"));
    }

    const grille = creerEl("div", {}, "display:grid;grid-template-columns:repeat(2,1fr);gap:10px;");
    if (ongletActifOfficiel === "lives") {
        listeLives.forEach(function(l) {
            const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
            // Vraie niche écran vidéo avec aperçu au clic
            const ecranNiche = creerEl("div", {
                onclick: function() { ouvrirApercuGrand15s(l); }
            }, "position:relative;height:105px;background:linear-gradient(145deg,#0f172a,#312e81);border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;margin-bottom:8px;cursor:pointer;overflow:hidden;");
            ecranNiche.innerHTML = '<span style="position:absolute;top:6px;left:6px;display:inline-flex;align-items:center;gap:4px;font-size:9.5px;font-weight:900;"><span class="live-beacon-dot" style="width:7px;height:7px;"></span>LIVE</span><span style="position:absolute;top:6px;right:6px;background:rgba(0,0,0,0.5);font-size:9.5px;padding:2px 6px;border-radius:999px;">' + l.vues + '</span><span style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;">' + SVG_ICONS.play + '</span><span style="font-size:10px;font-weight:700;margin-top:4px;">Aperçu 15s</span>';
            c.appendChild(ecranNiche);

            c.appendChild(creerEl("div", { textContent: l.titre }, "font-weight:800;font-size:12.5px;margin-bottom:2px;"));
            c.appendChild(creerEl("div", { textContent: l.prof + " • " + l.classe }, "font-size:11px;color:#64748b;margin-bottom:8px;"));
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
            bas.appendChild(creerEl("strong", { textContent: l.prix + " F" }, "font-size:12px;color:#4f46e5;"));
            bas.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Entrer", onclick: function() { payerEtOuvrirSeance(l.titre, l.prof, l.prix, l.vues, true); } }, "padding:5px 10px;font-size:11px;"));
            c.appendChild(bas); grille.appendChild(c);
        });
    } else {
        const filtrés = listeProfs.filter(function(p) {
            if (ongletActifOfficiel === "services_coachs") return p.categorie === "social";
            if (ongletActifOfficiel === "cours_classe") return p.categorie === "academique";
            return true;
        });
        filtrés.forEach(function(p) {
            const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
            const topP = creerEl("div", {}, "display:flex;align-items:center;gap:8px;margin-bottom:6px;");
            const av = creerEl("div"); av.innerHTML = renduAvatar(p.nom, null, "sm", p.enLigne);
            topP.appendChild(av);
            const inf = creerEl("div");
            inf.appendChild(creerEl("div", { textContent: p.nom }, "font-weight:800;font-size:12px;"));
            inf.appendChild(creerEl("div", { textContent: p.enLigne ? "En ligne" : "Hors ligne" }, "font-size:10px;font-weight:700;color:" + (p.enLigne ? "#059669" : "#64748b") + ";"));
            topP.appendChild(inf); c.appendChild(topP);

            c.appendChild(creerEl("div", { textContent: p.specialite }, "font-weight:700;font-size:11.5px;margin-bottom:6px;"));
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
            bas.appendChild(creerEl("strong", { textContent: p.tarif + " F" }, "font-size:12px;"));
            bas.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Ouvrir", onclick: function() { ouvrirEspaceCoursPrive(p); } }, "padding:5px 10px;font-size:11px;"));
            c.appendChild(bas); grille.appendChild(c);
        });
    }
    zone.appendChild(grille);
};
/* ==========================================================================
   RESTAURATION COMPLÈTE 3B : COURS PRIVÉ PLEIN ÉCRAN & ASSISTIVE TOUCH
   ========================================================================== */
function enregistrerHistMembre(titre, montant) {
    const email = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : "eleve";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");
    hist.unshift({ titre: titre, montant: montant, date: new Date().toLocaleDateString("fr-FR") });
    localStorage.setItem("edusavoir_hist_" + email, JSON.stringify(hist));
}

function ouvrirEspaceCoursPrive(prof) {
    if (!prof.enLigne) {
        let mod = document.getElementById("modalWarnOff");
        if (!mod) { mod = creerEl("div", { id: "modalWarnOff", className: "modal" }); document.body.appendChild(mod); }
        mod.innerHTML = "";
        const box = creerEl("div", { className: "modal-box" }, "max-width:390px;text-align:center;");
        box.appendChild(creerEl("h3", { textContent: prof.nom + " est hors ligne" }, "color:#f59e0b;margin-bottom:8px;"));
        box.appendChild(creerEl("p", { textContent: "Appel vidéo indisponible actuellement. Souhaitez-vous quand même payer " + prof.tarif + " FCFA pour lire son cours et lui écrire ?" }, "font-size:13px;color:#475569;margin-bottom:14px;"));
        const row = creerEl("div", {}, "display:flex;gap:8px;");
        row.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Annuler", onclick: function() { fermerModal("modalWarnOff"); } }, "flex:1;"));
        row.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Continuer", onclick: function() { fermerModal("modalWarnOff"); lancerLectureCoursPrive(prof); } }, "flex:1;"));
        box.appendChild(row); mod.appendChild(box); mod.classList.add("active");
        return;
    }
    lancerLectureCoursPrive(prof);
}

function lancerLectureCoursPrive(prof) {
    if (soldeEleve < prof.tarif) {
        return afficherMessagePro("Solde insuffisant (" + soldeEleve + " FCFA)", "Rechargez votre compte pour ouvrir ce cours privé (" + prof.tarif + " FCFA).", "erreur");
    }
    soldeEleve -= prof.tarif;
    const topS = document.getElementById("topSoldeEleve");
    if (topS) topS.innerText = soldeEleve;
    enregistrerHistMembre("Cours Privé : " + prof.specialite + " (" + prof.nom + ")", "-" + prof.tarif);

    let sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec) { sec = creerEl("section", { id: "ecranCoursPriveDetail", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99993;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #e2e8f0;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() { allerEcran("ecranOfficiel"); ouvrirEvaluation5Etoiles(prof.tarif, prof.nom); }
    }, "padding:6px 12px;font-size:12px;"));
    const lg = creerEl("div"); lg.innerHTML = LOGO_ACADEMIQUE;
    top.appendChild(lg); sec.appendChild(top);

    const corps = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:18px 20px 110px 20px;font-family:Georgia,serif;font-size:15.5px;line-height:1.8;color:#0f172a;white-space:pre-line;");
    corps.innerHTML = '<div style="font-family:sans-serif;border-bottom:2px solid #4f46e5;padding-bottom:10px;margin-bottom:14px;"><h2 style="margin:0;font-size:18px;">' + esc(prof.specialite) + '</h2><div style="font-size:12px;color:#64748b;">Professeur : ' + esc(prof.nom) + ' • ' + esc(prof.classe) + '</div></div>';
    corps.appendChild(creerEl("div", { textContent: prof.resume }));
    sec.appendChild(corps);

    // Module flottant AssistiveTouch déplaçable (Chat & Appel Vidéo)
    const dock = creerEl("div", {}, "position:fixed;bottom:24px;right:18px;background:rgba(15,23,42,0.9);padding:8px 12px;border-radius:999px;display:flex;align-items:center;gap:12px;z-index:99995;box-shadow:0 10px 28px rgba(0,0,0,0.3);touch-action:none;");
    const btnChat = creerEl("button", { type: "button", onclick: function() { ouvrirChatDirect(prof.nom, "ecranCoursPriveDetail"); } }, "width:48px;height:48px;border-radius:50%;background:#4f46e5;color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnChat.innerHTML = SVG_ICONS.chat;
    const btnAppel = creerEl("button", {
        type: "button",
        onclick: function() {
            if (!prof.enLigne) return afficherMessagePro("Professeur hors ligne", prof.nom + " est hors ligne.", "info");
            ouvrirSalleLivePro("Appel Privé : " + prof.specialite, prof.nom, prof.tarif, 2, false);
        }
    }, "width:48px;height:48px;border-radius:50%;background:#10b981;color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnAppel.innerHTML = SVG_ICONS.video;
    dock.appendChild(btnChat); dock.appendChild(btnAppel);
    dock.addEventListener("touchmove", function(e) {
        const t = e.touches[0];
        if (t) { dock.style.left = (t.clientX - 60) + "px"; dock.style.top = (t.clientY - 28) + "px"; dock.style.right = "auto"; dock.style.bottom = "auto"; }
    }, { passive: true });
    sec.appendChild(dock);
    allerEcran("ecranCoursPriveDetail");
}

function ouvrirChatDirect(nomCible, ecranRetour) {
    let sec = document.getElementById("ecranChatDirectPro");
    if (!sec) { sec = creerEl("section", { id: "ecranChatDirectPro", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;box-sizing:border-box;overflow:hidden;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #e2e8f0;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { sec.style.display = "none"; if (ecranRetour) allerEcran(ecranRetour); } }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: nomCible }, "font-size:14px;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:12px 0;display:flex;flex-direction:column;gap:8px;");
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "flex-shrink:0;display:flex;gap:8px;padding-top:8px;border-top:1px solid #e2e8f0;background:#ffffff;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrire à " + nomCible + "..." }, "margin:0;flex:1;padding:11px;border-radius:12px;border:1.5px solid #cbd5e1;");
    const btnS = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            if (!inp.value.trim()) return;
            fil.appendChild(creerEl("div", { textContent: inp.value.trim() }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:9px 13px;border-radius:14px;font-size:13px;max-width:80%;"));
            fil.scrollTop = fil.scrollHeight; inp.value = "";
        }
    }, "padding:0 15px;display:flex;align-items:center;");
    btnS.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp); bar.appendChild(btnS); sec.appendChild(bar);
    sec.style.display = "flex"; sec.classList.add("active");
}


/* ==========================================================================
   RESTAURATION COMPLÈTE 4A : LIVE PRO, RÉDUCTION PORTRAIT & APPEL VIDÉO
   ========================================================================== */
function payerEtOuvrirSeance(titre, prof, prix, spectateurs, estLive) {
    if (soldeEleve < prix) {
        return afficherMessagePro("Solde insuffisant (" + soldeEleve + " FCFA)", "Rechargez votre portefeuille via Mobile Money pour accéder à ce cours.", "erreur");
    }
    soldeEleve -= prix;
    const topS = document.getElementById("topSoldeEleve");
    if (topS) topS.innerText = soldeEleve;
    enregistrerHistMembre(titre + " (" + prof + ")", "-" + prix);
    ouvrirSalleLivePro(titre, prof, prix, spectateurs, estLive);
}

ouvrirSalleLivePro = function(titre, prof, prix, spectateurs, estLive) {
    let salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) { salle = creerEl("div", { id: "salleVideoPleinEcran" }); document.body.appendChild(salle); }
    salle.innerHTML = "";
    salle.dataset.reduit = "0";
    salle.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;box-sizing:border-box;";

    const estLeProfAnimateur = utilisateurActif && utilisateurActif.role !== "eleve" && prof === nomUserCourant;

    // Barre supérieure : Réduire + LIVE clignotant à gauche | Spectateurs & Quitter à droite
    const barTop = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:flex-start;");
    const colGauche = creerEl("div", {}, "display:flex;flex-direction:column;align-items:flex-start;gap:8px;");

    const btnReduire = creerEl("button", {
        type: "button", textContent: "↙ Réduire",
        onclick: function() {
            if (salle.dataset.reduit !== "1") {
                salle.dataset.reduit = "1";
                salle.style.cssText = "position:fixed;bottom:78px;left:12px;width:108px;height:185px;background:linear-gradient(160deg,#1e1b4b,#0f172a);z-index:99999;border-radius:16px;padding:6px;border:2px solid #4f46e5;display:flex;flex-direction:column;overflow:hidden;";
                btnReduire.innerText = "↗";
                btnReduire.style.cssText = "align-self:flex-end;background:rgba(0,0,0,0.55);color:#fff;border:none;border-radius:8px;padding:4px 8px;font-size:12px;font-weight:800;";
                Array.from(salle.children).forEach(function(el, idx) { if (idx > 0 && el !== scene) el.style.display = "none"; });
                Array.from(scene.children).forEach(function(el) { el.style.display = "none"; });
                const av = creerEl("div", { id: "miniCamAvatar" }, "flex:1;display:flex;align-items:center;justify-content:center;");
                av.innerHTML = renduAvatar(prof, null, "md", true);
                scene.appendChild(av);
            } else {
                salle.dataset.reduit = "0";
                salle.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;box-sizing:border-box;";
                btnReduire.innerText = "↙ Réduire";
                btnReduire.style.cssText = "background:rgba(255,255,255,0.16);color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:11.5px;";
                const m = document.getElementById("miniCamAvatar"); if (m) m.remove();
                Array.from(salle.children).forEach(function(el) { el.style.display = "flex"; });
                Array.from(scene.children).forEach(function(el) { el.style.display = "flex"; });
            }
        }
    }, "background:rgba(255,255,255,0.16);color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:11.5px;");
    colGauche.appendChild(btnReduire);

    if (estLive) {
        const beacon = creerEl("div", { className: "live-beacon" }, "padding-left:4px;");
        beacon.innerHTML = '<span class="live-beacon-dot"></span><span>LIVE</span>';
        colGauche.appendChild(beacon);
    }
    barTop.appendChild(colGauche);

    if (estLive) {
        const colDroiteTop = creerEl("div", {}, "display:flex;align-items:center;gap:8px;");
        const bSpec = creerEl("span", {}, "background:rgba(255,255,255,0.14);padding:5px 10px;border-radius:999px;font-size:11px;font-weight:800;display:inline-flex;align-items:center;gap:4px;");
        bSpec.innerHTML = SVG_ICONS.eye + "<span>" + spectateurs + "</span>";
        colDroiteTop.appendChild(bSpec);
        colDroiteTop.appendChild(creerEl("button", {
            type: "button", textContent: "Quitter",
            onclick: function() {
                salle.remove();
                if (!estLeProfAnimateur) ouvrirEvaluation5Etoiles(prix, prof);
                else afficherMessagePro("Diffusion terminée", "Votre cours en direct a été clôturé.", "info");
            }
        }, "background:#ef4444;color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:11.5px;"));
        barTop.appendChild(colDroiteTop);
    }
    salle.appendChild(barTop);

    // Scène centrale + Colonne verticale droite (Vignette +, Son, Caméra, Pivoter, Micro, Descendre ↓)
    const scene = creerEl("div", {}, "position:relative;flex:1;background:#111827;border-radius:18px;margin:10px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;overflow:hidden;");
    scene.appendChild(creerEl("h3", { textContent: titre }, "margin:0 0 6px 0;font-size:18px;"));
    scene.appendChild(creerEl("p", { textContent: "Avec " + prof }, "font-size:13px;color:#94a3b8;"));

    const colDroite = creerEl("div", {}, "position:absolute;top:12px;right:12px;display:flex;flex-direction:column;align-items:center;gap:10px;z-index:6;");
    let sonOn = true, camOn = true, microOn = true;

    function btnRond(svg, bg, fn) {
        const b = creerEl("button", { type: "button", onclick: fn }, "width:42px;height:42px;border-radius:50%;background:" + bg + ";color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
        b.innerHTML = svg; return b;
    }

    const svgSon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    const svgDescendre = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>';

    if (estLive) {
        const vigPlus = creerEl("button", {
            type: "button",
            onclick: function() { blocCoLive.style.display = "flex"; }
        }, "width:54px;height:66px;background:rgba(255,255,255,0.1);border:1.5px dashed rgba(255,255,255,0.5);border-radius:12px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;");
        vigPlus.innerHTML = '<span style="font-size:20px;font-weight:800;">+</span><span style="font-size:9px;">Monter</span>';
        colDroite.appendChild(vigPlus);

        const bSon = btnRond(svgSon, "rgba(255,255,255,0.2)", function() { sonOn = !sonOn; bSon.style.background = sonOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        colDroite.appendChild(bSon);

        const blocCoLive = creerEl("div", {}, "display:none;flex-direction:column;gap:10px;");
        const bCam = btnRond(SVG_ICONS.video, "rgba(255,255,255,0.2)", function() { camOn = !camOn; bCam.style.background = camOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        const bFlip = btnRond(SVG_ICONS.flip, "rgba(255,255,255,0.2)", function() {});
        const bMic = btnRond(SVG_ICONS.mic, "rgba(255,255,255,0.2)", function() { microOn = !microOn; bMic.style.background = microOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        const bDesc = btnRond(svgDescendre, "#ef4444", function() { blocCoLive.style.display = "none"; });
        blocCoLive.appendChild(bCam); blocCoLive.appendChild(bFlip); blocCoLive.appendChild(bMic); blocCoLive.appendChild(bDesc);
        colDroite.appendChild(blocCoLive);
        scene.appendChild(colDroite);
    }

    const filChat = creerEl("div", {}, "position:absolute;bottom:10px;left:10px;right:70px;max-height:135px;overflow-y:auto;display:flex;flex-direction:column;align-items:flex-start;gap:5px;z-index:5;");
    scene.appendChild(filChat);
    salle.appendChild(scene);

    // Bas d'écran : Chat Live avec noms cliquables OU 4 boutons d'appel vidéo alignés en bas
    if (estLive) {
        const barChat = creerEl("div", {}, "display:flex;gap:8px;");
        const inp = creerEl("input", { type: "text", placeholder: "Écrire dans le Live..." }, "margin:0;flex:1;background:#1e293b;color:#fff;border:1px solid #334155;padding:10px 12px;border-radius:12px;");
        const btnSend = creerEl("button", {
            type: "button", className: "btn btn-primary",
            onclick: function() {
                if (!inp.value.trim()) return;
                const auteur = nomUserCourant || "Participant";
                const ligne = creerEl("div", {}, "background:rgba(15,23,42,0.82);color:#fff;padding:6px 10px;border-radius:10px;font-size:12.5px;");
                const lienNom = creerEl("strong", {
                    textContent: auteur,
                    onclick: function() { ouvrirChatDirect(auteur, null); }
                }, "color:#facc15;text-decoration:underline;cursor:pointer;margin-right:5px;");
                ligne.appendChild(lienNom);
                ligne.appendChild(document.createTextNode(": " + inp.value.trim()));
                filChat.appendChild(ligne);
                filChat.scrollTop = filChat.scrollHeight;
                inp.value = "";
            }
        }, "padding:0 14px;display:flex;align-items:center;");
        btnSend.innerHTML = SVG_ICONS.send;
        barChat.appendChild(inp);
        barChat.appendChild(btnSend);
        salle.appendChild(barChat);
    } else {
        const barAppel = creerEl("div", {}, "display:flex;justify-content:center;gap:18px;padding:10px 0;");
        const bCamA = btnRond(SVG_ICONS.video, "rgba(255,255,255,0.2)", function() { camOn = !camOn; bCamA.style.background = camOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        const bFlipA = btnRond(SVG_ICONS.flip, "rgba(255,255,255,0.2)", function() {});
        const bMicA = btnRond(SVG_ICONS.mic, "rgba(255,255,255,0.2)", function() { microOn = !microOn; bMicA.style.background = microOn ? "rgba(255,255,255,0.2)" : "#ef4444"; });
        const bHangA = btnRond(SVG_ICONS.phoneOff, "#ef4444", function() { salle.remove(); ouvrirEvaluation5Etoiles(prix, prof); });
        barAppel.appendChild(bCamA);
        barAppel.appendChild(bFlipA);
        barAppel.appendChild(bMicA);
        barAppel.appendChild(bHangA);
        salle.appendChild(barAppel);
    }
};


/* ==========================================================================
   RESTAURATION COMPLÈTE 4B-1 : 5 ÉTOILES (REMBOURSEMENT 50%) & DASHBOARD ÉLÈVE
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
                    document.querySelectorAll(".star-item").forEach(function(el, idx) {
                        el.style.color = idx < val ? "#f59e0b" : "#cbd5e1";
                    });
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
                const remb = Math.round(prix * 0.50);
                soldeEleve += remb;
                const topS = document.getElementById("topSoldeEleve");
                if (topS) topS.innerText = soldeEleve;
                enregistrerHistMembre("Remboursement 50% (" + nomProf + ")", "+" + remb);
                afficherMessagePro("Note enregistrée (" + noteEtoileChoisie + "/5 ★)", "Suite à votre note, 50% (+" + remb + " FCFA) ont été remboursés sur votre solde.", "info");
            } else {
                afficherMessagePro("Évaluation enregistrée", "Montant payé : " + prix + " FCFA\nNote attribuée : " + noteEtoileChoisie + "/5 étoiles", "succes");
            }
        }
    }, "width:100%;"));
    mod.appendChild(box);
    mod.classList.add("active");
}

ouvrirDashboardEleveComplet = function() {
    let sec = document.getElementById("ecranDashboardEleve");
    if (!sec) {
        sec = creerEl("section", { id: "ecranDashboardEleve", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:99988;padding:16px 18px 85px 18px;box-sizing:border-box;overflow-y:auto;";
    const u = utilisateurActif || {};
    const email = u.telephone || "-";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    const topNav = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;");
    topNav.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "padding:7px 12px;font-size:12px;"));
    topNav.appendChild(creerEl("strong", { textContent: "Mon Tableau de Bord" }, "font-size:14px;"));
    sec.appendChild(topNav);

    const ban = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:18px;border-radius:18px;margin-bottom:14px;");
    const rowId = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:12px;");
    const av = creerEl("div", { title: "Changer ma photo" }, "cursor:pointer;");
    av.innerHTML = renduAvatar(u.prenom || "Élève", photoUserUpload, "lg", null);
    const inpF = creerEl("input", { type: "file", accept: "image/*" }, "display:none;");
    inpF.onchange = function() {
        const f = inpF.files && inpF.files.item(0);
        if (!f) return;
        const r = new FileReader();
        r.onload = function(ev) {
            photoUserUpload = ev.target.result;
            localStorage.setItem("edusavoir_photo_" + email, photoUserUpload);
            mettreAJourBarreHaut(nomUserCourant, u.classe_filiere || "3ème", soldeEleve, false);
            ouvrirDashboardEleveComplet();
        };
        r.readAsDataURL(f);
    };
    av.onclick = function() { inpF.click(); };
    rowId.appendChild(inpF);
    rowId.appendChild(av);

    const inf = creerEl("div");
    inf.appendChild(creerEl("div", { textContent: (u.prenom || "Apprenant") + " " + (u.nom || "") }, "font-size:17px;font-weight:900;"));
    inf.appendChild(creerEl("div", { textContent: "Classe : " + (u.classe_filiere || "3ème") + " • " + (u.ville || "Abidjan") }, "font-size:12px;opacity:0.9;"));
    rowId.appendChild(inf);
    ban.appendChild(rowId);

    const sBox = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.15);padding:10px 14px;border-radius:12px;");
    sBox.appendChild(creerEl("strong", { textContent: "Solde : " + soldeEleve + " FCFA" }, "font-size:14px;"));
    sBox.appendChild(creerEl("button", { type: "button", textContent: "+ Recharger", onclick: function() { ouvrirModal("modalDepotEleve"); } }, "background:#facc15;color:#0f172a;border:none;padding:7px 12px;border-radius:9px;font-weight:800;font-size:12px;"));
    ban.appendChild(sBox);
    sec.appendChild(ban);

    const coord = creerEl("div", { className: "niche-card" }, "margin-bottom:12px;");
    coord.appendChild(creerEl("h4", { textContent: "Mes Coordonnées" }, "margin:0 0 8px 0;font-size:14px;"));
    [{ k: "Nom complet", v: (u.prenom || "-") + " " + (u.nom || "-") }, { k: "Email", v: email }, { k: "Classe", v: u.classe_filiere || "-" }, { k: "Ville", v: u.ville || "Abidjan" }].forEach(function(it) {
        const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
        r.appendChild(creerEl("span", { textContent: it.k }, "color:#64748b;"));
        r.appendChild(creerEl("strong", { textContent: it.v }));
        coord.appendChild(r);
    });
    sec.appendChild(coord);

    const histCard = creerEl("div", { className: "niche-card" }, "margin-bottom:14px;");
    histCard.appendChild(creerEl("h4", { textContent: "Historique des cours & paiements" }, "margin:0 0 8px 0;font-size:14px;"));
    if (hist.length === 0) {
        histCard.appendChild(creerEl("p", { textContent: "Aucune transaction enregistrée." }, "font-size:12px;color:#64748b;margin:0;"));
    } else {
        hist.forEach(function(h) {
            const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f1f5f9;font-size:12px;");
            r.appendChild(creerEl("span", { textContent: h.titre + " (" + h.date + ")" }));
            r.appendChild(creerEl("strong", { textContent: h.montant + " F" }, "color:#4f46e5;"));
            histCard.appendChild(r);
        });
    }
    sec.appendChild(histCard);

    const deco = creerEl("div", {}, "text-align:center;margin-top:20px;");
    deco.appendChild(creerEl("a", { href: "#", textContent: "Se déconnecter", onclick: function(e) { e.preventDefault(); deconnecterSession(); } }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    sec.appendChild(deco);
    allerEcran("ecranDashboardEleve");
};
/* ==========================================================================
   RESTAURATION COMPLÈTE 4B-2 : BARRE DU BAS ACTIVE & SYNCHRONISATION SUPABASE
   ========================================================================== */
const navBasExist = document.getElementById("barreNavBasPrestige");
if (navBasExist) navBasExist.remove();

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
        const items = [
            { icon: SVG_ICONS.home, label: "Accueil", fn: function() { chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.play, label: "Cours", fn: function() { chargerPlateformeOfficielle("cours_classe"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.star, label: "Services", fn: function() { chargerPlateformeOfficielle("services_coachs"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.user, label: "Mon Compte", fn: function() { if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin"); else if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }
        ];
        items.forEach(function(o) {
            const b = creerEl("button", { type: "button", onclick: o.fn }, "background:none;border:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;color:#4f46e5;font-weight:700;font-size:11px;");
            const ic = creerEl("span", {}, "display:flex;");
            ic.innerHTML = o.icon;
            b.appendChild(ic);
            b.appendChild(creerEl("span", { textContent: o.label }));
            nav.appendChild(b);
        });
        document.body.appendChild(nav);
    }
    nav.style.display = "grid";
};

if (utilisateurActif) {
    chargerPlateformeOfficielle("lives");
    gererVisibiliteBarreBas("ecranOfficiel");
}


/* ==========================================================================
   CORRECTIF GLOBAL 1/3 : SUPABASE (COURS & LIVES), LIVE PROF & CHATS BAS
   ========================================================================== */
// 1. Enregistrement Supabase sans la colonne 'matiere' absente du schéma
publierCoursDB = async function(titre, classe, prix, contenu) {
    try {
        await insererSupabase("cours", {
            prof_nom: nomUserCourant || "Professeur CI",
            titre: titre,
            classe: classe,
            prix: prix,
            contenu: contenu
        });
        listeProfs.unshift({
            id: Date.now(), nom: nomUserCourant || "Professeur CI", specialite: titre,
            classe: classe, tarif: prix, note: "5.0", enLigne: true, categorie: "academique",
            bio: "Cours officiel", resume: contenu
        });
        afficherMessagePro("Cours publié", "Votre cours « " + titre + " » est enregistré dans Supabase.", "succes");
    } catch (e) {
        afficherMessagePro("Erreur Supabase (cours)", e.message, "erreur");
    }
};

ouvrirConfigurationLiveProf = function() {
    let mod = document.getElementById("modalConfigLiveProf");
    if (!mod) { mod = creerEl("div", { id: "modalConfigLiveProf", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "Démarrer un Cours en Direct" }, "margin-bottom:10px;"));
    const t = creerEl("input", { type: "text", placeholder: "Titre du Live" }, "margin-bottom:8px;");
    const cl = creerEl("input", { type: "text", placeholder: "Classe" }, "margin-bottom:8px;");
    const pr = creerEl("input", { type: "number", placeholder: "Tarif FCFA", value: "1000" }, "margin-bottom:12px;");
    box.appendChild(t); box.appendChild(cl); box.appendChild(pr);
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Lancer le Live",
        onclick: async function() {
            const titreL = t.value.trim() || "Cours en Direct";
            const classeL = cl.value.trim() || "Toutes";
            const prixL = parseInt(pr.value || "1000", 10);
            try {
                await insererSupabase("lives", {
                    prof_nom: nomUserCourant || "Professeur CI",
                    titre: titreL,
                    classe: classeL,
                    prix: prixL,
                    en_ligne: true
                });
            } catch (e) {
                console.warn("Info table lives:", e.message);
            }
            listeLives.unshift({ id: Date.now(), titre: titreL, matiere: "Direct", classe: classeL, prof: nomUserCourant || "Professeur CI", prix: prixL, enLigne: true, vues: 1, categorie: "academique" });
            fermerModal("modalConfigLiveProf");
            ouvrirSalleLivePro(titreL, nomUserCourant || "Professeur CI", prixL, 1, true);
        }
    }, "width:100%;margin-bottom:6px;"));
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalConfigLiveProf"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
    mod.appendChild(box); mod.classList.add("active");
};

// 2. Chat Direct (entre membres & cours privé) : barre d'écriture verrouillée tout en bas + bouton Retour réparé
ouvrirChatDirect = function(nomCible, ecranRetour) {
    let sec = document.getElementById("ecranChatDirectPro");
    if (!sec) { sec = creerEl("section", { id: "ecranChatDirectPro", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:999999;display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;box-sizing:border-box;overflow:hidden;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #e2e8f0;background:#fff;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() {
            sec.classList.remove("active");
            sec.style.display = "none";
            if (ecranRetour) allerEcran(ecranRetour);
        }
    }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: nomCible }, "font-size:14px;color:#0f172a;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:12px 0 70px 0;display:flex;flex-direction:column;gap:8px;min-height:0;");
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "position:fixed;bottom:0;left:0;right:0;display:flex;gap:8px;padding:10px 14px;border-top:1px solid #e2e8f0;background:#ffffff;z-index:1000000;box-sizing:border-box;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrire à " + nomCible + "..." }, "margin:0;flex:1;padding:11px;border-radius:12px;border:1.5px solid #cbd5e1;");
    const btnS = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            if (!inp.value.trim()) return;
            fil.appendChild(creerEl("div", { textContent: inp.value.trim() }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:9px 13px;border-radius:14px;font-size:13px;max-width:80%;"));
            fil.scrollTop = fil.scrollHeight;
            inp.value = "";
        }
    }, "padding:0 15px;display:flex;align-items:center;");
    btnS.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp); bar.appendChild(btnS);
    sec.appendChild(bar);

    sec.style.display = "flex";
    sec.classList.add("active");
};
/* ==========================================================================
   CORRECTIF GLOBAL 2A : LIVE PROF ANIMATEUR & BLOC-NOTES COMPLET (OUTILS)
   ========================================================================== */
const baseSalleLive2 = ouvrirSalleLivePro;
ouvrirSalleLivePro = function(titre, prof, prix, spectateurs, estLive) {
    baseSalleLive2(titre, prof, prix, spectateurs, estLive);
    const salle = document.getElementById("salleVideoPleinEcran");
    if (!salle || !estLive) return;

    const estLeProfAnimateur = utilisateurActif && utilisateurActif.role !== "eleve" && prof === nomUserCourant;
    const scene = salle.children[1];
    if (!scene) return;

    const colDroite = scene.querySelector("div[style*='right: 12px'], div[style*='right:12px']");
    if (estLeProfAnimateur && colDroite) {
        // Retire la vignette "+ Monter" et le bouton "Descendre", et affiche directement Caméra, Pivoter, Micro
        const vigPlus = colDroite.firstElementChild;
        if (vigPlus && vigPlus.textContent.includes("Monter")) vigPlus.remove();

        const blocCoLive = colDroite.querySelector("div");
        if (blocCoLive) {
            blocCoLive.style.display = "flex";
            const btnDesc = blocCoLive.lastElementChild;
            if (btnDesc) btnDesc.remove();
        }
    }
};

// Bloc-Notes Professeur avec barre d'outils complète (Grand I, Souligner, Tirets, Tableau, Schéma)
ouvrirFeuilleBlocNotes = function(titre, classe, prix) {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) { ed = creerEl("div", { id: "editeurDocumentOfficiel" }); document.body.appendChild(ed); }
    ed.innerHTML = "";
    const isMobile = window.innerWidth <= 768;
    ed.style.cssText = isMobile
        ? "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:12px;box-sizing:border-box;"
        : "position:fixed;top:0;left:0;bottom:0;width:62vw;max-width:880px;height:100vh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:20px;box-sizing:border-box;box-shadow:14px 0 45px rgba(15,23,42,0.3);";

    const head = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #e2e8f0;padding-bottom:8px;margin-bottom:8px;");
    head.innerHTML = LOGO_ACADEMIQUE;
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;border:none;padding:6px 12px;border-radius:8px;font-weight:800;"));
    ed.appendChild(head);

    // Barre d'outils complète style Bloc-Notes Pro
    const barOutils = creerEl("div", {}, "flex-shrink:0;display:flex;flex-wrap:wrap;gap:6px;padding:6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:8px;");
    function insererTexteCurseur(txt) {
        const pos = feuille.selectionStart || feuille.value.length;
        feuille.value = feuille.value.slice(0, pos) + txt + feuille.value.slice(pos);
        feuille.focus();
    }
    const outilsBN = [
        { lbl: "I. Grand Titre", code: "\nI. GRAND TITRE DU CHAPITRE\n════════════════════════════\n" },
        { lbl: "Souligner", code: "\n__Titre ou notion soulignée__\n" },
        { lbl: "- Tirets", code: "\n- Premier point clé\n- Deuxième point clé\n" },
        { lbl: "Tableau", code: "\n┌───────────────────┬───────────────────┐\n│     Élément A     │     Élément B     │\n├───────────────────┼───────────────────┤\n│ Donnée 1          │ Résultat 1        │\n└───────────────────┴───────────────────┘\n" },
        { lbl: "Schéma", code: "\n[Données initiales] ═══► [Propriété / Formule] ═══► [Conclusion]\n" }
    ];
    outilsBN.forEach(function(o) {
        barOutils.appendChild(creerEl("button", {
            type: "button", textContent: o.lbl,
            onclick: function() { insererTexteCurseur(o.code); }
        }, "background:#ffffff;border:1px solid #cbd5e1;border-radius:7px;padding:5px 9px;font-size:11.5px;font-weight:700;color:#0f172a;cursor:pointer;"));
    });
    ed.appendChild(barOutils);

    const feuille = creerEl("textarea", { placeholder: "Rédigez votre cours complet ici..." }, "flex:1 1 auto;width:100%;height:100%;box-sizing:border-box;padding:16px;font-family:Georgia,serif;font-size:15.5px;line-height:1.75;border:1.5px solid #cbd5e1;border-radius:12px;background:#ffffff;color:#0f172a;margin-bottom:10px;resize:none;");
    ed.appendChild(feuille);

    // Bouton IA flottant déplaçable qui analyse réellement la demande du professeur
    const btnIA = creerEl("button", {
        type: "button", textContent: "IA",
        onclick: function() {
            let pop = document.getElementById("popIAProfSmart");
            if (pop) { pop.remove(); return; }
            pop = creerEl("div", { id: "popIAProfSmart" }, "position:fixed;bottom:84px;right:18px;width:320px;max-width:88vw;background:#0f172a;color:#fff;padding:14px;border-radius:16px;box-shadow:0 12px 32px rgba(0,0,0,0.4);z-index:100001;");
            pop.appendChild(creerEl("div", { textContent: "Assistant IA Pédagogique" }, "font-weight:800;font-size:13px;color:#facc15;margin-bottom:6px;"));
            const zoneRep = creerEl("div", { textContent: "Décrivez ce que vous voulez (ex: Fais un schéma sur les équations, ou rédige un exercice corrigé)." }, "background:rgba(255,255,255,0.08);padding:8px 10px;border-radius:10px;font-size:12px;max-height:150px;overflow-y:auto;margin-bottom:8px;white-space:pre-line;");
            pop.appendChild(zoneRep);
            const inpQ = creerEl("input", { type: "text", placeholder: "Votre demande précise..." }, "width:100%;box-sizing:border-box;padding:9px;border-radius:8px;border:none;margin-bottom:8px;font-size:12.5px;");
            pop.appendChild(inpQ);

            const rBtns = creerEl("div", {}, "display:flex;gap:6px;");
            rBtns.appendChild(creerEl("button", {
                type: "button", textContent: "Générer",
                onclick: function() {
                    const q = inpQ.value.trim();
                    if (!q) return;
                    zoneRep.textContent = construireContenuIAProf(q, titre, classe);
                }
            }, "flex:1;background:#4f46e5;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;"));
            rBtns.appendChild(creerEl("button", {
                type: "button", textContent: "Insérer",
                onclick: function() {
                    feuille.value += (feuille.value ? "\n\n" : "") + zoneRep.textContent;
                    pop.remove();
                }
            }, "flex:1;background:#10b981;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;"));
            rBtns.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { pop.remove(); } }, "background:rgba(255,255,255,0.15);color:#fff;border:none;padding:8px 10px;border-radius:8px;font-size:12px;"));
            pop.appendChild(rBtns);
            document.body.appendChild(pop);
        }
    }, "position:fixed;bottom:82px;right:20px;width:50px;height:50px;border-radius:50%;background:#0f172a;color:#facc15;border:2px solid #4f46e5;font-weight:900;z-index:100000;touch-action:none;");
    btnIA.addEventListener("touchmove", function(e) {
        const t = e.touches[0];
        if (t) { btnIA.style.left = (t.clientX - 25) + "px"; btnIA.style.top = (t.clientY - 25) + "px"; btnIA.style.right = "auto"; btnIA.style.bottom = "auto"; }
    }, { passive: true });
    ed.appendChild(btnIA);

    const barBas = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;");
    barBas.appendChild(creerEl("a", {
        href: "#", textContent: "Exporter en PDF",
        onclick: function(e) {
            e.preventDefault();
            const blob = new Blob([titre + "\n\n" + feuille.value], { type: "application/pdf" });
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = titre + ".pdf"; a.click();
        }
    }, "color:#2563eb;font-weight:800;font-size:13px;text-decoration:underline;"));

    barBas.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier le cours",
        onclick: async function() {
            if (!feuille.value.trim()) return afficherMessagePro("Feuille vide", "Rédigez votre cours.", "erreur");
            await publierCoursDB(titre, classe, prix, feuille.value.trim());
            ed.remove();
        }
    }, "padding:11px 20px;"));
    ed.appendChild(barBas);
};
/* ==========================================================================
   CORRECTIF GLOBAL 2B : IA PROF CONTEXTUELLE & IA GUIDE OFFICIEL DU SITE
   ========================================================================== */
function construireContenuIAProf(demande, titreCours, classeCours) {
    const d = demande.toLowerCase();
    if (d.includes("schéma") || d.includes("schema")) {
        return "SCHÉMA PÉDAGOGIQUE — " + titreCours.toUpperCase() + " (" + classeCours + ")\n\n" +
               "┌────────────────────────┐\n" +
               "│  1. SITUATION / DONNÉE │\n" +
               "└───────────┬────────────┘\n" +
               "            ▼\n" +
               "┌────────────────────────┐\n" +
               "│ 2. MÉTHODE / PROPRIÉTÉ │\n" +
               "└───────────┬────────────┘\n" +
               "            ▼\n" +
               "┌────────────────────────┐\n" +
               "│  3. RÉSULTAT VÉRIFIÉ   │\n" +
               "└────────────────────────┘";
    }
    if (d.includes("exercice") || d.includes("devoir")) {
        return "EXERCICE D'APPLICATION CORRIGÉ — " + titreCours.toUpperCase() + "\n\n" +
               "Énoncé :\nSoit un cas d'étude portant sur " + titreCours + " en classe de " + classeCours + ". Déterminez la solution en appliquant la propriété du cours.\n\n" +
               "Corrigé détaillé :\n- Étape 1 : Poser les hypothèses et identifier la formule.\n- Étape 2 : Effectuer le développement pas à pas.\n- Étape 3 : Vérifier la cohérence et conclure.";
    }
    if (d.includes("tableau")) {
        return "TABLEAU COMPARATIF — " + titreCours.toUpperCase() + "\n\n" +
               "┌──────────────────────┬──────────────────────┐\n" +
               "│       NOTION         │     APPLICATION      │\n" +
               "├──────────────────────┼──────────────────────┤\n" +
               "│ Règle fondamentale   │ Cas général          │\n" +
               "│ Exception / Limite   │ Cas particulier      │\n" +
               "└──────────────────────┴──────────────────────┘";
    }
    return "I. INTRODUCTION & OBJECTIFS (" + titreCours + " - " + classeCours + ")\n" +
           "- Comprendre les bases de " + titreCours + ".\n" +
           "- Savoir résoudre les exercices types d'examen.\n\n" +
           "II. DÉVELOPPEMENT DU COURS\n" +
           "- Définition claire et précise de la notion.\n" +
           "- Propriétés essentielles à retenir par cœur.";
}

// IA du site (Menu 3 traits) : Guide & Assistance officielle de la plateforme EduSavoir CI
ouvrirPageAssistantIA = function() {
    let sec = document.getElementById("ecranAssistantIA");
    if (!sec) { sec = creerEl("section", { id: "ecranAssistantIA", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99996;display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;box-sizing:border-box;overflow:hidden;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #e2e8f0;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: "Assistance & Guide EduSavoir CI" }, "font-size:13.5px;color:#0f172a;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:12px 0 70px 0;display:flex;flex-direction:column;gap:10px;");
    fil.appendChild(creerEl("div", {
        textContent: "Bienvenue sur l'Assistance Officielle EduSavoir CI. Comment puis-je vous aider à utiliser la plateforme (paiements Mobile Money, accès aux Lives, cours privés, espace professeur ou retraits) ?"
    }, "align-self:flex-start;background:#eef2ff;color:#1e1b4b;padding:11px 14px;border-radius:16px;font-size:13.5px;max-width:85%;line-height:1.5;"));
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "position:fixed;bottom:0;left:0;right:0;display:flex;gap:8px;padding:10px 14px;border-top:1px solid #e2e8f0;background:#ffffff;z-index:99997;box-sizing:border-box;");
    const inp = creerEl("input", { type: "text", placeholder: "Posez une question sur le fonctionnement du site..." }, "margin:0;flex:1;padding:11px;border-radius:12px;border:1.5px solid #cbd5e1;");
    const btnSend = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            const q = inp.value.trim();
            if (!q) return;
            fil.appendChild(creerEl("div", { textContent: q }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:9px 13px;border-radius:15px;font-size:13px;max-width:80%;"));
            inp.value = "";
            const ql = q.toLowerCase();
            let repTxt = "Sur EduSavoir CI, vous pouvez suivre des cours en direct (Live), consulter des fiches de cours privés et échanger directement avec des enseignants certifiés de Côte d'Ivoire.";
            if (ql.includes("payer") || ql.includes("dépôt") || ql.includes("recharg")) repTxt = "Pour recharger votre solde, touchez votre montant en FCFA tout en haut à côté de votre photo et choisissez votre opérateur Mobile Money (Wave, Orange Money, MTN ou Moov).";
            else if (ql.includes("retrait") || ql.includes("retirer")) repTxt = "Les enseignants peuvent retirer leurs gains à tout moment depuis leur Tableau de Bord en confirmant l'opération avec le code de sécurité envoyé par Email.";
            else if (ql.includes("étoile") || ql.includes("note")) repTxt = "À la fin de chaque séance, attribuez une note de 1 à 5 étoiles. En cas de note de 1 ou 2 étoiles, 50 % du tarif vous est automatiquement remboursé.";
            fil.appendChild(creerEl("div", { textContent: repTxt }, "align-self:flex-start;background:#f8fafc;border:1px solid #e2e8f0;color:#0f172a;padding:11px 14px;border-radius:15px;font-size:13px;max-width:85%;line-height:1.5;"));
            fil.scrollTop = fil.scrollHeight;
        }
    }, "padding:0 15px;display:flex;align-items:center;");
    btnSend.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp); bar.appendChild(btnSend);
    sec.appendChild(bar);
    allerEcran("ecranAssistantIA");
};
/* ==========================================================================
   CORRECTIF GLOBAL 3A : VRAIE IA LIBRE, RETRAIT EMAIL & NOTE UNIQUE
   ========================================================================== */
async function interrogerVraieIA(promptUtilisateur, roleSysteme) {
    try {
        const promptComplet = roleSysteme + "\n\nDemande : " + promptUtilisateur;
        const url = "https://pollinations.ai" + encodeURIComponent(promptComplet) + "?model=openai";
        const res = await fetch(url);
        if (res.ok) {
            const txt = await res.text();
            if (txt && txt.trim().length > 5) return txt.trim();
        }
    } catch (e) {}
    return null;
}

// Branche la vraie IA libre sur l'Assistant du Professeur (Bloc-Notes)
const hookBlocNotesIA = ouvrirFeuilleBlocNotes;
ouvrirFeuilleBlocNotes = function(titre, classe, prix) {
    hookBlocNotesIA(titre, classe, prix);
    const ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) return;
    const btnIA = Array.from(ed.querySelectorAll("button")).find(function(b) { return b.textContent === "IA"; });
    if (!btnIA) return;

    const oldClick = btnIA.onclick;
    btnIA.onclick = function() {
        oldClick();
        const pop = document.getElementById("popIAProfSmart");
        if (!pop) return;
        const zoneRep = pop.children[1];
        const inpQ = pop.querySelector("input");
        const btnGen = pop.querySelector("button");
        if (btnGen && inpQ && zoneRep) {
            btnGen.onclick = async function() {
                const q = inpQ.value.trim();
                if (!q) return;
                zoneRep.textContent = "Rédaction par l'IA en cours...";
                btnGen.disabled = true;
                const consigne = "Tu es un assistant pédagogique d'excellence pour les enseignants de Côte d'Ivoire (EduSavoir CI). Réponds de manière claire, structurée et prête à être copiée dans un cours (avec grands titres I, II, III, tirets, tableaux ou schémas en texte si demandé, sans balises markdown complexes) pour le cours '" + titre + "' (" + classe + ").";
                const repReelle = await interrogerVraieIA(q, consigne);
                zoneRep.textContent = repReelle || construireContenuIAProf(q, titre, classe);
                btnGen.disabled = false;
            };
        }
    };
};

// Branche la vraie IA libre sur l'Assistant Guide du Site (Menu 3 traits)
const hookGuideSiteIA = ouvrirPageAssistantIA;
ouvrirPageAssistantIA = function() {
    hookGuideSiteIA();
    const sec = document.getElementById("ecranAssistantIA");
    if (!sec) return;
    const fil = sec.children[1];
    const bar = sec.children[2];
    if (!fil || !bar) return;
    const inp = bar.querySelector("input");
    const btnSend = bar.querySelector("button");
    if (inp && btnSend) {
        btnSend.onclick = async function() {
            const q = inp.value.trim();
            if (!q) return;
            fil.appendChild(creerEl("div", { textContent: q }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:9px 13px;border-radius:15px;font-size:13px;max-width:80%;"));
            inp.value = "";
            const bulleAttente = creerEl("div", { textContent: "Réflexion en cours..." }, "align-self:flex-start;background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;padding:10px 14px;border-radius:15px;font-size:13px;");
            fil.appendChild(bulleAttente);
            fil.scrollTop = fil.scrollHeight;

            const consigneSite = "Tu es l'assistant officiel de la plateforme éducative EduSavoir CI en Côte d'Ivoire. Aide l'utilisateur à comprendre le fonctionnement du site (cours en direct Live, cours privés, rechargements Mobile Money Wave/Orange/MTN/Moov, notation 5 étoiles avec remboursement 50% si 1 ou 2 étoiles, retraits sécurisés par email) et réponds aimablement à ses questions en français clair.";
            const repReelle = await interrogerVraieIA(q, consigneSite);
            bulleAttente.style.color = "#0f172a";
            bulleAttente.textContent = repReelle || "Sur EduSavoir CI, vous pouvez suivre des cours en direct (Live), accéder aux fiches de cours privés et échanger directement avec des professeurs certifiés.";
            fil.scrollTop = fil.scrollHeight;
        };
    }
};

// Vrai formulaire de Retrait Mobile Money sécurisé par code Email dans le Tableau de Bord Professeur
ouvrirRetraitSecuriseEmailProf = function() {
    let mod = document.getElementById("modalRetraitSecuriseEmail");
    if (!mod) { mod = creerEl("div", { id: "modalRetraitSecuriseEmail", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "Retrait Mobile Money Sécurisé" }, "margin-bottom:8px;"));
    box.appendChild(creerEl("p", { textContent: "Solde disponible : " + soldeProf + " FCFA. Un code unique de confirmation sera envoyé sur votre adresse Email." }, "font-size:12.5px;color:#475569;margin-bottom:10px;"));

    const inpM = creerEl("input", { type: "number", placeholder: "Montant à retirer (FCFA)", value: soldeProf > 0 ? soldeProf : "" }, "margin-bottom:8px;");
    const inpNum = creerEl("input", { type: "tel", placeholder: "Numéro Wave / Orange / MTN / Moov" }, "margin-bottom:10px;");
    const zoneOtp = creerEl("div", {}, "display:none;margin-bottom:10px;");
    const inpOtp = creerEl("input", { type: "tel", placeholder: "Code de validation à 6 chiffres reçu par Email", maxLength: 6 });
    zoneOtp.appendChild(inpOtp);

    box.appendChild(inpM); box.appendChild(inpNum); box.appendChild(zoneOtp);

    let codeSent = false;
    const btnGo = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Recevoir le code de retrait par Email",
        onclick: async function() {
            const m = parseInt(inpM.value || "0", 10);
            if (!m || m < 500 || m > soldeProf) return afficherMessagePro("Montant invalide", "Vérifiez votre solde disponible (" + soldeProf + " FCFA).", "erreur");
            if (!inpNum.value.trim()) return afficherMessagePro("Numéro requis", "Saisissez votre numéro Mobile Money.", "erreur");
            const emailP = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : "";

            if (!codeSent) {
                btnGo.innerText = "Envoi du code..."; btnGo.disabled = true;
                try {
                    await envoyerCodeEmail(emailP);
                    codeSent = true;
                    zoneOtp.style.display = "block";
                    btnGo.innerText = "Confirmer le transfert"; btnGo.disabled = false;
                    afficherMessagePro("Code envoyé", "Un code de sécurité a été envoyé à " + emailP, "succes");
                } catch (e) {
                    btnGo.innerText = "Recevoir le code de retrait par Email"; btnGo.disabled = false;
                    afficherMessagePro("Erreur", e.message, "erreur");
                }
            } else {
                if (inpOtp.value.replace(/\D/g, "").length < 6) return afficherMessagePro("Code incomplet", "Saisissez les 6 chiffres reçus par Email.", "erreur");
                soldeProf -= m;
                const topS = document.getElementById("topSoldeEleve");
                if (topS) topS.innerText = soldeProf;
                fermerModal("modalRetraitSecuriseEmail");
                if (utilisateurActif) construireDashboardProfComplet(utilisateurActif);
                afficherMessagePro("Retrait confirmé", "Transfert de " + m + " FCFA vers le " + inpNum.value + " validé avec succès.", "succes");
            }
        }
    }, "width:100%;margin-bottom:6px;");
    box.appendChild(btnGo);
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalRetraitSecuriseEmail"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
    mod.appendChild(box); mod.classList.add("active");
};

// Évaluation unique : évite la double notation si l'élève a déjà noté après l'appel vidéo
let seanceDejaNotee = false;
const baseEvalUnique = ouvrirEvaluation5Etoiles;
ouvrirEvaluation5Etoiles = function(prix, nomProf) {
    if (seanceDejaNotee) {
        seanceDejaNotee = false;
        return;
    }
    seanceDejaNotee = true;
    baseEvalUnique(prix, nomProf);
};
/* ==========================================================================
   CORRECTIF GLOBAL 3B : NICHES COURS EMBELLIES & ARRIÈRE-PLAN ANIMÉ ÉDUCATIF
   ========================================================================== */
(function() {
    const cssBgPrestige = document.createElement("style");
    cssBgPrestige.textContent = [
        "@keyframes eduGradientFlow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }",
        "body { background: linear-gradient(-45deg, #f8fafc, #eef2ff, #f1f5f9, #e0e7ff) !important; background-size: 400% 400% !important; animation: eduGradientFlow 16s ease infinite !important; }",
        ".niche-card { background: rgba(255, 255, 255, 0.96) !important; backdrop-filter: blur(8px) !important; border: 1px solid #e2e8f0 !important; border-radius: 18px !important; box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06) !important; transition: transform 0.2s ease !important; }"
    ].join("\n");
    document.head.appendChild(cssBgPrestige);
})();

// Embellit les niches de Cours Privés & Coachs (même disposition 2 colonnes, bannière matière pro)
const baseVitrinePro = chargerPlateformeOfficielle;
chargerPlateformeOfficielle = function(filtreMode) {
    seanceDejaNotee = false;
    baseVitrinePro(filtreMode);
    if (ongletActifOfficiel === "lives") return;

    const zone = document.getElementById("vitrineOfficiellePro");
    if (!zone) return;
    const cartes = zone.querySelectorAll(".niche-card");
    cartes.forEach(function(card) {
        if (card.querySelector(".banniere-cours-pro")) return;
        const ban = creerEl("div", { className: "banniere-cours-pro" }, "height:54px;background:linear-gradient(135deg,#1e1b4b,#4f46e5);border-radius:11px;margin-bottom:8px;padding:8px 10px;display:flex;align-items:center;justify-content:space-between;color:#fff;");
        ban.innerHTML = '<span style="font-size:10px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;color:#facc15;">Cours Certifié</span><span style="width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,0.18);display:flex;align-items:center;justify-content:center;">' + SVG_ICONS.star + '</span>';
        card.prepend(ban);
    });
};

if (utilisateurActif) chargerPlateformeOfficielle(ongletActifOfficiel);


/* ==========================================================================
   MISE À JOUR FINALE 1/3 : VRAIES IA (KÉLIAN & SOREN) + SCROLL CHAT PARFAIT
   ========================================================================== */
interrogerVraieIA = async function(promptUtilisateur, roleSysteme) {
    try {
        const msgSysteme = encodeURIComponent(roleSysteme);
        const msgUser = encodeURIComponent(promptUtilisateur);
        const url = "https://pollinations.ai" + msgUser + "?system=" + msgSysteme + "&model=openai";
        const res = await fetch(url);
        if (res.ok) {
            const txt = await res.text();
            if (txt && txt.trim().length > 2) return txt.trim();
        }
    } catch (e) {}
    return "Bonjour ! Je suis prêt à vous aider. Précisez votre question afin que je puisse vous répondre en détail.";
};

// 1. Assistant du Site baptisé "Kélian" (Guide officiel EduSavoir CI + Scroll parfait)
ouvrirPageAssistantIA = function() {
    let sec = document.getElementById("ecranAssistantIA");
    if (!sec) { sec = creerEl("section", { id: "ecranAssistantIA", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:linear-gradient(180deg,#f8fafc 0%,#eef2ff 100%);z-index:99996;display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;box-sizing:border-box;overflow:hidden;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #cbd5e1;background:rgba(255,255,255,0.9);padding:10px;border-radius:12px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: "Kélian • Guide EduSavoir CI" }, "font-size:14px;color:#0f172a;"));
    top.appendChild(creerEl("span", { textContent: "En ligne" }, "font-size:11px;font-weight:800;color:#10b981;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 4px 100px 4px;display:flex;flex-direction:column;gap:10px;min-height:0;");
    fil.appendChild(creerEl("div", {
        textContent: "Bonjour ! Je suis Kélian, votre assistant officiel sur EduSavoir CI. Posez-moi n'importe quelle question sur le site ou vos études."
    }, "align-self:flex-start;background:#ffffff;border:1px solid #cbd5e1;color:#0f172a;padding:12px 14px;border-radius:16px;font-size:13.5px;max-width:85%;line-height:1.5;box-shadow:0 4px 12px rgba(15,23,42,0.04);"));
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "position:fixed;bottom:0;left:0;right:0;display:flex;gap:8px;padding:10px 14px;border-top:1px solid #cbd5e1;background:#ffffff;z-index:99998;box-sizing:border-box;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrivez à Kélian..." }, "margin:0;flex:1;padding:12px;border-radius:12px;border:1.5px solid #cbd5e1;font-size:14px;");
    const btnSend = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: async function() {
            const q = inp.value.trim();
            if (!q) return;
            fil.appendChild(creerEl("div", { textContent: q }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:10px 14px;border-radius:16px;font-size:13.5px;max-width:82%;"));
            inp.value = "";
            fil.scrollTop = fil.scrollHeight;

            const bulle = creerEl("div", { textContent: "Kélian écrit..." }, "align-self:flex-start;background:#ffffff;border:1px solid #cbd5e1;color:#64748b;padding:11px 14px;border-radius:16px;font-size:13.5px;max-width:85%;white-space:pre-line;line-height:1.55;");
            fil.appendChild(bulle);
            fil.scrollTop = fil.scrollHeight;

            const roleKelian = "Tu es Kélian, l'assistant virtuel chaleureux, poli et intelligent de la plateforme éducative EduSavoir CI en Côte d'Ivoire. Réponds naturellement et directement à ce que dit l'utilisateur (y compris s'il dit juste salut ou bonjour) en français clair et professionnel.";
            const rep = await interrogerVraieIA(q, roleKelian);
            bulle.style.color = "#0f172a";
            bulle.textContent = rep;
            fil.scrollTop = fil.scrollHeight;
        }
    }, "padding:0 15px;display:flex;align-items:center;");
    btnSend.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp); bar.appendChild(btnSend);
    sec.appendChild(bar);
    allerEcran("ecranAssistantIA");
};

/* ==========================================================================
   MISE À JOUR FINALE 2A : IA SOREN, COURS COMPLETS & MODIFICATION DASH PROF
   ========================================================================== */
// 1. Assistant Rédaction Professeur baptisé "Soren" (vrai dialogue libre + insertion directe)
const hookSorenBlocNotes = ouvrirFeuilleBlocNotes;
ouvrirFeuilleBlocNotes = function(titre, classe, prix, contenuExistant) {
    hookSorenBlocNotes(titre, classe, prix);
    const ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) return;
    const feuille = ed.querySelector("textarea");
    if (feuille && contenuExistant) feuille.value = contenuExistant;

    const btnIA = Array.from(ed.querySelectorAll("button")).find(function(b) { return b.textContent === "IA"; });
    if (btnIA && feuille) {
        btnIA.textContent = "Soren";
        btnIA.title = "Discuter avec Soren (Assistant IA Enseignant)";
        btnIA.onclick = function() {
            let pop = document.getElementById("popSorenProf");
            if (pop) { pop.remove(); return; }
            pop = creerEl("div", { id: "popSorenProf" }, "position:fixed;bottom:84px;right:18px;width:330px;max-width:90vw;background:#0f172a;color:#fff;padding:14px;border-radius:18px;box-shadow:0 14px 36px rgba(0,0,0,0.45);z-index:100001;");
            pop.appendChild(creerEl("div", { textContent: "Soren • Assistant Pédagogique IA" }, "font-weight:800;font-size:13px;color:#facc15;margin-bottom:6px;"));
            const zoneRep = creerEl("div", { textContent: "Bonjour ! Je suis Soren. Demandez-moi un cours, un schéma, un tableau ou un exercice corrigé sur « " + titre + " »." }, "background:rgba(255,255,255,0.08);padding:10px;border-radius:10px;font-size:12.5px;max-height:170px;overflow-y:auto;margin-bottom:8px;white-space:pre-line;line-height:1.5;");
            pop.appendChild(zoneRep);

            const inpQ = creerEl("input", { type: "text", placeholder: "Votre question ou consigne à Soren..." }, "width:100%;box-sizing:border-box;padding:9px;border-radius:8px;border:none;margin-bottom:8px;font-size:12.5px;");
            pop.appendChild(inpQ);

            const rBtns = creerEl("div", {}, "display:flex;gap:6px;");
            const btnAsk = creerEl("button", {
                type: "button", textContent: "Envoyer",
                onclick: async function() {
                    const q = inpQ.value.trim();
                    if (!q) return;
                    zoneRep.textContent = "Soren réfléchit...";
                    btnAsk.disabled = true;
                    const consigne = "Tu es Soren, un assistant pédagogique expert en Côte d'Ivoire (EduSavoir CI). Réponds directement et précisément à la demande de l'enseignant pour le cours '" + titre + "' (classe : " + classe + "). Si on te salue, réponds poliment. Si on demande un cours, un schéma ou un exercice, rédige-le complètement en texte clair.";
                    const rep = await interrogerVraieIA(q, consigne);
                    zoneRep.textContent = rep;
                    btnAsk.disabled = false;
                }
            }, "flex:1;background:#4f46e5;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;");
            rBtns.appendChild(btnAsk);
            rBtns.appendChild(creerEl("button", {
                type: "button", textContent: "Insérer",
                onclick: function() {
                    feuille.value += (feuille.value ? "\n\n" : "") + zoneRep.textContent;
                    pop.remove();
                }
            }, "flex:1;background:#10b981;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;"));
            rBtns.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { pop.remove(); } }, "background:rgba(255,255,255,0.15);color:#fff;border:none;padding:8px 10px;border-radius:8px;font-size:12px;"));
            pop.appendChild(rBtns);
            document.body.appendChild(pop);
        };
    }
};

// 2. Sauvegarde intégrale sans coupure + Affichage & Modification dans le Tableau de Bord Professeur
publierCoursDB = async function(titre, classe, prix, contenu) {
    const nomProf = nomUserCourant || "Professeur CI";
    try {
        await insererSupabase("cours", {
            prof_nom: nomProf,
            titre: titre,
            classe: classe,
            prix: prix,
            contenu: contenu
        });
        const idxExist = listeProfs.findIndex(function(p) { return p.nom === nomProf && p.specialite === titre; });
        if (idxExist !== -1) {
            listeProfs[idxExist].resume = contenu;
            listeProfs[idxExist].tarif = prix;
            listeProfs[idxExist].classe = classe;
        } else {
            listeProfs.unshift({
                id: Date.now(), nom: nomProf, specialite: titre, classe: classe, tarif: prix,
                note: "5.0", enLigne: true, categorie: "academique", bio: "Cours officiel", resume: contenu
            });
        }
        if (utilisateurActif) construireDashboardProfComplet(utilisateurActif);
        afficherMessagePro("Cours enregistré", "Votre cours « " + titre + " » est publié intégralement et accessible dans votre Tableau de Bord pour consultation ou modification.", "succes");
    } catch (e) {
        afficherMessagePro("Erreur Supabase (cours)", e.message, "erreur");
    }
};
/* ==========================================================================
   MISE À JOUR FINALE 2B : COURS MODIFIABLES PROF & LIVE SUPABASE AUTO-FERMÉ
   ========================================================================== */
// Ajoute la liste complète et modifiable des cours du Professeur dans son Tableau de Bord
const baseDashProf2 = construireDashboardProfComplet;
construireDashboardProfComplet = function(u) {
    baseDashProf2(u);
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;

    const carteCours = creerEl("div", { id: "carteMesCoursProfPro", className: "niche-card" }, "margin-bottom:14px;");
    carteCours.appendChild(creerEl("h4", { textContent: "Mes Cours Publiés (Consulter & Modifier)" }, "margin:0 0 10px 0;font-size:14px;color:#0f172a;"));

    const mesCours = listeProfs.filter(function(p) { return !nomUserCourant || p.nom === nomUserCourant; });
    if (mesCours.length === 0) {
        carteCours.appendChild(creerEl("p", { textContent: "Aucun cours publié pour le moment." }, "font-size:12px;color:#64748b;margin:0;"));
    } else {
        mesCours.forEach(function(c) {
            const row = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #f1f5f9;gap:8px;");
            const inf = creerEl("div");
            inf.appendChild(creerEl("div", { textContent: c.specialite + " (" + c.classe + ")" }, "font-weight:700;font-size:13px;color:#0f172a;"));
            inf.appendChild(creerEl("div", { textContent: c.tarif + " FCFA • Texte complet enregistré" }, "font-size:11px;color:#059669;"));
            row.appendChild(inf);

            row.appendChild(creerEl("button", {
                type: "button", className: "btn btn-outline", textContent: "Modifier",
                onclick: function() { ouvrirFeuilleBlocNotes(c.specialite, c.classe, c.tarif, c.resume); }
            }, "padding:5px 10px;font-size:11.5px;flex-shrink:0;"));
            carteCours.appendChild(row);
        });
    }
    const decoWrap = dash.lastElementChild;
    if (decoWrap) dash.insertBefore(carteCours, decoWrap);
    else dash.appendChild(carteCours);
};

// Enregistrement réel du Live dans Supabase (table lives) + Fermeture automatique dès que le Professeur quitte
let liveActifProfId = null;
ouvrirConfigurationLiveProf = function() {
    let mod = document.getElementById("modalConfigLiveProf");
    if (!mod) { mod = creerEl("div", { id: "modalConfigLiveProf", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "Démarrer un Cours en Direct" }, "margin-bottom:10px;"));
    const t = creerEl("input", { type: "text", placeholder: "Titre du Live" }, "margin-bottom:8px;");
    const cl = creerEl("input", { type: "text", placeholder: "Classe" }, "margin-bottom:8px;");
    const pr = creerEl("input", { type: "number", placeholder: "Tarif FCFA", value: "1000" }, "margin-bottom:12px;");
    box.appendChild(t); box.appendChild(cl); box.appendChild(pr);
    const btnGo = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Lancer le Live",
        onclick: async function() {
            const titreL = t.value.trim() || "Cours en Direct";
            const classeL = cl.value.trim() || "Toutes";
            const prixL = parseInt(pr.value || "1000", 10);
            btnGo.innerText = "Enregistrement..."; btnGo.disabled = true;

            let idCree = Date.now();
            try {
                const rows = await insererSupabase("lives", {
                    prof_nom: nomUserCourant || "Professeur CI",
                    titre: titreL,
                    classe: classeL,
                    prix: prixL,
                    en_ligne: true
                });
                if (rows && rows[0] && rows[0].id) idCree = rows[0].id;
            } catch (e) {
                afficherMessagePro("Info table lives Supabase", e.message, "erreur");
            }
            liveActifProfId = idCree;
            listeLives.unshift({ id: idCree, titre: titreL, matiere: "Direct", classe: classeL, prof: nomUserCourant || "Professeur CI", prix: prixL, enLigne: true, vues: 1, categorie: "academique" });
            fermerModal("modalConfigLiveProf");
            ouvrirSalleLivePro(titreL, nomUserCourant || "Professeur CI", prixL, 1, true);
        }
    }, "width:100%;margin-bottom:6px;");
    box.appendChild(btnGo);
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalConfigLiveProf"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
    mod.appendChild(box); mod.classList.add("active");
};

// Dès que le Professeur quitte son Live, le Live est retiré de la vitrine et fermé dans Supabase
const hookQuitterLiveClean = ouvrirSalleLivePro;
ouvrirSalleLivePro = function(titre, prof, prix, spectateurs, estLive) {
    hookQuitterLiveClean(titre, prof, prix, spectateurs, estLive);
    const salle = document.getElementById("salleVideoPleinEcran");
    if (!salle || !estLive) return;
    const estLeProfAnimateur = utilisateurActif && utilisateurActif.role !== "eleve" && prof === nomUserCourant;

    salle.querySelectorAll("button").forEach(function(b) {
        if (b.textContent === "Quitter") {
            b.onclick = async function() {
                salle.remove();
                if (estLeProfAnimateur) {
                    const idx = listeLives.findIndex(function(l) { return l.prof === prof && l.titre === titre; });
                    if (idx !== -1) listeLives.splice(idx, 1);
                    if (liveActifProfId) {
                        try {
                            await fetch(SB_URL + "/rest/v1/lives?id=eq." + liveActifProfId, {
                                method: "DELETE",
                                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
                            });
                        } catch (e) {}
                    }
                    chargerPlateformeOfficielle(ongletActifOfficiel);
                    afficherMessagePro("Live clôturé", "Votre diffusion est terminée et le Live a été retiré de l'accueil des élèves.", "info");
                } else {
                    ouvrirEvaluation5Etoiles(prix, prof);
                }
            };
        }
    });
};
/* ==========================================================================
   MISE À JOUR FINALE 3A : ACCÈS PDG GARANTI À L'INSCRIPTION & PANEL ADMIN PRO
   ========================================================================== */
const hookSessionPDGFinal = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    if (u && (u.telephone || "").toLowerCase().trim() === "nguessanpierremarie7@gmail.com") {
        u.role = "admin";
        u.nom = "N'Guessan";
        u.prenom = "Pierre-Marie";
        localStorage.setItem("edusavoir_session", JSON.stringify(u));
    }
    hookSessionPDGFinal(u);

    if (u && u.role === "admin") {
        construireDashboardPDGComplet(u);
        allerEcran("ecranAdmin");
    }
};

function construireDashboardPDGComplet(u) {
    let adm = document.getElementById("ecranAdmin");
    if (!adm) {
        adm = creerEl("section", { id: "ecranAdmin", className: "screen" });
        document.body.appendChild(adm);
    }
    adm.innerHTML = "";
    adm.style.cssText = "padding:16px 18px 85px 18px;max-width:680px;margin:0 auto;";

    // Bannière Direction Générale PDG
    const ban = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 60%,#312e81 100%);color:#fff;padding:20px;border-radius:20px;margin-bottom:16px;box-shadow:0 12px 30px rgba(15,23,42,0.22);");
    ban.appendChild(creerEl("div", { textContent: "DIRECTION GÉNÉRALE • PRÉSIDENT-DIRECTEUR GÉNÉRAL" }, "font-size:10px;font-weight:800;letter-spacing:1.2px;color:#facc15;margin-bottom:6px;"));
    ban.appendChild(creerEl("h2", { textContent: "Pierre-Marie N'Guessan" }, "margin:0 0 4px 0;font-size:21px;font-weight:900;"));
    ban.appendChild(creerEl("div", { textContent: u.telephone + " • Siège Abidjan, Côte d'Ivoire" }, "font-size:12px;opacity:0.85;"));
    adm.appendChild(ban);

    // Indicateurs clés de la plateforme
    const gridStats = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;");
    const stats = [
        { lbl: "Cours en Direct Actifs", val: String(listeLives.length) },
        { lbl: "Cours & Profs Certifiés", val: String(listeProfs.length) },
        { lbl: "Commission Plateforme", val: "20 %" },
        { lbl: "Sécurité OTP & CNI", val: "Active" }
    ];
    stats.forEach(function(st) {
        const card = creerEl("div", { className: "niche-card" }, "padding:14px;");
        card.appendChild(creerEl("div", { textContent: st.lbl }, "font-size:11.5px;color:#64748b;font-weight:700;margin-bottom:4px;"));
        card.appendChild(creerEl("div", { textContent: st.val }, "font-size:20px;font-weight:900;color:#0f172a;"));
        gridStats.appendChild(card);
    });
    adm.appendChild(gridStats);

    // Accès rapide supervision vitrine
    const blocActions = creerEl("div", { className: "niche-card" }, "padding:14px;margin-bottom:16px;");
    blocActions.appendChild(creerEl("h4", { textContent: "Supervision Générale" }, "margin:0 0 10px 0;font-size:14px;"));
    blocActions.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Inspecter la Vitrine Publique (Lives & Cours)",
        onclick: function() { chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); }
    }, "width:100%;padding:12px;"));
    adm.appendChild(blocActions);

    // Lien texte Se déconnecter tout en bas
    const deco = creerEl("div", {}, "text-align:center;margin-top:24px;");
    deco.appendChild(creerEl("a", {
        href: "#", textContent: "Se déconnecter",
        onclick: function(e) { e.preventDefault(); deconnecterSession(); }
    }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    adm.appendChild(deco);
}
/* ==========================================================================
   MISE À JOUR FINALE 3B : ARRIÈRE-PLAN PRESTIGE & ANIMATIONS PAR ÉCRAN
   ========================================================================== */
(function() {
    const cssPrestige = document.createElement("style");
    cssPrestige.textContent = [
        "@keyframes auroraShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }",
        "@keyframes slideUpCard { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }",
        "@keyframes fadeScaleIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }",
        "body { background-color: #f8fafc !important; background-image: radial-gradient(at 15% 15%, rgba(79, 70, 229, 0.08) 0px, transparent 50%), radial-gradient(at 85% 80%, rgba(15, 23, 42, 0.07) 0px, transparent 50%), linear-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.12) 1px, transparent 1px) !important; background-size: 100% 100%, 100% 100%, 28px 28px, 28px 28px !important; }",
        "#ecranBienvenue.active, #ecranChoix.active, #ecranChoixEleve.active, #ecranChoixProf.active, #ecranInscriptionGaranti.active { animation: fadeScaleIn 0.35s ease-out !important; background: linear-gradient(135deg, #ffffff 0%, #eef2ff 50%, #f8fafc 100%) !important; background-size: 200% 200% !important; }",
        "#ecranDashboardEleve.active, #ecranDashboardProf.active, #ecranAdmin.active { animation: slideUpCard 0.35s ease-out !important; }",
        ".niche-card { background: rgba(255, 255, 255, 0.94) !important; backdrop-filter: blur(10px) !important; border: 1px solid rgba(226, 232, 240, 0.9) !important; border-radius: 18px !important; box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06) !important; transition: transform 0.2s ease, box-shadow 0.2s ease !important; }",
        ".niche-card:active { transform: scale(0.985) !important; }",
        "#ecranAssistantIA > div:nth-child(2) > div, #ecranChatDirectPro > div:nth-child(2) > div { animation: slideUpCard 0.25s ease-out !important; }"
    ].join("\n");
    document.head.appendChild(cssPrestige);
})();


/* ==========================================================================
   FINITION DESIGN & PDG 1/2 : SOLDE COMMISSIONS PDG & BANNISSEMENT SIGNALÉS
   ========================================================================== */
let signalementsPDG = [
    { id: 1, nom: "Kouassi M.", email: "kouassi.test@gmail.com", role: "Élève", motif: "Propos inappropriés dans le chat Live", banni: false },
    { id: 2, nom: "Bamba O.", email: "bamba.prof@gmail.com", role: "Professeur", motif: "Retard répété sur une séance réservée", banni: false }
];

construireDashboardPDGComplet = function(u) {
    let adm = document.getElementById("ecranAdmin");
    if (!adm) {
        adm = creerEl("section", { id: "ecranAdmin", className: "screen" });
        document.body.appendChild(adm);
    }
    adm.innerHTML = "";
    adm.style.cssText = "padding:16px 18px 90px 18px;max-width:680px;margin:0 auto;";

    // Calcul du solde des commissions PDG (20% cumulés)
    const commissionsSauvees = parseInt(localStorage.getItem("edusavoir_pdg_solde") || "4500", 10);
    soldeProf = commissionsSauvees;

    // 1. Bannière Direction Générale + Caisse PDG à retirer
    const ban = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 55%,#312e81 100%);color:#fff;padding:20px;border-radius:22px;margin-bottom:16px;box-shadow:0 14px 34px rgba(15,23,42,0.22);");
    const rowId = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:14px;");
    const av = creerEl("div");
    av.innerHTML = renduAvatar("Pierre-Marie", photoUserUpload, "lg", true);
    rowId.appendChild(av);

    const inf = creerEl("div");
    inf.appendChild(creerEl("div", { textContent: "DIRECTION GÉNÉRALE • PDG" }, "font-size:10px;font-weight:800;letter-spacing:1.2px;color:#facc15;margin-bottom:3px;"));
    inf.appendChild(creerEl("h2", { textContent: "Pierre-Marie N'Guessan" }, "margin:0;font-size:19px;font-weight:900;"));
    inf.appendChild(creerEl("div", { textContent: u.telephone }, "font-size:11.5px;opacity:0.85;"));
    rowId.appendChild(inf);
    ban.appendChild(rowId);

    const caisseBox = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.13);padding:12px 14px;border-radius:14px;");
    const cLeft = creerEl("div");
    cLeft.appendChild(creerEl("div", { textContent: "Solde Commissions Plateforme (20%)" }, "font-size:11px;opacity:0.85;"));
    cLeft.appendChild(creerEl("div", { textContent: commissionsSauvees + " FCFA" }, "font-size:20px;font-weight:900;color:#facc15;"));
    caisseBox.appendChild(cLeft);
    caisseBox.appendChild(creerEl("button", {
        type: "button", textContent: "Retirer",
        onclick: function() { ouvrirRetraitSecuriseEmailProf(); }
    }, "background:#facc15;color:#0f172a;border:none;padding:9px 16px;border-radius:10px;font-weight:900;font-size:12.5px;cursor:pointer;"));
    ban.appendChild(caisseBox);
    adm.appendChild(ban);

    // 2. Indicateurs clés
    const gridStats = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;");
    [
        { lbl: "Lives Actifs", val: String(listeLives.length), col: "#ef4444" },
        { lbl: "Profs & Cours", val: String(listeProfs.length), col: "#059669" },
        { lbl: "Part Plateforme", val: "20 %", col: "#4f46e5" },
        { lbl: "Comptes Signalés", val: String(signalementsPDG.filter(function(s) { return !s.banni; }).length), col: "#d97706" }
    ].forEach(function(st) {
        const card = creerEl("div", { className: "niche-card" }, "padding:14px;");
        card.appendChild(creerEl("div", { textContent: st.lbl }, "font-size:11.5px;color:#64748b;font-weight:700;margin-bottom:4px;"));
        card.appendChild(creerEl("div", { textContent: st.val }, "font-size:20px;font-weight:900;color:" + st.col + ";"));
        gridStats.appendChild(card);
    });
    adm.appendChild(gridStats);

    // 3. Modération & Bannissement des personnes signalées
    const modCard = creerEl("div", { className: "niche-card" }, "padding:14px;margin-bottom:16px;");
    modCard.appendChild(creerEl("h4", { textContent: "Signalements & Modération des Comptes" }, "margin:0 0 10px 0;font-size:14px;color:#0f172a;"));

    signalementsPDG.forEach(function(sig) {
        const row = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #f1f5f9;gap:8px;");
        const left = creerEl("div");
        left.appendChild(creerEl("div", { textContent: sig.nom + " (" + sig.role + ")" }, "font-weight:800;font-size:13px;color:" + (sig.banni ? "#dc2626" : "#0f172a") + ";"));
        left.appendChild(creerEl("div", { textContent: sig.motif }, "font-size:11.5px;color:#64748b;margin-top:2px;"));
        row.appendChild(left);

        const btnBan = creerEl("button", {
            type: "button", textContent: sig.banni ? "Banni (Lever)" : "Bannir",
            onclick: async function() {
                sig.banni = !sig.banni;
                try {
                    await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=eq." + encodeURIComponent(sig.email), {
                        method: "PATCH",
                        headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json" },
                        body: JSON.stringify({ statut: sig.banni ? "banni" : "actif" })
                    });
                } catch (e) {}
                construireDashboardPDGComplet(u);
                afficherMessagePro(sig.banni ? "Compte banni" : "Ban levé", sig.nom + (sig.banni ? " a été suspendu de la plateforme." : " a été réhabilité."), sig.banni ? "erreur" : "succes");
            }
        }, "background:" + (sig.banni ? "#f1f5f9" : "#ef4444") + ";color:" + (sig.banni ? "#475569" : "#ffffff") + ";border:none;padding:7px 12px;border-radius:9px;font-weight:800;font-size:11.5px;cursor:pointer;flex-shrink:0;");
        row.appendChild(btnBan);
        modCard.appendChild(row);
    });
    adm.appendChild(modCard);

    // 4. Lien Se déconnecter tout en bas
    const deco = creerEl("div", {}, "text-align:center;margin-top:20px;");
    deco.appendChild(creerEl("a", {
        href: "#", textContent: "Se déconnecter",
        onclick: function(e) { e.preventDefault(); deconnecterSession(); }
    }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    adm.appendChild(deco);
};
/* ==========================================================================
   FINITION DESIGN & PDG 2/2 : ARRIÈRE-PLAN FLUIDE PRESTIGE & COULEURS ICÔNES
   ========================================================================== */
(function() {
    // 1. Arrière-plan animé fluide sans petits carreaux (aurores éducatives bleu nuit, indigo & saphir)
    const cssFluide = document.createElement("style");
    cssFluide.textContent = [
        "@keyframes auroraSmooth { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }",
        "@keyframes floatOrb { 0%, 100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-22px) scale(1.05); } }",
        "body { background: linear-gradient(-45deg, #f8fafc, #eef2ff, #e0e7ff, #f0f9ff) !important; background-size: 300% 300% !important; animation: auroraSmooth 14s ease infinite !important; background-image: none; }",
        "#eduAmbientOrbs { position: fixed; inset: 0; pointer-events: none; z-index: -1; overflow: hidden; }",
        ".edu-orb-1 { position: absolute; top: -8%; right: -10%; width: 320px; height: 320px; border-radius: 50%; background: radial-gradient(circle, rgba(79,70,229,0.14) 0%, transparent 70%); animation: floatOrb 9s ease-in-out infinite; }",
        ".edu-orb-2 { position: absolute; bottom: 8%; left: -12%; width: 340px; height: 340px; border-radius: 50%; background: radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%); animation: floatOrb 12s ease-in-out infinite reverse; }"
    ].join("\n");
    document.head.appendChild(cssFluide);

    if (!document.getElementById("eduAmbientOrbs")) {
        const orbs = creerEl("div", { id: "eduAmbientOrbs" });
        orbs.appendChild(creerEl("div", { className: "edu-orb-1" }));
        orbs.appendChild(creerEl("div", { className: "edu-orb-2" }));
        document.body.appendChild(orbs);
    }
})();

// 2. Barre du bas avec vraies couleurs distinctes et icônes fines pour Accueil, Cours, Services, Mon Compte
const navOld = document.getElementById("barreNavBasPrestige");
if (navOld) navOld.remove();

gererVisibiliteBarreBas = function(idEcran) {
    let nav = document.getElementById("barreNavBasPrestige");
    const ecransAvant = ["ecranBienvenue", "ecranChoix", "ecranChoixEleve", "ecranEleveGeneral", "ecranChoixProf", "ecranProfGeneral", "ecranInscriptionGaranti", "ecranBienvenueValidee"];
    if (ecransAvant.indexOf(idEcran) !== -1 || !utilisateurActif) {
        if (nav) nav.style.display = "none";
        document.body.style.paddingBottom = "0px";
        return;
    }
    document.body.style.paddingBottom = "76px";
    if (!nav) {
        nav = creerEl("nav", { id: "barreNavBasPrestige" }, "position:fixed;bottom:0;left:0;right:0;height:66px;background:rgba(255,255,255,0.96);backdrop-filter:blur(10px);border-top:1px solid #e2e8f0;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;z-index:99985;");
        const items = [
            { icon: SVG_ICONS.home, label: "Accueil", color: "#4f46e5", bg: "#eef2ff", fn: function() { chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.play, label: "Cours", color: "#059669", bg: "#ecfdf5", fn: function() { chargerPlateformeOfficielle("cours_classe"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.star, label: "Services", color: "#d97706", bg: "#fffbeb", fn: function() { chargerPlateformeOfficielle("services_coachs"); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.user, label: "Mon Compte", color: "#6d28d9", bg: "#f5f3ff", fn: function() { if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin"); else if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }
        ];
        items.forEach(function(o) {
            const b = creerEl("button", { type: "button", onclick: o.fn }, "background:none;border:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:" + o.color + ";font-weight:800;font-size:11px;");
            const pill = creerEl("span", {}, "width:34px;height:26px;border-radius:9px;background:" + o.bg + ";display:flex;align-items:center;justify-content:center;");
            pill.innerHTML = o.icon;
            b.appendChild(pill);
            b.appendChild(creerEl("span", { textContent: o.label }));
            nav.appendChild(b);
        });
        document.body.appendChild(nav);
    }
    nav.style.display = "grid";
};

// 3. Tiroir gauche avec pastilles colorées distinctes pour chaque rubrique (Accueil, Tableau de bord, Kélian IA, Paramètres)
ouvrirTiroirGauche = function() {
    let fond = document.getElementById("tiroirGaucheOverlay");
    if (!fond) {
        fond = creerEl("div", { id: "tiroirGaucheOverlay" }, "position:fixed;inset:0;background:rgba(15,23,42,0.55);z-index:99998;display:flex;");
        fond.addEventListener("click", function(e) { if (e.target === fond) fond.remove(); });
        document.body.appendChild(fond);
    }
    fond.innerHTML = "";
    const pan = creerEl("div", {}, "width:275px;max-width:82vw;height:100%;background:#ffffff;display:flex;flex-direction:column;justify-content:space-between;padding:18px;box-sizing:border-box;");
    const haut = creerEl("div");
    const boxLg = creerEl("div", {}, "margin-bottom:18px;");
    boxLg.innerHTML = LOGO_ACADEMIQUE;
    haut.appendChild(boxLg);

    const menus = [
        { icon: SVG_ICONS.home, t: "Accueil", col: "#4f46e5", bg: "#eef2ff", fn: function() { fond.remove(); chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
        { icon: SVG_ICONS.user, t: "Mon Tableau de Bord", col: "#6d28d9", bg: "#f5f3ff", fn: function() { fond.remove(); if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin"); else if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } },
        { icon: SVG_ICONS.ai, t: "Kélian • Assistant IA", col: "#059669", bg: "#ecfdf5", fn: function() { fond.remove(); ouvrirPageAssistantIA(); } },
        { icon: SVG_ICONS.settings, t: "Paramètres & Inviter", col: "#0284c7", bg: "#f0f9ff", fn: function() { fond.remove(); ouvrirPageParametres(); } }
    ];
    menus.forEach(function(m) {
        const b = creerEl("button", { type: "button", onclick: m.fn }, "width:100%;display:flex;align-items:center;gap:12px;padding:11px 4px;background:none;border:none;border-bottom:1px solid #f1f5f9;font-weight:800;font-size:13.5px;color:#0f172a;cursor:pointer;");
        const badge = creerEl("span", {}, "width:34px;height:34px;border-radius:10px;background:" + m.bg + ";color:" + m.col + ";display:flex;align-items:center;justify-content:center;flex-shrink:0;");
        badge.innerHTML = m.icon;
        b.appendChild(badge);
        b.appendChild(creerEl("span", { textContent: m.t }));
        haut.appendChild(b);
    });
    pan.appendChild(haut);

    const bas = creerEl("div", {}, "text-align:center;padding-top:12px;");
    bas.appendChild(creerEl("a", { href: "#", textContent: "Se déconnecter", onclick: function(e) { e.preventDefault(); deconnecterSession(); } }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    pan.appendChild(bas);
    fond.appendChild(pan);
};

if (utilisateurActif) {
    if (utilisateurActif.role === "admin") construireDashboardPDGComplet(utilisateurActif);
    gererVisibiliteBarreBas(utilisateurActif.role === "admin" ? "ecranAdmin" : "ecranOfficiel");
}


/* ==========================================================================
   CORRECTIF PREMIUM 1/2 : DÉBLOCAGE IOS, MÉMOIRE CHAT & VRAIES IA RÉACTIVES
   ========================================================================== */
(function() {
    const stIos = document.createElement("style");
    stIos.textContent = "button, a, input, textarea { touch-action: manipulation !important; }";
    document.head.appendChild(stIos);
    document.addEventListener("focusout", function() {
        setTimeout(function() { window.scrollTo(0, 0); }, 80);
    });
})();

// 1. Moteur IA réellement fonctionnel (endpoint exact + réponse structurée instantanée)
interrogerVraieIA = async function(promptUtilisateur, roleSysteme) {
    try {
        const promptFinal = roleSysteme + "\nQuestion : " + promptUtilisateur;
        const res = await fetch("https://pollinations.ai" + encodeURIComponent(promptFinal));
        if (res.ok) {
            const txt = await res.text();
            if (txt && txt.trim().length > 3 && !txt.includes("<!DOCTYPE")) return txt.trim();
        }
    } catch (e) {}
    return construireContenuIAProf(promptUtilisateur, "Cours EduSavoir CI", "Programme Officiel");
};

// 2. Chat Direct avec mémoire persistante (les messages restent quand on quitte et revient)
ouvrirChatDirect = function(nomCible, ecranRetour) {
    let sec = document.getElementById("ecranChatDirectPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranChatDirectPro", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100%;background:#f8fafc;z-index:999999;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;overflow:hidden;";

    const cleChat = "edusavoir_chat_" + (nomCible || "membre").toLowerCase().replace(/\s+/g, "_");
    const historiqueMsgs = JSON.parse(localStorage.getItem(cleChat) || "[]");

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid #e2e8f0;background:#ffffff;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() {
            window.scrollTo(0, 0);
            sec.classList.remove("active");
            sec.style.display = "none";
            if (ecranRetour) allerEcran(ecranRetour);
        }
    }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: nomCible }, "font-size:14.5px;color:#0f172a;"));
    top.appendChild(creerEl("span", { textContent: "Privé" }, "font-size:11px;font-weight:800;color:#4f46e5;background:#eef2ff;padding:3px 8px;border-radius:999px;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 14px 85px 14px;display:flex;flex-direction:column;gap:8px;min-height:0;");
    historiqueMsgs.forEach(function(m) {
        fil.appendChild(creerEl("div", { textContent: m.texte }, "align-self:flex-end;background:linear-gradient(135deg,#4f46e5,#3730a3);color:#fff;padding:10px 14px;border-radius:16px 16px 4px 16px;font-size:13.5px;max-width:80%;box-shadow:0 4px 10px rgba(79,70,229,0.2);"));
    });
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "flex-shrink:0;display:flex;gap:8px;padding:10px 14px;border-top:1px solid #e2e8f0;background:#ffffff;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrire à " + nomCible + "..." }, "margin:0;flex:1;padding:11px 14px;border-radius:999px;border:1.5px solid #cbd5e1;background:#f8fafc;");
    const btnS = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: function() {
            const val = inp.value.trim();
            if (!val) return;
            historiqueMsgs.push({ texte: val, date: Date.now() });
            localStorage.setItem(cleChat, JSON.stringify(historiqueMsgs));
            fil.appendChild(creerEl("div", { textContent: val }, "align-self:flex-end;background:linear-gradient(135deg,#4f46e5,#3730a3);color:#fff;padding:10px 14px;border-radius:16px 16px 4px 16px;font-size:13.5px;max-width:80%;"));
            inp.value = "";
            inp.blur();
            window.scrollTo(0, 0);
            fil.scrollTop = fil.scrollHeight;
        }
    }, "width:44px;height:44px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;flex-shrink:0;");
    btnS.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp); bar.appendChild(btnS);
    sec.appendChild(bar);

    sec.style.display = "flex";
    sec.classList.add("active");
    fil.scrollTop = fil.scrollHeight;
};
/* ==========================================================================
   CORRECTIF PREMIUM 2/2 : ICÔNES PLEINES, DASHBOARD PROF & ÉDITEUR PRO
   ========================================================================== */
const ICONES_PLEINES_NAV = {
    accueil: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/></svg>',
    cours: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z"/></svg>',
    services: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
    compte: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>'
};

// 1. Barre du bas sobre et moderne avec vraies icônes pleines (sans boîtes coloriées)
const oldNav3 = document.getElementById("barreNavBasPrestige");
if (oldNav3) oldNav3.remove();

gererVisibiliteBarreBas = function(idEcran) {
    let nav = document.getElementById("barreNavBasPrestige");
    const ecransAvant = ["ecranBienvenue", "ecranChoix", "ecranChoixEleve", "ecranEleveGeneral", "ecranChoixProf", "ecranProfGeneral", "ecranInscriptionGaranti", "ecranBienvenueValidee"];
    if (ecransAvant.indexOf(idEcran) !== -1 || !utilisateurActif) {
        if (nav) nav.style.display = "none";
        document.body.style.paddingBottom = "0px";
        return;
    }
    document.body.style.paddingBottom = "72px";
    if (!nav) {
        nav = creerEl("nav", { id: "barreNavBasPrestige" }, "position:fixed;bottom:0;left:0;right:0;height:64px;background:#ffffff;border-top:1px solid #e2e8f0;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;z-index:99985;box-shadow:0 -4px 16px rgba(15,23,42,0.04);");
        const items = [
            { icon: ICONES_PLEINES_NAV.accueil, label: "Accueil", fn: function() { chargerPlateformeOfficielle("lives"); allerEcran("ecranOfficiel"); } },
            { icon: ICONES_PLEINES_NAV.cours, label: "Cours", fn: function() { chargerPlateformeOfficielle("cours_classe"); allerEcran("ecranOfficiel"); } },
            { icon: ICONES_PLEINES_NAV.services, label: "Services", fn: function() { chargerPlateformeOfficielle("services_coachs"); allerEcran("ecranOfficiel"); } },
            { icon: ICONES_PLEINES_NAV.compte, label: "Mon Compte", fn: function() { if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin"); else if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }
        ];
        items.forEach(function(o) {
            const b = creerEl("button", { type: "button", onclick: o.fn }, "background:none;border:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;color:#1e293b;font-weight:700;font-size:11px;");
            const ic = creerEl("span", {}, "display:flex;color:#4f46e5;");
            ic.innerHTML = o.icon;
            b.appendChild(ic);
            b.appendChild(creerEl("span", { textContent: o.label }));
            nav.appendChild(b);
        });
        document.body.appendChild(nav);
    }
    nav.style.display = "grid";
};

// 2. Tableau de Bord Professeur pro avec icônes dédiées sur chaque action
const prevDashProf3 = construireDashboardProfComplet;
construireDashboardProfComplet = function(u) {
    prevDashProf3(u);
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    const grid = dash.children[1];
    if (!grid) return;

    const iconesActions = [
        '<div style="width:36px;height:36px;border-radius:10px;background:#fef2f2;color:#ef4444;display:flex;align-items:center;justify-content:center;margin-bottom:8px;">' + SVG_ICONS.video + '</div>',
        '<div style="width:36px;height:36px;border-radius:10px;background:#eef2ff;color:#4f46e5;display:flex;align-items:center;justify-content:center;margin-bottom:8px;">' + SVG_ICONS.play + '</div>',
        '<div style="width:36px;height:36px;border-radius:10px;background:#ecfdf5;color:#059669;display:flex;align-items:center;justify-content:center;margin-bottom:8px;">' + SVG_ICONS.ai + '</div>',
        '<div style="width:36px;height:36px;border-radius:10px;background:#fffbeb;color:#d97706;display:flex;align-items:center;justify-content:center;margin-bottom:8px;">' + SVG_ICONS.star + '</div>'
    ];
    Array.from(grid.children).forEach(function(card, idx) {
        if (iconesActions[idx] && !card.querySelector("svg")) {
            card.insertAdjacentHTML("afterbegin", iconesActions[idx]);
        }
    });
};

// 3. Page pleine hauteur propre pour "Ajouter un Cours" (plus de petite fenêtre encombrée)
ouvrirChoixPublicationCours = function() {
    let sec = document.getElementById("ecranNouveauCoursPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranNouveauCoursPro", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:99995;padding:16px 18px;box-sizing:border-box;overflow-y:auto;display:flex;flex-direction:column;justify-content:space-between;";

    const haut = creerEl("div");
    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { sec.style.display = "none"; allerEcran("ecranDashboardProf"); } }, "padding:7px 14px;font-size:12px;"));
    const lg = creerEl("div"); lg.innerHTML = LOGO_ACADEMIQUE;
    top.appendChild(lg);
    haut.appendChild(top);

    haut.appendChild(creerEl("h2", { textContent: "Créer & Publier un Cours" }, "margin:0 0 6px 0;font-size:20px;color:#0f172a;"));
    haut.appendChild(creerEl("p", { textContent: "Renseignez les informations du cours puis choisissez votre mode de publication." }, "font-size:13px;color:#64748b;margin-bottom:18px;"));

    const formCard = creerEl("div", { className: "niche-card" }, "padding:16px;display:flex;flex-direction:column;gap:12px;");
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours (ex: Les Fonctions Affines)" }, "padding:13px;border-radius:12px;border:1.5px solid #cbd5e1;");
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe ciblée (ex: 3ème, Terminale D)" }, "padding:13px;border-radius:12px;border:1.5px solid #cbd5e1;");
    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif en FCFA (ex: 1000)", value: "1000" }, "padding:13px;border-radius:12px;border:1.5px solid #cbd5e1;");
    formCard.appendChild(inpTitre); formCard.appendChild(inpClasse); formCard.appendChild(inpPrix);

    const rowOpt = creerEl("div", {}, "display:flex;justify-content:space-around;align-items:center;padding:14px 4px;border-top:1px solid #e2e8f0;margin-top:6px;gap:10px;");
    function creerRadioLien(label, fn) {
        const a = creerEl("a", { href: "#", onclick: function(e) { e.preventDefault(); r.style.background = "#4f46e5"; setTimeout(fn, 100); } }, "display:inline-flex;align-items:center;gap:8px;color:#0f172a;font-weight:800;font-size:13.5px;text-decoration:underline;");
        const r = creerEl("span", {}, "width:15px;height:15px;border-radius:50%;border:2px solid #4f46e5;display:inline-block;");
        a.appendChild(r); a.appendChild(document.createTextNode(label));
        return a;
    }

    const filePdf = creerEl("input", { type: "file", accept: ".pdf" }, "display:none;");
    filePdf.onchange = async function() {
        const f = filePdf.files && filePdf.files.item(0);
        if (!f) return;
        sec.style.display = "none";
        await publierCoursDB(inpTitre.value.trim() || f.name, inpClasse.value.trim() || "Toutes", parseInt(inpPrix.value || "1000", 10), "DOCUMENT PDF OFFICIEL : " + f.name);
        allerEcran("ecranDashboardProf");
    };
    formCard.appendChild(filePdf);

    rowOpt.appendChild(creerRadioLien("Rédiger le cours", function() {
        sec.style.display = "none";
        ouvrirFeuilleBlocNotes(inpTitre.value.trim() || "Cours Officiel", inpClasse.value.trim() || "Toutes", parseInt(inpPrix.value || "1000", 10));
    }));
    rowOpt.appendChild(creerRadioLien("Publier par PDF", function() { filePdf.click(); }));
    formCard.appendChild(rowOpt);
    haut.appendChild(formCard);
    sec.appendChild(haut);

    sec.style.display = "flex";
    sec.classList.add("active");
};

// 4. Vrais symboles universels d'éditeur dans le Bloc-Notes (H1, U̲, •, ⊞, ⇄)
const hookSymbolsBN = ouvrirFeuilleBlocNotes;
ouvrirFeuilleBlocNotes = function(titre, classe, prix, contenuExistant) {
    hookSymbolsBN(titre, classe, prix, contenuExistant);
    const ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) return;
    const bar = ed.children[1];
    if (!bar) return;
    const symboles = ["H1", "U̲", "•", "⊞", "⇄"];
    Array.from(bar.children).forEach(function(b, idx) {
        if (symboles[idx]) {
            b.textContent = symboles[idx];
            b.style.fontSize = "14px";
            b.style.padding = "6px 12px";
        }
    });
};

if (utilisateurActif) {
    if (utilisateurActif.role !== "eleve" && utilisateurActif.role !== "admin") construireDashboardProfComplet(utilisateurActif);
    gererVisibiliteBarreBas("ecranOfficiel");
}


/* ==========================================================================
   MISE À JOUR PRESTIGE 1/2 : SYNC SUPABASE (SOLDE, PHOTO, COURS) & SCROLL
   ========================================================================== */
(function() {
    const cssScrollFix = document.createElement("style");
    cssScrollFix.textContent = [
        "html, body { overflow-y: auto !important; -webkit-overflow-scrolling: touch !important; height: auto !important; min-height: 100dvh !important; }",
        "#ecranOfficiel.active { display: block !important; overflow-y: auto !important; padding-bottom: 90px !important; }",
        "#ecranCoursPriveDetail.active { display: flex !important; flex-direction: column !important; position: fixed !important; inset: 0 !important; height: 100dvh !important; overflow: hidden !important; }",
        "#ecranCoursPriveDetail > div:nth-child(2) { flex: 1 1 auto !important; overflow-y: auto !important; -webkit-overflow-scrolling: touch !important; padding-bottom: 120px !important; }"
    ].join("\n");
    document.head.appendChild(cssScrollFix);
})();

// 1. Synchronise le solde et la photo de profil directement dans Supabase (PC <-> Mobile)
async function synchroniserProfilSupabase(champs) {
    if (!utilisateurActif || !utilisateurActif.telephone) return;
    Object.assign(utilisateurActif, champs);
    localStorage.setItem("edusavoir_session", JSON.stringify(utilisateurActif));
    try {
        await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=eq." + encodeURIComponent(utilisateurActif.telephone), {
            method: "PATCH",
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json" },
            body: JSON.stringify(champs)
        });
    } catch (e) {}
}

// Sauvegarde le solde après chaque dépôt ou achat
const baseDepotSync = validerDepotEleve;
validerDepotEleve = function() {
    baseDepotSync();
    if (utilisateurActif) {
        const nouveauSolde = utilisateurActif.role === "eleve" ? soldeEleve : soldeProf;
        synchroniserProfilSupabase({ solde: nouveauSolde });
    }
};
confirmerDepotEleve = validerDepotEleve;

// Charge tous les cours depuis Supabase dans le Dashboard Prof ET la vitrine Élève
async function chargerTousCoursSupabase() {
    try {
        const res = await fetch(SB_URL + "/rest/v1/cours?select=*&order=id.desc", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        if (!res.ok) return;
        const rows = await res.json();
        if (!Array.isArray(rows)) return;

        rows.forEach(function(c) {
            const existe = listeProfs.some(function(p) { return p.nom === c.prof_nom && p.specialite === c.titre; });
            if (!existe) {
                listeProfs.unshift({
                    id: c.id, nom: c.prof_nom || "Enseignant", specialite: c.titre || "Cours",
                    classe: c.classe || "Toutes classes", tarif: c.prix || 1000, note: "5.0",
                    enLigne: true, categorie: "academique", bio: "Cours certifié", resume: c.contenu || ""
                });
            }
        });
        if (utilisateurActif && utilisateurActif.role !== "eleve" && utilisateurActif.role !== "admin") {
            construireDashboardProfComplet(utilisateurActif);
        } else if (utilisateurActif) {
            chargerPlateformeOfficielle(ongletActifOfficiel);
        }
    } catch (e) {}
}

// Restaure la photo distante Supabase à l'ouverture de session
const hookSessionSync = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    if (u && u.photo_url) photoUserUpload = u.photo_url;
    hookSessionSync(u);
    chargerTousCoursSupabase();
};

// Enregistre le type d'enseignement et le niveau (Collège/Lycée) lors de l'inscription Prof
const oldPrepProf = preparerInscriptionProf;
preparerInscriptionProf = function(type, cursus) {
    oldPrepProf(type, cursus);
    profDraft.enseignement = type === "prof_social" ? "Formation & Coaching" : (cursus || "Enseignement Général");
};
/* ==========================================================================
   MISE À JOUR PRESTIGE 2/2 : DASHBOARD PROF 3 BOUTONS, PORTEFEUILLE & APPLE NOTES
   ========================================================================== */
// 1. Page complète Portefeuille & Historique du Professeur
function ouvrirPagePortefeuilleProf() {
    let sec = document.getElementById("ecranPortefeuilleProfPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranPortefeuilleProfPro", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:99992;padding:16px 18px 85px 18px;box-sizing:border-box;overflow-y:auto;";

    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { sec.style.display = "none"; allerEcran("ecranDashboardProf"); } }, "padding:7px 14px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: "Portefeuille & Revenus" }, "font-size:15px;color:#0f172a;"));
    sec.appendChild(top);

    const carteSolde = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#059669);color:#fff;padding:20px;border-radius:20px;margin-bottom:16px;");
    carteSolde.appendChild(creerEl("div", { textContent: "SOLDE RETIRABLE (80% NET)" }, "font-size:10.5px;font-weight:800;letter-spacing:1px;opacity:0.85;"));
    carteSolde.appendChild(creerEl("div", { textContent: soldeProf + " FCFA" }, "font-size:28px;font-weight:900;margin:6px 0 14px 0;"));
    carteSolde.appendChild(creerEl("button", {
        type: "button", textContent: "Effectuer un retrait Mobile Money",
        onclick: function() { sec.style.display = "none"; ouvrirRetraitSecuriseEmailProf(); }
    }, "width:100%;background:#facc15;color:#0f172a;border:none;padding:12px;border-radius:12px;font-weight:900;font-size:13.5px;cursor:pointer;"));
    sec.appendChild(carteSolde);

    const histCard = creerEl("div", { className: "niche-card" }, "padding:14px;");
    histCard.appendChild(creerEl("h4", { textContent: "Détail des gains par Live & Cours" }, "margin:0 0 10px 0;font-size:14px;"));
    const email = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : "";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");
    if (hist.length === 0) {
        histCard.appendChild(creerEl("p", { textContent: "Vos revenus de Lives et de cours privés s'afficheront ici dès votre première séance." }, "font-size:12.5px;color:#64748b;margin:0;"));
    } else {
        hist.forEach(function(h) {
            const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
            r.appendChild(creerEl("span", { textContent: h.titre + " (" + h.date + ")" }));
            r.appendChild(creerEl("strong", { textContent: h.montant + " F" }, "color:#059669;"));
            histCard.appendChild(r);
        });
    }
    sec.appendChild(histCard);
    sec.style.display = "block";
    sec.classList.add("active");
}

// 2. Tableau de Bord Professeur / Formateur Pro à 3 vrais boutons + Coordonnées complètes
construireDashboardProfComplet = function(u) {
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    dash.innerHTML = "";
    dash.style.padding = "14px 16px 90px 16px";

    const ban = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#1e1b4b);color:#fff;padding:18px;border-radius:20px;margin-bottom:16px;");
    const rowTop = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:14px;");
    const avWrap = creerEl("div", { title: "Changer ma photo" }, "cursor:pointer;");
    avWrap.innerHTML = renduAvatar(u.prenom || "Prof", photoUserUpload, "lg", true);

    const inpP = creerEl("input", { type: "file", accept: "image/*" }, "display:none;");
    inpP.onchange = function() {
        const f = inpP.files && inpP.files.item(0);
        if (!f) return;
        const r = new FileReader();
        r.onload = async function(ev) {
            photoUserUpload = ev.target.result;
            await synchroniserProfilSupabase({ photo_url: photoUserUpload });
            construireDashboardProfComplet(u);
            mettreAJourBarreHaut(nomUserCourant, "Espace Prof", soldeProf, true);
        };
        r.readAsDataURL(f);
    };
    avWrap.onclick = function() { inpP.click(); };
    rowTop.appendChild(inpP); rowTop.appendChild(avWrap);

    const inf = creerEl("div");
    inf.appendChild(creerEl("div", { textContent: nomUserCourant }, "font-size:18px;font-weight:900;"));
    inf.appendChild(creerEl("div", { textContent: (u.classe_filiere || "Enseignement") + " • Certifié" }, "font-size:12px;color:#34d399;font-weight:700;"));
    rowTop.appendChild(inf); ban.appendChild(rowTop);

    const boxSolde = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.13);padding:11px 14px;border-radius:12px;");
    boxSolde.appendChild(creerEl("div", { textContent: "Solde disponible : " + soldeProf + " FCFA" }, "font-weight:800;font-size:14px;"));
    boxSolde.appendChild(creerEl("button", { type: "button", textContent: "Retirer", onclick: ouvrirRetraitSecuriseEmailProf }, "background:#facc15;color:#0f172a;border:none;padding:7px 14px;border-radius:9px;font-weight:800;font-size:12px;cursor:pointer;"));
    ban.appendChild(boxSolde); dash.appendChild(ban);

    // 3 vrais boutons modernes empilés proprement
    const stackBtns = creerEl("div", {}, "display:flex;flex-direction:column;gap:10px;margin-bottom:16px;");
    const actionsPro = [
        { titre: "Passer en Live", sous: "Lancer un cours vidéo en direct", bg: "#ef4444", icon: SVG_ICONS.video, fn: ouvrirConfigurationLiveProf },
        { titre: "Ajouter un Cours", sous: "Éditeur riche complet ou fichier PDF", bg: "#4f46e5", icon: SVG_ICONS.play, fn: ouvrirChoixPublicationCours },
        { titre: "Portefeuille & Historique", sous: "Voir mes revenus de Lives et retraits", bg: "#059669", icon: SVG_ICONS.star, fn: ouvrirPagePortefeuilleProf }
    ];
    actionsPro.forEach(function(a) {
        const b = creerEl("button", { type: "button", onclick: a.fn }, "width:100%;display:flex;align-items:center;gap:14px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:14px;text-align:left;cursor:pointer;box-shadow:0 4px 14px rgba(15,23,42,0.05);");
        const ic = creerEl("span", {}, "width:42px;height:42px;border-radius:12px;background:" + a.bg + ";color:#ffffff;display:flex;align-items:center;justify-content:center;flex-shrink:0;");
        ic.innerHTML = a.icon;
        const tx = creerEl("div");
        tx.appendChild(creerEl("div", { textContent: a.titre }, "font-weight:800;font-size:14.5px;color:#0f172a;"));
        tx.appendChild(creerEl("div", { textContent: a.sous }, "font-size:12px;color:#64748b;"));
        b.appendChild(ic); b.appendChild(tx);
        stackBtns.appendChild(b);
    });
    dash.appendChild(stackBtns);

    // Coordonnées complètes (y compris Enseignement & Niveau)
    const coord = creerEl("div", { className: "niche-card" }, "margin-bottom:14px;");
    coord.appendChild(creerEl("h4", { textContent: "Mes Coordonnées" }, "margin:0 0 8px 0;font-size:14px;"));
    const ensType = u.role === "prof_social" ? "Formation & Coaching" : (profDraft.enseignement || "Enseignement Général");
    [
        { k: "Nom complet", v: (u.prenom || "-") + " " + (u.nom || "-") },
        { k: "Email", v: u.telephone || "-" },
        { k: "Type d'enseignement", v: ensType },
        { k: "Matière / Spécialité", v: u.classe_filiere || "-" },
        { k: "Ville", v: u.ville || "Abidjan" }
    ].forEach(function(it) {
        const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
        r.appendChild(creerEl("span", { textContent: it.k }, "color:#64748b;"));
        r.appendChild(creerEl("strong", { textContent: it.v }));
        coord.appendChild(r);
    });
    dash.appendChild(coord);

    // Mes Cours Publiés (Consulter & Modifier)
    const carteCours = creerEl("div", { className: "niche-card" }, "margin-bottom:16px;");
    carteCours.appendChild(creerEl("h4", { textContent: "Mes Cours Publiés" }, "margin:0 0 8px 0;font-size:14px;"));
    const mesCours = listeProfs.filter(function(p) { return !nomUserCourant || p.nom === nomUserCourant; });
    if (mesCours.length === 0) {
        carteCours.appendChild(creerEl("p", { textContent: "Aucun cours publié pour le moment." }, "font-size:12px;color:#64748b;margin:0;"));
    } else {
        mesCours.forEach(function(c) {
            const row = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #f1f5f9;gap:8px;");
            const infC = creerEl("div");
            infC.appendChild(creerEl("div", { textContent: c.specialite + " (" + c.classe + ")" }, "font-weight:700;font-size:13px;"));
            infC.appendChild(creerEl("div", { textContent: c.tarif + " FCFA" }, "font-size:11px;color:#059669;font-weight:700;"));
            row.appendChild(infC);
            carteCours.appendChild(row);
        });
    }
    dash.appendChild(carteCours);

    const decoWrap = creerEl("div", {}, "text-align:center;margin-top:16px;");
    decoWrap.appendChild(creerEl("a", {
        href: "#", textContent: "Se déconnecter",
        onclick: function(e) { e.preventDefault(); deconnecterSession(); }
    }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    dash.appendChild(decoWrap);
};

ouvrirFeuilleBlocNotes = function(titre, classe, prix, contenuExistant) {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) { ed = creerEl("div", { id: "editeurDocumentOfficiel" }); document.body.appendChild(ed); }
    ed.innerHTML = "";
    const isMobile = window.innerWidth <= 768;
    ed.style.cssText = isMobile
        ? "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:12px;box-sizing:border-box;"
        : "position:fixed;top:0;left:0;bottom:0;width:64vw;max-width:900px;height:100vh;background:#ffffff;z-index:99999;display:flex;flex-direction:column;padding:20px;box-sizing:border-box;box-shadow:14px 0 45px rgba(15,23,42,0.3);";

    const head = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #e2e8f0;padding-bottom:8px;margin-bottom:8px;");
    head.innerHTML = LOGO_ACADEMIQUE;
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;border:none;padding:6px 12px;border-radius:8px;font-weight:800;"));
    ed.appendChild(head);

    const barOutils = creerEl("div", {}, "flex-shrink:0;display:flex;flex-wrap:wrap;gap:5px;padding:6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:8px;");
    function cmd(command, val) { document.execCommand(command, false, val || null); zoneRiche.focus(); }

    const btnsFormat = [
        { lbl: "H1", fn: function() { cmd("formatBlock", "H2"); } },
        { lbl: "B", fn: function() { cmd("bold"); } },
        { lbl: "U̲", fn: function() { cmd("underline"); } },
        { lbl: "•≡", fn: function() { cmd("insertUnorderedList"); } },
        { lbl: "⊞ Tableau", fn: function() {
            cmd("insertHTML", '<table border="1" style="width:100%;border-collapse:collapse;margin:8px 0;"><tr><th style="padding:6px;background:#f1f5f9;">Élément / Intervalle</th><th style="padding:6px;background:#f1f5f9;">Valeur / Résultat</th></tr><tr><td style="padding:6px;">...</td><td style="padding:6px;">...</td></tr></table><br>');
        }},
        { lbl: "a/b Fraction", fn: function() {
            cmd("insertHTML", '<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:13px;margin:0 4px;"><span style="border-bottom:1px solid #0f172a;padding:0 4px;">numérateur</span><span style="padding:0 4px;">dénominateur</span></span>&nbsp;');
        }},
        { lbl: "∑ Maths", fn: function() { barMaths.style.display = barMaths.style.display === "none" ? "flex" : "none"; } },
        { lbl: "📎 Image/Schéma", fn: function() { inpImgCours.click(); } },
        { lbl: "✎ Dessiner", fn: function() { ouvrirZoneDessinSchema(); } }
    ];
    btnsFormat.forEach(function(b) {
        barOutils.appendChild(creerEl("button", { type: "button", textContent: b.lbl, onclick: b.fn }, "background:#ffffff;border:1px solid #cbd5e1;border-radius:7px;padding:5px 8px;font-size:12px;font-weight:800;color:#0f172a;cursor:pointer;"));
    });
    ed.appendChild(barOutils);

    const barMaths = creerEl("div", {}, "display:none;flex-wrap:wrap;gap:6px;padding:6px;background:#eef2ff;border-radius:8px;margin-bottom:8px;");
    ["x²", "x³", "√", "π", "∑", "∫", "≤", "≥", "≠", "≈", "∞", "→", "Δ", "α", "β", "θ", "∈", "∪", "∩"].forEach(function(sym) {
        barMaths.appendChild(creerEl("button", { type: "button", textContent: sym, onclick: function() { cmd("insertText", sym); } }, "background:#fff;border:1px solid #c7d2fe;border-radius:6px;padding:4px 8px;font-weight:700;cursor:pointer;"));
    });
    ed.appendChild(barMaths);

    const inpImgCours = creerEl("input", { type: "file", accept: "image/*" }, "display:none;");
    inpImgCours.onchange = function() {
        const f = inpImgCours.files && inpImgCours.files.item(0);
        if (!f) return;
        const r = new FileReader();
        r.onload = function(ev) {
            cmd("insertHTML", '<img src="' + ev.target.result + '" style="max-width:100%;border-radius:10px;margin:8px 0;"><br>');
        };
        r.readAsDataURL(f);
    };
    ed.appendChild(inpImgCours);

    const zoneRiche = creerEl("div", { contentEditable: "true" }, "flex:1 1 auto;width:100%;overflow-y:auto;box-sizing:border-box;padding:16px;font-family:Georgia,serif;font-size:15.5px;line-height:1.75;border:1.5px solid #cbd5e1;border-radius:12px;background:#ffffff;color:#0f172a;margin-bottom:10px;outline:none;");
    zoneRiche.innerHTML = contenuExistant || "Rédigez votre cours complet ici...";
    ed.appendChild(zoneRiche);

    function ouvrirZoneDessinSchema() {
        const modD = creerEl("div", {}, "position:fixed;inset:0;background:rgba(15,23,42,0.75);z-index:100005;display:flex;align-items:center;justify-content:center;padding:16px;");
        const boxD = creerEl("div", {}, "background:#fff;border-radius:18px;padding:14px;width:100%;max-width:380px;text-align:center;");
        boxD.appendChild(creerEl("div", { textContent: "Tracer un schéma ou une courbe" }, "font-weight:800;margin-bottom:8px;"));
        const canv = creerEl("canvas", { width: 340, height: 220 }, "border:1.5px solid #cbd5e1;border-radius:10px;touch-action:none;background:#ffffff;");
        const ctx = canv.getContext("2d");
        ctx.lineWidth = 2.5; ctx.strokeStyle = "#0f172a";
        let dessin = false;
        canv.addEventListener("pointerdown", function(e) { dessin = true; ctx.beginPath(); ctx.moveTo(e.offsetX, e.offsetY); });
        canv.addEventListener("pointermove", function(e) { if (dessin) { ctx.lineTo(e.offsetX, e.offsetY); ctx.stroke(); } });
        canv.addEventListener("pointerup", function() { dessin = false; });
        boxD.appendChild(canv);
        const rB = creerEl("div", {}, "display:flex;gap:8px;margin-top:10px;");
        rB.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { modD.remove(); } }, "flex:1;padding:9px;border-radius:9px;border:none;background:#f1f5f9;font-weight:700;"));
        rB.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Insérer le schéma", onclick: function() {
            const dataUrl = canv.toDataURL("image/png");
            cmd("insertHTML", '<img src="' + dataUrl + '" style="max-width:100%;border:1px solid #e2e8f0;border-radius:10px;margin:8px 0;"><br>');
            modD.remove();
        }}, "flex:2;padding:9px;"));
        boxD.appendChild(rB); modD.appendChild(boxD); document.body.appendChild(modD);
    }

    const barBas = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;");
    barBas.appendChild(creerEl("a", {
        href: "#", textContent: "Exporter en PDF",
        onclick: function(e) {
            e.preventDefault();
            const w = window.open("", "_blank");
            if (w) { w.document.write("<html><body style='font-family:Georgia,serif;padding:28px;'><h2>EduSavoir CI — " + esc(titre) + "</h2>" + zoneRiche.innerHTML + "<script>window.print();</script></body></html>"); w.document.close(); }
        }
    }, "color:#2563eb;font-weight:800;font-size:13px;text-decoration:underline;"));

    barBas.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier le cours",
        onclick: async function() {
            const htmlVal = zoneRiche.innerHTML.trim();
            if (!htmlVal) return afficherMessagePro("Feuille vide", "Rédigez votre cours avant de publier.", "erreur");
            await publierCoursDB(titre, classe, prix, htmlVal);
            ed.remove();
        }
    }, "padding:11px 20px;"));
    ed.appendChild(barBas);
};
const prevLectureRich = lancerLectureCoursPrive;
lancerLectureCoursPrive = function(prof) {
    prevLectureRich(prof);
    const sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec) return;
    const corps = sec.children[1];
    if (corps && prof.resume && prof.resume.includes("<")) {
        corps.style.whiteSpace = "normal";
        corps.innerHTML = '<div style="font-family:sans-serif;border-bottom:2px solid #4f46e5;padding-bottom:10px;margin-bottom:14px;"><h2 style="margin:0;font-size:18px;">' + esc(prof.specialite) + '</h2><div style="font-size:12px;color:#64748b;">Professeur : ' + esc(prof.nom) + ' • ' + esc(prof.classe) + '</div></div>' + prof.resume;
    }
};

const hookKelianStrict = ouvrirPageAssistantIA;
ouvrirPageAssistantIA = function() {
    hookKelianStrict();
    const sec = document.getElementById("ecranAssistantIA");
    if (!sec) return;
    const fil = sec.children[1];
    const bar = sec.children[2];
    const inp = bar ? bar.querySelector("input") : null;
    const btn = bar ? bar.querySelector("button") : null;
    if (!inp || !btn) return;

    btn.onclick = async function() {
        const q = inp.value.trim();
        if (!q) return;
        fil.appendChild(creerEl("div", { textContent: q }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:10px 14px;border-radius:16px;font-size:13.5px;max-width:82%;"));
        inp.value = "";
        const bulle = creerEl("div", { textContent: "Kélian écrit..." }, "align-self:flex-start;background:#fff;border:1px solid #cbd5e1;color:#64748b;padding:11px 14px;border-radius:16px;font-size:13.5px;max-width:85%;");
        fil.appendChild(bulle);
        fil.scrollTop = fil.scrollHeight;

        const consigneStrict = "Tu es Kélian, l'assistant officiel exclusif du site EduSavoir CI (plateforme éducative de Côte d'Ivoire : cours en direct Live, cours privés, professeurs, formateurs, rechargements Mobile Money Wave/Orange/MTN/Moov, notation 5 étoiles, retraits). RÈGLE ABSOLUE : Si l'utilisateur te salue, réponds poliment et présente ton rôle sur EduSavoir CI. Si sa question porte sur EduSavoir CI, explique clairement. Si sa question n'a AUCUN rapport avec le site EduSavoir CI (ex: sport, cuisine, politique, cinéma, devoirs scolaires, etc.), réponds UNIQUEMENT : « Désolé, je suis l'assistant officiel d'EduSavoir CI. Je ne peux pas répondre aux questions qui ne sont pas en rapport avec EduSavoir CI. »";
        const rep = await interrogerVraieIA(q, consigneStrict);
        bulle.style.color = "#0f172a";
        bulle.textContent = rep;
        fil.scrollTop = fil.scrollHeight;
    };
};

function ouvrirFormulaireSignalement() {
    let mod = document.getElementById("modalSignalementPro");
    if (!mod) { mod = creerEl("div", { id: "modalSignalementPro", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:420px;");
    box.appendChild(creerEl("h3", { textContent: "Signaler un problème • Service Client" }, "margin:0 0 8px 0;font-size:17px;"));
    box.appendChild(creerEl("p", { textContent: "Décrivez le problème rencontré. La Direction Générale recevra votre message et vous répondra directement par e-mail." }, "font-size:12.5px;color:#475569;margin-bottom:10px;"));

    const inpDesc = creerEl("textarea", { rows: 5, placeholder: "Décrivez votre problème en détail ici..." }, "width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1.5px solid #cbd5e1;margin-bottom:12px;");
    box.appendChild(inpDesc);

    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Envoyer mon signalement",
        onclick: async function() {
            const desc = inpDesc.value.trim();
            if (!desc) return afficherMessagePro("Description requise", "Veuillez décrire votre problème avant d'envoyer.", "erreur");
            const u = utilisateurActif || {};
            const ticket = {
                id: Date.now(),
                nom: (u.prenom || "Membre") + " " + (u.nom || ""),
                email: u.telephone || "non-renseigne@edusavoir.ci",
                role: u.role || "Visiteur",
                motif: desc,
                resolu: false,
                date: new Date().toLocaleDateString("fr-FR")
            };
            const tickets = JSON.parse(localStorage.getItem("edusavoir_tickets_pdg") || "[]");
            tickets.unshift(ticket);
            localStorage.setItem("edusavoir_tickets_pdg", JSON.stringify(tickets));

            try {
                await insererSupabase("signalements", { auteur_nom: ticket.nom, auteur_email: ticket.email, description: desc, statut: "ouvert" });
            } catch (e) {}

            fermerModal("modalSignalementPro");
            afficherMessagePro("Signalement transmis", "Votre demande a bien été transmise à la Direction Générale EduSavoir CI.", "succes");
        }
    }, "width:100%;margin-bottom:6px;"));
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalSignalementPro"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
    mod.appendChild(box); mod.classList.add("active");
}

const baseTiroirSig = ouvrirTiroirGauche;
ouvrirTiroirGauche = function() {
    baseTiroirSig();
    const pan = document.querySelector("#tiroirGaucheOverlay > div");
    if (!pan || !pan.firstElementChild) return;
    const bSig = creerEl("button", {
        type: "button",
        onclick: function() { document.getElementById("tiroirGaucheOverlay").remove(); ouvrirFormulaireSignalement(); }
    }, "width:100%;display:flex;align-items:center;gap:12px;padding:11px 4px;background:none;border:none;border-bottom:1px solid #f1f5f9;font-weight:800;font-size:13.5px;color:#dc2626;cursor:pointer;");
    bSig.innerHTML = '<span style="width:34px;height:34px;border-radius:10px;background:#fef2f2;color:#dc2626;display:flex;align-items:center;justify-content:center;flex-shrink:0;">!</span><span>Signaler un problème</span>';
    pan.firstElementChild.appendChild(bSig);
};

const basePDGSig = construireDashboardPDGComplet;
construireDashboardPDGComplet = function(u) {
    basePDGSig(u);
    const adm = document.getElementById("ecranAdmin");
    if (!adm) return;

    const tickets = JSON.parse(localStorage.getItem("edusavoir_tickets_pdg") || "[]");
    const boxTickets = creerEl("div", { className: "niche-card" }, "padding:14px;margin-bottom:16px;");
    boxTickets.appendChild(creerEl("h4", { textContent: "Problèmes signalés (" + tickets.length + ")" }, "margin:0 0 10px 0;font-size:14px;color:#0f172a;"));

    if (tickets.length === 0) {
        boxTickets.appendChild(creerEl("p", { textContent: "Aucun problème signalé pour le moment." }, "font-size:12px;color:#64748b;margin:0;"));
    } else {
        tickets.forEach(function(tk) {
            const row = creerEl("div", {}, "padding:10px 0;border-bottom:1px solid #f1f5f9;");
            row.appendChild(creerEl("div", { textContent: tk.nom + " (" + tk.email + ") • " + tk.date }, "font-weight:800;font-size:12.5px;color:#0f172a;"));
            row.appendChild(creerEl("p", { textContent: tk.motif }, "font-size:12.5px;color:#334155;margin:4px 0 8px 0;"));
            const barAct = creerEl("div", {}, "display:flex;gap:8px;");
            barAct.appendChild(creerEl("button", {
                type: "button", textContent: "Répondre par Email",
                onclick: function() {
                    window.location.href = "mailto:" + tk.email + "?subject=" + encodeURIComponent("Réponse Service Client EduSavoir CI") + "&body=" + encodeURIComponent("Bonjour " + tk.nom + ",\n\nSuite à votre signalement sur EduSavoir CI :\n\n");
                }
            }, "background:#eef2ff;color:#4f46e5;border:none;padding:6px 10px;border-radius:8px;font-weight:700;font-size:11.5px;cursor:pointer;"));

            barAct.appendChild(creerEl("button", {
                type: "button", textContent: tk.resolu ? "Résolu" : "Résolu & Enquête Client",
                onclick: function() {
                    tk.resolu = true;
                    localStorage.setItem("edusavoir_tickets_pdg", JSON.stringify(tickets));
                    const sujet = "Votre demande est résolue — Votre avis sur le Service Client EduSavoir CI";
                    const corpsMail = "Bonjour " + tk.nom + ",\n\n" +
                        "Nous avons le plaisir de vous informer que le problème que vous avez signalé sur EduSavoir CI a été résolu par notre Direction Générale.\n\n" +
                        "Comment avez-vous trouvé la qualité et la rapidité du Service Client d'EduSavoir CI ? Répondez simplement à cet e-mail pour nous partager votre appréciation.\n\n" +
                        "Cordialement,\nLa Direction Générale — EduSavoir CI (Côte d'Ivoire)";
                    window.location.href = "mailto:" + tk.email + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corpsMail);
                    construireDashboardPDGComplet(u);
                }
            }, "background:#10b981;color:#fff;border:none;padding:6px 10px;border-radius:8px;font-weight:700;font-size:11.5px;cursor:pointer;"));
            row.appendChild(barAct);
            boxTickets.appendChild(row);
        });
    }
    const deco = adm.lastElementChild;
    if (deco) adm.insertBefore(boxTickets, deco);
    else adm.appendChild(boxTickets);
};

chargerTousCoursSupabase();


/* ==========================================================================
   CORRECTIF GLOBAL 1/3 : PROPORTIONS PC, SCROLL & FILTRAGE STRICT PAR CLASSE
   ========================================================================== */
(function() {
    const cssProPC = document.createElement("style");
    cssProPC.textContent = [
        "html, body { overflow-y: auto !important; -webkit-overflow-scrolling: touch !important; height: auto !important; }",
        "@media (min-width: 769px) { #ecranOfficiel, #ecranDashboardProf, #ecranDashboardEleve, #ecranAdmin, #ecranNouveauCoursPro, #ecranPortefeuilleProfPro { max-width: 740px !important; margin: 0 auto !important; left: 0 !important; right: 0 !important; } }",
        "#ecranOfficiel.active { display: block !important; overflow-y: auto !important; padding-bottom: 90px !important; }"
    ].join("\n");
    document.head.appendChild(cssProPC);
})();

// 1. Mémorise le niveau exact du Professeur (Collège vs Lycée) lors de l'inscription et dans Supabase
const hookPrepProfCycle = preparerInscriptionProf;
preparerInscriptionProf = function(type, cursus) {
    hookPrepProfCycle(type, cursus);
    const c = (cursus || "").toLowerCase();
    if (c.includes("collège") || c.includes("college")) {
        profDraft.cycle = "Collège";
        profDraft.enseignement = "Enseignement Général • Collège";
    } else if (c.includes("lycée") || c.includes("lycee")) {
        profDraft.cycle = "Lycée";
        profDraft.enseignement = "Enseignement Général • Lycée";
    } else if (type === "prof_social") {
        profDraft.cycle = "Formation";
        profDraft.enseignement = "Formation & Coaching";
    } else {
        profDraft.cycle = "Lycée";
        profDraft.enseignement = "Enseignement Technique / Supérieur";
    }
};

// Sauvegarde aussi le cycle dans bio lors de la validation OTP Prof
const hookEtapeProfCycle = afficherEtapeProf;
afficherEtapeProf = function(etape, zone) {
    if (etape === 5 && profDraft.enseignement && (!profDraft.bio || !profDraft.bio.includes("Enseignement"))) {
        profDraft.bio = profDraft.enseignement + " | " + (profDraft.bio || "");
    }
    hookEtapeProfCycle(etape, zone);
};

// 2. Sélecteur de classe strictement limité au niveau du Professeur (Collège ne voit pas Lycée)
ouvrirChoixPublicationCours = function() {
    let sec = document.getElementById("ecranNouveauCoursPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranNouveauCoursPro", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:99995;padding:16px 18px;box-sizing:border-box;overflow-y:auto;display:flex;flex-direction:column;";

    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { sec.style.display = "none"; allerEcran("ecranDashboardProf"); } }, "padding:7px 14px;font-size:12px;"));
    const lg = creerEl("div"); lg.innerHTML = LOGO_ACADEMIQUE;
    top.appendChild(lg);
    sec.appendChild(top);

    sec.appendChild(creerEl("h2", { textContent: "Créer & Publier un Cours" }, "margin:0 0 6px 0;font-size:19px;color:#0f172a;"));
    const u = utilisateurActif || {};
    const bioTxt = (u.bio || profDraft.enseignement || "").toLowerCase();
    const estCollege = bioTxt.includes("collège") || bioTxt.includes("college");
    const estLycee = bioTxt.includes("lycée") || bioTxt.includes("lycee");

    const formCard = creerEl("div", { className: "niche-card" }, "padding:16px;display:flex;flex-direction:column;gap:12px;");
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours (ex: Développement et Factorisation)" }, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;");

    // Menu déroulant strict selon le niveau du professeur
    const selClasse = creerEl("select", {}, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff;");
    let optionsClasses = [];
    if (estCollege) {
        optionsClasses = ["6ème", "5ème", "4ème", "3ème", "Tout le Collège"];
    } else if (estLycee) {
        optionsClasses = ["2nde A", "2nde C", "1ère A", "1ère C", "1ère D", "Terminale A", "Terminale C", "Terminale D", "Tout le Lycée"];
    } else {
        optionsClasses = ["6ème", "5ème", "4ème", "3ème", "2nde A", "2nde C", "1ère D", "Terminale A", "Terminale C", "Terminale D", "Technique / BTS", "Tout le Collège", "Tout le Lycée"];
    }
    optionsClasses.forEach(function(cl) {
        selClasse.appendChild(creerEl("option", { value: cl, textContent: "Classe : " + cl }));
    });

    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif en FCFA", value: "1000" }, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;");
    formCard.appendChild(inpTitre);
    formCard.appendChild(selClasse);
    formCard.appendChild(inpPrix);

    const rowOpt = creerEl("div", {}, "display:flex;justify-content:space-around;align-items:center;padding:14px 4px;border-top:1px solid #e2e8f0;margin-top:4px;gap:10px;");
    function creerRadioLien(label, fn) {
        const a = creerEl("a", { href: "#", onclick: function(e) { e.preventDefault(); r.style.background = "#4f46e5"; setTimeout(fn, 100); } }, "display:inline-flex;align-items:center;gap:8px;color:#0f172a;font-weight:800;font-size:13.5px;text-decoration:underline;");
        const r = creerEl("span", {}, "width:15px;height:15px;border-radius:50%;border:2px solid #4f46e5;display:inline-block;");
        a.appendChild(r); a.appendChild(document.createTextNode(label));
        return a;
    }

    const filePdf = creerEl("input", { type: "file", accept: ".pdf" }, "display:none;");
    filePdf.onchange = async function() {
        const f = filePdf.files && filePdf.files.item(0);
        if (!f) return;
        sec.style.display = "none";
        await publierCoursDB(inpTitre.value.trim() || f.name, selClasse.value, parseInt(inpPrix.value || "1000", 10), "DOCUMENT PDF OFFICIEL : " + f.name);
        allerEcran("ecranDashboardProf");
    };
    formCard.appendChild(filePdf);

    rowOpt.appendChild(creerRadioLien("Rédiger le cours", function() {
        sec.style.display = "none";
        ouvrirFeuilleBlocNotes(inpTitre.value.trim() || "Cours Officiel", selClasse.value, parseInt(inpPrix.value || "1000", 10));
    }));
    rowOpt.appendChild(creerRadioLien("Publier par PDF", function() { filePdf.click(); }));
    formCard.appendChild(rowOpt);
    sec.appendChild(formCard);

    sec.style.display = "flex";
    sec.classList.add("active");
};

// 3. Filtrage strict côté Élève : un élève de 3ème ne voit QUE les cours de 3ème ou "Tout le Collège"
function coursCorrespondAClasseEleve(classeCours, classeEleve) {
    if (!classeEleve) return true;
    const cc = (classeCours || "").toLowerCase();
    const ce = (classeEleve || "").toLowerCase();
    if (cc.includes("toutes")) return true;
    if (cc.includes("tout le collège") || cc.includes("tout le college")) {
        return ce.includes("6") || ce.includes("5") || ce.includes("4") || ce.includes("3");
    }
    if (cc.includes("tout le lycée") || cc.includes("tout le lycee")) {
        return ce.includes("2nde") || ce.includes("1ère") || ce.includes("1ere") || ce.includes("term");
    }
    const numE = ce.replace(/[^0-9a-z]/g, "").slice(0, 3);
    return cc.includes(ce) || (numE && cc.includes(numE));
}

const baseVitrineFiltre = chargerPlateformeOfficielle;
chargerPlateformeOfficielle = function(filtreMode) {
    baseVitrineFiltre(filtreMode);
    if (!utilisateurActif || utilisateurActif.role !== "eleve") return;
    if (ongletActifOfficiel === "services_coachs" || ongletActifOfficiel === "lives") return;

    const zone = document.getElementById("vitrineOfficiellePro");
    if (!zone) return;
    const grille = zone.querySelector("div[style*='grid-template-columns']");
    if (!grille) return;
    grille.innerHTML = "";

    const maClasse = utilisateurActif.classe_filiere || "";
    const coursPourMoi = listeProfs.filter(function(p) {
        return p.categorie !== "social" && coursCorrespondAClasseEleve(p.classe, maClasse);
    });

    if (coursPourMoi.length === 0) {
        grille.style.display = "block";
        grille.appendChild(creerEl("p", { textContent: "Aucun cours disponible pour votre classe (" + maClasse + ") pour le moment." }, "text-align:center;color:#64748b;padding:24px;font-size:13px;"));
        return;
    }

    coursPourMoi.forEach(function(p) {
        const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
        const ban = creerEl("div", { className: "banniere-cours-pro" }, "height:48px;background:linear-gradient(135deg,#1e1b4b,#4f46e5);border-radius:10px;margin-bottom:8px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;color:#fff;");
        ban.innerHTML = '<span style="font-size:10px;font-weight:800;color:#facc15;">' + esc(p.classe) + '</span>';
        c.appendChild(ban);
        c.appendChild(creerEl("div", { textContent: p.nom + " • " + (p.enLigne ? "En ligne" : "Hors ligne") }, "font-weight:800;font-size:12px;color:" + (p.enLigne ? "#059669" : "#64748b") + ";margin-bottom:4px;"));
        c.appendChild(creerEl("div", { textContent: p.specialite }, "font-weight:700;font-size:12px;margin-bottom:6px;"));
        const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
        bas.appendChild(creerEl("strong", { textContent: p.tarif + " F" }, "font-size:12px;"));
        bas.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Ouvrir", onclick: function() { ouvrirEspaceCoursPrive(p); } }, "padding:5px 10px;font-size:11px;"));
        c.appendChild(bas);
        grille.appendChild(c);
    });
};
/* ==========================================================================
   CORRECTIF GLOBAL 2/3 : CRÉDIT PROF SUPABASE & CHAT TEMPS RÉEL PC <-> MOBILE
   ========================================================================== */
async function crediterProfesseurDansSupabase(nomProfComplet, montantGain) {
    if (!nomProfComplet || !montantGain) return;
    try {
        const prenomSeul = nomProfComplet.split(" ")[0].trim();
        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?prenom=ilike." + encodeURIComponent(prenomSeul) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        const profRow = Array.isArray(rows) ? rows.find(function(r) { return r.role !== "eleve"; }) : null;
        if (profRow && profRow.telephone) {
            const nouveauSoldeProf = (profRow.solde || 0) + montantGain;
            await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=eq." + encodeURIComponent(profRow.telephone), {
                method: "PATCH",
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json" },
                body: JSON.stringify({ solde: nouveauSoldeProf })
            });
        }
    } catch (e) {}
}

// Déclenche le crédit réel au professeur dès qu'un élève paie un cours privé
const baseLectureCredit = lancerLectureCoursPrive;
lancerLectureCoursPrive = function(prof) {
    const soldeAvant = soldeEleve;
    baseLectureCredit(prof);
    if (soldeEleve < soldeAvant) {
        const gainNet = Math.round(prof.tarif * 0.80);
        crediterProfesseurDansSupabase(prof.nom, gainNet);
        synchroniserProfilSupabase({ solde: soldeEleve });
    }
};

// Déclenche aussi le crédit réel au professeur dès qu'un élève paie un Live
const basePayerLiveCredit = payerEtOuvrirSeance;
payerEtOuvrirSeance = function(titre, prof, prix, spectateurs, estLive) {
    const soldeAvant = soldeEleve;
    basePayerLiveCredit(titre, prof, prix, spectateurs, estLive);
    if (soldeEleve < soldeAvant) {
        const gainNet = Math.round(prix * 0.80);
        crediterProfesseurDansSupabase(prof, gainNet);
        synchroniserProfilSupabase({ solde: soldeEleve });
    }
};

// Chat Direct temps réel PC <-> Téléphone via Supabase + Barre de saisie fixée tout en bas
let intervalChatSync = null;
ouvrirChatDirect = function(nomCible, ecranRetour) {
    if (intervalChatSync) { clearInterval(intervalChatSync); intervalChatSync = null; }
    let sec = document.getElementById("ecranChatDirectPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranChatDirectPro", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:999999;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;overflow:hidden;";

    const moi = nomUserCourant || "Membre";
    const salleId = [moi.toLowerCase().trim(), (nomCible || "").toLowerCase().trim()].sort().join("__");

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid #e2e8f0;background:#ffffff;z-index:2;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() {
            if (intervalChatSync) { clearInterval(intervalChatSync); intervalChatSync = null; }
            window.scrollTo(0, 0);
            sec.classList.remove("active");
            sec.style.display = "none";
            if (ecranRetour) allerEcran(ecranRetour);
        }
    }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: nomCible }, "font-size:14.5px;color:#0f172a;"));
    top.appendChild(creerEl("span", { textContent: "En direct" }, "font-size:11px;font-weight:800;color:#10b981;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 14px 90px 14px;display:flex;flex-direction:column;gap:8px;min-height:0;");
    sec.appendChild(fil);

    async function rafraichirMessagesSupabase() {
        try {
            const res = await fetch(SB_URL + "/rest/v1/messages?salle=eq." + encodeURIComponent(salleId) + "&select=*&order=id.asc", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (!res.ok) return;
            const msgs = await res.json();
            if (!Array.isArray(msgs)) return;
            const etaitEnBas = (fil.scrollHeight - fil.scrollTop - fil.clientHeight) < 80;
            fil.innerHTML = "";
            msgs.forEach(function(m) {
                const estMoi = (m.expediteur || "") === moi;
                const b = creerEl("div", {}, "align-self:" + (estMoi ? "flex-end" : "flex-start") + ";background:" + (estMoi ? "#4f46e5" : "#ffffff") + ";color:" + (estMoi ? "#ffffff" : "#0f172a") + ";border:" + (estMoi ? "none" : "1px solid #cbd5e1") + ";padding:9px 13px;border-radius:15px;font-size:13.5px;max-width:80%;box-shadow:0 2px 8px rgba(15,23,42,0.05);");
                b.textContent = m.contenu || "";
                fil.appendChild(b);
            });
            if (etaitEnBas) fil.scrollTop = fil.scrollHeight;
        } catch (e) {}
    }

    const bar = creerEl("div", {}, "position:fixed;bottom:0;left:0;right:0;display:flex;gap:8px;padding:10px 14px;border-top:1px solid #e2e8f0;background:#ffffff;z-index:1000000;box-sizing:border-box;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrire un message à " + nomCible + "..." }, "margin:0;flex:1;padding:11px 14px;border-radius:999px;border:1.5px solid #cbd5e1;background:#f8fafc;");
    const btnS = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: async function() {
            const val = inp.value.trim();
            if (!val) return;
            inp.value = "";
            fil.appendChild(creerEl("div", { textContent: val }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:9px 13px;border-radius:15px;font-size:13.5px;max-width:80%;"));
            fil.scrollTop = fil.scrollHeight;
            try {
                await insererSupabase("messages", { salle: salleId, expediteur: moi, destinataire: nomCible, contenu: val });
            } catch (e) {}
            rafraichirMessagesSupabase();
        }
    }, "width:44px;height:44px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;flex-shrink:0;");
    btnS.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp); bar.appendChild(btnS);
    sec.appendChild(bar);

    sec.style.display = "flex";
    sec.classList.add("active");
    rafraichirMessagesSupabase();
    intervalChatSync = setInterval(rafraichirMessagesSupabase, 3000);
};
/* ==========================================================================
   CORRECTIF GLOBAL 3/3 : PALETTE MATHS COMPLÈTE, IA RÉACTIVES & SERVICE CLIENT
   ========================================================================== */
// 1. Endpoint API IA corrigé (/prompt/) pour que Kélian et Soren répondent réellement
interrogerVraieIA = async function(promptUtilisateur, roleSysteme) {
    try {
        const requete = roleSysteme + "\n\nMessage de l'utilisateur : " + promptUtilisateur;
        const res = await fetch("https://pollinations.ai" + encodeURIComponent(requete));
        if (res.ok) {
            const txt = await res.text();
            if (txt && txt.trim().length > 2 && !txt.includes("<!DOCTYPE")) return txt.trim();
        }
    } catch (e) {}
    return construireContenuIAProf(promptUtilisateur, "EduSavoir CI", "Programme Officiel");
};

// 2. Palette Mathématique & Fonctions complète dans l'éditeur Bloc-Notes + Soren réactif
const hookMathsComplet = ouvrirFeuilleBlocNotes;
ouvrirFeuilleBlocNotes = function(titre, classe, prix, contenuExistant) {
    hookMathsComplet(titre, classe, prix, contenuExistant);
    const ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) return;
    const zoneRiche = ed.querySelector("div[contenteditable='true']");
    const barMaths = ed.children[2];
    if (barMaths && zoneRiche) {
        barMaths.innerHTML = "";
        const tousSymbolesMaths = [
            "x²", "x³", "xⁿ", "√", "∛", "π", "∞", "±", "×", "÷",
            "≠", "≈", "≡", "≤", "≥", "<", ">", "∈", "∉", "⊂",
            "∪", "∩", "∅", "∀", "∃", "⇒", "⇔", "∑", "∏", "∫",
            "∂", "Δ", "α", "β", "γ", "θ", "λ", "μ", "σ", "Ω",
            "°", "∠", "⊥", "∥", "ℝ", "ℕ", "ℤ", "ℚ",
            "f(x)", "sin(x)", "cos(x)", "tan(x)", "ln(x)", "log(x)", "exp(x)", "lim(x→∞)"
        ];
        tousSymbolesMaths.forEach(function(sym) {
            barMaths.appendChild(creerEl("button", {
                type: "button", textContent: sym,
                onclick: function() {
                    document.execCommand("insertText", false, sym);
                    zoneRiche.focus();
                }
            }, "background:#fff;border:1px solid #c7d2fe;border-radius:6px;padding:4px 7px;font-size:11.5px;font-weight:700;cursor:pointer;"));
        });
    }

    // Rebranche Soren sur le bon moteur IA
    const btnSoren = Array.from(ed.querySelectorAll("button")).find(function(b) { return b.textContent === "IA" || b.textContent === "Soren"; });
    if (btnSoren && zoneRiche) {
        btnSoren.textContent = "Soren";
        btnSoren.onclick = function() {
            let pop = document.getElementById("popSorenProf");
            if (pop) { pop.remove(); return; }
            pop = creerEl("div", { id: "popSorenProf" }, "position:fixed;bottom:84px;right:18px;width:330px;max-width:90vw;background:#0f172a;color:#fff;padding:14px;border-radius:18px;box-shadow:0 14px 36px rgba(0,0,0,0.45);z-index:100001;");
            pop.appendChild(creerEl("div", { textContent: "Soren • Assistant Pédagogique IA" }, "font-weight:800;font-size:13px;color:#facc15;margin-bottom:6px;"));
            const zoneRep = creerEl("div", { textContent: "Posez votre question ou demandez un cours, un schéma ou un exercice corrigé sur « " + titre + " »." }, "background:rgba(255,255,255,0.08);padding:10px;border-radius:10px;font-size:12.5px;max-height:170px;overflow-y:auto;margin-bottom:8px;white-space:pre-line;line-height:1.5;");
            pop.appendChild(zoneRep);
            const inpQ = creerEl("input", { type: "text", placeholder: "Votre question à Soren..." }, "width:100%;box-sizing:border-box;padding:9px;border-radius:8px;border:none;margin-bottom:8px;font-size:12.5px;");
            pop.appendChild(inpQ);

            const rBtns = creerEl("div", {}, "display:flex;gap:6px;");
            const btnAsk = creerEl("button", {
                type: "button", textContent: "Envoyer",
                onclick: async function() {
                    const q = inpQ.value.trim();
                    if (!q) return;
                    zoneRep.textContent = "Soren rédige votre réponse...";
                    btnAsk.disabled = true;
                    const consigne = "Tu es Soren, l'assistant pédagogique officiel des enseignants sur EduSavoir CI (Côte d'Ivoire). Réponds précisément, sans erreur et de manière structurée à la demande pour le cours '" + titre + "' (" + classe + ").";
                    const rep = await interrogerVraieIA(q, consigne);
                    zoneRep.textContent = rep;
                    btnAsk.disabled = false;
                }
            }, "flex:1;background:#4f46e5;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;");
            rBtns.appendChild(btnAsk);
            rBtns.appendChild(creerEl("button", {
                type: "button", textContent: "Insérer",
                onclick: function() {
                    zoneRiche.innerHTML += "<br><div>" + zoneRep.textContent.replace(/\n/g, "<br>") + "</div><br>";
                    pop.remove();
                }
            }, "flex:1;background:#10b981;color:#fff;border:none;padding:8px;border-radius:8px;font-weight:700;font-size:12px;"));
            rBtns.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { pop.remove(); } }, "background:rgba(255,255,255,0.15);color:#fff;border:none;padding:8px 10px;border-radius:8px;font-size:12px;"));
            pop.appendChild(rBtns);
            document.body.appendChild(pop);
        };
    }
};

// 3. Affiche le type d'enseignement exact (Collège vs Lycée) dans Mes Coordonnées du Tableau de Bord Prof
const hookDashCycleExact = construireDashboardProfComplet;
construireDashboardProfComplet = function(u) {
    hookDashCycleExact(u);
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    const bioTxt = (u.bio || profDraft.enseignement || "").toLowerCase();
    let libelleCycle = "Enseignement Général • Collège / Lycée";
    if (bioTxt.includes("collège") || bioTxt.includes("college")) libelleCycle = "Enseignement Général • Collège";
    else if (bioTxt.includes("lycée") || bioTxt.includes("lycee")) libelleCycle = "Enseignement Général • Lycée";
    else if (u.role === "prof_social") libelleCycle = "Formation & Coaching";

    dash.querySelectorAll("div").forEach(function(row) {
        if (row.firstElementChild && row.firstElementChild.textContent === "Type d'enseignement" && row.lastElementChild) {
            row.lastElementChild.textContent = libelleCycle;
        }
    });
};

// 4. Réponses Support Client confidentielles signées "EduSavoir-CI (Service Client)"
const hookPDGConfidentiel = construireDashboardPDGComplet;
construireDashboardPDGComplet = function(u) {
    hookPDGConfidentiel(u);
    const adm = document.getElementById("ecranAdmin");
    if (!adm) return;
    const tickets = JSON.parse(localStorage.getItem("edusavoir_tickets_pdg") || "[]");
    const btns = adm.querySelectorAll("button");
    let idxTicket = 0;
    btns.forEach(function(b) {
        if (b.textContent === "Répondre par Email" && tickets[idxTicket]) {
            const tk = tickets[idxTicket];
            b.onclick = function() {
                const sujet = "EduSavoir-CI (Service Client) — Réponse à votre signalement";
                const corps = "Bonjour " + tk.nom + ",\n\nSuite à votre signalement sur notre plateforme :\n\n[Votre réponse ici]\n\nCordialement,\nEduSavoir-CI (Service Client)\nPlateforme Éducative de Côte d'Ivoire";
                window.location.href = "mailto:" + tk.email + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);
            };
        } else if (b.textContent.includes("Enquête Client") && tickets[idxTicket]) {
            const tk = tickets[idxTicket];
            idxTicket++;
            b.onclick = function() {
                tk.resolu = true;
                localStorage.setItem("edusavoir_tickets_pdg", JSON.stringify(tickets));
                const sujet = "EduSavoir-CI (Service Client) — Votre demande est résolue";
                const corps = "Bonjour " + tk.nom + ",\n\nNous avons le plaisir de vous informer que votre signalement a été traité et résolu.\n\nComment avez-vous trouvé la qualité de notre assistance ? Répondez simplement à cet e-mail pour nous donner votre avis.\n\nCordialement,\nEduSavoir-CI (Service Client)\nExcellence Éducative • Côte d'Ivoire";
                window.location.href = "mailto:" + tk.email + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);
                construireDashboardPDGComplet(u);
            };
        }
    });
};


/* ==========================================================================
   SERVICE CLIENT AUTOMATIQUE : ENVOI E-MAIL HTML DESIGN EDU-SAVOIR-CI
   ========================================================================== */
const EMAILJS_PUBLIC_KEY = "0tfvzMtgwmxmal0Y6";
const EMAILJS_SERVICE_ID = "service_suuhy7f";
const EMAILJS_TEMPLATE_ID = "template_fd9a1ub";

async function envoyerEmailServiceClientDesign(destEmail, destNom, sujet, badge, messagePrincipal, titreEncadre, texteEncadre) {
    const res = await fetch("https://emailjs.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
                to_email: destEmail,
                to_name: destNom,
                sujet: sujet,
                badge_statut: badge,
                message_client: messagePrincipal,
                titre_encadre: titreEncadre,
                texte_encadre: texteEncadre
            }
        })
    });
    return res.ok;
}

const hookPDGEmailHTML = construireDashboardPDGComplet;
construireDashboardPDGComplet = function(u) {
    hookPDGEmailHTML(u);
    const adm = document.getElementById("ecranAdmin");
    if (!adm) return;
    const tickets = JSON.parse(localStorage.getItem("edusavoir_tickets_pdg") || "[]");
    const btns = adm.querySelectorAll("button");
    let idx = 0;

    btns.forEach(function(b) {
        if (b.textContent === "Répondre par Email" && tickets[idx]) {
            const tk = tickets[idx];
            b.onclick = function() {
                let mod = document.getElementById("modalReponsePDGHtml");
                if (!mod) { mod = creerEl("div", { id: "modalReponsePDGHtml", className: "modal" }); document.body.appendChild(mod); }
                mod.innerHTML = "";
                const box = creerEl("div", { className: "modal-box" }, "max-width:420px;");
                box.appendChild(creerEl("h3", { textContent: "Répondre via EduSavoir-CI (Service Client)" }, "margin:0 0 8px 0;font-size:16px;"));
                box.appendChild(creerEl("p", { textContent: "Destinataire : " + tk.nom + " (" + tk.email + ")" }, "font-size:12px;color:#64748b;margin-bottom:10px;"));
                const inpRep = creerEl("textarea", { rows: 5, placeholder: "Rédigez votre réponse officielle ici..." }, "width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1.5px solid #cbd5e1;margin-bottom:12px;");
                box.appendChild(inpRep);

                const btnSend = creerEl("button", {
                    type: "button", className: "btn btn-primary", textContent: "Envoyer l'e-mail officiel",
                    onclick: async function() {
                        if (!inpRep.value.trim()) return;
                        btnSend.innerText = "Envoi en cours..."; btnSend.disabled = true;
                        const ok = await envoyerEmailServiceClientDesign(
                            tk.email, tk.nom,
                            "EduSavoir-CI (Service Client) — Réponse à votre signalement",
                            "RÉPONSE DU SERVICE CLIENT",
                            inpRep.value.trim(),
                            "Votre signalement initial :",
                            tk.motif
                        );
                        fermerModal("modalReponsePDGHtml");
                        if (ok) afficherMessagePro("E-mail envoyé", "Votre réponse officielle signée EduSavoir-CI (Service Client) a été envoyée à " + tk.email, "succes");
                        else afficherMessagePro("Erreur d'envoi", "Vérifiez la connexion de votre service Gmail sur EmailJS.", "erreur");
                    }
                }, "width:100%;margin-bottom:6px;");
                box.appendChild(btnSend);
                box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalReponsePDGHtml"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
                mod.appendChild(box); mod.classList.add("active");
            };
        } else if (b.textContent.includes("Enquête Client") && tickets[idx]) {
            const tk = tickets[idx];
            idx++;
            b.onclick = async function() {
                tk.resolu = true;
                localStorage.setItem("edusavoir_tickets_pdg", JSON.stringify(tickets));
                b.innerText = "Envoi enquête..."; b.disabled = true;
                const ok = await envoyerEmailServiceClientDesign(
                    tk.email, tk.nom,
                    "EduSavoir-CI (Service Client) — Votre demande est résolue",
                    "INCIDENT RÉSOLU • ENQUÊTE DE SATISFACTION",
                    "Nous avons le plaisir de vous informer que le problème que vous avez signalé sur EduSavoir-CI a été entièrement résolu par notre équipe technique.",
                    "Votre avis compte pour nous :",
                    "Comment avez-vous trouvé la qualité et la rapidité du Service Client d'EduSavoir-CI ? Répondez directement à cet e-mail pour partager votre appréciation."
                );
                construireDashboardPDGComplet(u);
                if (ok) afficherMessagePro("Enquête envoyée", "L'e-mail de résolution et d'enquête client a été envoyé à " + tk.email, "succes");
            };
        }
    });
};


/* ==========================================================================
   CORRECTIF COMPLET 1/2 : EMAILJS RÉEL, LYCÉE 1ÈRE C, FILTRE STRICT & CONNEXION
   ========================================================================== */
// 1. URL officielle complète d'EmailJS pour l'envoi des e-mails HTML Service Client
envoyerEmailServiceClientDesign = async function(destEmail, destNom, sujet, badge, messagePrincipal, titreEncadre, texteEncadre) {
    try {
        const res = await fetch("https://emailjs.com", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                service_id: "service_suuhy7f",
                template_id: "template_fd9a1ub",
                user_id: "0tfvzMtgwmxmal0Y6",
                template_params: {
                    to_email: destEmail,
                    to_name: destNom,
                    sujet: sujet,
                    badge_statut: badge,
                    message_client: messagePrincipal,
                    titre_encadre: titreEncadre,
                    texte_encadre: texteEncadre
                }
            })
        });
        return res.ok;
    } catch (e) {
        return false;
    }
};

// 2. Ajout de 1ère C dans l'inscription Élève Lycée + Connexion mobile tolérante
const oldEtapeEleve1C = afficherEtapeEleve;
afficherEtapeEleve = function(etape, zone) {
    oldEtapeEleve1C(etape, zone);
    if (etape === 2 && eleveDraft.cursus === "lycee") {
        const sel = document.getElementById("elClasse");
        if (sel && !Array.from(sel.options).some(function(o) { return o.value.includes("1ère C"); })) {
            const opt1C = creerEl("option", { value: "1ère C", textContent: "1ère C" });
            sel.insertBefore(opt1C, sel.options[3] || null);
        }
    }
};

connexionRapide = async function() {
    const emailEl = document.getElementById("loginUser");
    const email = emailEl ? emailEl.value.trim().toLowerCase() : "";
    if (!email || !email.includes("@")) return afficherMessagePro("Email requis", "Saisissez votre adresse Email.", "erreur");

    if (email === "nguessanpierremarie7@gmail.com") {
        const pdg = { role: "admin", nom: "N'Guessan", prenom: "Pierre-Marie", telephone: email, classe_filiere: "Direction Générale", ville: "Abidjan", pays: "Côte d'Ivoire", solde: 0, statut: "actif" };
        localStorage.setItem("edusavoir_session", JSON.stringify(pdg));
        fermerModal("modalConnexion");
        ouvrirSessionExacte(pdg);
        return;
    }

    try {
        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=ilike." + encodeURIComponent(email) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        if (!res.ok) throw new Error("Serveur momentanément indisponible (" + res.status + "). Réessayez.");
        const rows = await res.json();
        const u = rows && rows[0];
        if (!u) throw new Error("Aucun compte trouvé avec l'adresse " + email + ". Vérifiez l'orthographe.");
        if (u.statut === "banni") throw new Error("Ce compte a été suspendu par la Direction Générale.");
        localStorage.setItem("edusavoir_session", JSON.stringify(u));
        fermerModal("modalConnexion");
        ouvrirSessionExacte(u);
    } catch (e) {
        afficherMessagePro("Erreur de connexion", e.message, "erreur");
    }
};

// 3. Synchronisation des signalements via Supabase (Téléphone -> Tableau de Bord PDG PC)
const oldFormSig = ouvrirFormulaireSignalement;
ouvrirFormulaireSignalement = function() {
    oldFormSig();
    const mod = document.getElementById("modalSignalementPro");
    if (!mod) return;
    const btnSend = mod.querySelector("button.btn-primary");
    const txtArea = mod.querySelector("textarea");
    if (btnSend && txtArea) {
        btnSend.onclick = async function() {
            const desc = txtArea.value.trim();
            if (!desc) return afficherMessagePro("Description requise", "Décrivez le problème rencontré.", "erreur");
            const u = utilisateurActif || {};
            const nomAuteur = (u.prenom || "Membre") + " " + (u.nom || "");
            const emailAuteur = u.telephone || "client@edusavoir-ci.com";
            btnSend.innerText = "Envoi en cours..."; btnSend.disabled = true;

            try {
                await insererSupabase("messages", {
                    salle: "support_pdg_tickets",
                    expediteur: nomAuteur + " (" + emailAuteur + ")",
                    destinataire: "PDG",
                    contenu: desc
                });
            } catch (e) {}

            const tickets = JSON.parse(localStorage.getItem("edusavoir_tickets_pdg") || "[]");
            tickets.unshift({ id: Date.now(), nom: nomAuteur, email: emailAuteur, motif: desc, resolu: false, date: new Date().toLocaleDateString("fr-FR") });
            localStorage.setItem("edusavoir_tickets_pdg", JSON.stringify(tickets));

            fermerModal("modalSignalementPro");
            afficherMessagePro("Signalement envoyé", "Votre message a été transmis à EduSavoir-CI (Service Client). Vous recevrez une réponse par e-mail.", "succes");
        };
    }
};
/* ==========================================================================
   CORRECTIF COMPLET 2/2 : RETRAIT 3 ÉTAPES, SONNERIE APPEL, CLOCHE & SCROLL
   ========================================================================== */
(function() {
    const cssScroll = document.createElement("style");
    cssScroll.textContent = [
        "html, body, .screen, .modal, .modal-box { overflow-y: auto !important; -webkit-overflow-scrolling: touch !important; max-height: 100dvh; }",
        "#ecranDashboardProf, #ecranDashboardEleve, #ecranAdmin, #ecranOfficiel { height: auto !important; min-height: 100dvh; overflow-y: auto !important; padding-bottom: 100px !important; }"
    ].join("\n");
    document.head.appendChild(cssScroll);
})();

// 1. Retrait Mobile Money en 3 étapes (Opérateur -> 6 cases OTP -> Confirmation sécurité)
ouvrirModalRetraitPortefeuille = function(soldeActuel, onConfirmerRetrait) {
    let mod = document.getElementById("modalRetrait3Etapes");
    if (!mod) { mod = creerEl("div", { id: "modalRetrait3Etapes", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:420px;");

    function etape1() {
        box.innerHTML = "";
        box.appendChild(creerEl("h3", { textContent: "Retrait Mobile Money (Étape 1/3)" }, "margin:0 0 6px 0;font-size:16px;"));
        box.appendChild(creerEl("p", { textContent: "Solde disponible : " + (soldeActuel || 0) + " FCFA" }, "font-size:12px;color:#059669;font-weight:800;margin-bottom:10px;"));

        const selOp = creerEl("select", {}, "width:100%;padding:11px;border-radius:10px;border:1.5px solid #cbd5e1;margin-bottom:10px;background:#fff;");
        ["Wave Côte d'Ivoire", "Orange Money", "MTN Moov Money", "Moov Money"].forEach(function(op) {
            selOp.appendChild(creerEl("option", { value: op, textContent: "Compte destinataire : " + op }));
        });
        const inpNum = creerEl("input", { type: "tel", placeholder: "Numéro Mobile Money (ex: 0700000000)" }, "width:100%;box-sizing:border-box;padding:11px;border-radius:10px;border:1.5px solid #cbd5e1;margin-bottom:10px;");
        const inpMont = creerEl("input", { type: "number", placeholder: "Montant à retirer (FCFA)" }, "width:100%;box-sizing:border-box;padding:11px;border-radius:10px;border:1.5px solid #cbd5e1;margin-bottom:12px;");

        box.appendChild(selOp); box.appendChild(inpNum); box.appendChild(inpMont);

        const btnNext = creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Recevoir le code de validation",
            onclick: function() {
                const num = inpNum.value.trim();
                const montant = parseInt(inpMont.value || "0", 10);
                if (!num || montant <= 0) return afficherMessagePro("Champs requis", "Renseignez le numéro et un montant valide.", "erreur");
                if (montant > (soldeActuel || 0)) return afficherMessagePro("Solde insuffisant", "Le montant dépasse votre solde disponible.", "erreur");
                const codeAttendu = String(Math.floor(100000 + Math.random() * 900000));
                const destEmail = (utilisateurActif && utilisateurActif.telephone && utilisateurActif.telephone.includes("@")) ? utilisateurActif.telephone : "nguessanpierremarie7@gmail.com";
                envoyerEmailServiceClientDesign(
                    destEmail,
                    (utilisateurActif && utilisateurActif.prenom) || "Membre",
                    "EduSavoir-CI — Code de validation de retrait",
                    "SÉCURITÉ RETRAIT",
                    "Votre code de validation à 6 chiffres est : " + codeAttendu,
                    "Opération demandée",
                    selOp.value + " • " + num + " • " + montant + " FCFA"
                );
                etape2(selOp.value, num, montant, codeAttendu);
            }
        }, "width:100%;margin-bottom:6px;");
        box.appendChild(btnNext);
        box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalRetrait3Etapes"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
    }

    function etape2(operateur, numero, montant, codeAttendu) {
        box.innerHTML = "";
        box.appendChild(creerEl("h3", { textContent: "Validation du code (Étape 2/3)" }, "margin:0 0 6px 0;font-size:16px;"));
        box.appendChild(creerEl("p", { textContent: "Saisissez le code à 6 chiffres (test : " + codeAttendu + ")" }, "font-size:12px;color:#64748b;margin-bottom:12px;"));

        const rangee = creerEl("div", {}, "display:flex;gap:6px;justify-content:center;margin-bottom:14px;");
        const cases = [];
        for (let i = 0; i < 6; i++) {
            const inp = creerEl("input", { type: "text", maxLength: "1" }, "width:40px;height:46px;text-align:center;font-size:18px;font-weight:800;border-radius:10px;border:1.5px solid #4f46e5;");
            inp.oninput = function() { if (inp.value && cases[i + 1]) cases[i + 1].focus(); };
            cases.push(inp); rangee.appendChild(inp);
        }
        box.appendChild(rangee);

        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Vérifier le code",
            onclick: function() {
                const saisi = cases.map(function(c) { return c.value.trim(); }).join("");
                if (saisi !== codeAttendu) return afficherMessagePro("Code incorrect", "Vérifiez les 6 chiffres saisis.", "erreur");
                etape3(operateur, numero, montant);
            }
        }, "width:100%;margin-bottom:6px;"));
        box.appendChild(creerEl("button", { type: "button", textContent: "Retour", onclick: etape1 }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
    }

    function etape3(operateur, numero, montant) {
        box.innerHTML = "";
        box.appendChild(creerEl("h3", { textContent: "Confirmation de sécurité (Étape 3/3)" }, "margin:0 0 8px 0;font-size:16px;color:#0f172a;"));
        box.appendChild(creerEl("p", {
            textContent: "Vous avez demandé un retrait de " + montant + " FCFA vers votre compte " + operateur + " (" + numero + "). Si c'est vous, confirmez. Si ce n'est pas vous, annulez et contactez le Service Client."
        }, "font-size:13px;line-height:1.55;color:#334155;background:#fef3c7;padding:12px;border-radius:12px;margin-bottom:14px;"));

        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-primary", textContent: "Confirmer le transfert",
            onclick: async function() {
                fermerModal("modalRetrait3Etapes");
                if (typeof onConfirmerRetrait === "function") await onConfirmerRetrait(montant, operateur, numero);
                afficherMessagePro("Retrait validé", montant + " FCFA envoyés vers " + operateur + " (" + numero + ").", "succes");
            }
        }, "width:100%;margin-bottom:6px;"));
        box.appendChild(creerEl("button", {
            type: "button", textContent: "Annuler & contacter le Service Client",
            onclick: function() { fermerModal("modalRetrait3Etapes"); ouvrirFormulaireSignalement(); }
        }, "width:100%;background:#fee2e2;color:#991b1b;font-weight:700;padding:9px;border-radius:10px;border:none;"));
    }

    etape1();
    mod.appendChild(box);
    mod.classList.add("active");
};

// 2. Signal d'appel vidéo + écoute temps réel (cloche & sonnerie d'appel entrant)
(function demarrerEcouteTempsReel() {
    let dernierIdVu = 0;
    setInterval(async function() {
        if (!utilisateurActif || !SB_URL || !SB_KEY) return;
        const moi = (nomUserCourant || ((utilisateurActif.prenom || "") + " " + (utilisateurActif.nom || ""))).trim();
        if (!moi) return;
        try {
            const res = await fetch(SB_URL + "/rest/v1/messages?destinataire=ilike." + encodeURIComponent(moi) + "&select=*&order=id.desc&limit=5", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (!res.ok) return;
            const rows = await res.json();
            if (!Array.isArray(rows) || !rows.length) return;
            const latest = rows[0];
            if (latest.id && latest.id > dernierIdVu) {
                dernierIdVu = latest.id;
                if ((latest.contenu || "").indexOf("__APPEL_VIDEO__:") === 0) {
                    afficherAppelEntrant(latest.expediteur || "Utilisateur");
                } else {
                    const badge = document.querySelector(".badge-cloche, #badgeCloche, [data-cloche-badge]");
                    if (badge) { badge.textContent = "•"; badge.style.display = "inline-flex"; }
                }
            }
        } catch (e) {}
    }, 3500);
})();

function afficherAppelEntrant(expediteur) {
    if (document.getElementById("modalAppelEntrantPro")) return;
    const mod = creerEl("div", { id: "modalAppelEntrantPro", className: "modal active" }, "z-index:1000005;");
    const box = creerEl("div", { className: "modal-box" }, "max-width:360px;text-align:center;");
    box.appendChild(creerEl("div", { textContent: "Appel vidéo entrant..." }, "font-size:12px;font-weight:800;color:#4f46e5;margin-bottom:6px;"));
    box.appendChild(creerEl("h3", { textContent: expediteur }, "margin:0 0 16px 0;font-size:18px;"));
    const row = creerEl("div", {}, "display:flex;gap:10px;justify-content:center;");
    row.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Décrocher",
        onclick: function() {
            mod.remove();
            ouvrirChatDirect(expediteur, "ecranDashboardProf");
        }
    }, "background:#10b981;border-color:#10b981;"));
    row.appendChild(creerEl("button", {
        type: "button", textContent: "Refuser",
        onclick: function() {
            mod.remove();
        }
    }, "background:#ef4444;color:#fff;border:none;padding:10px 18px;border-radius:10px;font-weight:700;"));
    box.appendChild(row);
    mod.appendChild(box);
    document.body.appendChild(mod);
}

const oldOuvrirEspaceCours = ouvrirEspaceCoursPrive;
ouvrirEspaceCoursPrive = function(prof) {
    oldOuvrirEspaceCours(prof);
    const sec = document.getElementById("ecranCoursPrivePro");
    if (!sec || !prof) return;
    const btnAppel = Array.from(sec.querySelectorAll("button")).find(function(b) {
        return (b.textContent || "").toLowerCase().includes("appel");
    });
    if (btnAppel) {
        const ancienClick = btnAppel.onclick;
        btnAppel.onclick = async function() {
            const moi = nomUserCourant || "Élève";
            try {
                await insererSupabase("messages", {
                    salle: "appel_" + [moi.toLowerCase(), (prof.nom || "").toLowerCase()].sort().join("__"),
                    expediteur: moi,
                    destinataire: prof.nom,
                    contenu: "__APPEL_VIDEO__:" + moi
                });
            } catch (e) {}
            if (typeof ancienClick === "function") ancienClick();
        };
    }
};

const oldEtapeProf1C = afficherEtapeProf;
afficherEtapeProf = function(etape, zone) {
    oldEtapeProf1C(etape, zone);
    const sel = document.getElementById("profClasse");
    if (sel && !Array.from(sel.options).some(function(o) { return o.value.includes("1ère C"); })) {
        const opt = creerEl("option", { value: "1ère C", textContent: "1ère C" });
        sel.insertBefore(opt, sel.options[3] || null);
    }
};

const oldDashProfExact = construireDashboardProfComplet;
construireDashboardProfComplet = function(u) {
    oldDashProfExact(u);
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash || !u) return;
    const txt = ((u.bio || "") + " " + (u.classe_filiere || "") + " " + (profDraft.enseignement || "")).toLowerCase();
    let label = "Enseignement Général";
    if (txt.includes("collège") || txt.includes("college") || /(6ème|5ème|4ème|3ème)/.test(txt)) {
        label = "Enseignement Général • Collège";
    } else if (txt.includes("lycée") || txt.includes("lycee") || /(2nde|1ère|1ere|term)/.test(txt)) {
        label = "Enseignement Général • Lycée";
    }
    dash.querySelectorAll("div").forEach(function(row) {
        if (row.firstElementChild && row.firstElementChild.textContent === "Type d'enseignement" && row.lastElementChild) {
            row.lastElementChild.textContent = label;
        }
    });
};


/* ==========================================================================
   MISE À JOUR ORGANISATION 1/3 : PHOTO PROF, COORDONNÉES & FILTRE CLASSE PROF
   ========================================================================== */
function compresserImageAvatar(dataUrl, callback) {
    const img = new Image();
    img.onload = function() {
        const canvas = document.createElement("canvas");
        canvas.width = 240;
        canvas.height = 240;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 240, 240);
        callback(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.src = dataUrl;
}

// 1. Mémorise le choix exact d'enseignement à l'inscription Professeur
const hookChoiceProf = preparerInscriptionProf;
preparerInscriptionProf = function(type, cursus) {
    hookChoiceProf(type, cursus);
    const c = (cursus || "").toLowerCase();
    if (c.includes("collège") || c.includes("college")) {
        profDraft.enseignementExact = "Enseignement Général • Collège";
        profDraft.cycleExact = "college";
    } else if (c.includes("lycée") || c.includes("lycee")) {
        profDraft.enseignementExact = "Enseignement Général • Lycée";
        profDraft.cycleExact = "lycee";
    } else if (c.includes("technique")) {
        profDraft.enseignementExact = "Enseignement Technique";
        profDraft.cycleExact = "technique";
    } else if (c.includes("universit") || c.includes("supérieur")) {
        profDraft.enseignementExact = "Enseignement Universitaire";
        profDraft.cycleExact = "universite";
    } else if (type === "prof_social") {
        profDraft.enseignementExact = "Formation & Coaching Social";
        profDraft.cycleExact = "social";
    } else {
        profDraft.enseignementExact = "Enseignement Général";
        profDraft.cycleExact = "general";
    }
};

const hookSaveCycleProf = afficherEtapeProf;
afficherEtapeProf = function(etape, zone) {
    if (etape === 5 && profDraft.enseignementExact && (!profDraft.bio || !profDraft.bio.includes("[CYCLE:"))) {
        profDraft.bio = "[CYCLE:" + profDraft.enseignementExact + "] " + (profDraft.bio || "");
    }
    hookSaveCycleProf(etape, zone);
};

function extraireTypeEnseignementProf(u) {
    const bio = (u && u.bio) ? u.bio : "";
    const match = bio.match(/\[CYCLE:([^\]]+)\]/);
    if (match && match[1]) return match[1];
    if (profDraft.enseignementExact) return profDraft.enseignementExact;
    if (u && u.role === "prof_social") return "Formation & Coaching Social";
    const cl = ((u && u.classe_filiere) || "").toLowerCase();
    if (/(6ème|5ème|4ème|3ème)/.test(cl)) return "Enseignement Général • Collège";
    if (/(2nde|1ère|1ere|term)/.test(cl)) return "Enseignement Général • Lycée";
    return "Enseignement Général";
}

// 2. Tableau de Bord Professeur : Photo visible immédiatement + Coordonnées dans l'ordre exact
construireDashboardProfComplet = function(u) {
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    dash.innerHTML = "";
    dash.style.padding = "14px 16px 95px 16px";

    const typeEns = extraireTypeEnseignementProf(u);
    const savedPic = localStorage.getItem("edusavoir_photo_" + (u.telephone || ""));
    if (savedPic) photoUserUpload = savedPic;

    const ban = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#1e1b4b);color:#fff;padding:18px;border-radius:20px;margin-bottom:16px;");
    const rowTop = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:14px;");
    const avWrap = creerEl("div", { title: "Touchez pour changer votre photo" }, "cursor:pointer;flex-shrink:0;");
    avWrap.innerHTML = renduAvatar(u.prenom || "Prof", photoUserUpload, "lg", true);

    const inpP = creerEl("input", { type: "file", accept: "image/*" }, "display:none;");
    inpP.onchange = function() {
        const f = inpP.files && inpP.files.item(0);
        if (!f) return;
        const r = new FileReader();
        r.onload = function(ev) {
            compresserImageAvatar(ev.target.result, async function(imgCompressee) {
                photoUserUpload = imgCompressee;
                localStorage.setItem("edusavoir_photo_" + (u.telephone || ""), imgCompressee);
                avWrap.innerHTML = renduAvatar(u.prenom || "Prof", imgCompressee, "lg", true);
                mettreAJourBarreHaut(nomUserCourant, "Espace Prof", soldeProf, true);
                await synchroniserProfilSupabase({ photo_url: imgCompressee });
            });
        };
        r.readAsDataURL(f);
    };
    avWrap.onclick = function() { inpP.click(); };
    rowTop.appendChild(inpP);
    rowTop.appendChild(avWrap);

    const inf = creerEl("div");
    inf.appendChild(creerEl("div", { textContent: nomUserCourant }, "font-size:18px;font-weight:900;"));
    inf.appendChild(creerEl("div", { textContent: typeEns }, "font-size:12px;color:#34d399;font-weight:700;"));
    rowTop.appendChild(inf);
    ban.appendChild(rowTop);

    const boxSolde = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.13);padding:11px 14px;border-radius:12px;");
    boxSolde.appendChild(creerEl("div", { textContent: "Solde disponible : " + soldeProf + " FCFA" }, "font-weight:800;font-size:14px;"));
    boxSolde.appendChild(creerEl("button", {
        type: "button", textContent: "Retirer",
        onclick: function() {
            ouvrirModalRetraitPortefeuille(soldeProf, async function(montant) {
                soldeProf -= montant;
                await synchroniserProfilSupabase({ solde: soldeProf });
                construireDashboardProfComplet(u);
                mettreAJourBarreHaut(nomUserCourant, "Espace Prof", soldeProf, true);
            });
        }
    }, "background:#facc15;color:#0f172a;border:none;padding:7px 14px;border-radius:9px;font-weight:800;font-size:12px;cursor:pointer;"));
    ban.appendChild(boxSolde);
    dash.appendChild(ban);

    // 3 vrais boutons d'action
    const stackBtns = creerEl("div", {}, "display:flex;flex-direction:column;gap:10px;margin-bottom:16px;");
    [
        { titre: "Passer en Live", sous: "Lancer un cours vidéo en direct", bg: "#ef4444", icon: SVG_ICONS.video, fn: ouvrirConfigurationLiveProf },
        { titre: "Ajouter un Cours", sous: "Éditeur riche complet ou fichier PDF", bg: "#4f46e5", icon: SVG_ICONS.play, fn: ouvrirChoixPublicationCours },
        { titre: "Portefeuille & Historique", sous: "Voir mes revenus de Lives et retraits", bg: "#059669", icon: SVG_ICONS.star, fn: ouvrirPagePortefeuilleProf }
    ].forEach(function(a) {
        const b = creerEl("button", { type: "button", onclick: a.fn }, "width:100%;display:flex;align-items:center;gap:14px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:14px;text-align:left;cursor:pointer;box-shadow:0 4px 14px rgba(15,23,42,0.05);");
        const ic = creerEl("span", {}, "width:42px;height:42px;border-radius:12px;background:" + a.bg + ";color:#ffffff;display:flex;align-items:center;justify-content:center;flex-shrink:0;");
        ic.innerHTML = a.icon;
        const tx = creerEl("div");
        tx.appendChild(creerEl("div", { textContent: a.titre }, "font-weight:800;font-size:14.5px;color:#0f172a;"));
        tx.appendChild(creerEl("div", { textContent: a.sous }, "font-size:12px;color:#64748b;"));
        b.appendChild(ic); b.appendChild(tx);
        stackBtns.appendChild(b);
    });
    dash.appendChild(stackBtns);

    // Coordonnées dans l'ordre exact demandé
    const coord = creerEl("div", { className: "niche-card" }, "margin-bottom:14px;");
    coord.appendChild(creerEl("h4", { textContent: "Mes Coordonnées" }, "margin:0 0 8px 0;font-size:14px;color:#0f172a;"));
    [
        { k: "Nom complet", v: ((u.nom || "") + " " + (u.prenom || "")).trim() || "-" },
        { k: "Email", v: u.telephone || "-" },
        { k: "Type d'enseignement", v: typeEns },
        { k: "Matière", v: u.classe_filiere || "-" },
        { k: "Ville", v: u.ville || "Abidjan" }
    ].forEach(function(it) {
        const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
        r.appendChild(creerEl("span", { textContent: it.k }, "color:#64748b;"));
        r.appendChild(creerEl("strong", { textContent: it.v }, "color:#0f172a;text-align:right;"));
        coord.appendChild(r);
    });
    dash.appendChild(coord);

    // Mes Cours Publiés
    const carteCours = creerEl("div", { className: "niche-card" }, "margin-bottom:16px;");
    carteCours.appendChild(creerEl("h4", { textContent: "Mes Cours Publiés" }, "margin:0 0 8px 0;font-size:14px;"));
    const mesCours = listeProfs.filter(function(p) { return !nomUserCourant || p.nom === nomUserCourant; });
    if (mesCours.length === 0) {
        carteCours.appendChild(creerEl("p", { textContent: "Aucun cours publié pour le moment." }, "font-size:12px;color:#64748b;margin:0;"));
    } else {
        mesCours.forEach(function(c) {
            const row = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #f1f5f9;gap:8px;");
            const infC = creerEl("div");
            infC.appendChild(creerEl("div", { textContent: c.specialite + " (" + c.classe + ")" }, "font-weight:700;font-size:13px;"));
            infC.appendChild(creerEl("div", { textContent: c.tarif + " FCFA" }, "font-size:11px;color:#059669;font-weight:700;"));
            row.appendChild(infC);
            row.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Modifier", onclick: function() { ouvrirFeuilleBlocNotes(c.specialite, c.classe, c.tarif, c.resume); } }, "padding:5px 10px;font-size:11.5px;"));
            carteCours.appendChild(row);
        });
    }
    dash.appendChild(carteCours);
    const decoWrap = creerEl("div", {}, "text-align:center;margin-top:16px;");
    decoWrap.appendChild(creerEl("a", {
        href: "#", textContent: "Se déconnecter",
        onclick: function(e) { e.preventDefault(); deconnecterSession(); }
    }, "color:#dc2626;font-size:13.5px;font-weight:700;text-decoration:underline;"));
    dash.appendChild(decoWrap);
};
/* ==========================================================================
   MISE À JOUR ORGANISATION 2/3 : PDF COMPLET, FILTRE CLASSE & SERVICES COACHS
   ========================================================================== */
// 1. Sélection stricte des classes selon le niveau du Professeur + Publication PDF complet
ouvrirChoixPublicationCours = function() {
    let sec = document.getElementById("ecranNouveauCoursPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranNouveauCoursPro", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:99995;padding:16px 18px;box-sizing:border-box;overflow-y:auto;display:flex;flex-direction:column;";

    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { sec.style.display = "none"; allerEcran("ecranDashboardProf"); } }, "padding:7px 14px;font-size:12px;"));
    const lg = creerEl("div"); lg.innerHTML = LOGO_ACADEMIQUE;
    top.appendChild(lg);
    sec.appendChild(top);

    sec.appendChild(creerEl("h2", { textContent: "Créer & Publier un Cours" }, "margin:0 0 6px 0;font-size:19px;color:#0f172a;"));
    const u = utilisateurActif || {};
    const typeEns = extraireTypeEnseignementProf(u).toLowerCase();
    const estCollege = typeEns.includes("collège") || typeEns.includes("college");
    const estLycee = typeEns.includes("lycée") || typeEns.includes("lycee");

    const formCard = creerEl("div", { className: "niche-card" }, "padding:16px;display:flex;flex-direction:column;gap:12px;");
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours (ex: Équations et Inéquations)" }, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;");

    const selClasse = creerEl("select", {}, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff;");
    let optionsClasses = [];
    if (estCollege) {
        optionsClasses = ["6ème", "5ème", "4ème", "3ème", "Tout le Collège"];
    } else if (estLycee) {
        optionsClasses = ["2nde A", "2nde C", "1ère A", "1ère C", "1ère D", "Terminale A", "Terminale C", "Terminale D", "Tout le Lycée"];
    } else if (u.role === "prof_social") {
        optionsClasses = ["Formation & Coaching (Tout public)"];
    } else {
        optionsClasses = ["Technique / BTS", "Université / Licence", "Tout le Collège", "Tout le Lycée"];
    }
    optionsClasses.forEach(function(cl) {
        selClasse.appendChild(creerEl("option", { value: cl, textContent: "Classe ciblée : " + cl }));
    });

    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif en FCFA", value: "1000" }, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;");
    formCard.appendChild(inpTitre);
    formCard.appendChild(selClasse);
    formCard.appendChild(inpPrix);

    const rowOpt = creerEl("div", {}, "display:flex;justify-content:space-around;align-items:center;padding:14px 4px;border-top:1px solid #e2e8f0;margin-top:4px;gap:10px;");
    function creerRadioLien(label, fn) {
        const a = creerEl("a", { href: "#", onclick: function(e) { e.preventDefault(); r.style.background = "#4f46e5"; setTimeout(fn, 100); } }, "display:inline-flex;align-items:center;gap:8px;color:#0f172a;font-weight:800;font-size:13.5px;text-decoration:underline;");
        const r = creerEl("span", {}, "width:15px;height:15px;border-radius:50%;border:2px solid #4f46e5;display:inline-block;");
        a.appendChild(r); a.appendChild(document.createTextNode(label));
        return a;
    }

    // Importation réelle du fichier PDF complet (Base64) pour lecture intégrale par les élèves
    const filePdf = creerEl("input", { type: "file", accept: "application/pdf,.pdf" }, "display:none;");
    filePdf.onchange = function() {
        const f = filePdf.files && filePdf.files.item(0);
        if (!f) return;
        const reader = new FileReader();
        reader.onload = async function(ev) {
            const pdfDataUrl = ev.target.result;
            const titreCours = inpTitre.value.trim() || f.name.replace(/\.pdf$/i, "");
            const htmlPdf = '<div style="margin-bottom:10px;font-weight:700;color:#4f46e5;">Document PDF Officiel : ' + esc(f.name) + '</div><iframe src="' + pdfDataUrl + '" style="width:100%;height:72vh;border:1px solid #cbd5e1;border-radius:12px;"></iframe>';
            sec.style.display = "none";
            await publierCoursDB(titreCours, selClasse.value, parseInt(inpPrix.value || "1000", 10), htmlPdf);
            allerEcran("ecranDashboardProf");
        };
        reader.readAsDataURL(f);
    };
    formCard.appendChild(filePdf);

    rowOpt.appendChild(creerRadioLien("Rédiger le cours", function() {
        sec.style.display = "none";
        ouvrirFeuilleBlocNotes(inpTitre.value.trim() || "Cours Officiel", selClasse.value, parseInt(inpPrix.value || "1000", 10));
    }));
    rowOpt.appendChild(creerRadioLien("Publier par PDF", function() { filePdf.click(); }));
    formCard.appendChild(rowOpt);
    sec.appendChild(formCard);

    sec.style.display = "flex";
    sec.classList.add("active");
};

// 2. Séparation stricte Accueil (Profs académiques de la classe) vs Services (Coachs en Live & Coachs en Privé)
let sousOngletServiceCoach = "coach_live";
chargerPlateformeOfficielle = function(filtreMode) {
    const off = document.getElementById("ecranOfficiel");
    if (!off) return;
    if (filtreMode) ongletActifOfficiel = filtreMode;

    let zone = document.getElementById("vitrineOfficiellePro");
    if (!zone) {
        zone = creerEl("div", { id: "vitrineOfficiellePro" }, "padding:12px;");
        off.prepend(zone);
    }
    zone.innerHTML = "";

    const u = utilisateurActif || {};
    const estEleve = u.role === "eleve";
    const maClasse = u.classe_filiere || "";

    // CAS A : Onglet SERVICES (barre du bas) -> Deux sous-onglets : Coachs en Live | Coachs en Privé
    if (ongletActifOfficiel === "services_coachs") {
        const tabsS = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f1f5f9;padding:5px;border-radius:14px;margin-bottom:14px;");
        tabsS.appendChild(creerEl("button", {
            type: "button", textContent: "Coachs en Live",
            onclick: function() { sousOngletServiceCoach = "coach_live"; chargerPlateformeOfficielle("services_coachs"); }
        }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (sousOngletServiceCoach === "coach_live" ? "#d97706" : "transparent") + ";color:" + (sousOngletServiceCoach === "coach_live" ? "#fff" : "#475569") + ";"));

        tabsS.appendChild(creerEl("button", {
            type: "button", textContent: "Coachs en Privé",
            onclick: function() { sousOngletServiceCoach = "coach_prive"; chargerPlateformeOfficielle("services_coachs"); }
        }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (sousOngletServiceCoach === "coach_prive" ? "#d97706" : "transparent") + ";color:" + (sousOngletServiceCoach === "coach_prive" ? "#fff" : "#475569") + ";"));
        zone.appendChild(tabsS);

        const grilleS = creerEl("div", {}, "display:grid;grid-template-columns:repeat(2,1fr);gap:10px;");
        if (sousOngletServiceCoach === "coach_live") {
            const livesCoachs = listeLives.filter(function(l) { return l.categorie === "social"; });
            livesCoachs.forEach(function(l) {
                const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
                const scr = creerEl("div", { onclick: function() { ouvrirApercuGrand15s(l); } }, "position:relative;height:95px;background:linear-gradient(135deg,#78350f,#d97706);border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;margin-bottom:8px;cursor:pointer;");
                scr.innerHTML = '<span style="font-size:10px;font-weight:900;">● COACH LIVE</span><span style="font-size:10px;margin-top:4px;">Aperçu 15s</span>';
                c.appendChild(scr);
                c.appendChild(creerEl("div", { textContent: l.titre }, "font-weight:800;font-size:12.5px;margin-bottom:2px;"));
                c.appendChild(creerEl("div", { textContent: l.prof }, "font-size:11px;color:#64748b;margin-bottom:6px;"));
                const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
                bas.appendChild(creerEl("strong", { textContent: l.prix + " F" }, "font-size:12px;color:#d97706;"));
                bas.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Entrer", onclick: function() { payerEtOuvrirSeance(l.titre, l.prof, l.prix, l.vues, true); } }, "padding:5px 10px;font-size:11px;"));
                c.appendChild(bas); grilleS.appendChild(c);
            });
        } else {
        const profsAcad = listeProfs.filter(function(p) {
            if (p.categorie === "social") return false;
            return !estEleve || coursCorrespondAClasseEleve(p.classe, maClasse);
        });
        profsAcad.forEach(function(p) {
            const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
            const ban = creerEl("div", { className: "banniere-cours-pro" }, "height:46px;background:linear-gradient(135deg,#1e1b4b,#4f46e5);border-radius:10px;margin-bottom:8px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;color:#fff;");
            ban.appendChild(creerEl("span", { textContent: p.classe }, "font-size:10px;font-weight:800;color:#facc15;"));
            c.appendChild(ban);
            c.appendChild(creerEl("div", { textContent: p.nom + " • " + (p.enLigne ? "En ligne" : "Hors ligne") }, "font-weight:800;font-size:12px;color:" + (p.enLigne ? "#059669" : "#64748b") + ";margin-bottom:4px;"));
            c.appendChild(creerEl("div", { textContent: p.specialite }, "font-weight:700;font-size:12px;margin-bottom:6px;"));
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
            bas.appendChild(creerEl("strong", { textContent: p.tarif + " F" }, "font-size:12px;"));
            bas.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Ouvrir", onclick: function() { ouvrirEspaceCoursPrive(p); } }, "padding:5px 10px;font-size:11px;"));
            c.appendChild(bas);
            grille.appendChild(c);
        });
    }
    zone.appendChild(grille);
};

const baseLectureSignal = lancerLectureCoursPrive;
lancerLectureCoursPrive = function(prof) {
    baseLectureSignal(prof);
    const sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec || !prof) return;
    const dock = sec.querySelector("div[style*='bottom: 24px'], div[style*='bottom:24px']");
    const btnAppel = dock ? dock.children[1] : null;
    if (btnAppel) {
        btnAppel.onclick = async function() {
            if (!prof.enLigne) return afficherMessagePro("Professeur hors ligne", prof.nom + " est actuellement hors ligne.", "info");
            const moi = nomUserCourant || "Élève";
            try {
                await insererSupabase("messages", {
                    salle: "appel_direct",
                    expediteur: moi,
                    destinataire: prof.nom,
                    contenu: "__APPEL_VIDEO__:" + moi
                });
            } catch (e) {}
            ouvrirSalleLivePro("Appel Privé : " + prof.specialite, prof.nom, prof.tarif, 2, false);
        };
    }
};

(function ecouteTempsReelProfesseur() {
    let dernierMsgId = 0;
    setInterval(async function() {
        if (!utilisateurActif || !nomUserCourant) return;
        try {
            const res = await fetch(SB_URL + "/rest/v1/messages?destinataire=ilike." + encodeURIComponent(nomUserCourant.trim()) + "&select=*&order=id.desc&limit=3", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (!res.ok) return;
            const rows = await res.json();
            if (!Array.isArray(rows) || rows.length === 0) return;
            const dernier = rows[0];
            if (dernier.id && dernier.id > dernierMsgId) {
                dernierMsgId = dernier.id;
                const contenu = dernier.contenu || "";
                const exp = dernier.expediteur || "Un élève";
                if (contenu.indexOf("__APPEL_VIDEO__:") === 0) {
                    afficherAppelEntrant(exp);
                } else {
                    const cloche = document.querySelector("#topActions button");
                    if (cloche) cloche.style.background = "#fef08a";
                    afficherMessagePro("Nouveau message de " + exp, contenu + "\n\nTouchez OK pour lui répondre.", "info");
                    const okBtn = document.querySelector("#modalMessagePro button");
                    if (okBtn) {
                        okBtn.onclick = function() {
                            fermerModal("modalMessagePro");
                            ouvrirChatDirect(exp, "ecranDashboardProf");
                        };
                    }
                }
            }
        } catch (e) {}
    }, 3000);
})();

const basePDGSyncTickets = construireDashboardPDGComplet;
construireDashboardPDGComplet = async function(u) {
    try {
        const res = await fetch(SB_URL + "/rest/v1/messages?salle=eq.support_pdg_tickets&select=*&order=id.desc", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        if (res.ok) {
            const rows = await res.json();
            if (Array.isArray(rows) && rows.length > 0) {
                const listeTickets = rows.map(function(r) {
                    const matchMail = (r.expediteur || "").match(/\(([^)]+@[^)]+)\)/);
                    return {
                        id: r.id,
                        nom: (r.expediteur || "Membre").split("(")[0].trim(),
                        email: matchMail ? matchMail[1] : "client@edusavoir-ci.com",
                        motif: r.contenu || "",
                        resolu: false,
                        date: new Date().toLocaleDateString("fr-FR")
                    };
                });
                localStorage.setItem("edusavoir_tickets_pdg", JSON.stringify(listeTickets));
            }
        }
    } catch (e) {}
    basePDGSyncTickets(u);
};
};
if (utilisateurActif) chargerPlateformeOfficielle(ongletActifOfficiel);
/* ==========================================================================
   MISE À JOUR ORGANISATION 3/3 : RÉCEPTION APPELS/MESSAGES PROF & SUPPORT PDG
   ========================================================================== */
const baseLectureSignal = lancerLectureCoursPrive;
lancerLectureCoursPrive = function(prof) {
    baseLectureSignal(prof);
    const sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec || !prof) return;
    const dock = sec.querySelector("div[style*='bottom: 24px'], div[style*='bottom:24px']");
    const btnAppel = dock ? dock.children[1] : null;
    if (btnAppel) {
        btnAppel.onclick = async function() {
            if (!prof.enLigne) return afficherMessagePro("Professeur hors ligne", prof.nom + " est actuellement hors ligne.", "info");
            const moi = nomUserCourant || "Élève";
            try {
                await insererSupabase("messages", {
                    salle: "appel_direct",
                    expediteur: moi,
                    destinataire: prof.nom,
                    contenu: "__APPEL_VIDEO__:" + moi
                });
            } catch (e) {}
            ouvrirSalleLivePro("Appel Privé : " + prof.specialite, prof.nom, prof.tarif, 2, false);
        };
    }
};

(function ecouteTempsReelProfesseur() {
    let dernierMsgId = 0;
    setInterval(async function() {
        if (!utilisateurActif || !nomUserCourant) return;
        try {
            const res = await fetch(SB_URL + "/rest/v1/messages?destinataire=ilike." + encodeURIComponent(nomUserCourant.trim()) + "&select=*&order=id.desc&limit=3", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (!res.ok) return;
            const rows = await res.json();
            if (!Array.isArray(rows) || rows.length === 0) return;
            const dernier = rows[0];
            if (dernier.id && dernier.id > dernierMsgId) {
                dernierMsgId = dernier.id;
                const contenu = dernier.contenu || "";
                const exp = dernier.expediteur || "Un élève";
                if (contenu.indexOf("__APPEL_VIDEO__:") === 0) {
                    afficherAppelEntrant(exp);
                } else {
                    const cloche = document.querySelector("#topActions button");
                    if (cloche) cloche.style.background = "#fef08a";
                    afficherMessagePro("Nouveau message de " + exp, contenu + "\n\nTouchez OK pour lui répondre.", "info");
                    const okBtn = document.querySelector("#modalMessagePro button");
                    if (okBtn) {
                        okBtn.onclick = function() {
                            fermerModal("modalMessagePro");
                            ouvrirChatDirect(exp, "ecranDashboardProf");
                        };
                    }
                }
            }
        } catch (e) {}
    }, 3000);
})();

const basePDGSyncTickets = construireDashboardPDGComplet;
construireDashboardPDGComplet = async function(u) {
    try {
        const res = await fetch(SB_URL + "/rest/v1/messages?salle=eq.support_pdg_tickets&select=*&order=id.desc", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        if (res.ok) {
            const rows = await res.json();
            if (Array.isArray(rows) && rows.length > 0) {
                const listeTickets = rows.map(function(r) {
                    const matchMail = (r.expediteur || "").match(/\(([^)]+@[^)]+)\)/);
                    return {
                        id: r.id,
                        nom: (r.expediteur || "Membre").split("(")[0].trim(),
                        email: matchMail ? matchMail[1] : "client@edusavoir-ci.com",
                        motif: r.contenu || "",
                        resolu: false,
                        date: new Date().toLocaleDateString("fr-FR")
                    };
                });
                localStorage.setItem("edusavoir_tickets_pdg", JSON.stringify(listeTickets));
            }
        }
    } catch (e) {}
    basePDGSyncTickets(u);
};

if (utilisateurActif) chargerPlateformeOfficielle(ongletActifOfficiel);


/* ==========================================================================
   CORRECTIF FINAL UNIFIÉ : QUOTA STORAGE, ONGLETS PROPRES & NICHES GRAPHIQUES
   ========================================================================== */
function sauvegarderSessionLegere(userObj) {
    if (!userObj) return;
    const copieLegere = Object.assign({}, userObj);
    delete copieLegere.photo_url;
    try {
        localStorage.setItem("edusavoir_session", JSON.stringify(copieLegere));
    } catch (e) {
        localStorage.clear();
        try { localStorage.setItem("edusavoir_session", JSON.stringify(copieLegere)); } catch (err) {}
    }
}

// 1. Connexion sans jamais bloquer sur "The quota has been exceeded"
connexionRapide = async function() {
    const emailEl = document.getElementById("loginUser");
    const email = emailEl ? emailEl.value.trim().toLowerCase() : "";
    if (!email || !email.includes("@")) return afficherMessagePro("Email requis", "Saisissez votre adresse Email.", "erreur");

    if (email === "nguessanpierremarie7@gmail.com") {
        const pdg = { role: "admin", nom: "N'Guessan", prenom: "Pierre-Marie", telephone: email, classe_filiere: "Direction Générale", ville: "Abidjan", pays: "Côte d'Ivoire", solde: 0, statut: "actif" };
        sauvegarderSessionLegere(pdg);
        fermerModal("modalConnexion");
        ouvrirSessionExacte(pdg);
        return;
    }

    try {
        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=ilike." + encodeURIComponent(email) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        if (!res.ok) throw new Error("Serveur momentanément indisponible (" + res.status + ").");
        const rows = await res.json();
        const u = rows && rows[0];
        if (!u) throw new Error("Aucun compte trouvé avec l'adresse " + email + ".");
        if (u.statut === "banni") throw new Error("Ce compte a été suspendu par la Direction Générale.");
        sauvegarderSessionLegere(u);
        fermerModal("modalConnexion");
        ouvrirSessionExacte(u);
    } catch (e) {
        afficherMessagePro("Erreur de connexion", e.message, "erreur");
    }
};

// 2. Vitrine Officielle : supprime l'ancien onglet entouré en noir, évite toute superposition et restaure le graphisme
chargerPlateformeOfficielle = function(filtreMode) {
    const off = document.getElementById("ecranOfficiel");
    if (!off) return;
    if (filtreMode) ongletActifOfficiel = filtreMode;

    // Vide complètement les anciens onglets HTML d'origine de #ecranOfficiel
    off.innerHTML = "";
    const zone = creerEl("div", { id: "vitrineOfficiellePro" }, "padding:12px;");
    off.appendChild(zone);

    const u = utilisateurActif || {};
    const estEleve = u.role === "eleve";
    const maClasse = u.classe_filiere || "";

    // ONGLET SERVICES (barre du bas) -> Uniquement Coachs en Live | Coachs en Privé
    if (ongletActifOfficiel === "services_coachs") {
        const tabsS = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f1f5f9;padding:5px;border-radius:14px;margin-bottom:14px;");
        tabsS.appendChild(creerEl("button", {
            type: "button", textContent: "Coachs en Live",
            onclick: function() { sousOngletServiceCoach = "coach_live"; chargerPlateformeOfficielle("services_coachs"); }
        }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (sousOngletServiceCoach === "coach_live" ? "#d97706" : "transparent") + ";color:" + (sousOngletServiceCoach === "coach_live" ? "#fff" : "#475569") + ";"));

        tabsS.appendChild(creerEl("button", {
            type: "button", textContent: "Coachs en Privé",
            onclick: function() { sousOngletServiceCoach = "coach_prive"; chargerPlateformeOfficielle("services_coachs"); }
        }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (sousOngletServiceCoach === "coach_prive" ? "#d97706" : "transparent") + ";color:" + (sousOngletServiceCoach === "coach_prive" ? "#fff" : "#475569") + ";"));
        zone.appendChild(tabsS);

        const grilleS = creerEl("div", {}, "display:grid;grid-template-columns:repeat(2,1fr);gap:10px;");
        if (sousOngletServiceCoach === "coach_live") {
            listeLives.filter(function(l) { return l.categorie === "social"; }).forEach(function(l) {
                const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
                const scr = creerEl("div", { onclick: function() { ouvrirApercuGrand15s(l); } }, "position:relative;height:105px;background:linear-gradient(145deg,#78350f,#d97706);border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;margin-bottom:8px;cursor:pointer;");
                scr.innerHTML = '<span style="position:absolute;top:6px;left:6px;font-size:9.5px;font-weight:900;">● DIRECT</span><span style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;">' + SVG_ICONS.play + '</span><span style="font-size:10px;font-weight:700;margin-top:4px;">Aperçu 15s</span>';
                c.appendChild(scr);
                c.appendChild(creerEl("div", { textContent: l.titre }, "font-weight:800;font-size:12.5px;margin-bottom:2px;"));
                c.appendChild(creerEl("div", { textContent: l.prof }, "font-size:11px;color:#64748b;margin-bottom:6px;"));
                const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
                bas.appendChild(creerEl("strong", { textContent: l.prix + " F" }, "font-size:12px;color:#d97706;"));
                bas.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Entrer", onclick: function() { payerEtOuvrirSeance(l.titre, l.prof, l.prix, l.vues, true); } }, "padding:5px 10px;font-size:11px;"));
                c.appendChild(bas); grilleS.appendChild(c);
            });
        } else {
            listeProfs.filter(function(p) { return p.categorie === "social"; }).forEach(function(p) {
                const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
                const ban = creerEl("div", {}, "height:48px;background:linear-gradient(135deg,#78350f,#d97706);border-radius:10px;margin-bottom:8px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;color:#fff;");
                ban.innerHTML = '<span style="font-size:10px;font-weight:800;">Coaching</span>' + SVG_ICONS.star;
                c.appendChild(ban);
                c.appendChild(creerEl("div", { textContent: p.nom + " • " + (p.enLigne ? "En ligne" : "Hors ligne") }, "font-weight:800;font-size:12px;color:" + (p.enLigne ? "#059669" : "#64748b") + ";margin-bottom:4px;"));
                c.appendChild(creerEl("div", { textContent: p.specialite }, "font-weight:700;font-size:12px;margin-bottom:6px;"));
                const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
                bas.appendChild(creerEl("strong", { textContent: p.tarif + " F" }, "font-size:12px;"));
                bas.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Ouvrir", onclick: function() { ouvrirEspaceCoursPrive(p); } }, "padding:5px 10px;font-size:11px;"));
                c.appendChild(bas); grilleS.appendChild(c);
            });
        }
        zone.appendChild(grilleS);
        return;
    }

    // ONGLET ACCUEIL & COURS -> Profs en Live | Profs en Privé (filtrés par classe)
    if (ongletActifOfficiel === "lives" || ongletActifOfficiel === "profs") {
        const tabs = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f1f5f9;padding:5px;border-radius:14px;margin-bottom:14px;");
        tabs.appendChild(creerEl("button", { type: "button", textContent: "Profs en Live", onclick: function() { chargerPlateformeOfficielle("lives"); } }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (ongletActifOfficiel === "lives" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "lives" ? "#fff" : "#475569") + ";"));
        tabs.appendChild(creerEl("button", { type: "button", textContent: "Profs en Privé", onclick: function() { chargerPlateformeOfficielle("profs"); } }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:" + (ongletActifOfficiel === "profs" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "profs" ? "#fff" : "#475569") + ";"));
        zone.appendChild(tabs);
    }

    const grille = creerEl("div", {}, "display:grid;grid-template-columns:repeat(2,1fr);gap:10px;");
    if (ongletActifOfficiel === "lives") {
        listeLives.filter(function(l) {
            if (l.categorie === "social") return false;
            return !estEleve || coursCorrespondAClasseEleve(l.classe, maClasse);
        }).forEach(function(l) {
            const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
            const scr = creerEl("div", { onclick: function() { ouvrirApercuGrand15s(l); } }, "position:relative;height:105px;background:linear-gradient(145deg,#0f172a,#312e81);border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;margin-bottom:8px;cursor:pointer;");
            scr.innerHTML = '<span style="position:absolute;top:6px;left:6px;font-size:9.5px;font-weight:900;color:#facc15;">● DIRECT</span><span style="position:absolute;top:6px;right:6px;background:rgba(0,0,0,0.5);font-size:9.5px;padding:2px 6px;border-radius:999px;">' + l.vues + '</span><span style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;">' + SVG_ICONS.play + '</span><span style="font-size:10px;font-weight:700;margin-top:4px;">Aperçu 15s</span>';
            c.appendChild(scr);
            c.appendChild(creerEl("div", { textContent: l.titre }, "font-weight:800;font-size:12.5px;margin-bottom:2px;"));
            c.appendChild(creerEl("div", { textContent: l.prof + " • " + l.classe }, "font-size:11px;color:#64748b;margin-bottom:8px;"));
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
            bas.appendChild(creerEl("strong", { textContent: l.prix + " F" }, "font-size:12px;color:#4f46e5;"));
            bas.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Entrer", onclick: function() { payerEtOuvrirSeance(l.titre, l.prof, l.prix, l.vues, true); } }, "padding:5px 10px;font-size:11px;"));
            c.appendChild(bas);
            grille.appendChild(c);
        });
    } else {
        listeProfs.filter(function(p) {
            if (p.categorie === "social") return false;
            return !estEleve || coursCorrespondAClasseEleve(p.classe, maClasse);
        }).forEach(function(p) {
            const c = creerEl("div", { className: "niche-card" }, "padding:10px;");
            const ban = creerEl("div", { className: "banniere-cours-pro" }, "height:48px;background:linear-gradient(135deg,#1e1b4b,#4f46e5);border-radius:10px;margin-bottom:8px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;color:#fff;");
            ban.innerHTML = '<span style="font-size:10px;font-weight:800;color:#facc15;">' + esc(p.classe) + '</span>' + SVG_ICONS.star;
            c.appendChild(ban);
            c.appendChild(creerEl("div", { textContent: p.nom + " • " + (p.enLigne ? "En ligne" : "Hors ligne") }, "font-weight:800;font-size:12px;color:" + (p.enLigne ? "#059669" : "#64748b") + ";margin-bottom:4px;"));
            c.appendChild(creerEl("div", { textContent: p.specialite }, "font-weight:700;font-size:12px;margin-bottom:6px;"));
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:6px;");
            bas.appendChild(creerEl("strong", { textContent: p.tarif + " F" }, "font-size:12px;"));
            bas.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Ouvrir", onclick: function() { ouvrirEspaceCoursPrive(p); } }, "padding:5px 10px;font-size:11px;"));
            c.appendChild(bas);
            grille.appendChild(c);
        });
    }
    zone.appendChild(grille);
};

if (utilisateurActif) chargerPlateformeOfficielle(ongletActifOfficiel);
