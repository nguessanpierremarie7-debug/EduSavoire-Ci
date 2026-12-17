/* ==========================================================================
   EDUSAVOIR CI — APPLICATION COMPLÈTE, PROPRE & SÉCURISÉE (BLOC 1/6)
   ========================================================================== */
const SB_URL = "https://edusavoire-api.nguessanpierremarie7" + ".workers.dev";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjc2tvdHliZHFpcmlveHd5d3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODY4MjUsImV4cCI6MjExMTU2MjgyNX0.63Wp6Uvv5kB6khIOYJRattRT18Jy9WdQzjlByJ00DbA";

function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function creerEl(tag, props, styleTxt) {
    const el = document.createElement(tag);
    if (props) Object.assign(el, props);
    if (styleTxt) el.style.cssText = styleTxt;
    return el;
}

const SVG_ICONS = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    ai: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="3"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="18" x2="12" y2="21"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/></svg>',
    settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    logout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    check: '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
};

let utilisateurActif = null;
let soldeEleve = 0;
let soldeProf = 0;
let nomUserCourant = "";
let infoEleveCourant = null;
let photoUserUpload = null;
let authModeChoisie = "Email";
let eleveDraft = {};
let profDraft = {};
let noteEtoileChoisie = 5;

const listeLives = new Array(
    { id: 1, titre: "Équations & Systèmes (3ème)", matiere: "Mathématiques", classe: "3ème", prof: "Awa K.", prix: 1000, enLigne: true, vues: 42 },
    { id: 2, titre: "La Transmission Synaptique (Tle D)", matiere: "SVT", classe: "Terminale D", prof: "Dr. Koné Y.", prix: 1500, enLigne: true, vues: 68 },
    { id: 3, titre: "Technique Vocale & Chant Moderne", matiere: "Musique", classe: "Social", prof: "Sarah B.", prix: 1000, enLigne: true, vues: 29 }
);

const listeProfs = new Array(
    { id: 101, nom: "Awa K.", specialite: "Mathématiques & Physique", classe: "3ème", tarif: 1500, note: "4.9", enLigne: true, bio: "Professeure certifiée collège, spécialiste préparation BEPC." },
    { id: 102, nom: "Dr. Koné Y.", specialite: "SVT & Chimie", classe: "Terminale D", tarif: 2000, note: "5.0", enLigne: true, bio: "Docteur en biologie, encadrement intensif Baccalauréat." },
    { id: 103, nom: "M. Traoré S.", specialite: "Comptabilité & Gestion G2", classe: "Technique", tarif: 1500, note: "4.8", enLigne: false, bio: "Expert comptable et formateur lycées techniques." },
    { id: 104, nom: "Sarah B.", specialite: "Chant & Coaching Vocal", classe: "Social", tarif: 1000, note: "4.9", enLigne: true, bio: "Coach vocale professionnelle, cours particuliers et collectifs." }
);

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


/* ==========================================================================
   BLOC 2/6 : NAVIGATION, PAGE BIENVENUE POST-CODE OTP & SUPABASE AUTH
   ========================================================================== */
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

function ouvrirPageBienvenueValidee(donneesUser) {
    let sec = document.getElementById("ecranBienvenueValidee");
    if (!sec) {
        sec = creerEl("section", { id: "ecranBienvenueValidee", className: "screen" }, "padding:24px 16px;max-width:480px;margin:0 auto;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";

    const carte = creerEl("div", { className: "card" }, "padding:28px 20px;border-radius:24px;background:#ffffff;text-align:center;box-shadow:0 16px 40px rgba(15,23,42,0.08);");
    const iconeWrap = creerEl("div", {}, "margin-bottom:14px;display:flex;justify-content:center;");
    iconeWrap.innerHTML = SVG_ICONS.check;
    carte.appendChild(iconeWrap);

    carte.appendChild(creerEl("div", { textContent: "COMPTE VÉRIFIÉ & ACTIVÉ" }, "font-size:11px;font-weight:800;letter-spacing:1px;color:#10b981;margin-bottom:6px;"));
    carte.appendChild(creerEl("h2", { textContent: "Bienvenue sur EduSavoir CI, " + (donneesUser.prenom || "") + " !" }, "font-size:22px;font-weight:900;color:#0f172a;margin-bottom:10px;"));
    carte.appendChild(creerEl("p", {
        textContent: "Votre adresse Email a été confirmée avec succès. Votre espace personnel est maintenant prêt pour apprendre, suivre des cours en direct et échanger avec nos professeurs certifiés."
    }, "font-size:13.5px;color:#475569;line-height:1.6;margin-bottom:22px;"));

    const resume = creerEl("div", {}, "background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;margin-bottom:20px;text-align:left;font-size:12.5px;");
    resume.appendChild(creerEl("div", { textContent: "Profil : " + (donneesUser.role === "eleve" ? "Apprenant (" + (donneesUser.classe_filiere || "") + ")" : "Enseignant / Formateur") }, "font-weight:700;color:#0f172a;margin-bottom:4px;"));
    resume.appendChild(creerEl("div", { textContent: "Identifiant : " + (donneesUser.telephone || "") }, "color:#64748b;"));
    carte.appendChild(resume);

    carte.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Accéder à mon espace maintenant →",
        onclick: function() { ouvrirSessionExacte(donneesUser); }
    }, "width:100%;padding:13px;font-size:14px;font-weight:800;"));

    sec.appendChild(carte);
    allerEcran("ecranBienvenueValidee");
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
    let dernierErr = "Code invalide ou expiré";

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
            headers: {
                "apikey": SB_KEY,
                "Authorization": "Bearer " + sessionAuth.access_token,
                "Content-Type": "application/json"
            },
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
            "apikey": SB_KEY,
            "Authorization": "Bearer " + SB_KEY,
            "Content-Type": "application/json",
            "Prefer": conflit ? "resolution=merge-duplicates,return=representation" : "return=representation"
        },
        body: JSON.stringify(donnees)
    });
    return res.ok;
}


/* ==========================================================================
   BLOC 3/6 : PARCOURS INSCRIPTION ÉLÈVE 100% EMAIL (ÉCRAN GARANTI)
   ========================================================================== */
function passerAuChoix(mode) {
    authModeChoisie = mode;
    allerEcran("ecranChoix");
}

function ouvrirEcranInscriptionGaranti(titreSection, initFn) {
    let sec = document.getElementById("ecranInscriptionGaranti");
    if (!sec) {
        sec = creerEl("section", { id: "ecranInscriptionGaranti", className: "screen" }, "padding:16px;max-width:480px;margin:0 auto;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() { allerEcran("ecranChoix"); }
    }, "margin-bottom:14px;font-size:12px;padding:7px 12px;"));

    const carte = creerEl("div", { className: "card" }, "padding:18px;border-radius:18px;background:#ffffff;");
    carte.appendChild(creerEl("div", { textContent: titreSection }, "font-size:11px;font-weight:800;color:#4f46e5;margin-bottom:6px;"));
    const zoneForm = creerEl("div", { id: "zoneFormUniversel" });
    carte.appendChild(zoneForm);
    sec.appendChild(carte);

    allerEcran("ecranInscriptionGaranti");
    initFn(zoneForm);
}

function preparerInscriptionEleve(cursus) {
    eleveDraft = { cursus: cursus || "college" };
    ouvrirEcranInscriptionGaranti("INSCRIPTION ÉLÈVE • CÔTE D'IVOIRE", function() {
        afficherEtapeEleve(1);
    });
}

let otpEnvoyeEleve = false;
function afficherEtapeEleve(etape) {
    const box = document.getElementById("zoneFormUniversel") || document.getElementById("formInscription");
    if (!box) return;
    box.innerHTML = "";

    if (etape === 1) {
        box.appendChild(creerEl("h3", { textContent: "Étape 1/3 : Identité de l'Élève" }));
        box.appendChild(creerEl("input", { type: "text", id: "elNom", placeholder: "Votre Nom de famille", value: eleveDraft.nom || "" }));
        box.appendChild(creerEl("input", { type: "text", id: "elPrenom", placeholder: "Votre Prénom", value: eleveDraft.prenom || "" }));
        box.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Continuer →", onclick: function() { validerEtapeEleve(1); } }, "width:100%;"));
    } else if (etape === 2) {
        box.appendChild(creerEl("h3", { textContent: "Étape 2/3 : Classe & Ville" }));
        const sel = creerEl("select", { id: "elClasse" });
        let listes = new Array("6ème", "5ème", "4ème", "3ème (BEPC)");
        if (eleveDraft.cursus === "lycee") listes = new Array("2nde A", "2nde C", "1ère D", "Terminale A", "Terminale C", "Terminale D (BAC)");
        if (eleveDraft.cursus === "technique") listes = new Array("Technique G1/G2", "Technique F1/F2/F3", "Brevet de Technicien (BT)");
        if (eleveDraft.cursus === "universite") listes = new Array("BTS 1/2", "Licence (L1/L2/L3)", "Master");
        listes.forEach(function(c) { sel.appendChild(creerEl("option", { value: c, textContent: c })); });
        box.appendChild(sel);
        box.appendChild(creerEl("input", { type: "text", id: "elVille", placeholder: "Votre ville (ex: Abidjan)", value: eleveDraft.ville || "Abidjan" }));
        box.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Continuer →", onclick: function() { validerEtapeEleve(2); } }, "width:100%;"));
    } else if (etape === 3) {
        otpEnvoyeEleve = false;
        box.appendChild(creerEl("h3", { textContent: "Étape 3/3 : Sécurité Email & Mot de passe" }));
        box.appendChild(creerEl("p", { textContent: "Un code à 6 chiffres valable 10 minutes sera envoyé sur votre Email." }, "font-size:12px;color:#64748b;"));
        box.appendChild(creerEl("input", { type: "email", id: "elEmail", placeholder: "Votre adresse Email (ex: nom@gmail.com)" }));
        box.appendChild(creerEl("input", { type: "password", id: "elPass", placeholder: "Créer un mot de passe (6 caractères min)" }));
        const zoneOtp = creerEl("div", { id: "zoneOtpEleve" }, "display:none;margin-top:8px;");
        zoneOtp.appendChild(creerEl("input", { type: "tel", id: "elOtpCode", placeholder: "Code à 6 chiffres reçu par email", maxLength: 6 }));
        box.appendChild(zoneOtp);
        box.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", id: "btnOtpEleve", textContent: "Recevoir mon code par Email", onclick: lancerInscriptionEmailEleve }, "width:100%;"));
    }
}

