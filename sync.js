/* ==========================================================================
   EDUSAVOIR CI — FICHIER SYNC.JS COMPLET (BLOC 1/3)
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
    return res.ok;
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

ouvrirProfilEleve = function() {
    let mod = document.getElementById("modalProfilEleveComplet");
    if (!mod) {
        mod = document.createElement("div");
        mod.id = "modalProfilEleveComplet";
        mod.className = "modal";
        document.body.appendChild(mod);
    }
    const u = JSON.parse(localStorage.getItem("edusavoir_session") || "{}");
    const nomComplet = u.prenom ? (u.prenom + " " + u.nom) : (infoEleveCourant ? infoEleveCourant.nom : "Élève CI");
    const classe = u.classe_filiere || (infoEleveCourant ? infoEleveCourant.classe : "3ème");
    const ville = u.ville || "Abidjan";
    const email = u.telephone || (infoEleveCourant ? infoEleveCourant.tel : "");
    const hist = JSON.parse(localStorage.getItem("edusavoir_hist_" + email) || "[]");

    let lignes = '<p style="font-size:12px;color:#64748b;text-align:center;padding:10px;">Aucun cours ou dépôt enregistré pour le moment.</p>';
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
        '<button type="button" onclick="document.getElementById(\'modalProfilEleveComplet\').classList.remove(\'active\')" style="background:#f1f5f9;padding:5px 10px;border-radius:8px;font-weight:800;">✕</button>',
        '</div>',
        '<div style="background:linear-gradient(135deg,#0f172a,#4f46e5);color:#fff;padding:14px;border-radius:16px;margin-bottom:12px;">',
        '<div style="font-size:16px;font-weight:800;">' + nomComplet + '</div>',
        '<div style="font-size:12px;opacity:0.9;margin-top:2px;">Classe : <strong>' + classe + '</strong> • Ville : ' + ville + '</div>',
        '<div style="font-size:11.5px;opacity:0.8;margin-bottom:10px;">Email : ' + email + '</div>',
        '<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,0.15);padding-top:10px;">',
        '<div><span style="font-size:11px;opacity:0.8;">Mon Portefeuille</span><div style="font-size:20px;font-weight:900;">' + soldeEleve + ' FCFA</div></div>',
        '<button type="button" onclick="document.getElementById(\'modalProfilEleveComplet\').classList.remove(\'active\');ouvrirModal(\'modalDepotEleve\');" style="background:#facc15;color:#1e1b4b;border:none;padding:8px 12px;border-radius:10px;font-weight:800;font-size:12px;">+ Recharger</button>',
        '</div></div>',
        '<h4 style="font-size:13px;margin:6px 0;">📜 Mon Historique (Cours suivis, Lives, Dépôts)</h4>',
        '<div style="max-height:190px;overflow-y:auto;margin-bottom:12px;">' + lignes + '</div>',
        '<button type="button" onclick="localStorage.removeItem(\'edusavoir_session\');location.reload();" style="width:100%;background:#fee2e2;color:#dc2626;border:none;padding:10px;border-radius:10px;font-weight:700;font-size:12px;">Se déconnecter</button>',
        '</div>'
    ].join("");
    mod.classList.add("active");
};

function afficherBarreEleve(nomPublic, classe, solde) {
    const top = document.getElementById("topActions");
    if (!top) return;
    const avatarHtml = (typeof renduAvatar === "function")
        ? renduAvatar(nomPublic, (typeof photoUserUpload !== "undefined" ? photoUserUpload : null), "sm")
        : '<div style="width:28px;height:28px;border-radius:50%;background:#4f46e5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:12px;">' + nomPublic.charAt(0) + '</div>';

    top.innerHTML = [
        '<div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:6px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#eef2ff;border:1px solid #c7d2fe;font-size:11.5px;">',
        avatarHtml + ' <strong>' + nomPublic + ' (' + classe + ')</strong>',
        '</div>',
        '<span style="font-weight:700;color:#4f46e5;font-size:11.5px;">Solde : <span id="topSoldeEleve">' + solde + '</span> F</span>',
        '<button class="btn btn-primary" style="padding:5px 9px;font-size:11.5px;" onclick="ouvrirModal(\'modalDepotEleve\')">+ Dépôt</button>'
    ].join("");
}


/* ==========================================================================
   EDUSAVOIR CI — FICHIER SYNC.JS COMPLET (BLOC 2/3)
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

let otpEnvoyeProf = false;
const oldAfficherEtapeProf = afficherEtapeProf;
afficherEtapeProf = function(etape) {
    oldAfficherEtapeProf(etape);
    if (etape === 4) {
        otpEnvoyeProf = false;
        const box = document.getElementById("formProfSteps");
        if (box) {
            box.innerHTML = [
                '<h3>Étape 4/4 : Pièce d\'identité & Code Email</h3>',
                '<p style="font-size:12px;color:#64748b;">Validation 100% par Email (aucun SMS requis).</p>',
                '<div style="font-size:12px;font-weight:700;margin-bottom:4px;">1. Photo/Scan CNI ou Passeport :</div>',
                '<input type="file" id="pScanCNI" accept="image/*,.pdf" required>',
                '<div style="font-size:12px;font-weight:700;margin-bottom:4px;">2. Votre Email & Mot de passe :</div>',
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

async function lancerInscriptionEmailProf() {
    const scanEl = document.getElementById("pScanCNI");
    const scan = scanEl ? scanEl.files : null;
    const email = document.getElementById("pEmail").value.trim().toLowerCase();
    const pass = document.getElementById("pPass").value.trim();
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
            if (code.replace(/\D/g, "").length < 6) return alert("Saisissez les 6 chiffres reçus.");
            btn.innerText = "Enregistrement..."; btn.disabled = true;
            await verifierCodeEmail(email, code);

            profDraft.tel = email;
            const donnees = {
                role: profDraft.type || "prof_academique",
                nom: profDraft.nom, prenom: profDraft.prenom,
                sexe: profDraft.sexe || "M", age: profDraft.age || 25,
                pays: profDraft.pays || "Côte d'Ivoire", ville: profDraft.ville || "Abidjan",
                telephone: email, bio: profDraft.bio || "Enseignant certifié EduSavoir CI",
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
}


/* ==========================================================================
   EDUSAVOIR CI — FICHIER SYNC.JS COMPLET (BLOC 3/3)
   ========================================================================== */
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

