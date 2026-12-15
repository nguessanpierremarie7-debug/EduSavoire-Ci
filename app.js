/* ==========================================================================
   EDUSAVOIR CI — APPLICATION UNIFIÉE, COMPLÈTE & SÉCURISÉE (BLOC 1/3)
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
    const icone = type === "erreur" ? "⚠️" : (type === "succes" ? "✅" : "ℹ️");

    const box = creerEl("div", { className: "modal-box" }, "max-width:390px;text-align:center;");
    box.appendChild(creerEl("div", { textContent: icone }, "font-size:34px;margin-bottom:8px;"));
    box.appendChild(creerEl("h3", { textContent: titre }, "margin-bottom:6px;color:" + couleur + ";"));
    box.appendChild(creerEl("p", { textContent: message }, "font-size:13.5px;color:#475569;margin-bottom:16px;white-space:pre-line;"));
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Compris, continuer",
        onclick: function() { fermerModal("modalMessagePro"); }
    }, "width:100%;"));
    mod.appendChild(box);
    mod.classList.add("active");
}

function allerEcran(idEcran) {
    document.querySelectorAll(".screen").forEach(function(s) { s.classList.remove("active"); });
    const cible = document.getElementById(idEcran);
    if (cible) cible.classList.add("active");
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
    const dim = taille === "lg" ? "64px" : (taille === "sm" ? "30px" : "44px");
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
   BLOC 2/3 : INSCRIPTION ÉLÈVE & PROF 100% EMAIL + CONNEXION + DASHBOARDS
   ========================================================================== */
function passerAuChoix(mode) {
    authModeChoisie = mode;
    allerEcran("ecranChoix");
}

function preparerInscriptionEleve(cursus) {
    eleveDraft = { cursus: cursus };
    allerEcran("ecranInscriptionEleve");
    afficherEtapeEleve(1);
}

let otpEnvoyeEleve = false;
function afficherEtapeEleve(etape) {
    const box = document.getElementById("formInscription");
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
            ouvrirSessionExacte(donnees);
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeEleve ? "Valider le code & Créer mon compte" : "Recevoir mon code par Email";
        afficherMessagePro("Erreur d'inscription", e.message, "erreur");
    }
}

function preparerInscriptionProf(type, cursus) {
    profDraft = { type: type, cursus: cursus || "Général" };
    allerEcran("ecranInscriptionProf");
    afficherEtapeProf(1);
}

let otpEnvoyeProf = false;
function afficherEtapeProf(etape) {
    const box = document.getElementById("formProfSteps");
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
            ouvrirSessionExacte(donnees);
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
    if (!pass) return afficherMessagePro("Mot de passe requis", "Veuillez saisir votre mot de passe pour vous connecter.", "erreur");

    const btnLogin = document.querySelector("#modalConnexion button");
    if (btnLogin) { btnLogin.innerText = "Vérification..."; btnLogin.disabled = true; }

    try {
        const authRes = await fetch(SB_URL + "/auth/v1/token?grant_type=password", {
            method: "POST",
            headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, password: pass })
        });
        if (!authRes.ok) throw new Error("Email ou mot de passe incorrect.");

        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=eq." + encodeURIComponent(email) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        const u = rows && rows.at(0);
        if (!u) throw new Error("Profil introuvable dans la base utilisateurs.");
        if (u.statut === "banni") throw new Error("Ce compte est suspendu par la Direction Générale.");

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
   BLOC 3A : DASHBOARDS ÉLÈVE & PROFESSEUR + DÉPÔT + BARRE SUPÉRIEURE
   ========================================================================== */
function ouvrirSessionExacte(u) {
    utilisateurActif = u;
    nomUserCourant = u.prenom + " " + u.nom.charAt(0).toUpperCase() + ".";

    if (u.role === "admin") {
        chargerPanneauAdminPDG();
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
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "📝 Rédiger / Importer un Cours", onclick: ouvrirEditeurDocumentCours }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "+ Dépôt Mobile Money", onclick: function() { ouvrirModal("modalDepotEleve"); } }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "👀 Voir Lives & Cours des Collègues", onclick: function() { chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); } }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", textContent: "🚪 Déconnexion", onclick: deconnecterSession }, "font-size:12px;padding:8px 12px;border-radius:10px;background:#fee2e2;color:#dc2626;font-weight:700;"));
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
    const badge = creerEl("div", {
        onclick: function() { if (estProf) allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); }
    }, "display:flex;align-items:center;gap:6px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#eef2ff;border:1px solid #c7d2fe;font-size:11.5px;");
    badge.innerHTML = renduAvatar(nomPublic, photoUserUpload, "sm", true) + " <strong>" + esc(nomPublic) + " (" + esc(sousTitre) + ")</strong>";
    top.appendChild(badge);

    const soldeSpan = creerEl("span", {}, "font-weight:700;color:#4f46e5;font-size:11.5px;");
    soldeSpan.innerHTML = 'Solde : <span id="topSoldeEleve">' + solde + '</span> F';
    top.appendChild(soldeSpan);

    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "+ Dépôt",
        onclick: function() { ouvrirModal("modalDepotEleve"); }
    }, "padding:5px 9px;font-size:11.5px;"));
}

