/* ==========================================================================
   EDUSAVOIR CI — SYNC.JS COMPLET & EXACT (BRANCHÉ SUR INDEX.HTML + APP.JS)
   BLOC 1/3 : SUPABASE + CODE EMAIL + DASHBOARD ÉLÈVE + DÉCONNEXION
   ========================================================================== */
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
    if (!res.ok) {
        console.warn("Erreur Supabase (" + table + "):", await res.text());
        return false;
    }
    return true;
}

function ajouterHistoriqueEleve(typeAction, titre, montant) {
    const emailKey = (typeof infoEleveCourant !== "undefined" && infoEleveCourant && infoEleveCourant.tel) ? infoEleveCourant.tel : "invite";
    const key = "edusavoir_hist_" + emailKey;
    const hist = JSON.parse(localStorage.getItem(key) || "[]");
    hist.unshift({
        type: typeAction, titre: titre, montant: montant,
        date: new Date().toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
    });
    localStorage.setItem(key, JSON.stringify(hist.slice(0, 40)));
}

function ouvrirDashboardEleveComplet() {
    let mod = document.getElementById("modalProfilEleve");
    if (!mod) {
        mod = document.createElement("div");
        mod.id = "modalProfilEleve";
        mod.className = "modal";
        document.body.appendChild(mod);
    }
    const u = JSON.parse(localStorage.getItem("edusavoir_session") || "{}");
    const nomComplet = u.prenom ? (u.prenom + " " + u.nom) : (infoEleveCourant ? infoEleveCourant.nom : "Élève CI");
    const classe = u.classe_filiere || (infoEleveCourant ? infoEleveCourant.classe : "3ème");
    const ville = u.ville || "Abidjan";
    const email = u.telephone || (infoEleveCourant ? infoEleveCourant.tel : "");
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    let lignes = '<p style="font-size:12px;color:#64748b;text-align:center;padding:10px;">Aucune activité enregistrée pour le moment.</p>';
    if (hist.length > 0) {
        lignes = hist.map(function(h) {
            const signe = h.type === "Dépôt" ? "+" : "-";
            const couleur = h.type === "Dépôt" ? "#10b981" : "#4f46e5";
            return '<div style="display:flex;justify-content:space-between;padding:8px 10px;background:#f8fafc;border-radius:10px;margin-bottom:6px;font-size:12px;">' +
                   '<div><strong>' + h.titre + '</strong><br><span style="color:#64748b;font-size:11px;">' + h.type + ' • ' + h.date + '</span></div>' +
                   '<span style="font-weight:800;color:' + couleur + ';">' + signe + h.montant + ' F</span></div>';
        }).join("");
    }

    mod.innerHTML = [
        '<div class="modal-box" style="max-width:440px;">',
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">',
        '<h3 style="margin:0;">🎓 Tableau de Bord Apprenant</h3>',
        '<button type="button" onclick="fermerModal(\'modalProfilEleve\')" style="background:#f1f5f9;padding:5px 10px;border-radius:8px;font-weight:800;">✕</button>',
        '</div>',
        '<div style="background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:14px;border-radius:16px;margin-bottom:12px;">',
        '<div style="font-size:16px;font-weight:800;">' + nomComplet + '</div>',
        '<div style="font-size:12px;opacity:0.9;margin-top:2px;">Classe : <strong>' + classe + '</strong> • Ville : ' + ville + '</div>',
        '<div style="font-size:11.5px;opacity:0.8;margin-bottom:10px;">Email : ' + email + '</div>',
        '<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,0.15);padding-top:10px;">',
        '<div><span style="font-size:11px;opacity:0.8;">Mon Portefeuille</span><div style="font-size:20px;font-weight:900;">' + soldeEleve + ' FCFA</div></div>',
        '<button type="button" onclick="fermerModal(\'modalProfilEleve\');ouvrirModal(\'modalDepotEleve\');" style="background:#facc15;color:#1e1b4b;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;">+ Recharger</button>',
        '</div></div>',
        '<h4 style="font-size:13px;margin:6px 0;">📜 Mon Historique (Cours suivis, Lives, Dépôts)</h4>',
        '<div style="max-height:190px;overflow-y:auto;margin-bottom:12px;">' + lignes + '</div>',
        '<button type="button" onclick="localStorage.removeItem(\'edusavoir_session\');location.reload();" style="width:100%;background:#fee2e2;color:#dc2626;border:none;padding:10px;border-radius:10px;font-weight:700;font-size:12px;">🚪 Se déconnecter de mon compte</button>',
        '</div>'
    ].join("");
    mod.classList.add("active");
}