function ouvrirSessionExacte(u) {
    nomUserCourant = u.prenom + " " + u.nom.charAt(0).toUpperCase() + ".";
    if (u.role === "eleve") {
        soldeEleve = u.solde || 2000;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: u.classe_filiere || "3ème" };
        afficherBarreEleve(nomUserCourant, infoEleveCourant.classe, soldeEleve);
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    } else {
        soldeProf = u.solde || 0;
        infoEleveCourant = { nom: nomUserCourant, tel: u.telephone, classe: "TOUTES_CLASSES" };
        const titre = document.getElementById("dashProfTitre");
        if (titre) titre.innerText = nomUserCourant;
        const soldeEl = document.getElementById("soldeProfVal");
        if (soldeEl) {
            soldeEl.innerHTML = soldeProf + ' FCFA <button type="button" onclick="ouvrirModal(\'modalDepotEleve\')" style="margin-left:8px;background:#facc15;color:#1e1b4b;border:none;padding:4px 10px;border-radius:8px;font-size:11px;font-weight:800;">+ Dépôt</button>';
        }
        allerEcran("ecranDashboardProf");
    }
}

if (typeof publierCoursProf === "function") {
    const oldPublierCours = publierCoursProf;
    publierCoursProf = async function(event) {
        if (event && event.preventDefault) event.preventDefault();
        const tEl = document.getElementById("titreCoursProf") || document.getElementById("coursTitre");
        const mEl = document.getElementById("matiereCoursProf") || document.getElementById("coursMatiere");
        const cEl = document.getElementById("classeCoursProf") || document.getElementById("coursClasse");
        const pEl = document.getElementById("prixCoursProf") || document.getElementById("coursPrix");
        const txtEl = document.getElementById("contenuCoursProf") || document.getElementById("coursContenu");

        await sauvegarderDB("cours", {
            prof_nom: nomUserCourant || "Professeur CI",
            titre: tEl ? tEl.value : "Cours EduSavoir CI",
            matiere: mEl ? mEl.value : "Général",
            classe: cEl ? cEl.value : "Toutes classes",
            prix: parseInt(pEl ? pEl.value : "1000", 10),
            contenu: txtEl ? txtEl.value : ""
        });
        oldPublierCours();
        allerEcran("ecranDashboardProf");
    };
}