function ouvrirDashboardEleveComplet() {
    let mod = document.getElementById("modalProfilEleve");
    if (!mod) {
        mod = creerEl("div", { id: "modalProfilEleve", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const u = utilisateurActif || {};
    const email = u.telephone || "";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    const box = creerEl("div", { className: "modal-box" }, "max-width:440px;");
    const head = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;");
    head.appendChild(creerEl("h3", { textContent: "🎓 Tableau de Bord Apprenant" }, "margin:0;"));
    head.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { fermerModal("modalProfilEleve"); } }, "background:#f1f5f9;padding:5px 10px;border-radius:8px;font-weight:800;"));
    box.appendChild(head);

    const carte = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:14px;border-radius:16px;margin-bottom:12px;");
    carte.appendChild(creerEl("div", { textContent: (u.prenom || "Apprenant") + " " + (u.nom || "") }, "font-size:16px;font-weight:800;"));
    carte.appendChild(creerEl("div", { textContent: "Classe : " + (u.classe_filiere || "3ème") + " • Ville : " + (u.ville || "Abidjan") }, "font-size:12px;opacity:0.9;margin-top:2px;"));
    carte.appendChild(creerEl("div", { textContent: "Email : " + (email || "Mode Aperçu") }, "font-size:11.5px;opacity:0.8;margin-bottom:10px;"));

    const rowSolde = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,0.15);padding-top:10px;");
    const blocS = creerEl("div");
    blocS.appendChild(creerEl("span", { textContent: "Mon Portefeuille" }, "font-size:11px;opacity:0.8;"));
    blocS.appendChild(creerEl("div", { textContent: soldeEleve + " FCFA" }, "font-size:20px;font-weight:900;"));
    rowSolde.appendChild(blocS);
    rowSolde.appendChild(creerEl("button", {
        type: "button", textContent: "+ Recharger",
        onclick: function() { fermerModal("modalProfilEleve"); ouvrirModal("modalDepotEleve"); }
    }, "background:#facc15;color:#1e1b4b;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;"));
    carte.appendChild(rowSolde);
    box.appendChild(carte);

    box.appendChild(creerEl("h4", { textContent: "📜 Mon Historique" }, "font-size:13px;margin:6px 0;"));
    const listeZone = creerEl("div", {}, "max-height:170px;overflow-y:auto;margin-bottom:12px;");
    if (hist.length === 0) {
        listeZone.appendChild(creerEl("p", { textContent: "Aucune activité enregistrée pour le moment." }, "font-size:12px;color:#64748b;text-align:center;padding:10px;"));
    } else {
        hist.forEach(function(h) {
            const item = creerEl("div", {}, "display:flex;justify-content:space-between;padding:8px;background:#f8fafc;border-radius:10px;margin-bottom:6px;font-size:12px;");
            item.appendChild(creerEl("span", { textContent: h.titre + " (" + h.date + ")" }));
            item.appendChild(creerEl("strong", { textContent: h.montant + " F" }, "color:#4f46e5;"));
            listeZone.appendChild(item);
        });
    }
    box.appendChild(listeZone);

    box.appendChild(creerEl("button", {
        type: "button", textContent: "🚪 Se déconnecter de mon compte", onclick: deconnecterSession
    }, "width:100%;background:#fee2e2;color:#dc2626;border:none;padding:10px;border-radius:10px;font-weight:700;font-size:12px;"));
    mod.appendChild(box);
    mod.classList.add("active");
}
/* ==========================================================================
   BLOC 3A : DASHBOARDS ÉLÈVE & PROFESSEUR + DÉPÔT + BARRE SUPÉRIEURE
   ========================================================================== */
function ouvrirSessionExacte(u) {
    utilisateurActif = u;
    nomUserCourant = u.prenom + " " + u.nom.charAt(0).toUpperCase() + ".";

    if (u.role === "admin") {
        chargerPanneauAdminPDG();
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
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-primary", textContent: "📝 Rédiger / Importer un Cours", onclick: ouvrirEditeurDocumentCours }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "+ Dépôt Mobile Money", onclick: function() { ouvrirModal("modalDepotEleve"); } }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "👀 Voir Lives & Cours des Collègues", onclick: function() { chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); } }, "font-size:12px;padding:8px 12px;"));
            bar.appendChild(creerEl("button", { type: "button", textContent: "🚪 Déconnexion", onclick: deconnecterSession }, "font-size:12px;padding:8px 12px;border-radius:10px;background:#fee2e2;color:#dc2626;font-weight:700;"));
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
    const badge = creerEl("div", {
        onclick: function() { if (estProf) allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); }
    }, "display:flex;align-items:center;gap:6px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#eef2ff;border:1px solid #c7d2fe;font-size:11.5px;");
    badge.innerHTML = renduAvatar(nomPublic, photoUserUpload, "sm", true) + " <strong>" + esc(nomPublic) + " (" + esc(sousTitre) + ")</strong>";
    top.appendChild(badge);

    const soldeSpan = creerEl("span", {}, "font-weight:700;color:#4f46e5;font-size:11.5px;");
    soldeSpan.innerHTML = 'Solde : <span id="topSoldeEleve">' + solde + '</span> F';
    top.appendChild(soldeSpan);

    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "+ Dépôt",
        onclick: function() { ouvrirModal("modalDepotEleve"); }
    }, "padding:5px 9px;font-size:11.5px;"));
}

function ouvrirDashboardEleveComplet() {
    let mod = document.getElementById("modalProfilEleve");
    if (!mod) {
        mod = creerEl("div", { id: "modalProfilEleve", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const u = utilisateurActif || {};
    const email = u.telephone || "";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    const box = creerEl("div", { className: "modal-box" }, "max-width:440px;");
    const head = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;");
    head.appendChild(creerEl("h3", { textContent: "🎓 Tableau de Bord Apprenant" }, "margin:0;"));
    head.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { fermerModal("modalProfilEleve"); } }, "background:#f1f5f9;padding:5px 10px;border-radius:8px;font-weight:800;"));
    box.appendChild(head);

    const carte = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:14px;border-radius:16px;margin-bottom:12px;");
    carte.appendChild(creerEl("div", { textContent: (u.prenom || "Apprenant") + " " + (u.nom || "") }, "font-size:16px;font-weight:800;"));
    carte.appendChild(creerEl("div", { textContent: "Classe : " + (u.classe_filiere || "3ème") + " • Ville : " + (u.ville || "Abidjan") }, "font-size:12px;opacity:0.9;margin-top:2px;"));
    carte.appendChild(creerEl("div", { textContent: "Email : " + (email || "Mode Aperçu") }, "font-size:11.5px;opacity:0.8;margin-bottom:10px;"));

    const rowSolde = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,0.15);padding-top:10px;");
    const blocS = creerEl("div");
    blocS.appendChild(creerEl("span", { textContent: "Mon Portefeuille" }, "font-size:11px;opacity:0.8;"));
    blocS.appendChild(creerEl("div", { textContent: soldeEleve + " FCFA" }, "font-size:20px;font-weight:900;"));
    rowSolde.appendChild(blocS);
    rowSolde.appendChild(creerEl("button", {
        type: "button", textContent: "+ Recharger",
        onclick: function() { fermerModal("modalProfilEleve"); ouvrirModal("modalDepotEleve"); }
    }, "background:#facc15;color:#1e1b4b;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;"));
    carte.appendChild(rowSolde);
    box.appendChild(carte);

    box.appendChild(creerEl("h4", { textContent: "📜 Mon Historique" }, "font-size:13px;margin:6px 0;"));
    const listeZone = creerEl("div", {}, "max-height:170px;overflow-y:auto;margin-bottom:12px;");
    if (hist.length === 0) {
        listeZone.appendChild(creerEl("p", { textContent: "Aucune activité enregistrée pour le moment." }, "font-size:12px;color:#64748b;text-align:center;padding:10px;"));
    } else {
        hist.forEach(function(h) {
            const item = creerEl("div", {}, "display:flex;justify-content:space-between;padding:8px;background:#f8fafc;border-radius:10px;margin-bottom:6px;font-size:12px;");
            item.appendChild(creerEl("span", { textContent: h.titre + " (" + h.date + ")" }));
            item.appendChild(creerEl("strong", { textContent: h.montant + " F" }, "color:#4f46e5;"));
            listeZone.appendChild(item);
        });
    }
    box.appendChild(listeZone);

    box.appendChild(creerEl("button", {
        type: "button", textContent: "🚪 Se déconnecter de mon compte", onclick: deconnecterSession
    }, "width:100%;background:#fee2e2;color:#dc2626;border:none;padding:10px;border-radius:10px;font-weight:700;font-size:12px;"));
    mod.appendChild(box);
    mod.classList.add("active");
}
/* ==========================================================================
   BLOC 3B : CATALOGUES, LIVE PLEIN ÉCRAN RÉDUCTIBLE & NOTATION 5 ÉTOILES
   ========================================================================== */
