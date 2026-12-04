/* === VALIDATION PAR EMAIL (CODE 6 CHIFFRES) POUR LES PROFESSEURS AUSSI === */
const oldAfficherEtapeProf = afficherEtapeProf;
afficherEtapeProf = function(etape) {
    oldAfficherEtapeProf(etape);
    if (etape === 4) {
        const box = document.getElementById("formProfSteps");
        if (box && !document.getElementById("profEmailOtp")) {
            const div = document.createElement("div");
            div.style.marginTop = "10px";
            div.innerHTML = `
                <input type="email" id="profEmailOtp" placeholder="Votre adresse Email officielle (ex: prof@gmail.com)" required>
                <div id="zoneOtpProf" style="display:none;margin-top:6px;">
                    <input type="text" id="profCodeOtp" placeholder="Code à 6 chiffres reçu dans votre Email" maxlength="6">
                </div>
                <button type="button" class="btn btn-primary" id="btnOtpProf" onclick="lancerVerificationProfEmail()" style="width:100%;margin-bottom:8px;">Recevoir mon code de vérification par Email</button>
            `;
            box.prepend(div);
        }
    }
};

let otpEnvoyeProf = false;
async function lancerVerificationProfEmail() {
    const email = document.getElementById("profEmailOtp").value.trim().toLowerCase();
    const btn = document.getElementById("btnOtpProf");
    if (!email || !email.includes("@")) return alert("Entrez une adresse Email valide.");
    try {
        if (!otpEnvoyeProf) {
            btn.innerText = "Envoi du code...";
            btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeProf = true;
            document.getElementById("zoneOtpProf").style.display = "block";
            btn.innerText = "Valider le code Email";
            btn.disabled = false;
            alert("📩 Code à 6 chiffres envoyé à " + email + " !");
        } else {
            const code = document.getElementById("profCodeOtp").value.trim();
            await verifierCodeEmail(email, code);
            profDraft.tel = email;
            btn.innerText = "✅ Email vérifié ! Cliquez sur Terminer ci-dessous";
            btn.style.background = "#10b981";
        }
    } catch (e) {
        btn.disabled = false;
        alert("❌ " + e.message);
    }
}


/* === EDUSAVOIR CI : AUTH EMAIL + CONNEXION RÉELLE + TABLE UTILISATEURS === */
const SB_URL = "https://edusavoire-api.nguessanpierremarie7.workers.dev";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjc2tvdHliZHFpcmlveHd5d3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODY4MjUsImV4cCI6MjExMTU2MjgyNX0.63Wp6Uvv5kB6khIOYJRattRT18Jy9WdQzjlByJ00DbA";

async function envoyerCodeEmail(email) {
    const res = await fetch(`${SB_URL}/auth/v1/otp`, {
        method: "POST",
        headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, create_user: true })
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.msg || err.error_description || "Erreur d'envoi du code email");
    }
}

async function verifierCodeEmail(email, code) {
    const types = ["email", "signup", "magiclink"];
    let dernierErr = "Code invalide ou expiré";
    for (const t of types) {
        const res = await fetch(`${SB_URL}/auth/v1/verify`, {
            method: "POST",
            headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, token: code.trim(), type: t })
        });
        if (res.ok) return await res.json();
        const err = await res.json();
        dernierErr = err.msg || dernierErr;
    }
    throw new Error(dernierErr);
}

async function sauvegarderUtilisateurDB(donnees) {
    const res = await fetch(`${SB_URL}/rest/v1/utilisateurs?on_conflict=telephone`, {
        method: "POST",
        headers: {
            "apikey": SB_KEY,
            "Authorization": `Bearer ${SB_KEY}`,
            "Content-Type": "application/json",
            "Prefer": "resolution=merge-duplicates,return=representation"
        },
        body: JSON.stringify(donnees)
    });
    if (!res.ok) {
        const txt = await res.text();
        alert("⚠️ Erreur table utilisateurs : " + txt);
        return false;
    }
    return true;
}