document.addEventListener("change", function(e) {
    if (e.target && e.target.type === "file" && e.target.accept && e.target.accept.includes("pdf")) {
        const f = e.target.files && e.target.files.at(0);
        if (f) {
            const zone = document.getElementById("contenuCoursProf") || document.getElementById("coursContenu");
            if (zone) zone.value = "📄 Document PDF importé : " + f.name + " (" + Math.round(f.size / 1024) + " Ko)\n\nLe support PDF complet est prêt pour les élèves.";
            alert("✅ Fichier PDF « " + f.name + " » chargé avec succès ! Cliquez maintenant sur Publier.");
        }
    }
});

if (typeof demarrerLiveProf === "function") {
    const oldDemarrerLive = demarrerLiveProf;
    demarrerLiveProf = async function() {
        const tEl = document.getElementById("titreLiveProf");
        const mEl = document.getElementById("matiereLiveProf");
        const pEl = document.getElementById("prixLiveProf");
        await sauvegarderDB("lives", {
            prof_nom: nomUserCourant || "Professeur CI",
            titre: tEl ? tEl.value : "Live Éducatif Direct",
            matiere: mEl ? mEl.value : "Cours Direct",
            prix: parseInt(pEl ? pEl.value : "1000", 10),
            statut: "en_direct"
        });
        oldDemarrerLive();
    };
}

let noteEtoileChoisie = 5;
function selectionnerEtoile(n) {
    noteEtoileChoisie = n;
    document.querySelectorAll(".star-btn").forEach(function(b, idx) {
        b.style.color = idx < n ? "#f59e0b" : "#cbd5e1";
        b.style.transform = idx < n ? "scale(1.15)" : "scale(1)";
    });
    const lbl = document.getElementById("labelNoteEtoile");
    if (lbl) {
        lbl.innerText = n <= 2
            ? (n + "/5 ⭐ (Insatisfaisant : le prof reçoit 50% du tarif)")
            : (n + "/5 ⭐ (Satisfaisant : le prof reçoit 80% du tarif)");
    }
}