function validerEtapeEleve(etape) {
    if (etape === 1) {
        const nom = document.getElementById("elNom").value.trim();
        const prenom = document.getElementById("elPrenom").value.trim();
        if (!nom || !prenom) return afficherMessagePro("Champs requis", "Veuillez renseigner votre nom et votre prénom.", "erreur");
        eleveDraft.nom = nom;
        eleveDraft.prenom = prenom;
        afficherEtapeEleve(2);
    } else if (etape === 2) {
        eleveDraft.classe = document.getElementById("elClasse").value;
        eleveDraft.ville = document.getElementById("elVille").value.trim() || "Abidjan";
        afficherEtapeEleve(3);
    }
}

async function lancerInscriptionEmailEleve() {
    const email = document.getElementById("elEmail").value.trim().toLowerCase();
    const pass = document.getElementById("elPass").value.trim();
    const btn = document.getElementById("btnOtpEleve");
    if (!email || !email.includes("@")) return afficherMessagePro("Email invalide", "Entrez une adresse Email valide.", "erreur");
    if (pass.length < 6) return afficherMessagePro("Mot de passe court", "Le mot de passe doit contenir au moins 6 caractères.", "erreur");

    try {
        if (!otpEnvoyeEleve) {
            btn.innerText = "Envoi du code..."; btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeEleve = true;
            document.getElementById("zoneOtpEleve").style.display = "block";
            btn.innerText = "Valider le code & Créer mon compte"; btn.disabled = false;
            afficherMessagePro("Code envoyé", "Un code à 6 chiffres a été envoyé à " + email + " (valable 10 minutes).", "succes");
        } else {
            const code = document.getElementById("elOtpCode").value;
            if (code.replace(/\D/g, "").length < 6) return afficherMessagePro("Code incomplet", "Saisissez les 6 chiffres reçus par email.", "erreur");
            btn.innerText = "Création sécurisée..."; btn.disabled = true;
            await verifierCodeEtDefinirMotDePasse(email, code, pass);

            const donnees = {
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville, telephone: email,
                classe_filiere: eleveDraft.classe, solde: 0, cni_verifiee: false, statut: "actif"
            };
            await sauvegarderDB("utilisateurs", donnees, "telephone");
            localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
            ouvrirPageBienvenueValidee(donnees);
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeEleve ? "Valider le code & Créer mon compte" : "Recevoir mon code par Email";
        afficherMessagePro("Erreur d'inscription", e.message, "erreur");
    }
}


/* ==========================================================================
   BLOC 4/6 : INSCRIPTION PROFESSEUR 100% EMAIL + CONNEXION SÉCURISÉE
   ========================================================================== */
function preparerInscriptionProf(type, cursus) {
    profDraft = { type: type || "prof_academique", cursus: cursus || "Général" };
    ouvrirEcranInscriptionGaranti("INSCRIPTION ENSEIGNANT / FORMATEUR (20 ANS+)", function() {
        afficherEtapeProf(1);
    });
}

let otpEnvoyeProf = false;
function afficherEtapeProf(etape) {
    const box = document.getElementById("zoneFormUniversel") || document.getElementById("formProfSteps");
    if (!box) return;
    box.innerHTML = "";

    if (etape === 1) {
        box.appendChild(creerEl("h3", { textContent: "Étape 1/4 : Identité & Âge (20 ans minimum)" }));
        box.appendChild(creerEl("input", { type: "text", id: "pNom", placeholder: "Nom de famille", value: profDraft.nom || "" }));
        box.appendChild(creerEl("input", { type: "text", id: "pPrenom", placeholder: "Prénom", value: profDraft.prenom || "" }));
        const sel = creerEl("select", { id: "pSexe" });
        sel.appendChild(creerEl("option", { value: "M", textContent: "Homme" }));
        sel.appendChild(creerEl("option", { value: "F", textContent: "Femme" }));
        box.appendChild(sel);
        box.appendChild(creerEl("input", { type: "number", id: "pAge", placeholder: "Votre âge (20 ans minimum)", min: 20, max: 80, value: profDraft.age || "" }));
        box.appendChild(creerEl("input", { type: "text", id: "pVille", placeholder: "Ville (ex: Abidjan)", value: profDraft.ville || "Abidjan" }));
        box.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Continuer →", onclick: function() { validerEtapeProf(1); } }, "width:100%;"));
    } else if (etape === 2) {
        box.appendChild(creerEl("h3", { textContent: "Étape 2/4 : Spécialité & Présentation" }));
        box.appendChild(creerEl("input", { type: "text", id: "pSpecialite", placeholder: "Matière ou domaine (ex: Mathématiques, Chant...)", value: profDraft.specialite || "" }));
        box.appendChild(creerEl("textarea", { id: "pBio", rows: 3, placeholder: "Présentez votre parcours et votre méthode...", value: profDraft.bio || "" }));
        box.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Continuer →", onclick: function() { validerEtapeProf(2); } }, "width:100%;"));
    } else if (etape === 3) {
        box.appendChild(creerEl("h3", { textContent: "Étape 3/4 : Tarif Cours Privé (FCFA)" }));
        box.appendChild(creerEl("input", { type: "number", id: "pTarif", placeholder: "Tarif d'une séance (ex: 1500)", value: profDraft.tarif || "1500" }));
        box.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Continuer →", onclick: function() { validerEtapeProf(3); } }, "width:100%;"));
    } else if (etape === 4) {
        otpEnvoyeProf = false;
        box.appendChild(creerEl("h3", { textContent: "Étape 4/4 : Pièce d'identité & Sécurité Email" }));
        box.appendChild(creerEl("p", { textContent: "Validation 100% par Email (aucun SMS requis)." }, "font-size:12px;color:#64748b;"));
        box.appendChild(creerEl("div", { textContent: "1. Photo/Scan CNI ou Passeport :" }, "font-size:12px;font-weight:700;margin-bottom:4px;"));
        box.appendChild(creerEl("input", { type: "file", id: "pScanCNI", accept: "image/*,.pdf" }));
        box.appendChild(creerEl("div", { textContent: "2. Votre Email & Mot de passe :" }, "font-size:12px;font-weight:700;margin-bottom:4px;"));
        box.appendChild(creerEl("input", { type: "email", id: "pEmail", placeholder: "Votre adresse Email (ex: prof@gmail.com)" }));
        box.appendChild(creerEl("input", { type: "password", id: "pPass", placeholder: "Créer un mot de passe (6 caractères min)" }));
        const zoneOtp = creerEl("div", { id: "zoneOtpProf" }, "display:none;margin-top:8px;");
        zoneOtp.appendChild(creerEl("input", { type: "tel", id: "pOtpCode", placeholder: "Code à 6 chiffres reçu par email", maxLength: 6 }));
        box.appendChild(zoneOtp);
        box.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", id: "btnOtpProf", textContent: "Recevoir mon code par Email", onclick: lancerInscriptionEmailProf }, "width:100%;"));
    }
}

function validerEtapeProf(etape) {
    if (etape === 1) {
        const nom = document.getElementById("pNom").value.trim();
        const prenom = document.getElementById("pPrenom").value.trim();
        const age = parseInt(document.getElementById("pAge").value || "0", 10);
        if (!nom || !prenom) return afficherMessagePro("Champs requis", "Entrez votre nom et prénom.", "erreur");
        if (age < 20) return afficherMessagePro("Âge insuffisant", "Vous devez avoir au moins 20 ans pour enseigner sur EduSavoir CI.", "erreur");
        profDraft.nom = nom; profDraft.prenom = prenom; profDraft.age = age;
        profDraft.sexe = document.getElementById("pSexe").value;
        profDraft.ville = document.getElementById("pVille").value.trim() || "Abidjan";
        afficherEtapeProf(2);
    } else if (etape === 2) {
        profDraft.specialite = document.getElementById("pSpecialite").value.trim() || "Enseignement Général";
        profDraft.bio = document.getElementById("pBio").value.trim() || "Professeur EduSavoir CI";
        afficherEtapeProf(3);
    } else if (etape === 3) {
        profDraft.tarif = parseInt(document.getElementById("pTarif").value || "1500", 10);
        afficherEtapeProf(4);
    }
}

async function lancerInscriptionEmailProf() {
    const scanEl = document.getElementById("pScanCNI");
    const scan = scanEl ? scanEl.files : null;
    const email = document.getElementById("pEmail").value.trim().toLowerCase();
    const pass = document.getElementById("pPass").value.trim();
    const btn = document.getElementById("btnOtpProf");
    if (!scan || scan.length === 0) return afficherMessagePro("CNI requise", "Veuillez sélectionner la photo ou le scan de votre pièce d'identité.", "erreur");
    if (!email || !email.includes("@")) return afficherMessagePro("Email invalide", "Entrez une adresse Email valide.", "erreur");
    if (pass.length < 6) return afficherMessagePro("Mot de passe court", "Le mot de passe doit contenir au moins 6 caractères.", "erreur");

    try {
        if (!otpEnvoyeProf) {
            btn.innerText = "Envoi du code..."; btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeProf = true;
            document.getElementById("zoneOtpProf").style.display = "block";
            btn.innerText = "Valider le code & Ouvrir Espace Prof"; btn.disabled = false;
            afficherMessagePro("Code envoyé", "Un code à 6 chiffres a été envoyé à " + email + ".", "succes");
        } else {
            const code = document.getElementById("pOtpCode").value;
            if (code.replace(/\D/g, "").length < 6) return afficherMessagePro("Code incomplet", "Saisissez les 6 chiffres reçus par email.", "erreur");
            btn.innerText = "Enregistrement..."; btn.disabled = true;
            await verifierCodeEtDefinirMotDePasse(email, code, pass);

            const donnees = {
                role: profDraft.type || "prof_academique",
                nom: profDraft.nom, prenom: profDraft.prenom,
                sexe: profDraft.sexe, age: profDraft.age,
                pays: "Côte d'Ivoire", ville: profDraft.ville,
                telephone: email, classe_filiere: profDraft.specialite,
                bio: profDraft.bio, cni_verifiee: false, solde: 0, statut: "actif"
            };
            await sauvegarderDB("utilisateurs", donnees, "telephone");
            localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
            ouvrirPageBienvenueValidee(donnees);
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeProf ? "Valider le code & Ouvrir Espace Prof" : "Recevoir mon code par Email";
        afficherMessagePro("Erreur d'inscription", e.message, "erreur");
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
        if (!u) throw new Error("Aucun compte trouvé avec cet email. Veuillez d'abord vous inscrire.");
        if (u.statut === "banni") throw new Error("Ce compte est suspendu par la Direction Générale.");

        const authRes = await fetch(SB_URL + "/auth/v1/token?grant_type=password", {
            method: "POST",
            headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, password: pass })
        });

        if (!authRes.ok) {
            const passSauves = JSON.parse(localStorage.getItem("edusavoir_passwords") || "{}");
                        if (passSauves[email] && passSauves[email] !== pass) {
                throw new Error("Mot de passe incorrect pour ce compte.");
            }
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
   BLOC 5/6 : DASHBOARDS ÉLÈVE & PROF + TIROIR GAUCHE, NOTIFS & PARAMÈTRES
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
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Rédiger / Importer un Cours", onclick: ouvrirEditeurDocumentCours }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "+ Dépôt Mobile Money", onclick: function() { ouvrirModal("modalDepotEleve"); } }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Voir Lives & Cours des Collègues", onclick: function() { chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); } }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", textContent: "Se déconnecter", onclick: deconnecterSession }, "font-size:12px;padding:8px 12px;border-radius:10px;background:#fee2e2;color:#dc2626;font-weight:700;"));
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
        title: "Ouvrir mon Tableau de Bord",
        onclick: function() { if (estProf) allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); }
    }, "cursor:pointer;display:flex;align-items:center;");
    avatarBtn.innerHTML = renduAvatar(nomPublic, photoUserUpload, "sm", null);
    top.appendChild(avatarBtn);

    const soldeBtn = creerEl("button", {
        type: "button",
        title: "Touchez pour recharger votre solde",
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

function ouvrirDashboardEleveComplet() {
    let ecranEl = document.getElementById("ecranDashboardEleve");
    if (!ecranEl) {
        ecranEl = creerEl("section", { id: "ecranDashboardEleve", className: "screen" }, "padding:16px;max-width:640px;margin:0 auto;");
        document.body.appendChild(ecranEl);
    }
    ecranEl.innerHTML = "";
    const u = utilisateurActif || {};
    const email = u.telephone || "";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    const topNav = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;");
    topNav.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour aux cours",
        onclick: function() { allerEcran("ecranOfficiel"); }
    }, "font-size:12px;padding:7px 12px;"));
    topNav.appendChild(creerEl("span", { textContent: "Mon Espace Apprenant" }, "font-size:13px;font-weight:800;color:#64748b;"));
    ecranEl.appendChild(topNav);

    const banniere = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:18px;border-radius:20px;margin-bottom:14px;");
    const rowIdentite = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:12px;");
    const avBox = creerEl("div", { title: "Changer ma photo de profil" }, "cursor:pointer;");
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
    rowIdentite.appendChild(inputPhoto);
    rowIdentite.appendChild(avBox);

    const infosTxt = creerEl("div");
    infosTxt.appendChild(creerEl("div", { textContent: (u.prenom || "Apprenant") + " " + (u.nom || "") }, "font-size:17px;font-weight:800;"));
    infosTxt.appendChild(creerEl("div", { textContent: "Classe : " + (u.classe_filiere || "3ème") + " • " + (u.ville || "Abidjan") }, "font-size:12px;opacity:0.9;"));
    infosTxt.appendChild(creerEl("button", {
        type: "button", textContent: "Modifier ma photo", onclick: function() { inputPhoto.click(); }
    }, "margin-top:5px;background:rgba(255,255,255,0.18);color:#fff;border:none;padding:4px 9px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;"));
    rowIdentite.appendChild(infosTxt);
    banniere.appendChild(rowIdentite);

    const soldeBox = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.12);padding:12px 14px;border-radius:14px;gap:8px;");
    const sLeft = creerEl("div");
    sLeft.appendChild(creerEl("div", { textContent: "Portefeuille disponible" }, "font-size:11px;opacity:0.85;"));
    sLeft.appendChild(creerEl("div", { textContent: soldeEleve + " FCFA" }, "font-size:18px;font-weight:900;white-space:nowrap;"));
    soldeBox.appendChild(sLeft);
    soldeBox.appendChild(creerEl("button", {
        type: "button", textContent: "+ Recharger",
        onclick: function() { ouvrirModal("modalDepotEleve"); }
    }, "background:#facc15;color:#1e1b4b;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;white-space:nowrap;"));
    banniere.appendChild(soldeBox);
    ecranEl.appendChild(banniere);

    const carteHist = creerEl("div", { className: "card" }, "padding:14px;border-radius:18px;background:#fff;margin-bottom:18px;");
    carteHist.appendChild(creerEl("h3", { textContent: "Historique de mes cours, Lives et dépôts" }, "font-size:14px;margin-bottom:10px;"));
    if (hist.length === 0) {
        carteHist.appendChild(creerEl("p", { textContent: "Aucune activité enregistrée pour le moment." }, "font-size:12px;color:#64748b;text-align:center;padding:12px;"));
    } else {
        hist.forEach(function(h) {
            const ligne = creerEl("div", {}, "display:flex;justify-content:space-between;padding:9px;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
            ligne.appendChild(creerEl("span", { textContent: h.titre + " • " + h.date }));
            ligne.appendChild(creerEl("strong", { textContent: h.montant + " F" }, "color:#4f46e5;white-space:nowrap;"));
            carteHist.appendChild(ligne);
        });
    }
    ecranEl.appendChild(carteHist);

        const btnDecoBas = creerEl("button", { type: "button", onclick: deconnecterSession }, "width:100%;display:flex;align-items:center;justify-content:center;gap:8px;background:#fee2e2;color:#dc2626;border:none;padding:13px;border-radius:14px;font-weight:800;font-size:13.5px;margin-bottom:24px;cursor:pointer;");
    btnDecoBas.innerHTML = SVG_ICONS.logout + "<span>Se déconnecter de mon compte</span>";
    ecranEl.appendChild(btnDecoBas);

    allerEcran("ecranDashboardEleve");
}