function mettreAJourBarreHaut(nomPublic, sousTitre, solde, estProf) {
    const top = document.getElementById("topActions");
    if (!top) return;
    const avatarHtml = (typeof renduAvatar === "function")
        ? renduAvatar(nomPublic, (typeof photoUserUpload !== "undefined" ? photoUserUpload : null), "sm")
        : '<div style="width:28px;height:28px;border-radius:50%;background:#4f46e5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:12px;">' + nomPublic.charAt(0) + '</div>';

    const actionProfil = estProf ? "allerEcran('ecranDashboardProf')" : "ouvrirDashboardEleveComplet()";
    top.innerHTML = [
        '<div onclick="' + actionProfil + '" style="display:flex;align-items:center;gap:6px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#eef2ff;border:1px solid #c7d2fe;font-size:11.5px;">',
        avatarHtml + ' <strong>' + nomPublic + ' (' + sousTitre + ')</strong>',
        '</div>',
        '<span style="font-weight:700;color:#4f46e5;font-size:11.5px;">Solde : <span id="topSoldeEleve">' + solde + '</span> F</span>',
        '<button type="button" class="btn btn-primary" style="padding:5px 9px;font-size:11.5px;" onclick="ouvrirModal(\'modalDepotEleve\')">+ Dépôt</button>'
    ].join("");
}


/* ==========================================================================
   BLOC 2/3 : INSCRIPTION 100% EMAIL (ÉLÈVE & PROF) + CONNEXION EXACTE
   ========================================================================== */
let otpEnvoyeEleve = false;
const oldAfficherEtapeEleve = afficherEtapeEleve;
afficherEtapeEleve = function(etape) {
    oldAfficherEtapeEleve(etape);
    if (etape === 3) {
        otpEnvoyeEleve = false;
        const box = document.getElementById("formInscription");
        box.innerHTML = [
            '<h3>Étape 3/3 : Sécurité Email & Mot de passe</h3>',
            '<p style="font-size:12px;color:#64748b;">Code à 6 chiffres envoyé par Email (valable 10 minutes).</p>',
            '<input type="email" id="elEmail" placeholder="Votre adresse Email (ex: nom@gmail.com)" required>',
            '<input type="password" id="elPass" placeholder="Créer un mot de passe (6 caractères min)" required>',
            '<div id="zoneOtpEleve" style="display:none;margin-top:8px;">',
            '<input type="tel" id="elOtpCode" placeholder="Code à 6 chiffres reçu par email" maxlength="6" autocomplete="one-time-code">',
            '</div>',
            '<button type="button" class="btn btn-primary" id="btnOtpEleve" onclick="lancerInscriptionEmailEleve()">Recevoir mon code par Email</button>'
        ].join("");
    }
};