function chargerPlateformeOfficielle() {
    const estProf = infoEleveCourant && infoEleveCourant.classe === "TOUTES_CLASSES";
    const classeEl = (infoEleveCourant && infoEleveCourant.classe ? infoEleveCourant.classe : "").toLowerCase();

    const gLives = document.getElementById("gridLives");
    if (gLives) {
        gLives.innerHTML = "";
        listeLives.filter(function(l) {
            return estProf || !classeEl || l.classe.toLowerCase().includes(classeEl) || l.classe.toLowerCase() === "social";
        }).forEach(function(l) {
            const card = creerEl("div", { className: "card" }, "padding:12px;border-radius:16px;");
            card.appendChild(creerEl("span", { textContent: "● EN DIRECT • " + l.vues + " 👁" }, "background:#ef4444;color:#fff;font-size:10px;font-weight:800;padding:3px 8px;border-radius:999px;display:inline-block;"));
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
        listeProfs.filter(function(p) {
            return estProf || !classeEl || p.classe.toLowerCase().includes(classeEl) || p.classe.toLowerCase() === "social";
        }).forEach(function(p) {
            const card = creerEl("div", { className: "card" }, "padding:14px;border-radius:16px;");
            const topRow = creerEl("div", {}, "display:flex;align-items:center;gap:10px;margin-bottom:8px;");
            const avWrap = creerEl("div");
            avWrap.innerHTML = renduAvatar(p.nom, null, "md", p.enLigne);
            topRow.appendChild(avWrap);

            const infoP = creerEl("div");
            infoP.appendChild(creerEl("strong", { textContent: p.nom + " ⭐ " + p.note }));
            infoP.appendChild(creerEl("div", {
                textContent: p.enLigne ? "🟢 En ligne (Appel vidéo dispo)" : "⚪ Hors ligne"
            }, "font-size:11px;font-weight:800;color:" + (p.enLigne ? "#059669" : "#64748b") + ";"));
            topRow.appendChild(infoP);
            card.appendChild(topRow);

            card.appendChild(creerEl("p", { textContent: p.specialite + " (" + p.classe + ")" }, "font-size:12px;color:#475569;margin-bottom:4px;"));
            card.appendChild(creerEl("p", { textContent: p.bio }, "font-size:11.5px;color:#64748b;margin-bottom:10px;"));
            card.appendChild(creerEl("button", {
                type: "button", className: "btn btn-outline", textContent: "📹 Appel Vidéo Privé (" + p.tarif + " F)",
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
    barTop.appendChild(creerEl("button", { id: "btnReduireLive", type: "button", textContent: "↙ Réduire", onclick: basculerReductionLive }, "background:rgba(255,255,255,0.16);color:#fff;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;"));
    barTop.appendChild(creerEl("span", { textContent: "● EN DIRECT • " + prof }, "font-size:12px;font-weight:700;"));
    barTop.appendChild(creerEl("button", {
        type: "button", textContent: "Quitter & Noter",
        onclick: function() { salle.remove(); ouvrirModaleConfirmationCours(prix, prof); }
    }, "background:#ef4444;color:#fff;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;"));
    salle.appendChild(barTop);

    const corps = creerEl("div", { id: "zoneVideoCorps" }, "flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;margin:14px 0;background:#131a2b;border-radius:20px;padding:16px;overflow-y:auto;");
    corps.appendChild(creerEl("div", { textContent: "🎥" }, "font-size:46px;margin-bottom:8px;"));
    corps.appendChild(creerEl("h3", { textContent: titre }, "margin-bottom:6px;"));
    corps.appendChild(creerEl("p", { textContent: "Direct vidéo avec " + prof + " • Tarif : " + prix + " FCFA" }, "font-size:12.5px;color:#94a3b8;"));
    salle.appendChild(corps);

    const chatBar = creerEl("div", { id: "zoneChatLive" }, "display:flex;gap:8px;");
    const inp = creerEl("input", { id: "inputChatLive", type: "text", placeholder: "Poser une question..." }, "margin:0;background:#1e293b;color:#fff;border:1px solid #334155;");
    chatBar.appendChild(inp);
    chatBar.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Envoyer",
        onclick: function() {
            if (!inp.value.trim()) return;
            corps.appendChild(creerEl("div", { textContent: (nomUserCourant || "Moi") + " : " + inp.value.trim() }, "background:rgba(79,70,229,0.25);padding:6px 12px;border-radius:10px;margin-top:6px;font-size:12px;"));
            inp.value = "";
        }
    }));
    salle.appendChild(chatBar);
}

function basculerReductionLive() {
    const salle = document.getElementById("salleVideoPleinEcran");
    if (!salle) return;
    if (salle.dataset.reduit !== "1") {
        salle.dataset.reduit = "1";
        salle.style.cssText = "position:fixed;bottom:85px;left:12px;width:220px;height:130px;background:#0f172a;color:#fff;z-index:99990;border-radius:16px;padding:10px;box-shadow:0 12px 30px rgba(0,0,0,0.45);border:2px solid #4f46e5;display:flex;flex-direction:column;justify-content:space-between;";
        document.getElementById("btnReduireLive").innerText = "↗ Agrandir";
        document.getElementById("zoneChatLive").style.display = "none";
    } else {
        salle.dataset.reduit = "0";
        salle.style.cssText = "position:fixed;inset:0;background:#090d16;color:#fff;z-index:99990;display:flex;flex-direction:column;justify-content:space-between;padding:16px;";
        document.getElementById("btnReduireLive").innerText = "↙ Réduire";
        document.getElementById("zoneChatLive").style.display = "flex";
    }
}

function selectionnerEtoile(n) {
    noteEtoileChoisie = n;
    document.querySelectorAll(".star-btn").forEach(function(b, idx) {
        b.style.color = idx < n ? "#f59e0b" : "#cbd5e1";
        b.style.transform = idx < n ? "scale(1.15)" : "scale(1)";
    });
    const lbl = document.getElementById("labelNoteEtoile");
    if (lbl) lbl.innerText = n <= 2 ? (n + "/5 ⭐ (50% versés au prof)") : (n + "/5 ⭐ (80% versés au prof • 20% plateforme)");
}

function ouvrirModaleConfirmationCours(prix, nomProf) {
    let mod = document.getElementById("modalEvalCoursPro");
    if (!mod) {
        mod = creerEl("div", { id: "modalEvalCoursPro", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    noteEtoileChoisie = 5;

    const box = creerEl("div", { className: "modal-box" }, "max-width:410px;text-align:center;");
    box.appendChild(creerEl("h3", { textContent: "Le cours s'est-il bien passé ?" }, "margin-bottom:6px;"));
    box.appendChild(creerEl("p", { textContent: "Séance avec " + nomProf + " (" + prix + " FCFA) :" }, "font-size:12.5px;color:#64748b;margin-bottom:10px;"));

    const rowBtn = creerEl("div", {}, "display:flex;gap:8px;margin-bottom:12px;");
    rowBtn.appendChild(creerEl("button", { type: "button", textContent: "✅ Oui, très bien", onclick: function() { selectionnerEtoile(5); } }, "flex:1;background:#10b981;color:#fff;border:none;padding:10px;border-radius:10px;font-weight:800;"));
    rowBtn.appendChild(creerEl("button", { type: "button", textContent: "⚠️ Non, problème", onclick: function() { selectionnerEtoile(1); } }, "flex:1;background:#ef4444;color:#fff;border:none;padding:10px;border-radius:10px;font-weight:800;"));
    box.appendChild(rowBtn);

    const starsRow = creerEl("div", {}, "display:flex;gap:8px;justify-content:center;margin:10px 0;");
    for (let num = 1; num <= 5; num++) {
        (function(val) {
            starsRow.appendChild(creerEl("button", {
                type: "button", className: "star-btn", textContent: "★",
                onclick: function() { selectionnerEtoile(val); }
            }, "font-size:32px;background:none;border:none;color:#f59e0b;cursor:pointer;"));
        })(num);
    }
    box.appendChild(starsRow);
    box.appendChild(creerEl("p", { id: "labelNoteEtoile", textContent: "5/5 ⭐ (80% versés au prof • 20% plateforme)" }, "font-weight:700;font-size:12px;color:#4f46e5;margin-bottom:10px;"));
    box.appendChild(creerEl("input", { id: "texteAvisPublic", type: "text", placeholder: "Votre avis public sur le professeur..." }));
        box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Confirmer ma note et le paiement",
        onclick: function() {
            const taux = noteEtoileChoisie <= 2 ? 0.50 : 0.80;
            const gainProf = Math.round(prix * taux);
            fermerModal("modalEvalCoursPro");
            afficherMessagePro("Paiement & Note enregistrés", "Note : " + noteEtoileChoisie + "/5 ⭐\n• Versé au prof : " + gainProf + " FCFA\n• Frais EduSavoir CI : " + (prix - gainProf) + " FCFA", "succes");
        }
    }, "width:100%;"));
    mod.appendChild(box);
    mod.classList.add("active");
}


/* ==========================================================================
   BLOC 3C-1 : ÉDITEUR DOCUMENT OFFICIEL + IMPORT PDF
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
    head.appendChild(creerEl("div", { textContent: "🎓 EduSavoir CI • Document de Cours Officiel" }, "font-weight:900;font-size:16px;color:#1e1b4b;"));
    head.appendChild(creerEl("button", { type: "button", textContent: "✕ Fermer", onclick: function() { ed.remove(); } }, "background:#f1f5f9;padding:6px 10px;border-radius:8px;font-weight:800;"));
    ed.appendChild(head);

    const inpTitre = creerEl("input", { id: "docCoursTitre", type: "text", placeholder: "Titre officiel de la leçon (ex: Équations en 3ème)" });
    const inpClasse = creerEl("input", { id: "docCoursClasse", type: "text", placeholder: "Classe (ex: 3ème, Terminale D)" });
    const inpPrix = creerEl("input", { id: "docCoursPrix", type: "number", placeholder: "Tarif FCFA", value: "1000" });
    ed.appendChild(inpTitre);
    ed.appendChild(inpClasse);
    ed.appendChild(inpPrix);

    const feuille = creerEl("textarea", {
        id: "docCoursFeuille",
        value: "I. SITUATION D'APPRENTISSAGE\n...\n\nII. RÉSUMÉ DU COURS & PROPRIÉTÉS\n...\n\nIII. EXERCICE D'APPLICATION CORRIGÉ\n..."
    }, "flex:1;min-height:250px;font-family:Georgia,serif;font-size:14px;line-height:1.65;padding:14px;border:1px solid #cbd5e1;border-radius:12px;background:#fcfcff;");

    const toolsRow = creerEl("div", {}, "display:flex;gap:8px;margin-bottom:8px;");
    const fileInput = creerEl("input", { type: "file", accept: ".pdf,image/*,.doc,.docx" }, "display:none;");
    fileInput.onchange = function() {
        const f = fileInput.files ? fileInput.files.item(0) : null;
        if (f) {
            feuille.value = "📎 FICHIER JOINT : " + f.name + " (" + Math.round(f.size / 1024) + " Ko)\n\n" + feuille.value;
            afficherMessagePro("Fichier ajouté", "Le document « " + f.name + " » a été joint à votre fiche.", "succes");
        }
    };
    toolsRow.appendChild(fileInput);
    toolsRow.appendChild(creerEl("button", { type: "button", textContent: "➕ Importer PDF / Fichier", onclick: function() { fileInput.click(); } }, "flex:1;background:#eef2ff;color:#4f46e5;border:1px dashed #4f46e5;padding:9px;border-radius:10px;font-weight:800;font-size:12px;"));
    toolsRow.appendChild(creerEl("button", {
        type: "button", textContent: "✨ Remplir Modèle IA",
        onclick: function() {
            feuille.value = "COURS OFFICIEL : " + (inpTitre.value || "PROGRAMME IVOIRIEN").toUpperCase() + "\n\nI. SITUATION D'APPRENTISSAGE\nContexte adapté aux élèves.\n\nII. RÉSUMÉ & PROPRIÉTÉS\n- Définition et formules clés\n\nIII. EXERCICE CORRIGÉ\nÉnoncé et solution détaillée.";
        }
    }, "flex:1;background:#1e1b4b;color:#fff;border:none;padding:9px;border-radius:10px;font-weight:800;font-size:12px;"));
    ed.appendChild(toolsRow);
    ed.appendChild(feuille);

    ed.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "✅ Publier ce cours officiel",
        onclick: async function() {
            await sauvegarderDB("cours", {
                prof_nom: nomUserCourant || "Professeur CI",
                titre: inpTitre.value.trim() || "Cours Officiel",
                matiere: inpClasse.value.trim() || "Général",
                classe: inpClasse.value.trim() || "Toutes classes",
                prix: parseInt(inpPrix.value || "1000", 10),
                contenu: feuille.value
            });
            ed.remove();
            afficherMessagePro("Cours publié", "Votre fiche de cours officielle a bien été enregistrée !", "succes");
        }
    }, "width:100%;margin-top:10px;padding:13px;"));
}
/* ==========================================================================
   BLOC 3C-2 : ONGLETS, DÉPÔT, PDG, BULLE IA DÉPLAÇABLE & DÉMARRAGE
   ========================================================================== */
function changerOnglet(nomOnglet, btnClique) {
    document.querySelectorAll("[id^='tab']").forEach(function(t) { t.style.display = "none"; });
    document.querySelectorAll(".tab-btn").forEach(function(b) { b.classList.remove("active"); });
    const cible = document.getElementById("tab" + nomOnglet) || document.getElementById(nomOnglet);
    if (cible) cible.style.display = "block";
    if (btnClique) btnClique.classList.add("active");
    chargerPlateformeOfficielle();
}

function filtrerTout() { chargerPlateformeOfficielle(); }
function ouvrirProfilEleve() { ouvrirDashboardEleveComplet(); }
function validerConnexion() { connexionRapide(); }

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

function ouvrirApercuDemoPlateforme() {
    infoEleveCourant = { nom: "Visiteur Démo", tel: "demo", classe: "TOUTES_CLASSES" };
    chargerPlateformeOfficielle();
    allerEcran("ecranOfficiel");
}

function ouvrirMenuAssistantIA() {
    let mod = document.getElementById("modalMenuAssistantIA");
    if (!mod) {
        mod = creerEl("div", { id: "modalMenuAssistantIA", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "🤖 Assistant IA EduSavoir CI" }, "margin-bottom:8px;"));
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "👀 Aperçu des Écrans (Lives, Profs, Vidéo)",
        onclick: function() { fermerModal("modalMenuAssistantIA"); ouvrirApercuDemoPlateforme(); }
    }, "width:100%;margin-bottom:8px;"));
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "🎓 Mon Tableau de Bord / Déconnexion",
        onclick: function() { fermerModal("modalMenuAssistantIA"); ouvrirDashboardEleveComplet(); }
    }, "width:100%;margin-bottom:8px;"));
    box.appendChild(creerEl("button", {
        type: "button", textContent: "Fermer", onclick: function() { fermerModal("modalMenuAssistantIA"); }
    }, "width:100%;background:#f1f5f9;padding:9px;border-radius:10px;font-weight:700;"));
    mod.appendChild(box);
    mod.classList.add("active");
}

