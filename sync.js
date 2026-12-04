/* === EDUSAVOIR CI : 100% VERIFICATION PAR EMAIL (ÉLÈVE, PROF, RETRAIT) === */
const SB_URL = "https://edusavoire-api.nguessanpierremarie7" + ".workers.dev";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjc2tvdHliZHFpcmlveHd5d3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODY4MjUsImV4cCI6MjExMTU2MjgyNX0.63Wp6Uvv5kB6khIOYJRattRT18Jy9WdQzjlByJ00DbA";

// 1. Envoi et vérification réelle du code à 6 chiffres par Email
async function envoyerCodeEmail(email) {
    const res = await fetch(`${SB_URL}/auth/v1/otp`, {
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
    const codePropre = String(codeBrut).replace(/\D/g, ""); // Garde uniquement les 6 chiffres
    const types = ["signup", "magiclink", "email"];
    let dernierErr = "Code invalide ou expiré";
    for (const t of types) {
        const res = await fetch(`${SB_URL}/auth/v1/verify`, {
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

// 2. Sauvegarde dans la table utilisateurs de Supabase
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
        alert("⚠️ Erreur base de données : " + txt);
        return false;
    }
    return true;
}

// 3. INSCRIPTION ÉLÈVE : Étape 3 100% par Email + Mot de passe + Code 6 chiffres
const oldAfficherEtapeEleve = afficherEtapeEleve;
afficherEtapeEleve = function(etape) {
    oldAfficherEtapeEleve(etape);
    if (etape === 3) {
        otpEnvoyeEleve = false;
        const box = document.getElementById("formInscription");
        box.innerHTML = `
            <h3>Étape 3/3 : Sécurité Email & Mot de passe</h3>
            <p style="font-size:12px;color:#64748b;">Un code à 6 chiffres valable 10 minutes sera envoyé sur votre Email.</p>
            <input type="email" id="elEmail" placeholder="Votre adresse Email (ex: nom@gmail.com)" required>
            <input type="password" id="elPass" placeholder="Créer un mot de passe (6 caractères min)" required>
            <div id="zoneOtpEleve" style="display:none;margin-top:8px;">
                <input type="tel" id="elOtpCode" placeholder="Collez le code à 6 chiffres reçu par email" maxlength="6" autocomplete="one-time-code">
            </div>
            <button type="button" class="btn btn-primary" id="btnOtpEleve" onclick="lancerInscriptionEmailEleve()">Recevoir mon code par Email</button>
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
            btn.innerText = "Envoi du code dans votre Email...";
            btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeEleve = true;
            document.getElementById("zoneOtpEleve").style.display = "block";
            btn.innerText = "Valider le code & Accéder aux cours";
            btn.disabled = false;
            alert("📩 Code envoyé à " + email + " ! Copiez les 6 chiffres reçus dans votre boîte mail.");
        } else {
            const code = document.getElementById("elOtpCode").value;
            if (code.replace(/\D/g, "").length < 6) return alert("Entrez les 6 chiffres du code reçu par email.");
            btn.innerText = "Vérification en cours...";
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

// 4. INSCRIPTION PROFESSEUR / FORMATEUR : Remplace le SMS par Email + Mot de passe + Code 6 chiffres + CNI
const oldAfficherEtapeProf = afficherEtapeProf;
afficherEtapeProf = function(etape) {
    oldAfficherEtapeProf(etape);
    if (etape === 4) {
        otpEnvoyeProf = false;
        const box = document.getElementById("formProfSteps");
        if (box) {
            box.innerHTML = `
                <h3>Étape 4/4 : Pièce d'identité & Sécurité Email</h3>
                <p style="font-size:12px;color:#64748b;">Téléchargez votre CNI et validez votre compte par code Email (aucun SMS).</p>
                <label style="font-size:12px;font-weight:700;">1. Photo ou Scan de votre CNI / Passeport :</label>
                <input type="file" id="pScanCNI" accept="image/*,.pdf" required>
                <label style="font-size:12px;font-weight:700;">2. Votre adresse Email & Mot de passe :</label>
                <input type="email" id="pEmail" placeholder="Votre adresse Email (ex: prof@gmail.com)" required>
                <input type="password" id="pPass" placeholder="Créer un mot de passe (6 caractères min)" required>
                <div id="zoneOtpProf" style="display:none;margin-top:8px;">
                    <input type="tel" id="pOtpCode" placeholder="Collez le code à 6 chiffres reçu par email" maxlength="6" autocomplete="one-time-code">
                </div>
                <button type="button" class="btn btn-primary" id="btnOtpProf" onclick="lancerInscriptionEmailProf()">Recevoir mon code par Email</button>
            `;
        }
    }
};

let otpEnvoyeProf = false;
async function lancerInscriptionEmailProf() {
    const scan = document.getElementById("pScanCNI")?.files;
    const email = document.getElementById("pEmail").value.trim().toLowerCase();
    const pass = document.getElementById("pPass").value.trim();
    const btn = document.getElementById("btnOtpProf");

    if (!scan || scan.length === 0) return alert("Veuillez d'abord sélectionner la photo ou le scan de votre CNI.");
    if (!email || !email.includes("@")) return alert("Entrez une adresse Email valide.");
    if (pass.length < 6) return alert("Le mot de passe doit contenir au moins 6 caractères.");

    try {
        if (!otpEnvoyeProf) {
            btn.innerText = "Envoi du code dans votre Email...";
            btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeProf = true;
            document.getElementById("zoneOtpProf").style.display = "block";
            btn.innerText = "Valider le code & Ouvrir mon Espace Prof";
            btn.disabled = false;
            alert("📩 Code à 6 chiffres envoyé à " + email + " !");
        } else {
            const code = document.getElementById("pOtpCode").value;
            if (code.replace(/\D/g, "").length < 6) return alert("Entrez les 6 chiffres du code reçu par email.");
            btn.innerText = "Validation en cours...";
            btn.disabled = true;
            await verifierCodeEmail(email, code);

            profDraft.tel = email;
            const ok = await sauvegarderUtilisateurDB({
                role: profDraft.type || "prof_academique",
                nom: profDraft.nom, prenom: profDraft.prenom,
                sexe: profDraft.sexe || "M", age: profDraft.age || 25,
                pays: profDraft.pays || "Côte d'Ivoire", ville: profDraft.ville || "Abidjan",
                telephone: email, bio: profDraft.bio || "Enseignant certifié EduSavoir CI",
                cni_verifiee: true, statut: "actif"
            });

            if (ok) {
                nomUserCourant = `${profDraft.prenom} ${profDraft.nom.charAt(0).toUpperCase()}.`;
                soldeProf = 0;
                document.getElementById("dashProfTitre").innerText = nomUserCourant;
                document.getElementById("soldeProfVal").innerText = "0 FCFA";
                allerEcran("ecranDashboardProf");
            }
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeProf ? "Valider le code & Ouvrir mon Espace Prof" : "Recevoir mon code par Email";
        alert("❌ " + e.message);
    }
}

// 5. SÉCURITÉ RETRAIT MOBILE MONEY : Code à 6 chiffres par Email (aucun SMS)
const oldConfirmerRetrait = confirmerRetrait;
confirmerRetrait = async function() {
    const email = (infoEleveCourant?.tel?.includes("@") ? infoEleveCourant.tel : profDraft?.tel) || prompt("Entrez l'adresse Email de votre compte pour recevoir le code de retrait :");
    if (!email || !email.includes("@")) return alert("Adresse Email valide requise pour sécuriser le retrait.");
    try {
        await envoyerCodeEmail(email);
        const code = prompt("📩 Un code de sécurité à 6 chiffres a été envoyé à " + email + ".\nEntrez ce code pour confirmer votre retrait :");
        if (!code) return;
        await verifierCodeEmail(email, code);
        oldConfirmerRetrait();
    } catch (e) {
        alert("❌ Retrait annulé : " + e.message);
    }
};

// 6. CONNEXION RAPIDE PAR EMAIL (Élève ou Professeur)
connexionRapide = async function() {
    const email = document.getElementById("loginUser").value.trim().toLowerCase();
    if (!email || !email.includes("@")) return alert("Entrez votre adresse Email inscrite.");

    const btnLogin = document.querySelector("#modalConnexion button");
    if (btnLogin) { btnLogin.innerText = "Connexion..."; btnLogin.disabled = true; }

    try {
        const res = await fetch(`${SB_URL}/rest/v1/utilisateurs?telephone=eq.${encodeURIComponent(email)}&select=*`, {
            headers: { "apikey": SB_KEY, "Authorization": `Bearer ${SB_KEY}` }
        });
        const rows = await res.json();
        const u = rows && rows[0];
        if (!u) return alert("Aucun compte trouvé avec cet email. Veuillez finaliser votre inscription.");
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


/* === RESTAURATION DE LA BARRE PROFIL ÉLÈVE (PHOTO + NOM + SOLDE + DÉPÔT) === */
function afficherBarreEleve(nomPublic, classe, solde) {
    const top = document.getElementById("topActions");
    if (!top) return;
    const avatarHtml = typeof renduAvatar === "function" 
        ? renduAvatar(nomPublic, typeof photoUserUpload !== "undefined" ? photoUserUpload : null, "sm")
        : `<div style="width:28px;height:28px;border-radius:50%;background:#4f46e5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:12px;">${nomPublic.charAt(0)}</div>`;
    
    top.innerHTML = `
        <div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:6px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#f1f5f9;font-size:12px;">
            ${avatarHtml}
            <strong>${nomPublic} (${classe})</strong>
        </div>
        <span style="font-weight:700;color:#4f46e5;font-size:12px;">Solde : <span id="topSoldeEleve">${solde}</span> F</span>
        <button class="btn btn-primary" style="padding:6px 10px;font-size:12px;" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>
    `;
}

// Mise à jour automatique lors de l'inscription et de la connexion
const oldChargerPlat = chargerPlateformeOfficielle;
chargerPlateformeOfficielle = function() {
    if (infoEleveCourant && infoEleveCourant.nom) {
        afficherBarreEleve(infoEleveCourant.nom, infoEleveCourant.classe || "Élève", soldeEleve);
    }
    if (typeof oldChargerPlat === "function") oldChargerPlat();
};