async function lancerInscriptionEmailEleve() {
    const email = document.getElementById("elEmail").value.trim().toLowerCase();
    const pass = document.getElementById("elPass").value.trim();
    const btn = document.getElementById("btnOtpEleve");
    if (!email || !email.includes("@")) return alert("Entrez une adresse Email valide.");
    if (pass.length < 6) return alert("Mot de passe : 6 caractères minimum.");

    try {
        if (!otpEnvoyeEleve) {
            btn.innerText = "Envoi du code..."; btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeEleve = true;
            document.getElementById("zoneOtpEleve").style.display = "block";
            btn.innerText = "Valider le code & Accéder aux cours"; btn.disabled = false;
            alert("📩 Code à 6 chiffres envoyé à " + email + " !");
        } else {
            const code = document.getElementById("elOtpCode").value;
            if (code.replace(/\D/g, "").length < 6) return alert("Saisissez les 6 chiffres reçus.");
            btn.innerText = "Vérification..."; btn.disabled = true;
            await verifierCodeEmail(email, code);

            const donnees = {
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville || "Abidjan", telephone: email,
                classe_filiere: eleveDraft.classe, solde: soldeEleve, statut: "actif"
            };
            await sauvegarderDB("utilisateurs", donnees, "telephone");
            localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
            ouvrirSessionExacte(donnees);
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeEleve ? "Valider le code & Accéder aux cours" : "Recevoir mon code par Email";
        alert("❌ " + e.message);
    }
}

// INSCRIPTION PROFESSEUR : SUPPRESSION TOTALE DU SMS -> CODE EMAIL 6 CHIFFRES + SUPABASE
let otpEnvoyeProf = false;
const oldAfficherEtapeProf = afficherEtapeProf;
afficherEtapeProf = function(etape) {
    oldAfficherEtapeProf(etape);
    if (etape === 4) {
        otpEnvoyeProf = false;
        const box = document.getElementById("formProfSteps");
        if (box) {
            box.innerHTML = [
                '<h3>Étape 4/4 : Pièce d\'identité & Sécurité Email</h3>',
                '<p style="font-size:12px;color:#64748b;">Validation 100% gratuite par Email (aucun SMS requis).</p>',
                '<div style="font-size:12px;font-weight:700;margin-bottom:4px;">1. Photo/Scan de votre CNI ou Passeport :</div>',
                '<input type="file" id="pScanCNI" accept="image/*,.pdf" required>',
                '<div style="font-size:12px;font-weight:700;margin-bottom:4px;">2. Votre adresse Email & Mot de passe :</div>',
                '<input type="email" id="pEmail" placeholder="Votre adresse Email (ex: prof@gmail.com)" required>',
                '<input type="password" id="pPass" placeholder="Créer un mot de passe (6 caractères min)" required>',
                '<div id="zoneOtpProf" style="display:none;margin-top:8px;">',
                '<input type="tel" id="pOtpCode" placeholder="Code à 6 chiffres reçu par email" maxlength="6" autocomplete="one-time-code">',
                '</div>',
                '<button type="button" class="btn btn-primary" id="btnOtpProf" onclick="lancerInscriptionEmailProf()">Recevoir mon code par Email</button>'
            ].join("");
        }
    }
};

// Bloque aussi l'ancien appel SMS de validerEtapeProf(4) si déclenché
const oldValiderEtapeProf = validerEtapeProf;
validerEtapeProf = function(etape) {
    if (etape === 4) {
        lancerInscriptionEmailProf();
        return;
    }
    oldValiderEtapeProf(etape);
};

async function lancerInscriptionEmailProf() {
    const scanEl = document.getElementById("pScanCNI");
    const scan = scanEl ? scanEl.files : null;
    const email = document.getElementById("pEmail") ? document.getElementById("pEmail").value.trim().toLowerCase() : "";
    const pass = document.getElementById("pPass") ? document.getElementById("pPass").value.trim() : "";
    const btn = document.getElementById("btnOtpProf");
    if (!scan || scan.length === 0) return alert("Sélectionnez d'abord la photo ou le scan de votre CNI.");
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
            if (code.replace(/\D/g, "").length < 6) return alert("Saisissez les 6 chiffres reçus.");
            btn.innerText = "Enregistrement Supabase..."; btn.disabled = true;
            await verifierCodeEmail(email, code);

            profDraft.tel = email;
            const donnees = {
                role: profDraft.type || "prof_academique",
                nom: profDraft.nom || "Professeur",
                prenom: profDraft.prenom || "CI",
                sexe: profDraft.sexe || "M",
                age: parseInt(profDraft.age || "25", 10),
                pays: profDraft.pays || "Côte d'Ivoire",
                ville: profDraft.ville || "Abidjan",
                telephone: email,
                classe_filiere: profDraft.cursus || "Toutes classes",
                bio: profDraft.bio || "Enseignant certifié EduSavoir CI",
                cni_verifiee: true,
                solde: 0,
                statut: "actif"
            };
            const ok = await sauvegarderDB("utilisateurs", donnees, "telephone");
            if (!ok) alert("⚠️ Vérifiez que la table 'utilisateurs' est bien ouverte dans Supabase.");
            localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
            ouvrirSessionExacte(donnees);
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeProf ? "Valider le code & Ouvrir Espace Prof" : "Recevoir mon code par Email";
        alert("❌ " + e.message);
    }
}