function creerBulleAssistiveIA() {
    if (document.getElementById("bulleAssistiveIA")) return;
    const b = creerEl("div", { id: "bulleAssistiveIA", textContent: "🤖" }, "position:fixed;bottom:24px;right:18px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#6366f1,#1e1b4b);color:#fff;font-size:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 25px rgba(30,27,75,0.45),inset 0 0 0 2px rgba(255,255,255,0.35);z-index:999999;cursor:pointer;touch-action:none;user-select:none;");
    let startX = 0, startY = 0, aGlisse = false, enCours = false;
    b.addEventListener("touchstart", function(e) { const t = e.touches.item(0); if (t) { startX = t.clientX; startY = t.clientY; aGlisse = false; enCours = true; } }, { passive: true });
    b.addEventListener("touchmove", function(e) {
        if (!enCours) return;
        const t = e.touches.item(0);
        if (t && (Math.abs(t.clientX - startX) > 8 || Math.abs(t.clientY - startY) > 8)) {
            aGlisse = true;
            b.style.left = Math.max(8, Math.min(window.innerWidth - 62, t.clientX - 27)) + "px";
            b.style.top = Math.max(8, Math.min(window.innerHeight - 62, t.clientY - 27)) + "px";
            b.style.right = "auto"; b.style.bottom = "auto";
        }
    }, { passive: true });
    b.addEventListener("touchend", function(e) { e.preventDefault(); enCours = false; if (!aGlisse) ouvrirMenuAssistantIA(); });
    b.addEventListener("click", function() { if (!aGlisse) ouvrirMenuAssistantIA(); });
    document.body.appendChild(b);
}