/* ==========================================================================
   BLOC 6A : TIROIR GAUCHE, NOTIFICATIONS & PARAMÈTRES PROFESSIONNELS
   ========================================================================== */
function ouvrirTiroirGauche() {
    let fond = document.getElementById("tiroirGaucheOverlay");
    if (!fond) {
        fond = creerEl("div", { id: "tiroirGaucheOverlay" }, "position:fixed;inset:0;background:rgba(15,23,42,0.55);z-index:99998;display:flex;");
        fond.addEventListener("click", function(e) { if (e.target === fond) fond.remove(); });
        document.body.appendChild(fond);
    }
    fond.innerHTML = "";
    const panneau = creerEl("div", {}, "width:280px;max-width:82vw;height:100%;background:#ffffff;display:flex;flex-direction:column;justify-content:space-between;padding:20px 16px;box-shadow:8px 0 30px rgba(0,0,0,0.2);");

    const haut = creerEl("div");
    const entete = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px;");
    entete.innerHTML = '<div style="font-weight:900;font-size:18px;color:#0f172a;">Edu<span style="color:#4f46e5;">Savoir</span> CI</div>';
    entete.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { fond.remove(); } }, "background:#f1f5f9;border:none;width:32px;height:32px;border-radius:8px;font-weight:800;cursor:pointer;"));
    haut.appendChild(entete);

    const liens = new Array(
        { icon: SVG_ICONS.home, titre: "Accueil & Plateforme", fn: function() { fond.remove(); chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); } },
        { icon: SVG_ICONS.user, titre: "Mon Tableau de Bord", fn: function() { fond.remove(); if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } },
        { icon: SVG_ICONS.ai, titre: "Assistant IA EduSavoir", fn: function() { fond.remove(); ouvrirPageAssistantIA(); } },
        { icon: SVG_ICONS.bell, titre: "Centre de Notifications", fn: function() { fond.remove(); ouvrirPageNotifications(); } },
        { icon: SVG_ICONS.settings, titre: "Paramètres de l'application", fn: function() { fond.remove(); ouvrirPageParametres(); } }
    );

    liens.forEach(function(l) {
        const item = creerEl("button", { type: "button", onclick: l.fn }, "width:100%;display:flex;align-items:center;gap:12px;padding:12px;background:none;border:none;border-radius:12px;color:#1e293b;font-weight:700;font-size:14px;text-align:left;cursor:pointer;margin-bottom:4px;");
        item.innerHTML = '<span style="color:#4f46e5;display:flex;">' + l.icon + '</span><span>' + esc(l.titre) + '</span>';
        haut.appendChild(item);
    });
    panneau.appendChild(haut);

    const bas = creerEl("div", {}, "border-top:1px solid #e2e8f0;padding-top:12px;");
    const btnDeco = creerEl("button", { type: "button", onclick: deconnecterSession }, "width:100%;display:flex;align-items:center;justify-content:center;gap:8px;padding:11px;background:#fee2e2;color:#dc2626;border:none;border-radius:12px;font-weight:800;font-size:13.5px;cursor:pointer;");
    btnDeco.innerHTML = SVG_ICONS.logout + "<span>Se déconnecter</span>";
    bas.appendChild(btnDeco);
    panneau.appendChild(bas);
    fond.appendChild(panneau);
}