connexionRapide = async function() {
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
        fermerModal("modalConnexion");
        ouvrirSessionExacte(u);
    } catch (e) {
        alert("❌ Erreur de connexion : " + e.message);
    } finally {
        if (btnLogin) { btnLogin.innerText = "Se connecter"; btnLogin.disabled = false; }
    }
};


/* ==========================================================================
   BLOC 3/3 : SESSION PROF + PUBLICATION COURS/LIVES SUPABASE + BULLE IA MOBILE
   ========================================================================== */
function ouvrirSessionExacte(u) {
    nomUserCourant = u.prenom + " " + u.nom.charAt(0).toUpperCase() + ".";
    if (u.role === "eleve") {
        soldeEleve = u.solde || 2000;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: u.classe_filiere || "3ème" };
        chargerPlateformeOfficielle();
        mettreAJourBarreHaut(nomUserCourant, infoEleveCourant.classe, soldeEleve, false);
        allerEcran("ecranOfficiel");
    } else {
        soldeProf = u.solde || 0;
        soldeEleve = soldeProf;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: "TOUTES_CLASSES" };
        const titre = document.getElementById("dashProfTitre");
        if (titre) titre.innerText = nomUserCourant + " (Professeur)";
        const soldeEl = document.getElementById("soldeProfVal");
        if (soldeEl) soldeEl.innerText = soldeProf + " FCFA";

        // Ajoute dans l'espace Prof : bouton "+ Dépôt", bouton "Voir cours & Lives des collègues" et "Déconnexion"
        const dash = document.getElementById("ecranDashboardProf");
        if (dash && !document.getElementById("barreOutilsProfPro")) {
            const bar = document.createElement("div");
            bar.id = "barreOutilsProfPro";
            bar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;padding:12px;background:#ffffff;border-radius:14px;border:1px solid #e2e8f0;";
            bar.innerHTML = [
                '<button type="button" class="btn btn-primary" style="font-size:12px;padding:8px 12px;" onclick="ouvrirModal(\'modalDepotEleve\')">+ Dépôt Mobile Money</button>',
                '<button type="button" class="btn btn-outline" style="font-size:12px;padding:8px 12px;" onclick="chargerPlateformeOfficielle();allerEcran(\'ecranOfficiel\')">👀 Voir Lives & Cours des Collègues</button>',
                '<button type="button" style="font-size:12px;padding:8px 12px;border-radius:10px;background:#fee2e2;color:#dc2626;font-weight:700;" onclick="localStorage.removeItem(\'edusavoir_session\');location.reload();">🚪 Déconnexion</button>'
            ].join("");
            dash.prepend(bar);
        }
        mettreAJourBarreHaut(nomUserCourant, "Espace Prof", soldeProf, true);
        allerEcran("ecranDashboardProf");
    }
}

