/* === EDUSAVOIR CI — SYNC.JS SÉCURISÉ (BLOC 1/2) === */
const SB_URL = "https://edusavoire-api.nguessanpierremarie7" + ".workers.dev";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjc2tvdHliZHFpcmlveHd5d3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODY4MjUsImV4cCI6MjExMTU2MjgyNX0.63Wp6Uvv5kB6khIOYJRattRT18Jy9WdQzjlByJ00DbA";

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

async function verifierCodeEmail(email, codeBrut) {
    const codePropre = String(codeBrut).replace(/\D/g, "");
    const types = ["signup", "magiclink", "email"];
    let dernierErr = "Code invalide ou expiré";
    for (const t of types) {
        const res = await fetch(SB_URL + "/auth/v1/verify", {
            method: "POST",
            headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
            body: JSON.stringify({ email: email.trim().toLowerCase(), token: codePropre, type: t })
        });
        if (res.ok) return await res.json();
        const err = await res.json();
        dernierErr = err.msg || dernierErr;
    }
    throw new Error(dernierErr);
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

window.ouvrirDashboardEleveComplet = function() {
    let mod = document.getElementById("modalProfilEleve");
    if (!mod) {
        mod = document.createElement("div");
        mod.id = "modalProfilEleve";
        mod.className = "modal";
        document.body.appendChild(mod);
    }
    const u = JSON.parse(localStorage.getItem("edusavoir_session") || "{}");
    const nomComplet = u.prenom ? (u.prenom + " " + u.nom) : (typeof infoEleveCourant !== "undefined" && infoEleveCourant ? infoEleveCourant.nom : "Élève CI");
    const classe = u.classe_filiere || (typeof infoEleveCourant !== "undefined" && infoEleveCourant ? infoEleveCourant.classe : "3ème");
    const ville = u.ville || "Abidjan";
    const email = u.telephone || (typeof infoEleveCourant !== "undefined" && infoEleveCourant ? infoEleveCourant.tel : "");
    const solde = typeof soldeEleve !== "undefined" ? soldeEleve : (u.solde || 2000);
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    let lignes = '<p style="font-size:12px;color:#64748b;text-align:center;padding:10px;">Aucune activité enregistrée pour le moment.</p>';
    if (hist.length > 0) {
        lignes = hist.map(function(h) {
            return '<div style="display:flex;justify-content:space-between;padding:8px 10px;background:#f8fafc;border-radius:10px;margin-bottom:6px;font-size:12px;">' +
                   '<div><strong>' + h.titre + '</strong><br><span style="color:#64748b;font-size:11px;">' + h.type + ' • ' + h.date + '</span></div>' +
                   '<span style="font-weight:800;color:#4f46e5;">' + h.montant + ' F</span></div>';
        }).join("");
    }

    mod.innerHTML = [
        '<div class="modal-box" style="max-width:440px;">',
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">',
        '<h3 style="margin:0;">🎓 Tableau de Bord Apprenant</h3>',
        '<button type="button" onclick="document.getElementById(\'modalProfilEleve\').classList.remove(\'active\')" style="background:#f1f5f9;padding:5px 10px;border-radius:8px;font-weight:800;">✕</button>',
        '</div>',
        '<div style="background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:14px;border-radius:16px;margin-bottom:12px;">',
        '<div style="font-size:16px;font-weight:800;">' + nomComplet + '</div>',
        '<div style="font-size:12px;opacity:0.9;margin-top:2px;">Classe : <strong>' + classe + '</strong> • Ville : ' + ville + '</div>',
        '<div style="font-size:11.5px;opacity:0.8;margin-bottom:10px;">Email : ' + email + '</div>',
        '<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,0.15);padding-top:10px;">',
        '<div><span style="font-size:11px;opacity:0.8;">Mon Portefeuille</span><div style="font-size:20px;font-weight:900;">' + solde + ' FCFA</div></div>',
        '<button type="button" onclick="document.getElementById(\'modalProfilEleve\').classList.remove(\'active\');if(typeof ouvrirModal===\'function\')ouvrirModal(\'modalDepotEleve\');" style="background:#facc15;color:#1e1b4b;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;">+ Recharger</button>',
        '</div></div>',
        '<h4 style="font-size:13px;margin:6px 0;">📜 Mon Historique</h4>',
        '<div style="max-height:190px;overflow-y:auto;margin-bottom:12px;">' + lignes + '</div>',
        '<button type="button" onclick="localStorage.removeItem(\'edusavoir_session\');location.reload();" style="width:100%;background:#fee2e2;color:#dc2626;border:none;padding:10px;border-radius:10px;font-weight:700;font-size:12px;">🚪 Se déconnecter</button>',
        '</div>'
    ].join("");
    mod.classList.add("active");
};

function mettreAJourBarreHaut(nomPublic, sousTitre, solde, estProf) {
    const top = document.getElementById("topActions");
    if (!top) return;
    const actionProfil = estProf ? "if(typeof allerEcran==='function')allerEcran('ecranDashboardProf')" : "ouvrirDashboardEleveComplet()";
    top.innerHTML = [
        '<div onclick="' + actionProfil + '" style="display:flex;align-items:center;gap:6px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#eef2ff;border:1px solid #c7d2fe;font-size:11.5px;">',
        '<div style="width:26px;height:26px;border-radius:50%;background:#4f46e5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:12px;">' + nomPublic.charAt(0) + '</div>',
        '<strong>' + nomPublic + ' (' + sousTitre + ')</strong>',
        '</div>',
        '<span style="font-weight:700;color:#4f46e5;font-size:11.5px;">Solde : <span id="topSoldeEleve">' + solde + '</span> F</span>',
        '<button type="button" class="btn btn-primary" style="padding:5px 9px;font-size:11.5px;" onclick="if(typeof ouvrirModal===\'function\')ouvrirModal(\'modalDepotEleve\')">+ Dépôt</button>'
    ].join("");
}
/* === EDUSAVOIR CI — SYNC.JS SÉCURISÉ (BLOC 2/2) === */
window.ouvrirSessionExacte = function(u) {
    if (typeof nomUserCourant !== "undefined") nomUserCourant = u.prenom + " " + u.nom.charAt(0).toUpperCase() + ".";
    const nomAff = u.prenom + " " + u.nom.charAt(0).toUpperCase() + ".";

    if (u.role === "eleve") {
        if (typeof soldeEleve !== "undefined") soldeEleve = u.solde || 2000;
        if (typeof infoEleveCourant !== "undefined") infoEleveCourant = { nom: nomAff, tel: u.telephone, classe: u.classe_filiere || "3ème" };
        if (typeof chargerPlateformeOfficielle === "function") chargerPlateformeOfficielle();
        mettreAJourBarreHaut(nomAff, u.classe_filiere || "3ème", u.solde || 2000, false);
        if (typeof allerEcran === "function") allerEcran("ecranOfficiel");
    } else {
        if (typeof soldeProf !== "undefined") soldeProf = u.solde || 0;
        if (typeof infoEleveCourant !== "undefined") infoEleveCourant = { nom: nomAff, tel: u.telephone, classe: "TOUTES_CLASSES" };
        const titre = document.getElementById("dashProfTitre");
        if (titre) titre.innerText = nomAff + " (Professeur)";
        const soldeEl = document.getElementById("soldeProfVal");
        if (soldeEl) soldeEl.innerText = (u.solde || 0) + " FCFA";

        const dash = document.getElementById("ecranDashboardProf");
        if (dash && !document.getElementById("barreOutilsProfPro")) {
            const bar = document.createElement("div");
            bar.id = "barreOutilsProfPro";
            bar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;padding:12px;background:#ffffff;border-radius:14px;border:1px solid #e2e8f0;";
            bar.innerHTML = [
                '<button type="button" class="btn btn-primary" style="font-size:12px;padding:8px 12px;" onclick="if(typeof ouvrirModal===\'function\')ouvrirModal(\'modalDepotEleve\')">+ Dépôt Mobile Money</button>',
                '<button type="button" class="btn btn-outline" style="font-size:12px;padding:8px 12px;" onclick="if(typeof chargerPlateformeOfficielle===\'function\')chargerPlateformeOfficielle();if(typeof allerEcran===\'function\')allerEcran(\'ecranOfficiel\')">👀 Voir Lives & Cours des Collègues</button>',
                '<button type="button" style="font-size:12px;padding:8px 12px;border-radius:10px;background:#fee2e2;color:#dc2626;font-weight:700;" onclick="localStorage.removeItem(\'edusavoir_session\');location.reload();">🚪 Déconnexion</button>'
            ].join("");
            dash.prepend(bar);
        }
        mettreAJourBarreHaut(nomAff, "Espace Prof", u.solde || 0, true);
        if (typeof allerEcran === "function") allerEcran("ecranDashboardProf");
    }
};

window.connexionRapide = async function() {
    const email = document.getElementById("loginUser").value.trim().toLowerCase();
    if (!email || !email.includes("@")) return alert("Entrez votre adresse Email inscrite.");
    const btnLogin = document.querySelector("#modalConnexion button");
    if (btnLogin) { btnLogin.innerText = "Connexion..."; btnLogin.disabled = true; }

    try {
        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=eq." + encodeURIComponent(email) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        const u = rows && rows.at(0);
        if (!u) return alert("Aucun compte trouvé avec cet email. Veuillez d'abord vous inscrire.");
        if (u.statut === "banni") return alert("⛔ Ce compte est banni par la Direction Générale.");

        localStorage.setItem("edusavoir_session", JSON.stringify(u));
        if (typeof fermerModal === "function") fermerModal("modalConnexion");
        ouvrirSessionExacte(u);
    } catch (e) {
        alert("❌ Erreur de connexion : " + e.message);
    } finally {
        if (btnLogin) { btnLogin.innerText = "Se connecter"; btnLogin.disabled = false; }
    }
};

// Surcharges protégées (aucun plantage même si un nom diffère)
if (typeof afficherEtapeEleve === "function") {
    const oldEleve = afficherEtapeEleve;
    window.afficherEtapeEleve = function(etape) {
        oldEleve(etape);
        if (etape === 3) {
            const box = document.getElementById("formInscription");
            if (box) {
                box.innerHTML = [
                    '<h3>Étape 3/3 : Sécurité Email & Mot de passe</h3>',
                    '<input type="email" id="elEmail" placeholder="Votre adresse Email (ex: nom@gmail.com)" required>',
                    '<input type="password" id="elPass" placeholder="Créer un mot de passe (6 caractères min)" required>',
                    '<div id="zoneOtpEleve" style="display:none;margin-top:8px;"><input type="tel" id="elOtpCode" placeholder="Code à 6 chiffres reçu par email" maxlength="6"></div>',
                    '<button type="button" class="btn btn-primary" id="btnOtpEleve" onclick="lancerInscriptionEmailEleve()">Recevoir mon code par Email</button>'
                ].join("");
            }
        }
    };
}

let otpEnvoyeEleve = false;
window.lancerInscriptionEmailEleve = async function() {
    const email = document.getElementById("elEmail").value.trim().toLowerCase();
    const pass = document.getElementById("elPass").value.trim();
    const btn = document.getElementById("btnOtpEleve");
    if (!email || !email.includes("@")) return alert("Entrez une adresse Email valide.");
    if (pass.length < 6) return alert("Mot de passe : 6 caractères minimum.");
    try {
        if (!otpEnvoyeEleve) {
            btn.innerText = "Envoi..."; btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeEleve = true;
            document.getElementById("zoneOtpEleve").style.display = "block";
            btn.innerText = "Valider le code & Accéder aux cours"; btn.disabled = false;
            alert("📩 Code à 6 chiffres envoyé à " + email + " !");
        } else {
            const code = document.getElementById("elOtpCode").value;
            btn.innerText = "Vérification..."; btn.disabled = true;
            await verifierCodeEmail(email, code);
            const donnees = {
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville || "Abidjan", telephone: email,
                classe_filiere: eleveDraft.classe, solde: 2000, statut: "actif"
            };
            await sauvegarderDB("utilisateurs", donnees, "telephone");
            localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
            ouvrirSessionExacte(donnees);
        }
    } catch (e) {
        btn.disabled = false;
        alert("❌ " + e.message);
    }
};

// Bloque le rechargement de formulaire qui renvoyait à l'accueil
document.addEventListener("submit", function(e) { e.preventDefault(); });

// Bulle Assistant IA déplaçable au doigt (style AssistiveTouch iPhone)
function creerBulleAssistiveIA() {
    if (document.getElementById("bulleAssistiveIA")) return;
    const b = document.createElement("div");
    b.id = "bulleAssistiveIA";
    b.innerHTML = "🤖";
    b.style.cssText = "position:fixed;bottom:24px;right:18px;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#6366f1,#1e1b4b);color:#fff;font-size:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 25px rgba(30,27,75,0.45),inset 0 0 0 2px rgba(255,255,255,0.35);z-index:99999;cursor:grab;touch-action:none;user-select:none;";

    let bouge = false;
    b.addEventListener("touchmove", function(e) {
        bouge = true;
        const t = e.touches[0];
        b.style.left = Math.max(8, Math.min(window.innerWidth - 60, t.clientX - 26)) + "px";
        b.style.top = Math.max(8, Math.min(window.innerHeight - 60, t.clientY - 26)) + "px";
        b.style.right = "auto";
        b.style.bottom = "auto";
    }, { passive: true });

    b.addEventListener("click", function() {
        if (bouge) { bouge = false; return; }
        const q = prompt("🤖 Assistant IA EduSavoir CI — Tapez le chiffre :\n1. Recharger mon solde (Wave / Orange Money)\n2. Code à 6 chiffres par Email\n3. Mon Tableau de Bord & Historique");
        if (!q) return;
        if (q.trim() === "1") alert("🤖 Cliquez sur '+ Dépôt' en haut à droite, choisissez votre montant et Wave, Orange Money, MTN ou Moov.");
        else if (q.trim() === "2") alert("🤖 Le code à 6 chiffres est envoyé sur votre adresse Gmail/Email (valable 10 minutes).");
        else if (q.trim() === "3") ouvrirDashboardEleveComplet();
    });
    document.body.appendChild(b);
}

creerBulleAssistiveIA();
window.addEventListener("load", function() {
    creerBulleAssistiveIA();
    const saved = localStorage.getItem("edusavoir_session");
    if (saved) {
        try { ouvrirSessionExacte(JSON.parse(saved)); } catch (e) {}
    }
});


/* === BLOC 3 : INSCRIPTION PROF 100% EMAIL + COURS/LIVES SUPABASE + SÉPARATION === */

// 1. Inscription Professeur / Formateur 100% par Email (supprime le SMS)
let otpEnvoyeProf = false;
if (typeof afficherEtapeProf === "function") {
    const oldProfEtape = afficherEtapeProf;
    window.afficherEtapeProf = function(etape) {
        oldProfEtape(etape);
        if (etape === 4) {
            otpEnvoyeProf = false;
            const box = document.getElementById("formProfSteps");
            if (box) {
                box.innerHTML = [
                    '<h3>Étape 4/4 : Pièce d\'identité & Sécurité Email</h3>',
                    '<p style="font-size:12px;color:#64748b;">Validation 100% par Email (aucun SMS requis).</p>',
                    '<div style="font-size:12px;font-weight:700;margin-bottom:4px;">1. Photo/Scan CNI ou Passeport :</div>',
                    '<input type="file" id="pScanCNI" accept="image/*,.pdf" required>',
                    '<div style="font-size:12px;font-weight:700;margin-bottom:4px;">2. Votre Email & Mot de passe :</div>',
                    '<input type="email" id="pEmail" placeholder="Votre adresse Email (ex: prof@gmail.com)" required>',
                    '<input type="password" id="pPass" placeholder="Créer un mot de passe (6 caractères min)" required>',
                    '<div id="zoneOtpProf" style="display:none;margin-top:8px;"><input type="tel" id="pOtpCode" placeholder="Code à 6 chiffres reçu par email" maxlength="6"></div>',
                    '<button type="button" class="btn btn-primary" id="btnOtpProf" onclick="lancerInscriptionEmailProf()">Recevoir mon code par Email</button>'
                ].join("");
            }
        }
    };
}

if (typeof validerEtapeProf === "function") {
    const oldValiderProf = validerEtapeProf;
    window.validerEtapeProf = function(etape) {
        if (etape === 4) { lancerInscriptionEmailProf(); return; }
        oldValiderProf(etape);
    };
}

window.lancerInscriptionEmailProf = async function() {
    const scanEl = document.getElementById("pScanCNI");
    const scan = scanEl ? scanEl.files : null;
    const email = document.getElementById("pEmail") ? document.getElementById("pEmail").value.trim().toLowerCase() : "";
    const pass = document.getElementById("pPass") ? document.getElementById("pPass").value.trim() : "";
    const btn = document.getElementById("btnOtpProf");
    if (!scan || scan.length === 0) return alert("Sélectionnez d'abord votre pièce d'identité (CNI).");
    if (!email || !email.includes("@")) return alert("Entrez une adresse Email valide.");
    if (pass.length < 6) return alert("Mot de passe : 6 caractères minimum.");

    try {
        if (!otpEnvoyeProf) {
            btn.innerText = "Envoi du code..."; btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeProf = true;
            document.getElementById("zoneOtpProf").style.display = "block";
            btn.innerText = "Valider le code & Ouvrir Espace Prof"; btn.disabled = false;
            alert("📩 Code à 6 chiffres envoyé à " + email + " !");
        } else {
            const code = document.getElementById("pOtpCode").value;
            btn.innerText = "Enregistrement Supabase..."; btn.disabled = true;
            await verifierCodeEmail(email, code);

            const donnees = {
                role: (typeof profDraft !== "undefined" && profDraft.type) ? profDraft.type : "prof_academique",
                nom: (typeof profDraft !== "undefined" && profDraft.nom) ? profDraft.nom : "Professeur",
                prenom: (typeof profDraft !== "undefined" && profDraft.prenom) ? profDraft.prenom : "CI",
                sexe: (typeof profDraft !== "undefined" && profDraft.sexe) ? profDraft.sexe : "M",
                age: parseInt((typeof profDraft !== "undefined" && profDraft.age) ? profDraft.age : "25", 10),
                pays: "Côte d'Ivoire",
                ville: (typeof profDraft !== "undefined" && profDraft.ville) ? profDraft.ville : "Abidjan",
                telephone: email,
                classe_filiere: (typeof profDraft !== "undefined" && profDraft.cursus) ? profDraft.cursus : "Toutes classes",
                bio: (typeof profDraft !== "undefined" && profDraft.bio) ? profDraft.bio : "Enseignant certifié EduSavoir CI",
                cni_verifiee: true, solde: 0, statut: "actif"
            };
            await sauvegarderDB("utilisateurs", donnees, "telephone");
            localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
            ouvrirSessionExacte(donnees);
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeProf ? "Valider le code & Ouvrir Espace Prof" : "Recevoir mon code par Email";
        alert("❌ " + e.message);
    }
};

// 2. Sauvegarde réelle des Cours publiés & Lives lancés dans Supabase
if (typeof publierCoursIA === "function") {
    const oldPublierCours = publierCoursIA;
    window.publierCoursIA = async function() {
        const titre = document.getElementById("cTitre") ? document.getElementById("cTitre").value : "Cours EduSavoir CI";
        const matiere = document.getElementById("cMatiere") ? document.getElementById("cMatiere").value : "Général";
        const niveau = document.getElementById("cNiveau") ? document.getElementById("cNiveau").value : "Toutes classes";
        const prix = parseInt(document.getElementById("cPrix") ? document.getElementById("cPrix").value : "1000", 10);
        const contenu = document.getElementById("cApercuIA") ? document.getElementById("cApercuIA").innerText : "";

        await sauvegarderDB("cours", {
            prof_nom: typeof nomUserCourant !== "undefined" ? nomUserCourant : "Professeur CI",
            titre: titre, matiere: matiere, classe: niveau, prix: prix, contenu: contenu
        });
        oldPublierCours();
        if (typeof allerEcran === "function") allerEcran("ecranDashboardProf");
    };
}

if (typeof lancerLiveStudio === "function") {
    const oldLancerLive = lancerLiveStudio;
    window.lancerLiveStudio = async function() {
        const titre = document.getElementById("liveTitre") ? document.getElementById("liveTitre").value : "Cours en Direct";
        const matiere = document.getElementById("liveMatiere") ? document.getElementById("liveMatiere").value : "Général";
        const prix = parseInt(document.getElementById("livePrix") ? document.getElementById("livePrix").value : "1000", 10);

        await sauvegarderDB("lives", {
            prof_nom: typeof nomUserCourant !== "undefined" ? nomUserCourant : "Professeur CI",
            titre: titre, matiere: matiere, prix: prix, statut: "en_direct"
        });
        oldLancerLive();
    };
}

// 3. Séparation stricte gridLives vs gridProfs + Filtre par classe pour l'élève
function appliquerDisciplineGrid() {
    const estProf = (typeof infoEleveCourant !== "undefined" && infoEleveCourant && infoEleveCourant.classe === "TOUTES_CLASSES");
    const classeEleve = (typeof infoEleveCourant !== "undefined" && infoEleveCourant && infoEleveCourant.classe) ? infoEleveCourant.classe.toLowerCase() : "";
    const gLives = document.getElementById("gridLives");
    const gProfs = document.getElementById("gridProfs");

    if (gLives) {
        Array.from(gLives.children).forEach(function(card) {
            const html = card.innerHTML.toLowerCase();
            const estLive = html.includes("direct") || html.includes("aperçu") || html.includes("rejoindre");
            const okClasse = estProf || !classeEleve || html.includes(classeEleve) || html.includes("social") || html.includes("toutes");
            card.style.display = (estLive && okClasse) ? "" : "none";
        });
    }
    if (gProfs) {
        Array.from(gProfs.children).forEach(function(card) {
            const html = card.innerHTML.toLowerCase();
            const estLive = html.includes("● en direct") || html.includes("aperçu 15s");
            const okClasse = estProf || !classeEleve || html.includes(classeEleve) || html.includes("social") || html.includes("toutes");
            card.style.display = (!estLive && okClasse) ? "" : "none";
        });
    }
}

document.addEventListener("click", function() { setTimeout(appliquerDisciplineGrid, 80); });
console.log("✅ SYNC V40 ACTIF");
