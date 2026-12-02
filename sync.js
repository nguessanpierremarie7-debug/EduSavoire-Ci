/* === CONNEXION FINALE SUPABASE + GOOGLE (EDUSAVOIR CI) === */
const SB_URL = "https://supabase.co";
const SB_KEY = "sb_publishable_XdNGoHp9UjiRDWlPEGAIpQ_i__IM8H-";
const db = window.supabase.createClient(SB_URL, SB_KEY);

// 1. Vraie connexion Google / Réseaux
passerAuChoix = async function(methode) {
    if (methode === "Google") {
        const { error } = await db.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: "https://venerable-sunshine-6c7051.netlify.app/" }
        });
        if (error) {
            alert("Activez Google dans Supabase > Authentication > Providers, ou continuez par formulaire.");
            allerEcran("ecranChoix");
        }
        return;
    }
    allerEcran("ecranChoix");
};

// 2. Retour automatique après connexion Google
window.addEventListener("load", async () => {
    const { data: { session } } = await db.auth.getSession();
    if (session && session.user) {
        const email = session.user.email;
        const { data: existant } = await db.from("utilisateurs").select("*").eq("telephone", email).maybeSingle();
        if (existant) {
            nomUserCourant = `${existant.prenom} ${existant.nom.charAt(0)}.`;
            if (existant.role === "eleve") {
                infoEleveCourant = { nom: nomUserCourant, tel: email, classe: existant.classe_filiere };
                chargerPlateformeOfficielle();
                allerEcran("ecranOfficiel");
            } else {
                document.getElementById("dashProfTitre").innerText = nomUserCourant;
                allerEcran("ecranDashboardProf");
            }
        } else {
            allerEcran("ecranChoix");
        }
    }
});

// 3. Sauvegarde réelle Élève dans Supabase
const saveEleveOrig = validerEtapeEleve;
validerEtapeEleve = async function(etape) {
    if (etape === 3) {
        const tel = document.getElementById("elTel").value.trim();
        if (tel && eleveDraft.nom && eleveDraft.prenom) {
            const { error } = await db.from("utilisateurs").upsert([{
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville || "Abidjan", telephone: tel,
                classe_filiere: eleveDraft.classe, solde: soldeEleve, statut: "actif"
            }], { onConflict: "telephone" });
            if (error) alert("Info serveur : " + error.message);
        }
    }
    saveEleveOrig(etape);
};

// 4. Sauvegarde réelle Professeur + CNI dans Supabase
const saveProfOrig = validerEtapeProf;
validerEtapeProf = async function(etape) {
    if (etape === 4) {
        const scan = document.getElementById("pScanCNI").files;
        if (scan && scan.length > 0 && profDraft.tel) {
            const { error } = await db.from("utilisateurs").upsert([{
                role: profDraft.type, nom: profDraft.nom, prenom: profDraft.prenom,
                sexe: profDraft.sexe, age: profDraft.age, pays: profDraft.pays,
                ville: profDraft.ville, telephone: profDraft.tel,
                bio: profDraft.bio, cni_verifiee: true, statut: "actif"
            }], { onConflict: "telephone" });
            if (error) alert("Info serveur : " + error.message);
        }
    }
    saveProfOrig(etape);
};

// 5. Reconnexion réelle avec le numéro de téléphone
connexionRapide = async function() {
    const tel = document.getElementById("loginUser").value.trim();
    if (!tel) return alert("Entrez votre numéro de téléphone.");
    const { data: u } = await db.from("utilisateurs").select("*").eq("telephone", tel).maybeSingle();
    if (!u) return alert("Aucun compte trouvé avec ce numéro. Veuillez d'abord vous inscrire.");
    if (u.statut === "banni") return alert("⛔ Ce compte est banni par la Direction Générale.");
    fermerModal("modalConnexion");
    nomUserCourant = `${u.prenom} ${u.nom.charAt(0)}.`;
    if (u.role === "eleve") {
        soldeEleve = u.solde || 2000;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: u.classe_filiere };
        document.getElementById("topActions").innerHTML = `<div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#f1f5f9;">${renduAvatar(nomUserCourant, "", "sm")}<strong>${nomUserCourant} (${u.classe_filiere})</strong></div> <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span> <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    } else {
        soldeProf = u.solde || 0;
        document.getElementById("dashProfTitre").innerText = nomUserCourant;
        document.getElementById("soldeProfVal").innerText = soldeProf + " FCFA";
        allerEcran("ecranDashboardProf");
    }
};