// Empêche le formulaire de publication de recharger la page (qui renvoyait à l'accueil)
document.addEventListener("submit", function(e) {
    e.preventDefault();
});

// Enregistre les cours publiés (IA, rédaction libre ou PDF) dans la table 'cours' de Supabase
const oldPublierCoursIA = publierCoursIA;
publierCoursIA = async function() {
    const titre = document.getElementById("cTitre") ? document.getElementById("cTitre").value : "Cours EduSavoir CI";
    const matiere = document.getElementById("cMatiere") ? document.getElementById("cMatiere").value : "Général";
    const niveau = document.getElementById("cNiveau") ? document.getElementById("cNiveau").value : "Toutes classes";
    const prix = parseInt(document.getElementById("cPrix") ? document.getElementById("cPrix").value : "1000", 10);
    const contenu = document.getElementById("cApercuIA") ? document.getElementById("cApercuIA").innerText : "Support de cours";

    await sauvegarderDB("cours", {
        prof_nom: nomUserCourant || "Professeur CI",
        titre: titre, matiere: matiere, classe: niveau, prix: prix, contenu: contenu
    });
    oldPublierCoursIA();
    allerEcran("ecranDashboardProf");
};

// Enregistre les Lives démarrés dans la table 'lives' de Supabase
const oldLancerLiveStudio = lancerLiveStudio;
lancerLiveStudio = async function() {
    const titre = document.getElementById("liveTitre") ? document.getElementById("liveTitre").value : "Cours en Direct";
    const matiere = document.getElementById("liveMatiere") ? document.getElementById("liveMatiere").value : "Général";
    const prix = parseInt(document.getElementById("livePrix") ? document.getElementById("livePrix").value : "1000", 10);

    await sauvegarderDB("lives", {
        prof_nom: nomUserCourant || "Professeur CI",
        titre: titre, matiere: matiere, prix: prix, statut: "en_direct"
    });
    oldLancerLiveStudio();
};

// Séparation stricte gridLives vs gridProfs + Filtre par classe pour l'élève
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

// Bulle Assistant IA déplaçable au doigt (style AssistiveTouch iPhone)
function creerBulleAssistiveIA() {
    if (document.getElementById("bulleAssistiveIA")) return;
    const b = document.createElement("div");
    b.id = "bulleAssistiveIA";
    b.innerHTML = "🤖";
    b.title = "Assistant IA EduSavoir CI (Déplaçable)";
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
        const q = prompt("🤖 Assistant IA EduSavoir CI — Tapez le chiffre :\n1. Recharger mon solde (Wave / Orange Money)\n2. Code à 6 chiffres par Email\n3. Devenir Professeur ou Formateur\n4. Mon Tableau de Bord & Historique");
        if (!q) return;
        if (q.trim() === "1") alert("🤖 Cliquez sur '+ Dépôt' en haut à droite, choisissez le montant en FCFA et Wave, Orange Money, MTN ou Moov.");
        else if (q.trim() === "2") alert("🤖 Le code à 6 chiffres est envoyé sur votre adresse Gmail/Email (valable 10 minutes). Vérifiez aussi vos Spams.");
        else if (q.trim() === "3") alert("🤖 Sur l'accueil, cliquez sur 'S'inscrire avec une adresse Email' -> 'Devenir Professeur' ou 'Formateur' (20 ans+ et photo CNI).");
        else if (q.trim() === "4") ouvrirDashboardEleveComplet();
        else alert("🤖 Support EduSavoir CI disponible 7j/7 !");
    });
    document.body.appendChild(b);
}

window.addEventListener("load", function() {
    creerBulleAssistiveIA();
    const saved = localStorage.getItem("edusavoir_session");
    if (saved) {
        try { ouvrirSessionExacte(JSON.parse(saved)); } catch (e) {}
    }
    appliquerDisciplineGrid();
});

creerBulleAssistiveIA();
document.addEventListener("click", function() { setTimeout(appliquerDisciplineGrid, 80); });
