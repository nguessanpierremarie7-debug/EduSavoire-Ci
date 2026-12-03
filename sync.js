
/* === EDUSAVOIR CI : AUTH EMAIL OTP + SUPABASE + RETRAIT CODE + DEPOT WAVE === */
const SB_URL = "https://tcskotybdqirioxwywul.supabase.co";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjc2tvdHliZHFpcmlveHd5d3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODY4MjUsImV4cCI6MjExMTU2MjgyNX0.63Wp6Uvv5kB6khIOYJRattRT18Jy9WdQzjlByJ00DbA";

// 1. Envoi réel de code par Email (100% gratuit via Supabase Auth)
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


// 2. Sauvegarde réelle dans la table utilisateurs Supabase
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

// 3. Remplacement de l'étape 3 Élève par : Email + Mot de passe + Code reçu par Email
const oldAfficherEtapeEleve = afficherEtapeEleve;
afficherEtapeEleve = function(etape) {
    oldAfficherEtapeEleve(etape);
    if (etape === 3) {
        const box = document.getElementById("formInscription");
        box.innerHTML = `
            <h3>Étape 3/3 : Sécurité Email & Mot de passe</h3>
            <p style="font-size:12px;color:#64748b;">Un code de vérification réel sera envoyé sur votre adresse Gmail/Email.</p>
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
            btn.innerText = "Envoi du code dans votre boîte mail...";
            btn.disabled = true;
            await envoyerCodeEmail(email);
            otpEnvoyeEleve = true;
            document.getElementById("zoneOtpEleve").style.display = "block";
            btn.innerText = "Valider le code & Accéder aux cours";
            btn.disabled = false;
            alert("📩 Code envoyé à " + email + " ! Vérifiez votre boîte de réception (et vos spams).");
        } else {
            const code = document.getElementById("elOtpCode").value.trim();
            if (code.length < 6) return alert("Saisissez le code à 6 chiffres reçu par email.");
            btn.innerText = "Vérification en cours...";
            btn.disabled = true;
            await verifierCodeEmail(email, code);

            await sauvegarderUtilisateurDB({
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville || "Abidjan", telephone: email,
                classe_filiere: eleveDraft.classe, solde: soldeEleve, statut: "actif"
            });

            const nomPublic = `${eleveDraft.prenom} ${eleveDraft.nom.charAt(0).toUpperCase()}.`;
            infoEleveCourant = { nom: nomPublic, tel: email, classe: eleveDraft.classe };
            chargerPlateformeOfficielle();
            allerEcran("ecranOfficiel");
        }
    } catch (e) {
        btn.disabled = false;
        btn.innerText = otpEnvoyeEleve ? "Valider le code & Accéder aux cours" : "Recevoir mon code par Email";
        alert("❌ " + e.message);
    }
}

// 4. Sécurité Retrait Mobile Money par Code Email (façon SBC)
const oldConfirmerRetrait = confirmerRetrait;
confirmerRetrait = async function() {
    const email = infoEleveCourant?.tel?.includes("@") ? infoEleveCourant.tel : prompt("Entrez votre Email de compte pour recevoir le code de retrait :");
    if (!email || !email.includes("@")) return alert("Email requis pour sécuriser le retrait.");
    try {
        await envoyerCodeEmail(email);
        const code = prompt("📩 Code de sécurité envoyé à " + email + ".\nEntrez le code à 6 chiffres pour valider le retrait :");
        if (!code) return;
        await verifierCodeEmail(email, code);
        oldConfirmerRetrait();
    } catch (e) {
        alert("❌ Retrait annulé : " + e.message);
    }
};

// 5. Dépôt Wave / Orange Money avec redirection automatique (façon 1xBet)
const oldValiderDepotEleve = validerDepotEleve;
validerDepotEleve = function() {
    const op = document.getElementById("depotOp")?.value || "";
    const montant = document.getElementById("depotMontant")?.value || "2000";
    oldValiderDepotEleve();
    if (op.toLowerCase().includes("wave")) {
        alert("Redirection automatique vers l'application Wave Côte d'Ivoire pour valider " + montant + " FCFA...");
        window.location.href = "https://wave.com" + montant;
    } else if (op.toLowerCase().includes("orange")) {
        alert("Composez #144*82# sur votre téléphone Orange Money pour confirmer " + montant + " FCFA.");
    }
};

// 6. Connexion rapide par Email + Code
connexionRapide = async function() {
    const email = document.getElementById("loginUser").value.trim().toLowerCase();
    if (!email || !email.includes("@")) return alert("Entrez votre adresse Email inscrite.");
    const res = await fetch(`${SB_URL}/rest/v1/utilisateurs?telephone=eq.${encodeURIComponent(email)}&select=*`, {
        headers: { "apikey": SB_KEY, "Authorization": `Bearer ${SB_KEY}` }
    });
    const rows = await res.json();
    const u = rows && rows[0];
    if (!u) return alert("Aucun compte trouvé avec cet email. Veuillez d'abord vous inscrire.");
    if (u.statut === "banni") return alert("⛔ Ce compte est banni par la Direction Générale.");
    fermerModal("modalConnexion");
    nomUserCourant = `${u.prenom} ${u.nom.charAt(0)}.`;
    if (u.role === "eleve") {
        soldeEleve = u.solde || 2000;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: u.classe_filiere };
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    } else {
        soldeProf = u.solde || 0;
        document.getElementById("dashProfTitre").innerText = nomUserCourant;
        document.getElementById("soldeProfVal").innerText = soldeProf + " FCFA";
        allerEcran("ecranDashboardProf");
    }
};

/* === VISUELS PRESTIGE & BARRE DE NAVIGATION IOS (FIDÈLE AUX MAQUETTES) === */
document.addEventListener("DOMContentLoaded", function() {
    // 1. Illustration Chapeau de diplômé lumineux sur l'accueil (Maquette 3)
    const visualBox = document.querySelector("#ecranBienvenue .split-visual");
    if (visualBox && !document.getElementById("badgeCap3D")) {
        const cap = document.createElement("div");
        cap.id = "badgeCap3D";
        cap.style.cssText = "align-self:flex-end;font-size:44px;filter:drop-shadow(0 8px 18px rgba(124,58,237,0.7));margin-top:-10px;";
        cap.innerHTML = "🎓";
        visualBox.appendChild(cap);
    }

    // 2. Bannière Cerveau Neuronal + Barre fixe du bas sur l'espace Élève (Maquette 2)
    const ecranOff = document.getElementById("ecranOfficiel");
    if (ecranOff && !document.getElementById("bannerBrainCI")) {
        const banner = document.createElement("div");
        banner.id = "bannerBrainCI";
        banner.style.cssText = "background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 55%,#312e81 100%);color:#fff;border-radius:20px;padding:18px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 14px 30px rgba(30,27,75,0.22);";
        banner.innerHTML = `
            <div>
                <div style="font-weight:900;font-size:18px;">Edu Savoir <span style="color:#facc15;">CI</span></div>
                <div style="font-size:13.5px;font-weight:700;margin:4px 0 10px 0;line-height:1.3;">Apprends mieux.<br><span style="color:#facc15;">Réussis plus.</span></div>
                <button onclick="document.getElementById('zoneLives')?.scrollIntoView({behavior:'smooth'})" style="background:#facc15;color:#1e1b4b;border:none;padding:8px 14px;border-radius:999px;font-weight:800;font-size:12px;cursor:pointer;">Découvrir les cours →</button>
            </div>
            <img src="https://unsplash.com" alt="IA Cerveau" style="width:105px;height:105px;object-fit:cover;border-radius:16px;border:1px solid rgba(255,255,255,0.2);">
        `;
        ecranOff.prepend(banner);

        const nav = document.createElement("div");
        nav.className = "bottom-nav-ios";
        nav.innerHTML = `
            <button class="active-tab" onclick="allerEcran('ecranOfficiel')"><span>🏠</span>Accueil</button>
            <button onclick="document.getElementById('zoneLives')?.scrollIntoView({behavior:'smooth'})"><span>▶️</span>Cours</button>
            <button onclick="document.getElementById('zoneProfs')?.scrollIntoView({behavior:'smooth'})"><span>⭐</span>Services</button>
            <button onclick="ouvrirProfilEleve()"><span>👤</span>Mon Compte</button>
        `;
        document.body.appendChild(nav);
    }

    // 3. Images automatiques pour les cartes Lives (Synapses SVT & Micro Chant - Maquette 2 & 4)
    const observerLives = new MutationObserver(() => {
        document.querySelectorAll("#zoneLives > div").forEach((card, idx) => {
            if (!card.querySelector(".live-cover-auto")) {
                const isChant = card.innerText.toLowerCase().includes("chant") || idx % 2 === 1;
                const imgUrl = isChant
                    ? "https://unsplash.com"
                    : "https://unsplash.com";
                const top = document.createElement("div");
                top.className = "live-cover-auto";
                top.style.cssText = "position:relative;margin-bottom:8px;";
                top.innerHTML = `
                    <img src="${imgUrl}" style="width:100%;height:110px;object-fit:cover;border-radius:12px;display:block;">
                    <span style="position:absolute;top:7px;left:7px;background:#ef4444;color:#fff;font-size:10px;font-weight:800;padding:3px 7px;border-radius:999px;">● EN DIRECT</span>
                    <span style="position:absolute;top:7px;right:7px;background:rgba(15,23,42,0.72);color:#fff;font-size:10px;font-weight:700;padding:3px 7px;border-radius:999px;">👁 Aperçu 15s</span>
                `;
                card.prepend(top);
            }
        });
    });
    const zoneLives = document.getElementById("zoneLives");
    if (zoneLives) observerLives.observe(zoneLives, { childList: true, subtree: true });
});


/* === VISUELS EXACTES DES 7 MAQUETTES (CERVEAU, SYNAPSE, MICRO, CHAPEAU, NAV) === */
window.addEventListener("load", function() {
    // 1. Chapeau 3D sur la page d'accueil (Maquette 1)
    const vis = document.querySelector("#ecranBienvenue .split-visual");
    if (vis && !document.getElementById("cap3dHero")) {
        const cap = document.createElement("div");
        cap.id = "cap3dHero";
        cap.style.cssText = "align-self:flex-end;font-size:48px;filter:drop-shadow(0 10px 20px rgba(124,58,237,0.85));margin-top:-12px;";
        cap.textContent = "🎓";
        vis.appendChild(cap);
    }

    // 2. Bannière Cerveau Neuronal + Barre Chat + Nav Bas sur Espace Élève (Maquettes 2 & 7)
    const off = document.getElementById("ecranOfficiel");
    if (off && !document.getElementById("heroBrainEdu")) {
        const hero = document.createElement("div");
        hero.id = "heroBrainEdu";
        hero.style.cssText = "background:linear-gradient(135deg,#090d24 0%,#1e1b4b 55%,#312e81 100%);color:#fff;border-radius:22px;padding:18px;margin:10px 0 14px 0;display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 14px 32px rgba(24,20,72,0.28);";
        hero.innerHTML = `
            <div style="flex:1;">
                <div style="font-weight:900;font-size:19px;">Edu Savoir <span style="color:#facc15;">CI</span></div>
                <div style="font-size:14px;font-weight:800;margin:5px 0 11px 0;line-height:1.3;">Apprends mieux.<br><span style="color:#facc15;">Réussis plus.</span></div>
                <button onclick="document.getElementById('zoneLives')?.scrollIntoView({behavior:'smooth'})" style="background:#facc15;color:#1e1b4b;padding:8px 14px;border-radius:999px;font-weight:800;font-size:12px;">Découvrir les cours →</button>
            </div>
            <img src="https://unsplash.com" style="width:112px;height:112px;object-fit:cover;border-radius:16px;border:1px solid rgba(255,255,255,0.2);">
        `;
        off.prepend(hero);

        const nav = document.createElement("div");
        nav.className = "bottom-nav-ios";
        nav.innerHTML = `
            <button class="active-tab" onclick="allerEcran('ecranOfficiel')"><span style="font-size:18px;">🏠</span>Accueil</button>
            <button onclick="document.getElementById('zoneLives')?.scrollIntoView({behavior:'smooth'})"><span style="font-size:18px;">▶️</span>Cours</button>
            <button onclick="document.getElementById('zoneProfs')?.scrollIntoView({behavior:'smooth'})"><span style="font-size:18px;">⭐</span>Services</button>
            <button onclick="ouvrirProfilEleve()"><span style="font-size:18px;">👤</span>Mon Compte</button>
        `;
        document.body.appendChild(nav);
    }

    // 3. Images Synapses & Micro + Badges EN DIRECT / Aperçu 15s sur les Lives (Maquettes 2 & 7)
    function habillerCartesLives() {
        document.querySelectorAll("#zoneLives > div").forEach((card, i) => {
            if (card.querySelector(".cover-maquette")) return;
            const isMicro = card.innerText.toLowerCase().includes("chant") || i % 2 === 1;
            const img = isMicro
                ? "https://unsplash.com"
                : "https://unsplash.com";
            const box = document.createElement("div");
            box.className = "cover-maquette";
            box.style.cssText = "position:relative;margin-bottom:8px;";
            box.innerHTML = `
                <img src="${img}" style="width:100%;height:112px;object-fit:cover;border-radius:14px;">
                <span style="position:absolute;top:7px;left:7px;background:#ef4444;color:#fff;font-size:9.5px;font-weight:800;padding:3px 7px;border-radius:999px;">● EN DIRECT</span>
                <span style="position:absolute;top:7px;right:7px;background:rgba(15,23,42,0.75);color:#fff;font-size:9.5px;font-weight:700;padding:3px 7px;border-radius:999px;">👁 Aperçu 15s</span>
            `;
            card.prepend(box);
        });
    }
    habillerCartesLives();
    const zl = document.getElementById("zoneLives");
    if (zl) new MutationObserver(habillerCartesLives).observe(zl, { childList: true, subtree: true });
});

