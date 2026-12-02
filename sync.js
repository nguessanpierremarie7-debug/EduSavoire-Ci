/* === CONNEXION DIRECTE & RAPIDE SUPABASE (EDUSAVOIR CI) === */
const SB_URL = "https://supabase.co";
const SB_KEY = "sb_publishable_XdNGoHp9UjiRDWlPEGAIpQ_i__IM8H-";
const SITE_URL = "https://github.io";

async function envoyerVersSupabase(table, donnees) {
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
    }
}

// 1. Sauvegarde Élève
const saveEleveOrig = validerEtapeEleve;
validerEtapeEleve = async function(etape) {
    if (etape === 3) {
        const tel = document.getElementById("elTel").value.trim();
        if (tel && eleveDraft.nom && eleveDraft.prenom) {
            await envoyerVersSupabase("utilisateurs", {
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville || "Abidjan", telephone: tel,
                classe_filiere: eleveDraft.classe, solde: soldeEleve, statut: "actif"
            });
        }
    }
    saveEleveOrig(etape);
};

// 2. Sauvegarde Professeur / Formateur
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