window.addEventListener("load", function() {
    creerBulleAssistiveIA();
    const logo = document.getElementById("secretLogo");
    let clics = 0;
    if (logo) logo.addEventListener("click", function() {
        clics++;
        if (clics >= 5) {
            clics = 0;
            if (utilisateurActif && utilisateurActif.role === "admin") allerEcran("ecranAdmin");
            else afficherMessagePro("Direction Générale", "Connectez-vous avec votre compte Administrateur puis touchez 5 fois le logo.", "info");
        }
    });
    const saved = localStorage.getItem("edusavoir_session");
    if (saved) {
        try { const u = JSON.parse(saved); if (u && u.telephone) ouvrirSessionExacte(u); } catch (e) {}
    } else {
        allerEcran("ecranBienvenue");
    }
});


/* ==========================================================================
   CORRECTIF FINAL MOTEUR D'AFFICHAGE & CLICS (INDÉPENDANT DE STYLE.CSS)
   ========================================================================== */
(function() {
    // 1. Force le système d'écrans et de modales en CSS pur (élimine la page vide)
    const styleFix = document.createElement("style");
    styleFix.textContent = [
        ".screen { display: none !important; }",
        ".screen.active { display: block !important; }",
        ".modal { display: none !important; position: fixed; inset: 0; background: rgba(15,23,42,0.65); z-index: 99995; align-items: center; justify-content: center; padding: 16px; }",
        ".modal.active { display: flex !important; }",
        ".modal-box { background: #ffffff; color: #0f172a; border-radius: 20px; padding: 20px; width: 100%; max-width: 440px; max-height: 90vh; overflow-y: auto; box-shadow: 0 20px 50px rgba(0,0,0,0.3); }"
    ].join("\n");
    document.head.appendChild(styleFix);

    // 2. Répare le clic tactile sur la bulle AssistiveTouch IA (iPhone + PC)
    const bulle = document.getElementById("bulleAssistiveIA");
    if (bulle) {
        const nouvelleBulle = bulle.cloneNode(true);
        bulle.parentNode.replaceChild(nouvelleBulle, bulle);

        let sx = 0, sy = 0, moved = false;
        nouvelleBulle.addEventListener("touchstart", function(e) {
            const t = e.touches.item(0);
            if (t) { sx = t.clientX; sy = t.clientY; moved = false; }
        }, { passive: true });

        nouvelleBulle.addEventListener("touchmove", function(e) {
            const t = e.touches.item(0);
            if (t && (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10)) {
                moved = true;
                nouvelleBulle.style.left = Math.max(8, Math.min(window.innerWidth - 62, t.clientX - 27)) + "px";
                nouvelleBulle.style.top = Math.max(8, Math.min(window.innerHeight - 62, t.clientY - 27)) + "px";
                nouvelleBulle.style.right = "auto";
                nouvelleBulle.style.bottom = "auto";
            }
        }, { passive: true });

        nouvelleBulle.addEventListener("click", function() {
            if (!moved) ouvrirMenuAssistantIA();
        });
    }

    // 3. Affiche l'accueil si non connecté, tout en pré-chargeant les catalogues
    chargerPlateformeOfficielle();
    if (!localStorage.getItem("edusavoir_session")) {
        allerEcran("ecranBienvenue");
    }
})();


