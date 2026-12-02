window.onerror = function(msg, src, line) {
    alert("Erreur détectée ligne " + line + " : " + msg);
};

/* === CONNEXION DIRECTE SUPABASE + VALIDATION SANS POPUP BLOQUANTE === */
const SB_URL = "https://supabase.co";
const SB_KEY = "sb_publishable_XdNGoHp9UjiRDWlPEGAIpQ_i__IM8H-";

async function envoyerVersSupabase(table, donnees) {
    try {
        const res = await fetch(`${SB_URL}/rest/v1/${table}?on_conflict=telephone`, {
            method: "POST",
            headers: {
                "apikey": SB_KEY,
                "Authorization": `Bearer ${SB_KEY}`,
                "Content-Type": "application/json",
                "Prefer": "resolution=merge-duplicates"
            },
            body: JSON.stringify(donnees)
        });
        if (!res.ok) {
            const err = await res.text();
            alert("⚠️ Info Supabase : " + err);
            return false;
        }
        return true;
    } catch (e) {
        alert("⚠️ Réseau : " + e.message);
        return false;
    }
}

// 1. Validation Élève fluide (sans prompt bloqué sur iPhone) + Enregistrement Supabase
validerEtapeEleve = async function(etape) {
    if (etape === 1) {
        eleveDraft.nom = document.getElementById("elNom").value.trim();
        eleveDraft.prenom = document.getElementById("elPrenom").value.trim();
        if (!eleveDraft.nom || !eleveDraft.prenom) return alert("Remplissez votre nom et prénom.");
        afficherEtapeEleve(2);
    } else if (etape === 2) {
        eleveDraft.classe = document.getElementById("elClasseSelect").value;
        eleveDraft.ville = document.getElementById("elVille").value;
        afficherEtapeEleve(3);
    } else {
        const tel = document.getElementById("elTel").value.trim();
        if (!tel || tel.replace(/\s/g, "").length < 8) return alert("Entrez un numéro valide (ex: 07 00 00 00 00).");

        const btn = document.querySelector("#formInscription button");
        if (btn) { btn.innerText = "Validation et connexion..."; btn.disabled = true; }

        await envoyerVersSupabase("utilisateurs", {
            role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
            ville: eleveDraft.ville || "Abidjan", telephone: tel,
            classe_filiere: eleveDraft.classe, solde: soldeEleve, statut: "actif"
        });

        const nomPublic = `${eleveDraft.prenom} ${eleveDraft.nom.charAt(0).toUpperCase()}.`;
        infoEleveCourant = { nom: nomPublic, tel, classe: eleveDraft.classe };
        document.getElementById("topActions").innerHTML = `<div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#f1f5f9;">${renduAvatar(nomPublic, photoUserUpload, "sm")}<strong>${nomPublic} (${eleveDraft.classe})</strong></div> <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span> <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    }
};

// 2. Sauvegarde Professeur / Formateur + Enregistrement Supabase
const saveProfOrig = validerEtapeProf;
validerEtapeProf = async function(etape) {
    if (etape === 4) {
        const scan = document.getElementById("pScanCNI").files;
        if (scan && scan.length > 0 && profDraft.tel) {
            await envoyerVersSupabase("utilisateurs", {
                role: profDraft.type, nom: profDraft.nom, prenom: profDraft.prenom,
                sexe: profDraft.sexe, age: profDraft.age, pays: profDraft.pays,
                ville: profDraft.ville, telephone: profDraft.tel,
                bio: profDraft.bio, cni_verifiee: true, statut: "actif"
            });
        }
    }
    saveProfOrig(etape);
};

// 3. Reconnexion réelle par téléphone
connexionRapide = async function() {
    const tel = document.getElementById("loginUser").value.trim();
    if (!tel) return alert("Entrez votre numéro de téléphone.");
    const res = await fetch(`${SB_URL}/rest/v1/utilisateurs?telephone=eq.${encodeURIComponent(tel)}&select=*`, {
        headers: { "apikey": SB_KEY, "Authorization": `Bearer ${SB_KEY}` }
    });
    const rows = await res.json();
    const u = rows && rows[0];
    if (!u) return alert("Aucun compte trouvé avec ce numéro. Veuillez d'abord vous inscrire.");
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