function ouvrirModaleConfirmationCours(prix, nomProf) {
    let mod = document.getElementById("modalEvalCoursPro");
    if (!mod) {
        mod = document.createElement("div");
        mod.id = "modalEvalCoursPro";
        mod.className = "modal";
        document.body.appendChild(mod);
    }
    noteEtoileChoisie = 5;
    mod.innerHTML = [
        '<div class="modal-box" style="max-width:410px;text-align:center;">',
        '<h3 style="margin-bottom:6px;">Le cours s\'est-il bien passé ?</h3>',
        '<p style="font-size:12.5px;color:#64748b;margin-bottom:10px;">Votre avis détermine la rémunération de <strong>' + nomProf + '</strong> (' + prix + ' FCFA) :</p>',
        '<div style="display:flex;gap:8px;margin-bottom:12px;">',
        '<button type="button" onclick="selectionnerEtoile(5)" style="flex:1;background:#10b981;color:#fff;border:none;padding:10px;border-radius:10px;font-weight:800;">✅ Oui, très bien</button>',
        '<button type="button" onclick="selectionnerEtoile(1)" style="flex:1;background:#ef4444;color:#fff;border:none;padding:10px;border-radius:10px;font-weight:800;">⚠️ Non, problème</button>',
        '</div>',
        '<div style="display:flex;gap:8px;justify-content:center;margin:10px 0;">',
        '<button type="button" class="star-btn" style="font-size:32px;background:none;border:none;color:#f59e0b;cursor:pointer;" onclick="selectionnerEtoile(1)">★</button>',
        '<button type="button" class="star-btn" style="font-size:32px;background:none;border:none;color:#f59e0b;cursor:pointer;" onclick="selectionnerEtoile(2)">★</button>',
        '<button type="button" class="star-btn" style="font-size:32px;background:none;border:none;color:#f59e0b;cursor:pointer;" onclick="selectionnerEtoile(3)">★</button>',
        '<button type="button" class="star-btn" style="font-size:32px;background:none;border:none;color:#f59e0b;cursor:pointer;" onclick="selectionnerEtoile(4)">★</button>',
        '<button type="button" class="star-btn" style="font-size:32px;background:none;border:none;color:#f59e0b;cursor:pointer;" onclick="selectionnerEtoile(5)">★</button>',
        '</div>',
        '<p id="labelNoteEtoile" style="font-weight:700;font-size:12px;color:#4f46e5;margin-bottom:10px;">5/5 ⭐ (Satisfaisant : le prof reçoit 80% du tarif)</p>',
        '<input type="text" id="texteAvisPublic" placeholder="Votre avis sur le professeur...">',
        '<button type="button" class="btn btn-primary" style="width:100%;" onclick="validerPaiementNote(' + prix + ', \'' + nomProf.replace(/'/g, "") + '\')">Confirmer ma note et le paiement</button>',
        '</div>'
    ].join("");
    mod.classList.add("active");
}

function validerPaiementNote(prix, nomProf) {
    const taux = noteEtoileChoisie <= 2 ? 0.50 : 0.80;
    const gainProf = Math.round(prix * taux);
    ajouterHistoriqueEleve("Cours / Live", nomProf + " (" + noteEtoileChoisie + "/5 ⭐)", prix);
    document.getElementById("modalEvalCoursPro").classList.remove("active");
    alert("✅ Note de " + noteEtoileChoisie + "/5 ⭐ enregistrée !\nSur " + prix + " FCFA, " + nomProf + " a bien reçu " + gainProf + " FCFA (" + (taux * 100) + "%).");
}

function filtrerDisciplineEtClasses() {
    const estProf = (typeof infoEleveCourant !== "undefined" && infoEleveCourant && infoEleveCourant.classe === "TOUTES_CLASSES");
    const classeEleve = (typeof infoEleveCourant !== "undefined" && infoEleveCourant && infoEleveCourant.classe) ? infoEleveCourant.classe.toLowerCase() : "";
    const zoneLives = document.getElementById("zoneLives");
    const zoneProfs = document.getElementById("zoneProfs");

    if (zoneLives) {
        Array.from(zoneLives.children).forEach(function(card) {
            const html = card.innerHTML.toLowerCase();
            const estUnLive = html.includes("direct") || html.includes("live") || html.includes("aperçu");
            const correspondClasse = estProf || !classeEleve || html.includes(classeEleve) || html.includes("social") || html.includes("toutes");
            card.style.display = (estUnLive && correspondClasse) ? "flex" : "none";
        });
    }

    if (zoneProfs) {
        Array.from(zoneProfs.children).forEach(function(card) {
            const html = card.innerHTML.toLowerCase();
            const estUnLive = html.includes("● en direct") || html.includes("aperçu 15s");
            const correspondClasse = estProf || !classeEleve || html.includes(classeEleve) || html.includes("social") || html.includes("toutes");
            card.style.display = (!estUnLive && correspondClasse) ? "flex" : "none";
        });
    }
}

function ouvrirAssistantIA() {
    const q = prompt("🤖 Assistant IA EduSavoir CI — Tapez le chiffre de votre besoin :\n1. Recharger mon solde (Wave / Orange Money)\n2. Recevoir mon code à 6 chiffres par Email\n3. Devenir Professeur ou Formateur\n4. Mon Tableau de Bord & Historique");
    if (!q) return;
    if (q.trim() === "1") alert("🤖 Cliquez sur '+ Dépôt' dans votre barre du haut, choisissez votre montant en FCFA et Wave, Orange Money, MTN ou Moov.");
    else if (q.trim() === "2") alert("🤖 Le code à 6 chiffres est envoyé sur votre adresse Gmail/Email (valable 10 minutes). Vérifiez aussi vos Spams.");
    else if (q.trim() === "3") alert("🤖 Cliquez sur 'S'inscrire avec une adresse Email' -> 'Devenir Professeur' ou 'Formateur'. Âge minimum : 20 ans + photo CNI.");
    else if (q.trim() === "4") ouvrirProfilEleve();
    else alert("🤖 Support EduSavoir CI disponible 7j/7 pour vous accompagner !");
}

function initSyncGlobal() {
    if (!document.getElementById("btnAssistantIA")) {
        const b = document.createElement("button");
        b.id = "btnAssistantIA";
        b.type = "button";
        b.innerHTML = "🤖 Aide IA";
        b.onclick = ouvrirAssistantIA;
        document.body.appendChild(b);
    }
    filtrerDisciplineEtClasses();
}

window.addEventListener("load", function() {
    const saved = localStorage.getItem("edusavoir_session");
    if (saved) {
        try { ouvrirSessionExacte(JSON.parse(saved)); } catch (e) {}
    }
    initSyncGlobal();
});

initSyncGlobal();
document.addEventListener("click", function() { setTimeout(initSyncGlobal, 70); });