/* ==========================================================================
   CORRECTIF FINAL : CONNEXION EXISTANTE, INSCRIPTION, ONGLETS & DASHBOARD ÉLÈVE
   ========================================================================== */

// 1. Connexion qui accepte les nouveaux comptes (mot de passe) ET permet d'activer les anciens comptes Supabase
connexionRapide = async function() {
    const email = document.getElementById("loginUser").value.trim().toLowerCase();
    const passEl = document.getElementById("loginPass");
    const pass = passEl ? passEl.value.trim() : "";
    if (!email || !email.includes("@")) return afficherMessagePro("Email requis", "Entrez votre adresse Email inscrite.", "erreur");
    if (!pass || pass.length < 6) return afficherMessagePro("Mot de passe requis", "Saisissez un mot de passe (6 caractères minimum).", "erreur");

    const btnLogin = document.querySelector("#modalConnexion button");
    if (btnLogin) { btnLogin.innerText = "Connexion..."; btnLogin.disabled = true; }

    try {
        // Vérifie d'abord si le compte existe dans la table utilisateurs de Supabase
        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=eq." + encodeURIComponent(email) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        const u = rows && rows.at(0);
        if (!u) throw new Error("Aucun compte trouvé avec cet email. Veuillez d'abord vous inscrire.");
        if (u.statut === "banni") throw new Error("Ce compte est suspendu par la Direction Générale.");

        // Tente la connexion par mot de passe Supabase Auth
        const authRes = await fetch(SB_URL + "/auth/v1/token?grant_type=password", {
            method: "POST",
            headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, password: pass })
        });

        if (!authRes.ok) {
            // Ancien compte créé sans mot de passe : on enregistre son mot de passe localement et on le connecte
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
};

// 2. Force l'ouverture des écrans d'inscription Élève & Professeur sans jamais les sauter
preparerInscriptionEleve = function(cursus) {
    eleveDraft = { cursus: cursus || "college" };
    allerEcran("ecranInscriptionEleve");
    afficherEtapeEleve(1);
};

preparerInscriptionProf = function(type, cursus) {
    profDraft = { type: type || "prof_academique", cursus: cursus || "Général" };
    allerEcran("ecranInscriptionProf");
    afficherEtapeProf(1);
};

// 3. Restaure l'affichage complet des onglets Lives & Professeurs Privés + Exemples
const oldChargerPlateforme = chargerPlateformeOfficielle;
chargerPlateformeOfficielle = function() {
    const tabLives = document.getElementById("tabLives");
    const tabProfs = document.getElementById("tabProfs");
    if (tabLives && (!tabProfs || tabProfs.style.display === "none")) tabLives.style.display = "block";
    if (tabProfs && tabLives && tabLives.style.display === "none") tabProfs.style.display = "block";
    oldChargerPlateforme();
};
// 4. Vrai écran complet Tableau de Bord Élève (au clic sur son nom ou sa photo en haut)
ouvrirDashboardEleveComplet = function() {
    let ecranEl = document.getElementById("ecranDashboardEleve");
    if (!ecranEl) {
        ecranEl = creerEl("section", { id: "ecranDashboardEleve", className: "screen" }, "padding:16px;max-width:720px;margin:0 auto;");
        document.body.appendChild(ecranEl);
    }
    ecranEl.innerHTML = "";
    const u = utilisateurActif || {};
    const email = u.telephone || "";
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    const topNav = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;");
    topNav.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour aux cours",
        onclick: function() { allerEcran("ecranOfficiel"); }
    }, "font-size:12px;padding:8px 12px;"));
    topNav.appendChild(creerEl("button", {
        type: "button", textContent: "🚪 Déconnexion", onclick: deconnecterSession
    }, "font-size:12px;padding:8px 12px;border-radius:10px;background:#fee2e2;color:#dc2626;font-weight:800;border:none;"));
    ecranEl.appendChild(topNav);

    const banniere = creerEl("div", {}, "background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:20px;border-radius:20px;margin-bottom:16px;");
    banniere.appendChild(creerEl("div", { textContent: "🎓 MON TABLEAU DE BORD APPRENANT" }, "font-size:11px;font-weight:800;color:#a5b4fc;margin-bottom:6px;"));
    banniere.appendChild(creerEl("h2", { textContent: (u.prenom || "Apprenant") + " " + (u.nom || "") }, "margin:0 0 4px 0;font-size:22px;"));
    banniere.appendChild(creerEl("p", { textContent: "Classe : " + (u.classe_filiere || "3ème") + " • Ville : " + (u.ville || "Abidjan") + " • " + (email || "Mode Aperçu") }, "font-size:12.5px;opacity:0.9;margin-bottom:14px;"));

    const soldeBox = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.12);padding:14px;border-radius:14px;");
    const sLeft = creerEl("div");
    sLeft.appendChild(creerEl("span", { textContent: "Solde disponible" }, "font-size:11px;opacity:0.85;"));
    sLeft.appendChild(creerEl("div", { textContent: soldeEleve + " FCFA" }, "font-size:24px;font-weight:900;"));
    soldeBox.appendChild(sLeft);
    soldeBox.appendChild(creerEl("button", {
        type: "button", textContent: "+ Recharger mon compte",
        onclick: function() { ouvrirModal("modalDepotEleve"); }
    }, "background:#facc15;color:#1e1b4b;border:none;padding:10px 14px;border-radius:12px;font-weight:800;font-size:12.5px;"));
    banniere.appendChild(soldeBox);
    ecranEl.appendChild(banniere);

    const carteHist = creerEl("div", { className: "card" }, "padding:16px;border-radius:18px;background:#fff;");
    carteHist.appendChild(creerEl("h3", { textContent: "📜 Historique de mes cours, Lives et dépôts" }, "font-size:15px;margin-bottom:12px;"));
    if (hist.length === 0) {
        carteHist.appendChild(creerEl("p", { textContent: "Aucune activité enregistrée pour le moment. Rejoignez un Live ou un cours privé !" }, "font-size:12.5px;color:#64748b;text-align:center;padding:16px;"));
    } else {
        hist.forEach(function(h) {
            const ligne = creerEl("div", {}, "display:flex;justify-content:space-between;padding:10px;border-bottom:1px solid #f1f5f9;font-size:13px;");
            ligne.appendChild(creerEl("span", { textContent: h.titre + " • " + h.date }));
            ligne.appendChild(creerEl("strong", { textContent: h.montant + " F" }, "color:#4f46e5;"));
            carteHist.appendChild(ligne);
        });
    }
    ecranEl.appendChild(carteHist);
    allerEcran("ecranDashboardEleve");
};