function ouvrirPageNotifications() {
    let sec = document.getElementById("ecranNotifications");
    if (!sec) {
        sec = creerEl("section", { id: "ecranNotifications", className: "screen" }, "padding:16px;max-width:600px;margin:0 auto;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "font-size:12px;padding:7px 12px;"));
    top.appendChild(creerEl("h3", { textContent: "Notifications" }, "margin:0;font-size:17px;"));
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Autoriser les alertes",
        onclick: function() {
            if ("Notification" in window) Notification.requestPermission();
            afficherMessagePro("Notifications", "Alertes en direct activées pour votre compte.", "succes");
        }
    }, "font-size:11.5px;padding:7px 10px;"));
    sec.appendChild(top);

    const notifs = new Array(
        { titre: "Cours en Direct • SVT Terminale D", desc: "Dr. Koné Y. vient de démarrer une séance en direct.", heure: "À l'instant" },
        { titre: "Cours en Direct • Mathématiques 3ème", desc: "Awa K. propose un aperçu gratuit de 15 secondes.", heure: "Il y a 12 min" }
    );
    notifs.forEach(function(n) {
        const c = creerEl("div", { className: "card" }, "padding:14px;border-radius:14px;margin-bottom:10px;background:#fff;");
        c.appendChild(creerEl("div", { textContent: n.titre }, "font-weight:800;font-size:13.5px;color:#0f172a;margin-bottom:4px;"));
        c.appendChild(creerEl("p", { textContent: n.desc }, "font-size:12.5px;color:#475569;margin-bottom:4px;"));
        c.appendChild(creerEl("span", { textContent: n.heure }, "font-size:11px;color:#94a3b8;"));
        sec.appendChild(c);
    });
    allerEcran("ecranNotifications");
}

function ouvrirPageParametres() {
    let sec = document.getElementById("ecranParametresPro");
    if (!sec) {
        sec = creerEl("section", { id: "ecranParametresPro", className: "screen" }, "padding:16px;max-width:600px;margin:0 auto;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const top = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:16px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "font-size:12px;padding:7px 12px;"));
    top.appendChild(creerEl("h3", { textContent: "Paramètres de l'application" }, "margin:0;font-size:18px;"));
    sec.appendChild(top);

    const card1 = creerEl("div", { className: "card" }, "padding:14px;border-radius:16px;margin-bottom:10px;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:10px;");
    card1.appendChild(creerEl("div", { textContent: "Mode Sombre / Clair" }, "font-weight:800;font-size:13.5px;"));
    card1.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "Basculer",
        onclick: function() {
            const sombre = document.body.dataset.dark === "1";
            document.body.dataset.dark = sombre ? "0" : "1";
            document.body.style.background = sombre ? "#f8fafc" : "#0f172a";
            afficherMessagePro("Thème", sombre ? "Mode Clair activé." : "Mode Sombre activé.", "succes");
        }
    }, "font-size:11.5px;padding:7px 10px;"));
    sec.appendChild(card1);

    const card2 = creerEl("div", { className: "card" }, "padding:14px;border-radius:16px;margin-bottom:10px;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:10px;");
    card2.appendChild(creerEl("div", { textContent: "Programme & Devise (Côte d'Ivoire • FCFA)" }, "font-weight:800;font-size:13.5px;"));
    card2.appendChild(creerEl("span", { textContent: "Actif" }, "color:#10b981;font-weight:800;font-size:12px;"));
    sec.appendChild(card2);

    allerEcran("ecranParametresPro");
}


/* ==========================================================================
   BLOC 6B : CHAT IA LIBRE, CATALOGUES EXEMPLES, LIVE PLEIN ÉCRAN & ÉDITEUR DOC
   ========================================================================== */
function ouvrirPageAssistantIA() {
    let sec = document.getElementById("ecranAssistantIA");
    if (!sec) {
        sec = creerEl("section", { id: "ecranAssistantIA", className: "screen" }, "padding:14px;max-width:650px;margin:0 auto;");
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const top = creerEl("div", {}, "display:flex;align-items:center;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid #e2e8f0;margin-bottom:10px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "font-size:12px;padding:6px 10px;"));
    top.appendChild(creerEl("h3", { textContent: "Assistant Pédagogique IA" }, "margin:0;font-size:16px;"));
    sec.appendChild(top);

    const fil = creerEl("div", { id: "filDiscussionIA" }, "min-height:320px;max-height:55vh;overflow-y:auto;padding:10px;background:#f8fafc;border-radius:16px;margin-bottom:10px;display:flex;flex-direction:column;gap:8px;");
    const msg0 = creerEl("div", {}, "background:#eef2ff;color:#1e1b4b;padding:12px;border-radius:14px;font-size:13px;max-width:85%;");
    msg0.textContent = "Bonjour ! Posez-moi votre question de cours ou demandez de l'aide sur EduSavoir CI.";
    fil.appendChild(msg0);
    sec.appendChild(fil);

    const formChat = creerEl("div", {}, "display:flex;gap:8px;");
    const champ = creerEl("input", { type: "text", placeholder: "Écrivez votre question..." }, "margin:0;flex:1;");
    formChat.appendChild(champ);
    formChat.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Envoyer",
        onclick: function() {
            const q = champ.value.trim();
            if (!q) return;
            const uMsg = creerEl("div", {}, "align-self:flex-end;background:#4f46e5;color:#fff;padding:10px 14px;border-radius:14px;font-size:13px;max-width:82%;");
            uMsg.textContent = q;
            fil.appendChild(uMsg);
            champ.value = "";
            const iaMsg = creerEl("div", {}, "align-self:flex-start;background:#ffffff;border:1px solid #e2e8f0;color:#0f172a;padding:12px;border-radius:14px;font-size:13px;max-width:85%;");
            iaMsg.textContent = "Réponse EduSavoir IA concernant « " + q + " » : identifiez les données clés de votre cours, appliquez la formule du chapitre puis vérifiez votre résultat.";
            fil.appendChild(iaMsg);
            fil.scrollTop = fil.scrollHeight;
        }
    }));
    sec.appendChild(formChat);
    allerEcran("ecranAssistantIA");
}

