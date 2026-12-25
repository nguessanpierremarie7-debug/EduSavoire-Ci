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