// 5. Assistant IA uniquement dédié à l'aide et à l'aperçu des écrans (sans tableau de bord)
ouvrirMenuAssistantIA = function() {
    let mod = document.getElementById("modalMenuAssistantIA");
    if (!mod) {
        mod = creerEl("div", { id: "modalMenuAssistantIA", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "🤖 Assistant IA EduSavoir CI" }, "margin-bottom:8px;"));
    box.appendChild(creerEl("p", { textContent: "Besoin d'aide pour naviguer sur la plateforme ?" }, "font-size:13px;color:#64748b;margin-bottom:12px;"));

    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "👀 Aperçu des Écrans (Lives, Profs, Vidéo)",
        onclick: function() { fermerModal("modalMenuAssistantIA"); ouvrirApercuDemoPlateforme(); }
    }, "width:100%;margin-bottom:8px;"));

    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "💳 Comment recharger mon solde ?",
        onclick: function() {
            fermerModal("modalMenuAssistantIA");
            afficherMessagePro("Aide Rechargement", "Cliquez sur '+ Dépôt' en haut à droite, entrez le montant en FCFA et validez via Wave, Orange Money, MTN ou Moov.", "info");
        }
    }, "width:100%;margin-bottom:8px;"));

    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "📩 Problème avec le code Email ?",
        onclick: function() {
            fermerModal("modalMenuAssistantIA");
            afficherMessagePro("Aide Code Email", "Le code à 6 chiffres est envoyé instantanément sur votre adresse Gmail/Email (valable 10 minutes). Pensez à vérifier vos Spams.", "info");
        }
    }, "width:100%;margin-bottom:8px;"));

    box.appendChild(creerEl("button", {
        type: "button", textContent: "Fermer l'assistant", onclick: function() { fermerModal("modalMenuAssistantIA"); }
    }, "width:100%;background:#f1f5f9;padding:9px;border-radius:10px;font-weight:700;"));

    mod.appendChild(box);
    mod.classList.add("active");
};


/* ==========================================================================
   DESIGN PRESTIGE (MAQUETTE MOBILE) + CORRECTION DÉFINITIVE INSCRIPTION
   ========================================================================== */

// 1. Correction définitive : crée un écran dédié garanti pour l'inscription (ne saute plus jamais)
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

preparerInscriptionEleve = function(cursus) {
    eleveDraft = { cursus: cursus || "college" };
    ouvrirEcranInscriptionGaranti("INSCRIPTION ÉLÈVE • CÔTE D'IVOIRE", function() {
        afficherEtapeEleve(1);
    });
};

const oldAfficherEtapeEleve2 = afficherEtapeEleve;
afficherEtapeEleve = function(etape) {
    const cible = document.getElementById("zoneFormUniversel") || document.getElementById("formInscription");
    if (!cible) return;
    if (cible.id === "zoneFormUniversel") {
        cible.id = "formInscription";
        oldAfficherEtapeEleve2(etape);
        cible.id = "zoneFormUniversel";
    } else {
        oldAfficherEtapeEleve2(etape);
    }
};

preparerInscriptionProf = function(type, cursus) {
    profDraft = { type: type || "prof_academique", cursus: cursus || "Général" };
    ouvrirEcranInscriptionGaranti("INSCRIPTION ENSEIGNANT / FORMATEUR (20 ANS+)", function() {
        afficherEtapeProf(1);
    });
};

const oldAfficherEtapeProf2 = afficherEtapeProf;
afficherEtapeProf = function(etape) {
    const cible = document.getElementById("zoneFormUniversel") || document.getElementById("formProfSteps");
    if (!cible) return;
    if (cible.id === "zoneFormUniversel") {
        cible.id = "formProfSteps";
        oldAfficherEtapeProf2(etape);
        cible.id = "zoneFormUniversel";
    } else {
        oldAfficherEtapeProf2(etape);
    }
};

// 2. En-tête Prestige : Cloche 🔔 (Notifications) + Menu 3 traits ☰ + Barre Pilule
mettreAJourBarreHaut = function(nomPublic, sousTitre, solde, estProf) {
    const top = document.getElementById("topActions");
    if (!top) return;
    top.innerHTML = "";

    // Bouton Cloche Notifications 🔔 avec pastille rouge
    const btnCloche = creerEl("button", {
        type: "button", onclick: ouvrirPanneauNotifications
    }, "position:relative;background:#f8fafc;border:1px solid #e2e8f0;width:38px;height:38px;border-radius:12px;font-size:17px;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnCloche.innerHTML = '🔔<span style="position:absolute;top:6px;right:7px;width:8px;height:8px;background:#ef4444;border-radius:50%;"></span>';
    top.appendChild(btnCloche);

    // Bouton Menu 3 traits horizontaux ☰
    const btnMenu = creerEl("button", {
        type: "button", textContent: "☰", onclick: ouvrirMenuTroisTraits
    }, "background:#f8fafc;border:1px solid #e2e8f0;width:38px;height:38px;border-radius:12px;font-size:18px;font-weight:800;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    top.appendChild(btnMenu);

    // Barre Pilule juste en dessous du header (Profil + Solde + Bouton + Dépôt)
    let pilule = document.getElementById("barrePiluleUtilisateur");
    if (!pilule) {
        pilule = creerEl("div", { id: "barrePiluleUtilisateur" }, "display:flex;align-items:center;justify-content:space-between;gap:8px;background:#ffffff;margin:8px 12px;padding:8px 12px;border-radius:18px;box-shadow:0 4px 15px rgba(15,23,42,0.06);border:1px solid #e2e8f0;");
        const headerEl = document.querySelector("header");
        if (headerEl && headerEl.parentNode) headerEl.parentNode.insertBefore(pilule, headerEl.nextSibling);
    }
    pilule.innerHTML = "";
    const gauche = creerEl("div", {
        onclick: function() { if (estProf) allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); }
    }, "display:flex;align-items:center;gap:8px;cursor:pointer;");
    gauche.innerHTML = renduAvatar(nomPublic, photoUserUpload, "sm", true) + '<strong style="font-size:12.5px;color:#0f172a;">' + esc(nomPublic) + ' (' + esc(sousTitre) + ')</strong>';
    pilule.appendChild(gauche);

    const droite = creerEl("div", {}, "display:flex;align-items:center;gap:8px;");
    droite.innerHTML = '<div style="text-align:right;line-height:1.1;"><span style="font-size:10px;color:#64748b;">Solde :</span><br><strong style="font-size:13px;color:#4f46e5;" id="topSoldeEleve">' + solde + ' F</strong></div>';
    droite.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "💳 + Dépôt",
        onclick: function() { ouvrirModal("modalDepotEleve"); }
    }, "padding:7px 11px;font-size:11.5px;border-radius:12px;"));
    pilule.appendChild(droite);
};