function chargerPlateformeOfficielle() {
    const gLives = document.getElementById("gridLives");
    if (gLives) {
        gLives.innerHTML = "";
        listeLives.forEach(function(l) {
            const card = creerEl("div", { className: "card" }, "padding:12px;border-radius:16px;");
            card.appendChild(creerEl("span", { textContent: "● EN DIRECT • " + l.vues + " vues" }, "background:#ef4444;color:#fff;font-size:10px;font-weight:800;padding:3px 8px;border-radius:999px;display:inline-block;"));
            card.appendChild(creerEl("h4", { textContent: l.titre }, "margin:8px 0 4px 0;font-size:14px;"));
            card.appendChild(creerEl("p", { textContent: l.prof + " • " + l.classe + " • " + l.prix + " F" }, "font-size:12px;color:#64748b;margin-bottom:8px;"));
            card.appendChild(creerEl("button", {
                type: "button", className: "btn btn-primary", textContent: "Rejoindre le Live",
                onclick: function() { ouvrirLivePleinEcran(l.titre, l.prof, l.prix); }
            }, "width:100%;font-size:12px;"));
            gLives.appendChild(card);
        });
    }

    const gProfs = document.getElementById("gridProfs");
    if (gProfs) {
        gProfs.innerHTML = "";
        listeProfs.forEach(function(p) {
            const card = creerEl("div", { className: "card" }, "padding:14px;border-radius:16px;");
            const topRow = creerEl("div", {}, "display:flex;align-items:center;gap:10px;margin-bottom:8px;");
            const avWrap = creerEl("div");
            avWrap.innerHTML = renduAvatar(p.nom, null, "md", p.enLigne);
            topRow.appendChild(avWrap);
            const infoP = creerEl("div");
            infoP.appendChild(creerEl("strong", { textContent: p.nom + " • " + p.note + "/5" }));
            infoP.appendChild(creerEl("div", { textContent: p.enLigne ? "En ligne (Appel vidéo dispo)" : "Hors ligne" }, "font-size:11px;font-weight:800;color:" + (p.enLigne ? "#059669" : "#64748b") + ";"));
            topRow.appendChild(infoP);
            card.appendChild(topRow);
            card.appendChild(creerEl("p", { textContent: p.specialite + " (" + p.classe + ")" }, "font-size:12px;color:#475569;margin-bottom:6px;"));
            card.appendChild(creerEl("button", {
                type: "button", className: "btn btn-outline", textContent: "Appel Vidéo Privé (" + p.tarif + " F)",
                onclick: function() { ouvrirLivePleinEcran("Séance Privée : " + p.specialite, p.nom, p.tarif); }
            }, "width:100%;font-size:12px;"));
            gProfs.appendChild(card);
        });
    }
}

function ouvrirLivePleinEcran(titre, prof, prix) {
    let salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) {
        salle = creerEl("div", { id: "salleVideoPleinEcran" });
        document.body.appendChild(salle);
    }
    salle.innerHTML = "";
    salle.dataset.reduit = "0";
    salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99990;display:flex;flex-direction:column;justify-content:space-between;padding:16px;";

    const barTop = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;");
    barTop.appendChild(creerEl("button", {
        id: "btnReduireLive", type: "button", textContent: "↙ Réduire",
        onclick: function() {
            if (salle.dataset.reduit !== "1") {
                salle.dataset.reduit = "1";
                salle.style.cssText = "position:fixed;bottom:78px;left:12px;width:210px;height:120px;background:#0f172a;color:#fff;z-index:99990;border-radius:16px;padding:10px;border:2px solid #4f46e5;display:flex;flex-direction:column;justify-content:space-between;";
                document.getElementById("btnReduireLive").innerText = "↗ Agrandir";
            } else {
                salle.dataset.reduit = "0";
                salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99990;display:flex;flex-direction:column;justify-content:space-between;padding:16px;";
                document.getElementById("btnReduireLive").innerText = "↙ Réduire";
            }
        }
    }, "background:rgba(255,255,255,0.16);color:#fff;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;"));
    barTop.appendChild(creerEl("span", { textContent: "EN DIRECT • " + prof }, "font-size:12px;font-weight:700;"));
    barTop.appendChild(creerEl("button", {
        type: "button", textContent: "Quitter",
        onclick: function() {
            salle.remove();
            afficherMessagePro("Fin de séance", "Séance avec " + prof + " (" + prix + " FCFA) terminée.", "succes");
        }
    }, "background:#ef4444;color:#fff;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;"));
    salle.appendChild(barTop);

    const corps = creerEl("div", {}, "flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;margin:14px 0;background:#131a2b;border-radius:20px;padding:16px;");
    corps.appendChild(creerEl("h3", { textContent: titre }, "margin-bottom:6px;"));
    corps.appendChild(creerEl("p", { textContent: "Direct vidéo avec " + prof + " • Tarif : " + prix + " FCFA" }, "font-size:12.5px;color:#94a3b8;"));
    salle.appendChild(corps);
}
/* ==========================================================================
   BLOC 6C : ÉDITEUR DOC OFFICIEL, BARRE BAS SVG & INITIALISATION
   ========================================================================== */
function ouvrirEditeurDocumentCours() {
    let ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) {
        ed = creerEl("div", { id: "editeurDocumentOfficiel" });
        document.body.appendChild(ed);
    }
    ed.innerHTML = "";
    const isMobile = window.innerWidth <= 768;
    ed.style.cssText = isMobile
        ? "position:fixed;inset:0;background:#ffffff;z-index:99980;display:flex;flex-direction:column;padding:14px;overflow-y:auto;"
        : "position:fixed;top:0;left:0;bottom:0;width:540px;background:#ffffff;z-index:99980;display:flex;flex-direction:column;padding:20px;box-shadow:10px 0 40px rgba(15,23,42,0.25);overflow-y:auto;";

    const head = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #4f46e5;padding-bottom:10px;margin-bottom:12px;");
    head.appendChild(creerEl("div", { textContent: "EduSavoir CI • Document de Cours Officiel" }, "font-weight:900;font-size:16px;color:#1e1b4b;"));
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;padding:6px 10px;border-radius:8px;font-weight:800;"));
    ed.appendChild(head);

    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre officiel de la leçon" });
    const inpClasse = creerEl("input", { type: "text", placeholder: "Classe (ex: 3ème, Terminale D)" });
    ed.appendChild(inpTitre);
    ed.appendChild(inpClasse);

    const feuille = creerEl("textarea", {
        value: "I. SITUATION D'APPRENTISSAGE\n...\n\nII. RÉSUMÉ DU COURS & PROPRIÉTÉS\n...\n\nIII. EXERCICE CORRIGÉ\n..."
    }, "flex:1;min-height:240px;font-family:Georgia,serif;font-size:14px;padding:14px;border:1px solid #cbd5e1;border-radius:12px;");
    ed.appendChild(feuille);

    ed.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Publier ce cours officiel",
        onclick: async function() {
            await sauvegarderDB("cours", {
                prof_nom: nomUserCourant || "Professeur CI",
                titre: inpTitre.value.trim() || "Cours Officiel",
                matiere: inpClasse.value.trim() || "Général",
                classe: inpClasse.value.trim() || "Toutes classes",
                prix: 1000,
                contenu: feuille.value
            });
            ed.remove();
            afficherMessagePro("Cours publié", "Votre fiche de cours officielle a bien été enregistrée !", "succes");
        }
    }, "width:100%;margin-top:10px;padding:12px;"));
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
        const onglets = new Array(
            { icon: SVG_ICONS.home, label: "Accueil", fn: function() { chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.play, label: "Cours", fn: function() { chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.star, label: "Services", fn: function() { chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); } },
            { icon: SVG_ICONS.user, label: "Mon Compte", fn: function() { if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } }
        );
        onglets.forEach(function(o) {
            const b = creerEl("button", { type: "button", onclick: o.fn }, "background:none;border:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;color:#4f46e5;font-weight:700;font-size:11px;");
            b.innerHTML = o.icon + "<span>" + o.label + "</span>";
            nav.appendChild(b);
        });
        document.body.appendChild(nav);
    }
    nav.style.display = "grid";
}

function changerOnglet(nomOnglet) {
    document.querySelectorAll("[id^='tab']").forEach(function(t) { t.style.display = "none"; });
    const cible = document.getElementById("tab" + nomOnglet) || document.getElementById(nomOnglet);
    if (cible) cible.style.display = "block";
    chargerPlateformeOfficielle();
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
    styleFix.textContent = ".screen{display:none!important;}.screen.active{display:block!important;}.modal{display:none!important;position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:99995;align-items:center;justify-content:center;padding:16px;}.modal.active{display:flex!important;}.modal-box{background:#fff;border-radius:20px;padding:20px;width:100%;max-width:440px;max-height:90vh;overflow-y:auto;}";
    document.head.appendChild(styleFix);

    const lienLogin = document.querySelector("#ecranBienvenue a");
    if (lienLogin && lienLogin.parentNode && !document.getElementById("lienAccueilIA")) {
        lienLogin.parentNode.appendChild(document.createTextNode(" • "));
        lienLogin.parentNode.appendChild(creerEl("a", {
            id: "lienAccueilIA", href: "#", textContent: "Assistant IA",
            onclick: function(e) { e.preventDefault(); ouvrirPageAssistantIA(); }
        }, "color:#4f46e5;font-weight:700;text-decoration:none;"));
    }

    chargerPlateformeOfficielle();
    const saved = localStorage.getItem("edusavoir_session");
    if (saved) {
        try { const u = JSON.parse(saved); if (u && u.telephone) ouvrirSessionExacte(u); } catch (e) {}
    } else {
        allerEcran("ecranBienvenue");
    }
});


/* ==========================================================================
   CORRECTIF : FORMULAIRE INSCRIPTION VERTICAL LARGE + PROFS D'EXEMPLE VISIBLES
   ========================================================================== */