// Inscription Élève (Étape 3 par Email + Code)
const oldAfficherEtapeEleve = afficherEtapeEleve;
afficherEtapeEleve = function(etape) {
    oldAfficherEtapeEleve(etape);
    if (etape === 3) {
        const box = document.getElementById("formInscription");
        box.innerHTML = `
            <h3>Étape 3/3 : Sécurité Email & Mot de passe</h3>
            <p style="font-size:12px;color:#64748b;">Un code à 6 chiffres valable 10 minutes sera envoyé sur votre Email.</p>
            <input type="email" id="elEmail" placeholder="Votre adresse Email (ex: nom@gmail.com)" required>
            <input type="password" id="elPass" placeholder="Créer un mot de passe (6 caractères min)" required>
            <div id="zoneOtpEleve" style="display:none;margin-top:8px;">
                <input type="text" id="elOtpCode" placeholder="Entrez le code à 6 chiffres reçu par email" maxlength="6">
            </div>
            <button class="btn btn-primary" id="btnOtpEleve" onclick="lancerInscriptionEmailEleve()">Recevoir mon code par Email</button>
        `;
    }
};

let otpEnvoyeEleve = false;
async function lancerInscriptionEmailEleve() {
    const email = document.getElementById("elEmail").value.trim().toLowerCase();
    const pass = document.getElementById("elPass").value.trim();
    const btn = document.getElementById("btnOtpEleve");

    if (!email || !email.includes("@")) return alert("Entrez une adresse Email valide.");
    if (pass.length < 6) return alert("Le mot de passe doit contenir au moins 6 caractères.");

    try {
        if (!otpEnvoyeEleve) {
            btn.innerText = "Envoi du code...";
            btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeEleve = true;
            document.getElementById("zoneOtpEleve").style.display = "block";
            btn.innerText = "Valider le code & Accéder aux cours";
            btn.disabled = false;
            alert("📩 Code envoyé à " + email + " (valable 10 min) !");
        } else {
            const code = document.getElementById("elOtpCode").value.trim();
            if (code.length < 6) return alert("Saisissez le code à 6 chiffres reçu par email.");
            btn.innerText = "Validation...";
            btn.disabled = true;
            await verifierCodeEmail(email, code);

            const ok = await sauvegarderUtilisateurDB({
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville || "Abidjan", telephone: email,
                classe_filiere: eleveDraft.classe, solde: soldeEleve, statut: "actif"
            });

            if (ok) {
                const nomPublic = `${eleveDraft.prenom} ${eleveDraft.nom.charAt(0).toUpperCase()}.`;
                infoEleveCourant = { nom: nomPublic, tel: email, classe: eleveDraft.classe };
                chargerPlateformeOfficielle();
                allerEcran("ecranOfficiel");
            }
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeEleve ? "Valider le code & Accéder aux cours" : "Recevoir mon code par Email";
        alert("❌ " + e.message);
    }
}

// Bouton "Se connecter" qui fonctionne même si le compte n'était que dans Auth
connexionRapide = async function() {
    const email = document.getElementById("loginUser").value.trim().toLowerCase();
    if (!email || !email.includes("@")) return alert("Entrez votre adresse Email.");

    const btnLogin = document.querySelector("#modalConnexion button");
    if (btnLogin) { btnLogin.innerText = "Connexion..."; btnLogin.disabled = true; }

    try {
        const res = await fetch(`${SB_URL}/rest/v1/utilisateurs?telephone=eq.${encodeURIComponent(email)}&select=*`, {
            headers: { "apikey": SB_KEY, "Authorization": `Bearer ${SB_KEY}` }
        });
        const rows = await res.json();
        let u = rows && rows[0];

        // Si le compte existait dans Auth mais pas encore dans la table utilisateurs, on le crée automatiquement
        if (!u) {
            const pseudo = email.split("@")[0];
            u = {
                role: "eleve",
                nom: pseudo.charAt(0).toUpperCase() + pseudo.slice(1),
                prenom: "Élève",
                ville: "Abidjan",
                telephone: email,
                classe_filiere: "Terminale D",
                solde: 2000,
                statut: "actif"
            };
            await sauvegarderUtilisateurDB(u);
        }

        if (u.statut === "banni") return alert("⛔ Ce compte est banni par la Direction Générale.");

        fermerModal("modalConnexion");
        nomUserCourant = `${u.prenom} ${u.nom.charAt(0)}.`;
        if (u.role === "eleve") {
            soldeEleve = u.solde || 2000;
            infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: u.classe_filiere || "Terminale" };
            chargerPlateformeOfficielle();
            allerEcran("ecranOfficiel");
        } else {
            soldeProf = u.solde || 0;
            document.getElementById("dashProfTitre").innerText = nomUserCourant;
            document.getElementById("soldeProfVal").innerText = soldeProf + " FCFA";
            allerEcran("ecranDashboardProf");
        }
    } catch (e) {
        alert("❌ Erreur de connexion : " + e.message);
    } finally {
        if (btnLogin) { btnLogin.innerText = "Se connecter"; btnLogin.disabled = false; }
    }
};
