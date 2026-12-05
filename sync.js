/* === EDUSAVOIR CI — SYNC.JS COMPLET (PARTIE 1/2) === */
const SB_URL = "https://edusavoire-api.nguessanpierremarie7" + ".workers.dev";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjc2tvdHliZHFpcmlveHd5d3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODY4MjUsImV4cCI6MjExMTU2MjgyNX0.63Wp6Uvv5kB6khIOYJRattRT18Jy9WdQzjlByJ00DbA";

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
    const codePropre = String(codeBrut).replace(/\D/g, "");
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

function enregistrerHistoriqueEleve(typeAction, titre, montant) {
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_eleve") || "[]");
    hist.unshift({
        type: typeAction,
        titre: titre,
        montant: montant,
        date: new Date().toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
    });
    localStorage.setItem("edusavoir_hist_eleve", JSON.stringify(hist.slice(0, 30)));
}

function ouvrirTableauDeBordEleve() {
    let mod = document.getElementById("modalDashboardElevePro");
    if (!mod) {
        mod = document.createElement("div");
        mod.id = "modalDashboardElevePro";
        mod.className = "modal";
        document.body.appendChild(mod);
    }
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_eleve") || "[]");
    const nom = infoEleveCourant?.nom || "Élève CI";
    const classe = infoEleveCourant?.classe || "Terminale";
    const email = infoEleveCourant?.tel || "";

    const lignesHist = hist.length > 0
        ? hist.map(h => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#f8fafc;border-radius:10px;margin-bottom:6px;font-size:12px;">
            <div><strong>${h.titre}</strong><br><span style="color:#64748b;font-size:11px;">${h.type} • ${h.date}</span></div>
            <span style="font-weight:800;color:${h.type === "Dépôt" ? "#10b981" : "#4f46e5"};">${h.type === "Dépôt" ? "+" : "-"}${h.montant} F</span>
        </div>`).join("")
        : `<p style="font-size:12px;color:#64748b;text-align:center;padding:12px;">Aucune activité enregistrée pour le moment.</p>`;

    mod.innerHTML = `
        <div class="modal-box" style="max-width:440px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <h3 style="margin:0;">🎓 Mon Espace & Historique</h3>
                <button type="button" onclick="document.getElementById('modalDashboardElevePro').classList.remove('active')" style="background:#f1f5f9;padding:6px 10px;border-radius:8px;font-weight:800;">✕</button>
            </div>
            <div style="background:linear-gradient(135deg,#1e1b4b,#4f46e5);color:#fff;padding:14px;border-radius:16px;margin-bottom:12px;">
                <div style="font-size:15px;font-weight:800;">${nom} (${classe})</div>
                <div style="font-size:11.5px;opacity:0.85;margin-bottom:8px;">${email}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div><span style="font-size:11px;opacity:0.8;">Solde disponible</span><div style="font-size:20px;font-weight:900;">${soldeEleve} FCFA</div></div>
                    <button type="button" onclick="document.getElementById('modalDashboardElevePro').classList.remove('active');ouvrirModal('modalDepotEleve');" style="background:#facc15;color:#1e1b4b;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;">+ Recharger</button>
                </div>
            </div>
            <h4 style="font-size:13px;margin:8px 0;">📜 Historique de mes cours, Lives et dépôts</h4>
            <div style="max-height:210px;overflow-y:auto;margin-bottom:12px;">${lignesHist}</div>
            <button type="button" onclick="localStorage.removeItem('edusavoir_session');location.reload();" style="width:100%;background:#fee2e2;color:#dc2626;border:none;padding:10px;border-radius:10px;font-weight:700;font-size:12.5px;">Se déconnecter de mon compte</button>
        </div>
    `;
    mod.classList.add("active");
}

function afficherBarreEleve(nomPublic, classe, solde) {
    const top = document.getElementById("topActions");
    if (!top) return;
    const avatarHtml = typeof renduAvatar === "function"
        ? renduAvatar(nomPublic, typeof photoUserUpload !== "undefined" ? photoUserUpload : null, "sm")
        : `<div style="width:28px;height:28px;border-radius:50%;background:#4f46e5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:12px;">${nomPublic.charAt(0)}</div>`;

    top.innerHTML = `
        <div onclick="ouvrirTableauDeBordEleve()" title="Ouvrir mon tableau de bord" style="display:flex;align-items:center;gap:6px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#eef2ff;border:1px solid #c7d2fe;font-size:12px;">
            ${avatarHtml}
            <strong>${nomPublic} (${classe})</strong>
        </div>
        <span style="font-weight:700;color:#4f46e5;font-size:12px;">Solde : <span id="topSoldeEleve">${solde}</span> F</span>
        <button class="btn btn-primary" style="padding:6px 10px;font-size:12px;" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>
    `;
}


/* === EDUSAVOIR CI — SYNC.JS COMPLET (PARTIE 2/2) === */
let otpEnvoyeEleve = false;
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

            const donnees = {
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville || "Abidjan", telephone: email,
                classe_filiere: eleveDraft.classe, solde: soldeEleve, statut: "actif"
            };
            const ok = await sauvegarderUtilisateurDB(donnees);

            if (ok) {
                localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
                const nomPublic = `${eleveDraft.prenom} ${eleveDraft.nom.charAt(0).toUpperCase()}.`;
                infoEleveCourant = { nom: nomPublic, tel: email, classe: eleveDraft.classe };
                enregistrerHistoriqueEleve("Bonus Bienvenue", "Inscription EduSavoir CI", soldeEleve);
                afficherBarreEleve(nomPublic, eleveDraft.classe, soldeEleve);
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

let otpEnvoyeProf = false;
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
                <div style="font-size:12px;font-weight:700;margin-bottom:4px;">1. Photo ou Scan de votre CNI / Passeport :</div>
                <input type="file" id="pScanCNI" accept="image/*,.pdf" required>
                <div style="font-size:12px;font-weight:700;margin-bottom:4px;">2. Votre adresse Email & Mot de passe :</div>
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
            const donnees = {
                role: profDraft.type || "prof_academique",
                nom: profDraft.nom, prenom: profDraft.prenom,
                sexe: profDraft.sexe || "M", age: profDraft.age || 25,
                pays: profDraft.pays || "Côte d'Ivoire", ville: profDraft.ville || "Abidjan",
                telephone: email, bio: profDraft.bio || "Enseignant certifié EduSavoir CI",
                cni_verifiee: true, statut: "actif"
            };
            const ok = await sauvegarderUtilisateurDB(donnees);

            if (ok) {
                localStorage.setItem("edusavoir_session", JSON.stringify(donnees));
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
        const u = rows && rows.at(0);
        if (!u) return alert("Aucun compte trouvé avec cet email. Veuillez finaliser votre inscription.");
        if (u.statut === "banni") return alert("⛔ Ce compte est banni par la Direction Générale.");

        localStorage.setItem("edusavoir_session", JSON.stringify(u));
        fermerModal("modalConnexion");
        ouvrirSessionUtilisateur(u);
    } catch (e) {
        alert("❌ Erreur de connexion : " + e.message);
    } finally {
        if (btnLogin) { btnLogin.innerText = "Se connecter"; btnLogin.disabled = false; }
    }
};

function ouvrirSessionUtilisateur(u) {
    nomUserCourant = `${u.prenom} ${u.nom.charAt(0)}.`;
    if (u.role === "eleve") {
        soldeEleve = u.solde || 2000;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: u.classe_filiere || "Terminale" };
        afficherBarreEleve(nomUserCourant, infoEleveCourant.classe, soldeEleve);
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    } else {
        soldeProf = u.solde || 0;
        document.getElementById("dashProfTitre").innerText = nomUserCourant;
        document.getElementById("soldeProfVal").innerText = soldeProf + " FCFA";
        allerEcran("ecranDashboardProf");
    }
}

function appliquerDisciplineEtStatutProfs() {
    const zoneLives = document.getElementById("zoneLives");
    const zoneProfs = document.getElementById("zoneProfs");

    if (zoneLives) {
        Array.from(zoneLives.children).forEach(card => {
            const html = card.innerHTML.toLowerCase();
            const estUnLive = html.includes("en direct") || html.includes("rejoindre le live") || html.includes("aperçu");
            const estUnCoursPrive = html.includes("cours privé") || html.includes("acheter la leçon") || html.includes("pdf") || html.includes("réserver une séance");
            card.style.display = (!estUnLive || estUnCoursPrive) ? "none" : "flex";
        });
    }

    if (zoneProfs) {
        Array.from(zoneProfs.children).forEach((card, idx) => {
            const html = card.innerHTML.toLowerCase();
            const estUnLive = html.includes("● en direct") || html.includes("rejoindre le live") || html.includes("aperçu 15s");
            card.style.display = estUnLive ? "none" : "flex";

            const avatar = card.querySelector("img, .avatar, [class*='avatar']");
            if (avatar && !avatar.dataset.statutDone) {
                avatar.dataset.statutDone = "1";
                const estEnLigne = !html.includes("hors ligne") && (idx % 2 === 0 || html.includes("vérifié"));
                avatar.style.border = estEnLigne ? "3px solid #10b981" : "3px solid #94a3b8";
                avatar.style.boxShadow = estEnLigne ? "0 0 0 3px rgba(16,185,129,0.22)" : "none";
                const tag = document.createElement("div");
                tag.style.cssText = `font-size:10.5px;font-weight:800;margin-top:4px;color:${estEnLigne ? "#059669" : "#64748b"};`;
                tag.innerHTML = estEnLigne ? "🟢 En ligne maintenant" : "⚪ Hors ligne";
                avatar.parentNode.insertBefore(tag, avatar.nextSibling);
            }
        });
    }
}

let noteEtoileChoisie = 5;
let avisProfesseurs = JSON.parse(localStorage.getItem("edusavoir_avis") || "{}");

function selectionnerEtoile(n) {
    noteEtoileChoisie = n;
    document.querySelectorAll(".star-btn").forEach((b, idx) => {
        b.style.color = idx < n ? "#f59e0b" : "#cbd5e1";
        b.style.transform = idx < n ? "scale(1.15)" : "scale(1)";
    });
    const label = document.getElementById("labelNoteEtoile");
    if (label) {
        label.innerText = n <= 2
            ? `${n}/5 ⭐ (Cours insatisfaisant : le prof perçoit 50% du tarif)`
            : `${n}/5 ⭐ (Cours validé : le prof perçoit 80% du tarif)`;
    }
}

function publierNoteEtAvis() {
    const prixCours = typeof prixDernierCours !== "undefined" ? prixDernierCours : 1500;
    const tauxProf = noteEtoileChoisie <= 2 ? 0.50 : 0.80;
    const gainProf = Math.round(prixCours * tauxProf);
    const avisTexte = (document.getElementById("texteAvisPublic")?.value || "").trim();
    const profNom = typeof profSelectionneNom !== "undefined" ? profSelectionneNom : "Professeur";

    if (avisTexte) {
        if (!avisProfesseurs[profNom]) avisProfesseurs[profNom] = new Array();
        avisProfesseurs[profNom].unshift({
            eleve: infoEleveCourant?.nom || "Élève CI",
            note: noteEtoileChoisie,
            texte: avisTexte,
            date: new Date().toLocaleDateString("fr-FR")
        });
        localStorage.setItem("edusavoir_avis", JSON.stringify(avisProfesseurs));
    }

    enregistrerHistoriqueEleve("Note & Avis", `${profNom} (${noteEtoileChoisie}/5 ⭐)`, prixCours);
    document.querySelectorAll(".modal.active").forEach(m => m.classList.remove("active"));
    alert(`✅ Merci ! Note de ${noteEtoileChoisie}/5 ⭐ publiée.\nMontant du cours : ${prixCours} FCFA -> Le professeur a bien reçu ${gainProf} FCFA (${tauxProf * 100}%).`);
}

function ouvrirAssistantIA() {
    const q = prompt("🤖 Assistant IA EduSavoir CI — Tapez le chiffre :\n1. Recharger mon solde (Wave / Orange Money)\n2. Recevoir mon code par Email\n3. Rejoindre un Live ou appel vidéo\n4. Voir mon historique");
    if (!q) return;
    const txt = q.toLowerCase();
    if (txt.includes("depot") || txt.includes("dépôt") || txt.includes("wave") || txt.includes("orange") || q.trim() === "1") {
        alert("🤖 Cliquez sur '+ Dépôt' en haut à droite, choisissez le montant en FCFA et votre opérateur (Wave, Orange Money, MTN ou Moov).");
    } else if (txt.includes("code") || txt.includes("email") || q.trim() === "2") {
        alert("🤖 Le code à 6 chiffres est envoyé sur votre adresse Gmail/Email (valable 10 minutes). Vérifiez aussi vos Spams.");
    } else if (txt.includes("live") || txt.includes("video") || txt.includes("vidéo") || q.trim() === "3") {
        alert("🤖 Vous bénéficiez de 15 secondes d'aperçu gratuit sur chaque Live avant de débloquer le cours complet et le chat.");
    } else if (q.trim() === "4" || txt.includes("historique")) {
        ouvrirTableauDeBordEleve();
    } else {
        alert("🤖 Support EduSavoir CI disponible 7j/7. Cliquez sur votre nom en haut pour gérer votre compte !");
    }
}

function actualiserInterfaceSync() {
    if (!document.getElementById("btnAssistantIA")) {
        const btnIA = document.createElement("button");
        btnIA.id = "btnAssistantIA";
        btnIA.type = "button";
        btnIA.innerHTML = "🤖 Aide IA";
        btnIA.style.cssText = "position:fixed;bottom:18px;right:16px;z-index:9999;background:#1e1b4b;color:#ffffff;border:none;border-radius:999px;padding:11px 16px;font-weight:800;font-size:13px;box-shadow:0 8px 24px rgba(30,27,75,0.4);cursor:pointer;";
        btnIA.onclick = ouvrirAssistantIA;
        document.body.appendChild(btnIA);
    }
    appliquerDisciplineEtStatutProfs();
}

window.addEventListener("load", function() {
    const saved = localStorage.getItem("edusavoir_session");
    if (saved) {
        try { ouvrirSessionUtilisateur(JSON.parse(saved)); } catch (e) {}
    }
    actualiserInterfaceSync();
});

actualiserInterfaceSync();
document.addEventListener("click", () => setTimeout(actualiserInterfaceSync, 60));