(function() {
    const fixLayout = document.createElement("style");
    fixLayout.textContent = [
        "#ecranInscriptionGaranti, #ecranInscriptionGaranti .card, #zoneFormUniversel, #formInscription, #formProfSteps { display: flex !important; flex-direction: column !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; gap: 10px !important; }",
        "#ecranInscriptionGaranti input, #ecranInscriptionGaranti select, #ecranInscriptionGaranti textarea, #ecranInscriptionGaranti button { width: 100% !important; box-sizing: border-box !important; font-size: 15px !important; padding: 12px !important; }",
        "#tabLives, #tabProfs { display: block !important; }"
    ].join("\n");
    document.head.appendChild(fixLayout);

    // Garantit que les professeurs & Lives d'exemple s'affichent toujours sur ecranOfficiel
    const oldCharger = chargerPlateformeOfficielle;
    chargerPlateformeOfficielle = function() {
        oldCharger();
        const off = document.getElementById("ecranOfficiel");
        if (!off) return;
        const gLives = document.getElementById("gridLives");
        const gProfs = document.getElementById("gridProfs");
        if ((!gLives || gLives.innerHTML === "") && (!gProfs || gProfs.innerHTML === "")) {
            let zoneDemo = document.getElementById("zoneDemoSecours");
            if (!zoneDemo) {
                zoneDemo = creerEl("div", { id: "zoneDemoSecours" }, "padding:12px;display:flex;flex-direction:column;gap:12px;");
                off.appendChild(zoneDemo);
            }
            zoneDemo.innerHTML = "";
            listeLives.forEach(function(l) {
                const c = creerEl("div", { className: "card" }, "padding:14px;border-radius:16px;background:#fff;");
                c.appendChild(creerEl("div", { textContent: "EN DIRECT • " + l.prof }, "font-size:11px;font-weight:800;color:#ef4444;margin-bottom:4px;"));
                c.appendChild(creerEl("h4", { textContent: l.titre }, "margin:0 0 8px 0;font-size:15px;"));
                c.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "Rejoindre le Live (" + l.prix + " F)", onclick: function() { ouvrirLivePleinEcran(l.titre, l.prof, l.prix); } }, "width:100%;"));
                zoneDemo.appendChild(c);
            });
            listeProfs.forEach(function(p) {
                const c = creerEl("div", { className: "card" }, "padding:14px;border-radius:16px;background:#fff;");
                c.appendChild(creerEl("strong", { textContent: p.nom + " • " + (p.enLigne ? "En ligne" : "Hors ligne") }));
                c.appendChild(creerEl("p", { textContent: p.specialite + " (" + p.classe + ")" }, "font-size:12.5px;color:#64748b;margin:4px 0 8px 0;"));
                c.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "Appel Vidéo Privé (" + p.tarif + " F)", onclick: function() { ouvrirLivePleinEcran("Séance Privée : " + p.specialite, p.nom, p.tarif); } }, "width:100%;"));
                zoneDemo.appendChild(c);
            });
        }
    };
    chargerPlateformeOfficielle();
})();


/* ==========================================================================
   REFONTE PLEIN ÉCRAN (ZÉRO NICHE INUTILE), PAIEMENT AVANT COURS & LIVE PRO
   ========================================================================== */

// 1. Style plein écran pur pour Inscription, Chat IA, Paramètres & Tableau de bord
(function() {
    const cssPro = document.createElement("style");
    cssPro.textContent = [
        "#ecranInscriptionGaranti, #ecranAssistantIA, #ecranDashboardEleve, #ecranNotifications, #ecranParametresPro { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: 100% !important; background: #ffffff !important; z-index: 99982 !important; overflow-y: auto !important; padding: 16px 18px 90px 18px !important; box-sizing: border-box !important; margin: 0 !important; }",
        "#ecranInscriptionGaranti .card, #zoneFormUniversel { background: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important; width: 100% !important; display: flex !important; flex-direction: column !important; gap: 12px !important; }",
        "#ecranInscriptionGaranti input, #ecranInscriptionGaranti select, #ecranInscriptionGaranti textarea { width: 100% !important; padding: 13px !important; font-size: 15px !important; border-radius: 12px !important; border: 1.5px solid #cbd5e1 !important; background: #f8fafc !important; box-sizing: border-box !important; }",
        ".niche-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 15px; box-shadow: 0 6px 20px rgba(15,23,42,0.05); display: flex; flex-direction: column; justify-content: space-between; margin-bottom: 12px; }"
    ].join("\n");
    document.head.appendChild(cssPro);
})();

// 2. Correction du bouton Retour compact à gauche sur la page d'inscription plein écran
ouvrirEcranInscriptionGaranti = function(titreSection, initFn) {
    let sec = document.getElementById("ecranInscriptionGaranti");
    if (!sec) {
        sec = creerEl("section", { id: "ecranInscriptionGaranti", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    const topBar = creerEl("div", {}, "display:flex;align-items:center;justify-content:flex-start;margin-bottom:16px;");
    topBar.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() { allerEcran("ecranChoix"); }
    }, "width:auto !important;padding:8px 14px;font-size:13px;border-radius:10px;"));
    sec.appendChild(topBar);

    sec.appendChild(creerEl("div", { textContent: titreSection }, "font-size:11px;font-weight:800;color:#4f46e5;letter-spacing:0.6px;margin-bottom:4px;"));
    const zoneForm = creerEl("div", { id: "zoneFormUniversel" });
    sec.appendChild(zoneForm);

    allerEcran("ecranInscriptionGaranti");
    initFn(zoneForm);
};

// 3. Onglets séparés : Lives en Direct vs Professeurs & Cours Privés (avec Résumés & Aperçu 15s)
let ongletActifOfficiel = "lives";