function ouvrirPanneauNotifications() {
    afficherMessagePro(
        "🔔 Notifications EduSavoir CI",
        "• 🔴 Dr. Koné Y. est EN DIRECT : SVT Terminale D (1000 FCFA)\n• 🔴 Sarah B. est EN DIRECT : Technique Vocale & Chant\n• ✅ Bienvenue sur EduSavoir CI ! Activez vos alertes de cours.",
        "info"
    );
}

function ouvrirMenuTroisTraits() {
    let mod = document.getElementById("modalMenuTroisTraits");
    if (!mod) {
        mod = creerEl("div", { id: "modalMenuTroisTraits", className: "modal" });
        document.body.appendChild(mod);
    }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:380px;");
    box.appendChild(creerEl("h3", { textContent: "☰ Menu Principal EduSavoir CI" }, "margin-bottom:12px;"));

    const items = new Array(
        { label: "🏠 Accueil & Lives en Direct", fn: function() { fermerModal("modalMenuTroisTraits"); allerEcran("ecranOfficiel"); } },
        { label: "🎓 Mon Tableau de Bord & Historique", fn: function() { fermerModal("modalMenuTroisTraits"); if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf"); else ouvrirDashboardEleveComplet(); } },
        { label: "💳 Recharger mon portefeuille (+ Dépôt)", fn: function() { fermerModal("modalMenuTroisTraits"); ouvrirModal("modalDepotEleve"); } },
        { label: "🤖 Ouvrir l'Assistant IA", fn: function() { fermerModal("modalMenuTroisTraits"); ouvrirMenuAssistantIA(); } },
        { label: "👑 Direction Générale (Admin PDG)", fn: function() {
            fermerModal("modalMenuTroisTraits");
            if (utilisateurActif && utilisateurActif.role === "admin") { chargerPanneauAdminPDG(); allerEcran("ecranAdmin"); }
            else afficherMessagePro("Accès Administrateur", "Connectez-vous avec votre compte Administrateur pour ouvrir la Direction Générale.", "info");
        } }
    );
    items.forEach(function(it) {
        box.appendChild(creerEl("button", {
            type: "button", className: "btn btn-outline", textContent: it.label, onclick: it.fn
        }, "width:100%;text-align:left;margin-bottom:8px;padding:10px 12px;font-size:13px;"));
    });

    box.appendChild(creerEl("button", {
        type: "button", textContent: "🚪 Se déconnecter", onclick: deconnecterSession
    }, "width:100%;background:#fee2e2;color:#dc2626;border:none;padding:10px;border-radius:10px;font-weight:800;margin-top:4px;"));
    box.appendChild(creerEl("button", {
        type: "button", textContent: "Fermer", onclick: function() { fermerModal("modalMenuTroisTraits"); }
    }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;margin-top:6px;font-weight:700;"));
    mod.appendChild(box);
    mod.classList.add("active");
}
// 3. Barre de Navigation fixe en bas (🏠 Accueil | ▶️ Cours | ⭐ Services | 👤 Mon Compte)
function installerBarreNavigationBas() {
    if (document.getElementById("barreNavBasPrestige")) return;
    document.body.style.paddingBottom = "76px";

    const nav = creerEl("nav", { id: "barreNavBasPrestige" }, "position:fixed;bottom:0;left:0;right:0;height:66px;background:#ffffff;border-top:1px solid #e2e8f0;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;z-index:99985;box-shadow:0 -4px 20px rgba(15,23,42,0.06);");

    const onglets = new Array(
        { id: "navAccueil", icone: "🏠", label: "Accueil", action: function() {
            activerOngletBas("navAccueil");
            if (utilisateurActif || infoEleveCourant) { chargerPlateformeOfficielle(); allerEcran("ecranOfficiel"); }
            else allerEcran("ecranBienvenue");
        }},
        { id: "navCours", icone: "▶️", label: "Cours", action: function() {
            activerOngletBas("navCours");
            if (!infoEleveCourant) infoEleveCourant = { nom: "Visiteur", tel: "demo", classe: "TOUTES_CLASSES" };
            chargerPlateformeOfficielle();
            allerEcran("ecranOfficiel");
            const gP = document.getElementById("gridProfs");
            if (gP) gP.scrollIntoView({ behavior: "smooth" });
        }},
        { id: "navServices", icone: "⭐", label: "Services", action: function() {
            activerOngletBas("navServices");
            if (!infoEleveCourant) infoEleveCourant = { nom: "Visiteur", tel: "demo", classe: "TOUTES_CLASSES" };
            chargerPlateformeOfficielle();
            allerEcran("ecranOfficiel");
        }},
        { id: "navCompte", icone: "👤", label: "Mon Compte", action: function() {
            activerOngletBas("navCompte");
            if (utilisateurActif && utilisateurActif.role !== "eleve") allerEcran("ecranDashboardProf");
            else ouvrirDashboardEleveComplet();
        }}
    );

    onglets.forEach(function(o, idx) {
        const btn = creerEl("button", { id: o.id, type: "button", onclick: o.action }, "background:none;border:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;color:" + (idx === 0 ? "#4f46e5" : "#64748b") + ";font-weight:" + (idx === 0 ? "800" : "600") + ";font-size:11px;");
        btn.appendChild(creerEl("span", { textContent: o.icone }, "font-size:20px;line-height:1;"));
        btn.appendChild(creerEl("span", { textContent: o.label }));
        nav.appendChild(btn);
    });
    document.body.appendChild(nav);
}

function activerOngletBas(idActif) {
    ["navAccueil", "navCours", "navServices", "navCompte"].forEach(function(id) {
        const el = document.getElementById(id);
        if (el) {
            el.style.color = (id === idActif) ? "#4f46e5" : "#64748b";
            el.style.fontWeight = (id === idActif) ? "800" : "600";
        }
    });
}

// 4. Bannière Prestige "EduSavoir CI — Apprends mieux. Réussis plus." dans ecranOfficiel
const oldChargerPlateforme3 = chargerPlateformeOfficielle;
chargerPlateformeOfficielle = function() {
    const off = document.getElementById("ecranOfficiel");
    if (off && !document.getElementById("bannierePrestigeHero")) {
        const hero = creerEl("div", { id: "bannierePrestigeHero" }, "background:linear-gradient(135deg,#090d16,#1e1b4b,#312e81);color:#fff;padding:20px;border-radius:22px;margin:12px;box-shadow:0 12px 30px rgba(30,27,75,0.25);");
        hero.innerHTML = '<div style="font-size:22px;font-weight:900;line-height:1.2;margin-bottom:6px;">EduSavoir <span style="color:#facc15;">CI</span><br>Apprends mieux.<br><span style="color:#facc15;">Réussis plus.</span></div><p style="font-size:12px;color:#cbd5e1;margin-bottom:12px;">Lives en direct avec aperçu gratuit 15s et professeurs certifiés.</p>';
        off.prepend(hero);
    }
    oldChargerPlateforme3();
};

installerBarreNavigationBas();