chargerPlateformeOfficielle = function() {
    const off = document.getElementById("ecranOfficiel");
    if (!off) return;

    // Nettoie les anciens conteneurs de secours
    const ancienSecours = document.getElementById("zoneDemoSecours");
    if (ancienSecours) ancienSecours.remove();

    let zoneVitrine = document.getElementById("vitrineOfficiellePro");
    if (!zoneVitrine) {
        zoneVitrine = creerEl("div", { id: "vitrineOfficiellePro" }, "padding:12px;");
        off.prepend(zoneVitrine);
    }
    zoneVitrine.innerHTML = "";

    // Barre d'onglets cliquables (Lives en Direct | Professeurs & Cours Privés)
    const barreOnglets = creerEl("div", {}, "display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f1f5f9;padding:5px;border-radius:14px;margin-bottom:14px;");
    const btnTabLives = creerEl("button", {
        type: "button", textContent: "Lives en Direct (" + listeLives.length + ")",
        onclick: function() { ongletActifOfficiel = "lives"; chargerPlateformeOfficielle(); }
    }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;cursor:pointer;background:" + (ongletActifOfficiel === "lives" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "lives" ? "#ffffff" : "#475569") + ";");

    const btnTabProfs = creerEl("button", {
        type: "button", textContent: "Profs & Cours Privés (" + listeProfs.length + ")",
        onclick: function() { ongletActifOfficiel = "profs"; chargerPlateformeOfficielle(); }
    }, "padding:10px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;cursor:pointer;background:" + (ongletActifOfficiel === "profs" ? "#4f46e5" : "transparent") + ";color:" + (ongletActifOfficiel === "profs" ? "#ffffff" : "#475569") + ";");

    barreOnglets.appendChild(btnTabLives);
    barreOnglets.appendChild(btnTabProfs);
    zoneVitrine.appendChild(barreOnglets);

    if (ongletActifOfficiel === "lives") {
        listeLives.forEach(function(l) {
            const niche = creerEl("div", { className: "niche-card" });
            const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;");
            top.appendChild(creerEl("span", { textContent: "● EN DIRECT • " + l.classe }, "background:#fee2e2;color:#dc2626;font-size:10.5px;font-weight:800;padding:4px 9px;border-radius:999px;"));
            top.appendChild(creerEl("span", { textContent: l.vues + " spectateurs" }, "font-size:11.5px;font-weight:700;color:#64748b;"));
            niche.appendChild(top);

            niche.appendChild(creerEl("h4", { textContent: l.titre }, "margin:0 0 4px 0;font-size:15.5px;color:#0f172a;"));
            niche.appendChild(creerEl("p", { textContent: "Professeur : " + l.prof + " • Matière : " + l.matiere }, "font-size:12.5px;color:#475569;margin-bottom:10px;"));

            // Aperçu gratuit 15s
            niche.appendChild(creerEl("button", {
                type: "button", textContent: "Aperçu gratuit 15s",
                onclick: function() { afficherMessagePro("Aperçu gratuit (15s)", "Vous visionnez l'extrait en direct de « " + l.titre + " » avec " + l.prof + ". Payez l'accès pour débloquer tout le cours et poser vos questions.", "info"); }
            }, "width:100%;background:#f8fafc;color:#334155;border:1px solid #cbd5e1;padding:8px;border-radius:10px;font-weight:700;font-size:12px;margin-bottom:10px;cursor:pointer;"));

            // Prix en bas + bouton Payer & Rejoindre
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:10px;");
            bas.appendChild(creerEl("div", { textContent: l.prix + " FCFA" }, "font-size:16px;font-weight:900;color:#4f46e5;"));
            bas.appendChild(creerEl("button", {
                type: "button", className: "btn btn-primary", textContent: "Payer & Rejoindre",
                onclick: function() { payerEtOuvrirSeance(l.titre, l.prof, l.prix, l.vues, true); }
            }, "padding:9px 14px;font-size:12.5px;"));
            niche.appendChild(bas);
            zoneVitrine.appendChild(niche);
        });
    } else {
        listeProfs.forEach(function(p) {
            const niche = creerEl("div", { className: "niche-card" });
            const top = creerEl("div", {}, "display:flex;align-items:center;gap:10px;margin-bottom:8px;");
            const av = creerEl("div");
            av.innerHTML = renduAvatar(p.nom, null, "md", p.enLigne);
            top.appendChild(av);

            const info = creerEl("div");
            info.appendChild(creerEl("div", { textContent: p.nom + " • " + p.note + "/5" }, "font-weight:800;font-size:14.5px;color:#0f172a;"));
            info.appendChild(creerEl("div", { textContent: p.enLigne ? "En ligne (Appel vidéo disponible)" : "Hors ligne" }, "font-size:11.5px;font-weight:700;color:" + (p.enLigne ? "#059669" : "#64748b") + ";"));
            top.appendChild(info);
            niche.appendChild(top);

            niche.appendChild(creerEl("p", { textContent: p.specialite + " (" + p.classe + ") — " + p.bio }, "font-size:12.5px;color:#475569;margin-bottom:10px;"));

            // Bouton Lire le Résumé de Cours Privé
            niche.appendChild(creerEl("button", {
                type: "button", textContent: "Lire le résumé du cours officiel",
                onclick: function() {
                    afficherMessagePro("Résumé de cours • " + p.nom, "Chapitre : " + p.specialite + "\n\nI. Points clés à retenir\n• Définitions et formules essentielles du programme officiel.\n• Méthode de rédaction type examen.\n\nPour obtenir la fiche PDF complète et poser vos questions en direct, démarrez une séance privée.", "info");
                }
            }, "width:100%;background:#eef2ff;color:#4f46e5;border:none;padding:8px;border-radius:10px;font-weight:700;font-size:12px;margin-bottom:10px;cursor:pointer;"));

            // Prix en bas + Appel Vidéo Privé
            const bas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:10px;");
            bas.appendChild(creerEl("div", { textContent: p.tarif + " FCFA" }, "font-size:16px;font-weight:900;color:#0f172a;"));
            bas.appendChild(creerEl("button", {
                type: "button", className: "btn btn-primary", textContent: "Payer & Appel Vidéo",
                onclick: function() { payerEtOuvrirSeance("Cours Privé : " + p.specialite, p.nom, p.tarif, 2, false); }
            }, "padding:9px 14px;font-size:12.5px;"));
            niche.appendChild(bas);
            zoneVitrine.appendChild(niche);
        });
    }
};

// 4. Paiement obligatoire avant d'entrer dans le Live ou le Cours Privé
function payerEtOuvrirSeance(titre, prof, prix, spectateurs, estLive) {
    if (soldeEleve < prix) {
        afficherMessagePro(
            "Solde insuffisant (" + soldeEleve + " FCFA)",
            "Vous devez déposer au moins " + (prix - soldeEleve) + " FCFA pour accéder à cette séance via Mobile Money (Wave, Orange Money, MTN, Moov).",
            "erreur"
        );
        return;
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


/* ==========================================================================
   MORCEAU B-1 : SALLE LIVE PRO (+ MONTER EN LIVE, RÉDUCTION) & 5 ÉTOILES
   ========================================================================== */
function ouvrirSalleLivePro(titre, prof, prix, spectateurs, estLive) {
    let salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) {
        salle = creerEl("div", { id: "salleVideoPleinEcran" });
        document.body.appendChild(salle);
    }
    salle.innerHTML = "";
    salle.dataset.reduit = "0";
    salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";

    const barTop = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;gap:8px;z-index:2;");
    const btnReduire = creerEl("button", {
        id: "btnReduireLive", type: "button", textContent: "↙ Réduire",
        onclick: function() {
            if (salle.dataset.reduit !== "1") {
                salle.dataset.reduit = "1";
                salle.style.cssText = "position:fixed;bottom:76px;left:12px;width:165px;height:105px;background:#0f172a;color:#fff;z-index:99999;border-radius:14px;padding:8px;box-shadow:0 10px 28px rgba(0,0,0,0.5);border:2px solid #4f46e5;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;";
                btnReduire.innerText = "↗ Agrandir";
                btnQuitter.style.display = "none";
                badgeSpec.style.display = "none";
                zoneChatOverlay.style.display = "none";
                vignetteInvite.style.display = "none";
                titreVideo.style.fontSize = "11px";
                sousTitreVideo.style.display = "none";
            } else {
                salle.dataset.reduit = "0";
                salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:space-between;padding:14px;";
                btnReduire.innerText = "↙ Réduire";
                btnQuitter.style.display = "inline-block";
                badgeSpec.style.display = "inline-block";
                zoneChatOverlay.style.display = "flex";
                vignetteInvite.style.display = "flex";
                titreVideo.style.fontSize = "18px";
                sousTitreVideo.style.display = "block";
            }
        }
    }, "background:rgba(255,255,255,0.18);color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;");

    const badgeSpec = creerEl("span", { textContent: estLive ? "● DIRECT • " + spectateurs + " spectateurs" : "● APPEL PRIVÉ" }, "background:rgba(239,68,68,0.85);padding:5px 10px;border-radius:999px;font-size:11px;font-weight:800;");
    const btnQuitter = creerEl("button", {
        type: "button", textContent: "Quitter & Noter",
        onclick: function() { salle.remove(); ouvrirEvaluation5Etoiles(prix, prof); }
    }, "background:#ef4444;color:#fff;border:none;padding:7px 11px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;");

    barTop.appendChild(btnReduire);
    barTop.appendChild(badgeSpec);
    barTop.appendChild(btnQuitter);
    salle.appendChild(barTop);

    const scene = creerEl("div", {}, "position:relative;flex:1;background:#111827;border-radius:18px;margin:10px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;overflow:hidden;");
    const titreVideo = creerEl("h3", { textContent: titre }, "margin:0 0 6px 0;font-size:18px;");
    const sousTitreVideo = creerEl("p", { textContent: "Professeur : " + prof + " • Tableau interactif en direct" }, "font-size:12.5px;color:#94a3b8;margin:0;");
    scene.appendChild(titreVideo);
    scene.appendChild(sousTitreVideo);

    const vignetteInvite = creerEl("button", {
        type: "button",
        title: "Demander à monter sur le Live",
        onclick: function() {
            afficherMessagePro("Demande envoyée", "Votre demande pour monter en vidéo sur le Live avec " + prof + " a été envoyée.", "succes");
        }
    }, "position:absolute;top:12px;right:12px;width:68px;height:88px;background:rgba(255,255,255,0.1);border:1.5px dashed rgba(255,255,255,0.5);border-radius:12px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;");
    vignetteInvite.innerHTML = '<span style="font-size:22px;font-weight:800;line-height:1;">+</span><span style="font-size:9.5px;font-weight:700;">Monter</span>';
    scene.appendChild(vignetteInvite);

    const filChat = creerEl("div", {}, "position:absolute;bottom:10px;left:10px;right:10px;max-height:110px;overflow-y:auto;display:flex;flex-direction:column;align-items:flex-start;gap:4px;pointer-events:none;");
    scene.appendChild(filChat);
    salle.appendChild(scene);

    const zoneChatOverlay = creerEl("div", {}, "display:flex;gap:8px;");
    const inp = creerEl("input", { type: "text", placeholder: "Poser une question en direct..." }, "margin:0;flex:1;background:#1e293b;color:#fff;border:1px solid #334155;padding:10px 12px;border-radius:12px;");
    zoneChatOverlay.appendChild(inp);
    zoneChatOverlay.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Envoyer",
        onclick: function() {
            if (!inp.value.trim()) return;
            const bulle = creerEl("div", { textContent: (nomUserCourant || "Élève") + " : " + inp.value.trim() }, "background:rgba(15,23,42,0.72);padding:5px 10px;border-radius:10px;font-size:12px;color:#f8fafc;");
            filChat.appendChild(bulle);
            filChat.scrollTop = filChat.scrollHeight;
            inp.value = "";
        }
    }));
    salle.appendChild(zoneChatOverlay);
}

function ouvrirEvaluation5Etoiles(prix, nomProf) {
    let mod = document.getElementById("modalEval5Etoiles");
    if (!mod) {
        mod = creerEl("div", { id: "modalEval5Etoiles", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    noteEtoileChoisie = 5;

    const box = creerEl("div", { className: "modal-box" }, "max-width:410px;text-align:center;");
    box.appendChild(creerEl("h3", { textContent: "Qualifiez la séance avec " + nomProf }, "margin-bottom:6px;"));
    box.appendChild(creerEl("p", { textContent: "Votre note aide " + nomProf + " à obtenir le badge Professeur Premium." }, "font-size:12.5px;color:#64748b;margin-bottom:12px;"));

    const starsRow = creerEl("div", {}, "display:flex;gap:8px;justify-content:center;margin:10px 0;");
    const lblNote = creerEl("p", { textContent: "5/5 étoiles • Satisfaisant (80% versés au prof)" }, "font-weight:700;font-size:12.5px;color:#4f46e5;margin-bottom:10px;");

    for (let i = 1; i <= 5; i++) {
        (function(val) {
            const btnStar = creerEl("button", {
                type: "button", className: "star-item", textContent: "★",
                onclick: function() {
                    noteEtoileChoisie = val;
                    document.querySelectorAll(".star-item").forEach(function(s, idx) {
                        s.style.color = idx < val ? "#f59e0b" : "#cbd5e1";
                    });
                    lblNote.innerText = val <= 2
                        ? (val + "/5 étoiles • Insatisfaisant (50% versés au prof)")
                        : (val + "/5 étoiles • Satisfaisant (80% versés au prof)");
                }
            }, "font-size:34px;background:none;border:none;color:#f59e0b;cursor:pointer;");
            starsRow.appendChild(btnStar);
        })(i);
    }
    box.appendChild(starsRow);
    box.appendChild(lblNote);

    const avisInp = creerEl("input", { type: "text", placeholder: "Écrivez votre avis public sur le professeur..." }, "margin-bottom:12px;");
    box.appendChild(avisInp);

    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Valider ma note et mon avis",
        onclick: function() {
            const taux = noteEtoileChoisie <= 2 ? 0.50 : 0.80;
            const gainProf = Math.round(prix * taux);
            fermerModal("modalEval5Etoiles");
            afficherMessagePro(
                "Merci pour votre évaluation !",
                "Note attribuée : " + noteEtoileChoisie + "/5 étoiles\nMontant payé : " + prix + " FCFA\n• Part professeur : " + gainProf + " FCFA\n• Frais plateforme : " + (prix - gainProf) + " FCFA",
                "succes"
            );
        }
    }, "width:100%;"));

    mod.appendChild(box);
    mod.classList.add("active");
}
/* ==========================================================================
   MORCEAU B-2 : DASHBOARD APPRENANT COMPLET & CHAT IA PLEIN ÉCRAN
   ========================================================================== */
ouvrirDashboardEleveComplet = function() {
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
    topNav.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() { allerEcran("ecranOfficiel"); }
    }, "width:auto !important;font-size:12.5px;padding:7px 12px;"));
    topNav.appendChild(creerEl("span", { textContent: "Tableau de Bord Apprenant" }, "font-size:14px;font-weight:800;color:#0f172a;"));
    ecranEl.appendChild(topNav);

    const banniere = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:18px;border-radius:20px;margin-bottom:14px;");
    const rowIdentite = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:14px;");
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
    rowIdentite.appendChild(inputPhoto);
    rowIdentite.appendChild(avBox);

    const infosTxt = creerEl("div");
    infosTxt.appendChild(creerEl("div", { textContent: (u.prenom || "Apprenant") + " " + (u.nom || "") }, "font-size:18px;font-weight:900;"));
    infosTxt.appendChild(creerEl("div", { textContent: "Classe : " + (u.classe_filiere || "3ème") + " • " + (u.ville || "Abidjan") }, "font-size:12px;opacity:0.9;"));
    infosTxt.appendChild(creerEl("button", {
        type: "button", textContent: "Changer ma photo de profil", onclick: function() { inputPhoto.click(); }
    }, "margin-top:6px;background:rgba(255,255,255,0.2);color:#fff;border:none;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;"));
    rowIdentite.appendChild(infosTxt);
    banniere.appendChild(rowIdentite);

    const soldeBox = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.14);padding:12px 14px;border-radius:14px;");
    const sLeft = creerEl("div");
    sLeft.appendChild(creerEl("div", { textContent: "Solde disponible" }, "font-size:11px;opacity:0.85;"));
    sLeft.appendChild(creerEl("div", { textContent: soldeEleve + " FCFA" }, "font-size:19px;font-weight:900;"));
    soldeBox.appendChild(sLeft);
    soldeBox.appendChild(creerEl("button", {
        type: "button", textContent: "+ Recharger",
        onclick: function() { ouvrirModal("modalDepotEleve"); }
    }, "background:#facc15;color:#1e1b4b;border:none;padding:8px 14px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;"));
    banniere.appendChild(soldeBox);
    ecranEl.appendChild(banniere);

    const blocCoord = creerEl("div", { className: "niche-card" });
    blocCoord.appendChild(creerEl("h4", { textContent: "Mes Coordonnées Personnelles" }, "margin:0 0 10px 0;font-size:14px;color:#0f172a;"));
    const lignesCoord = new Array(
        { k: "Nom complet", v: (u.prenom || "-") + " " + (u.nom || "-") },
        { k: "Adresse Email", v: email },
        { k: "Niveau / Classe", v: u.classe_filiere || "Non précisé" },
        { k: "Ville / Pays", v: (u.ville || "Abidjan") + ", Côte d'Ivoire" },
        { k: "Statut du compte", v: "Actif & Vérifié" }
    );
    lignesCoord.forEach(function(item) {
        const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
        r.appendChild(creerEl("span", { textContent: item.k }, "color:#64748b;"));
        r.appendChild(creerEl("strong", { textContent: item.v }, "color:#0f172a;"));
        blocCoord.appendChild(r);
    });
    ecranEl.appendChild(blocCoord);

    const blocHist = creerEl("div", { className: "niche-card" });
    blocHist.appendChild(creerEl("h4", { textContent: "Historique de mes paiements & cours" }, "margin:0 0 10px 0;font-size:14px;color:#0f172a;"));
    if (hist.length === 0) {
        blocHist.appendChild(creerEl("p", { textContent: "Aucune séance payée pour le moment." }, "font-size:12px;color:#64748b;margin:0;"));
    } else {
        hist.forEach(function(h) {
            const r = creerEl("div", {}, "display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;");
            r.appendChild(creerEl("span", { textContent: h.titre + " (" + h.date + ")" }));
            r.appendChild(creerEl("strong", { textContent: h.montant + " F" }, "color:#4f46e5;"));
            blocHist.appendChild(r);
        });
    }
    ecranEl.appendChild(blocHist);

    const btnDeco = creerEl("button", { type: "button", onclick: deconnecterSession }, "width:100%;display:flex;align-items:center;justify-content:center;gap:8px;background:#fee2e2;color:#dc2626;border:none;padding:13px;border-radius:14px;font-weight:800;font-size:13.5px;margin-top:8px;cursor:pointer;");
    btnDeco.innerHTML = SVG_ICONS.logout + "<span>Se déconnecter de mon compte</span>";
    ecranEl.appendChild(btnDeco);

    allerEcran("ecranDashboardEleve");
};

ouvrirPageAssistantIA = function() {
    let sec = document.getElementById("ecranAssistantIA");
    if (!sec) {
        sec = creerEl("section", { id: "ecranAssistantIA", className: "screen" });
        document.body.appendChild(sec);
    }
    sec.innerHTML = "";
    sec.style.display = "flex";
    sec.style.flexDirection = "column";

    const top = creerEl("div", {}, "display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid #e2e8f0;margin-bottom:10px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { allerEcran("ecranOfficiel"); } }, "width:auto !important;font-size:12px;padding:7px 12px;"));
    top.appendChild(creerEl("h3", { textContent: "Assistant Pédagogique IA" }, "margin:0;font-size:16px;"));
    top.appendChild(creerEl("span", { textContent: "En ligne" }, "font-size:11px;font-weight:800;color:#10b981;"));
    sec.appendChild(top);

    const fil = creerEl("div", { id: "filDiscussionIA" }, "flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:6px 0;");
    const msg0 = creerEl("div", {}, "background:#eef2ff;color:#1e1b4b;padding:12px 14px;border-radius:16px;font-size:13.5px;max-width:85%;");
    msg0.textContent = "Bonjour ! Je suis l'Assistant IA EduSavoir CI. Écrivez votre question de cours ou votre demande d'aide ci-dessous.";
    fil.appendChild(msg0);
    sec.appendChild(fil);

    const formChat = creerEl("div", {}, "display:flex;gap:8px;padding-top:10px;border-top:1px solid #e2e8f0;");
    const champ = creerEl("input", { type: "text", placeholder: "Écrivez votre question ici..." }, "margin:0;flex:1;padding:12px;border-radius:12px;border:1.5px solid #cbd5e1;");
    formChat.appendChild(champ);
    formChat.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Envoyer",
        onclick: function() {
            const q = champ.value.trim();
            if (!q) return;
            const uMsg = creerEl("div", {}, "align-self:flex-end;background:#4f46e5;color:#fff;padding:10px 14px;border-radius:16px;font-size:13.5px;max-width:82%;");
            uMsg.textContent = q;
            fil.appendChild(uMsg);
            champ.value = "";
            const iaMsg = creerEl("div", {}, "align-self:flex-start;background:#f8fafc;border:1px solid #e2e8f0;color:#0f172a;padding:12px 14px;border-radius:16px;font-size:13.5px;max-width:85%;");
            iaMsg.textContent = "Réponse EduSavoir IA sur « " + q + " » : commencez par poser les données du problème, appliquez la règle officielle du programme ivoirien, puis rédigez la conclusion.";
            fil.appendChild(iaMsg);
            fil.scrollTop = fil.scrollHeight;
        }
    }, "width:auto !important;padding:0 16px;"));
    sec.appendChild(formChat);
    allerEcran("ecranAssistantIA");
};

chargerPlateformeOfficielle();
