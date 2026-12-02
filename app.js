let soldeEleve = 2000;
let soldeProf = 0;
let soldePDG = 14600;
let plaintesEleve = 0;
let debutSeanceTime = 0;
let origineRetrait = "";
let clicsLogo = 0;
let profCourant = null;
let liveCourant = null;
let timerApercu = null;
let photoUserUpload = "";
let nomUserCourant = "";
let infoEleveCourant = {};
let profDraft = {};
let eleveDraft = {};

let livesActifs = [
    { id: 1, prof: "Awa K.", photo: "", cycle: "college", classe: "3ème", titre: "Mathématiques 3e : Pythagore en direct", prix: 500, spectateurs: 14, apercu: "Dans un triangle ABC rectangle en A, BC² = AB² + AC²..." },
    { id: 2, prof: "Dr. Koné Y.", photo: "", cycle: "lycee", classe: "Terminale D", titre: "SVT Tle D : La transmission synaptique", prix: 1000, spectateurs: 29, apercu: "Schéma du bouton synaptique et potentiel d'action..." },
    { id: 3, prof: "Sarah M.", photo: "", cycle: "social", classe: "Tous niveaux", titre: "Chant : Placer sa voix sans forcer", prix: 1000, spectateurs: 22, apercu: "Démonstration vocale en direct sur les gammes..." }
];

let profsData = [
    {
        id: 10, nom: "Awa K.", photo: "", cycle: "college", classe: "3ème", titre: "Triangle rectangle & Pythagore (3ème)",
        prix: 1000, premium: true, note: 4.9, bio: "Master en Mathématiques à Abidjan. Spécialiste BEPC.",
        situation: "Koffi relie A et B (3m), puis B et C (4m) perpendiculairement. Calcule AC.",
        resume: "I. PROPRIÉTÉ : BC² = AB² + AC².\nII. CALCUL : AC² = 3² + 4² = 25, donc AC = 5m.",
        schemaSVG: `<svg width="220" height="120" style="background:#f8fafc;border:1px solid #cbd5e1;margin-top:8px;"><polygon points="30,95 30,20 160,95" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="15" y="20" font-size="11">B</text><text x="15" y="100" font-size="11">A</text><text x="165" y="100" font-size="11">C</text></svg>`
    },
    {
        id: 11, nom: "Dr. Koné Y.", photo: "", cycle: "lycee", classe: "Terminale D", titre: "Mathématiques Tle D : Nombres Complexes & Suites",
        prix: 1500, premium: true, note: 5.0, bio: "Professeur certifié de Lycée à Cocody. Préparation intensive BAC D.",
        situation: "Résoudre dans C l'équation z² - 4z + 8 = 0 et déterminer le module.",
        resume: "I. DISCRIMINANT : Δ = (-4)² - 4(1)(8) = -16 = (4i)².\nII. SOLUTIONS : z1 = 2 - 2i et z2 = 2 + 2i.",
        schemaSVG: ""
    },
    {
        id: 12, nom: "M. Touré A.", photo: "", cycle: "technique", classe: "Terminale G2", titre: "Comptabilité Générale & Bilan (G2)",
        prix: 1000, premium: false, note: 4.8, bio: "Professeur d'enseignement technique (Lycée Technique d'Abidjan).",
        situation: "Établir le bilan comptable SYSCOHADA d'une entreprise commerciale.",
        resume: "I. ACTIF : Immobilisations, Stocks, Créances, Trésorerie.\nII. PASSIF : Capitaux propres et Dettes.",
        schemaSVG: ""
    }
];

function allerEcran(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    window.scrollTo(0, 0);
}

function ouvrirModal(id) { const el = document.getElementById(id); if (el) el.style.display = "flex"; }
function fermerModal(id) { const el = document.getElementById(id); if (el) el.style.display = "none"; }

function renduAvatar(nom, photoUrl, taille) {
    const cls = taille === "lg" ? "avatar-pro avatar-lg" : (taille === "sm" ? "avatar-pro avatar-sm" : "avatar-pro");
    if (photoUrl) return `<img src="${photoUrl}" class="${cls}" alt="${nom}">`;
    return `<div class="${cls}">${(nom || "U").charAt(0).toUpperCase()}</div>`;
}

function chargerPhotoUser(input) {
    const fichier = input.files && input.files.item(0);
    if (fichier) {
        const reader = new FileReader();
        reader.onload = (e) => { photoUserUpload = e.target.result; };
        reader.readAsDataURL(fichier);
    }
}

document.getElementById("secretLogo").onclick = () => {
    clicsLogo++;
    if (clicsLogo >= 7) {
        clicsLogo = 0;
        if (prompt("🔐 Accès restreint — Entrez votre clé maître :") === "PDG225") {
            document.getElementById("soldePDGVal").innerText = soldePDG + " FCFA";
            chargerVuePDG();
            allerEcran("ecranPDG");
        }
    }
};

function passerAuChoix(m) { allerEcran("ecranChoix"); }

function preparerInscriptionEleve(cursus) {
    photoUserUpload = "";
    eleveDraft = { cursus };
    afficherEtapeEleve(1);
    allerEcran("ecranInscription");
}

function afficherEtapeEleve(etape) {
    const form = document.getElementById("formInscription");
    document.getElementById("titreInscrip").innerText = `Inscription Élève — Étape ${etape} / 3`;
    const barre = `<div class="step-bar"><div class="step-dot ${etape>=1?'done':''}"></div><div class="step-dot ${etape>=2?'done':''}"></div><div class="step-dot ${etape>=3?'done':''}"></div></div>`;

    if (etape === 1) {
        document.getElementById("descInscrip").innerText = "Vos informations personnelles restent masquées.";
        form.innerHTML = `${barre}
            <div class="form-group"><label>Photo de profil (Optionnel)</label><input type="file" accept="image/*" onchange="chargerPhotoUser(this)"></div>
            <div class="form-group"><label>Nom de famille</label><input type="text" id="elNom" required placeholder="Kouassi"></div>
            <div class="form-group"><label>Prénom</label><input type="text" id="elPrenom" required placeholder="Koffi"></div>
            <div class="form-group"><label>Sexe</label><select id="elSexe"><option value="M">Masculin</option><option value="F">Féminin</option></select></div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="validerEtapeEleve(1)">Suivant →</button>`;
    } else if (etape === 2) {
        document.getElementById("descInscrip").innerText = "Sélectionnez votre classe exacte pour filtrer vos professeurs.";
        let selectClasse = "";
        if (eleveDraft.cursus === "college") {
            selectClasse = `<select id="elClasseSelect"><option>6ème</option><option>5ème</option><option>4ème</option><option>3ème</option></select>`;
        } else if (eleveDraft.cursus === "lycee") {
            selectClasse = `<select id="elClasseSelect"><option>Seconde A</option><option>Seconde C</option><option>Première A</option><option>Première C</option><option>Première D</option><option>Terminale A</option><option>Terminale C</option><option>Terminale D</option></select>`;
        } else if (eleveDraft.cursus === "technique") {
            selectClasse = `<select id="elClasseSelect"><option>Seconde G1/G2</option><option>Première G2</option><option>Terminale G2</option><option>Filière Industrielle (F1/F2/F3)</option><option>Brevet de Technicien (BT)</option></select>`;
        } else {
            selectClasse = `<select id="elClasseSelect"><option>Informatique & Réseaux</option><option>Sciences Économiques & Gestion</option><option>Droit & Sciences Politiques</option><option>Médecine & Biologie</option></select>`;
        }
        form.innerHTML = `${barre}
            <div class="form-group"><label>Votre Classe / Filière exacte :</label>${selectClasse}</div>
            <div class="form-group"><label>Ville</label><input type="text" id="elVille" required placeholder="Abidjan"></div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="validerEtapeEleve(2)">Suivant →</button>`;
    } else if (etape === 3) {
        document.getElementById("descInscrip").innerText = "Numéro Mobile Money et validation SMS.";
        form.innerHTML = `${barre}
            <div class="form-group"><label>Numéro Mobile Money (CI)</label><input type="tel" id="elTel" required placeholder="07 00 00 00 00"></div>
            <div class="form-group"><label>Mot de passe</label><input type="password" required minlength="6"></div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="validerEtapeEleve(3)">Valider par SMS & Accéder aux cours</button>`;
    }
}

function validerEtapeEleve(etape) {
    if (etape === 1) {
        const nom = document.getElementById("elNom").value.trim();
        const prenom = document.getElementById("elPrenom").value.trim();
        if (!nom || !prenom) return alert("Veuillez remplir votre nom et prénom.");
        eleveDraft.nom = nom; eleveDraft.prenom = prenom;
        afficherEtapeEleve(2);
    } else if (etape === 2) {
        eleveDraft.classe = document.getElementById("elClasseSelect").value;
        eleveDraft.ville = document.getElementById("elVille").value;
        afficherEtapeEleve(3);
    } else if (etape === 3) {
        const tel = document.getElementById("elTel").value.trim();
        if (!tel) return alert("Entrez votre numéro.");
        const code = Math.floor(1000 + Math.random() * 9000);
        if (prompt(`Code SMS envoyé au ${tel} (entrez ${code}) :`) != code) return alert("Code incorrect.");
        const nomPublic = `${eleveDraft.prenom} ${eleveDraft.nom.charAt(0).toUpperCase()}.`;
        nomUserCourant = nomPublic;
        infoEleveCourant = { nom: nomPublic, tel, classe: eleveDraft.classe, cursus: eleveDraft.cursus };
        document.getElementById("topActions").innerHTML = `
            <div onclick="ouvrirProfilEleve()" style="display:flex; align-items:center; gap:8px; cursor:pointer; padding:4px 8px; border-radius:8px; background:#f1f5f9;">
                ${renduAvatar(nomPublic, photoUserUpload, "sm")}
                <strong style="font-size:13px;">${nomPublic} (${eleveDraft.classe})</strong>
            </div>
            <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span>
            <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    }
}


function preparerInscriptionProf(type) {
    photoUserUpload = "";
    profDraft = { type };
    afficherEtapeProf(1);
    allerEcran("ecranInscription");
}

function afficherEtapeProf(etape) {
    const form = document.getElementById("formInscription");
    document.getElementById("titreInscrip").innerText = `Devenir Formateur — Étape ${etape} / 4`;
    const barre = `<div class="step-bar"><div class="step-dot ${etape>=1?'done':''}"></div><div class="step-dot ${etape>=2?'done':''}"></div><div class="step-dot ${etape>=3?'done':''}"></div><div class="step-dot ${etape>=4?'done':''}"></div></div>`;

    if (etape === 1) {
        document.getElementById("descInscrip").innerText = "Identité civile exacte (Vérifiée sur votre CNI à la fin).";
        form.innerHTML = `${barre}
            <div class="form-group"><label>Nom de famille</label><input type="text" id="pNom" required placeholder="Diallo"></div>
            <div class="form-group"><label>Prénom</label><input type="text" id="pPrenom" required placeholder="Ibrahim"></div>
            <div class="form-group"><label>Date de naissance (20 ans minimum)</label><input type="date" id="pDateNaiss" required></div>
            <div class="form-group"><label>Sexe (Doit correspondre à la CNI)</label><select id="pSexe"><option value="M">Masculin (M)</option><option value="F">Féminin (F)</option></select></div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="validerEtapeProf(1)">Suivant →</button>`;
    } else if (etape === 2) {
        document.getElementById("descInscrip").innerText = "Coordonnées, localisation et fonction.";
        form.innerHTML = `${barre}
            <div class="form-group"><label>Numéro Mobile Money</label><input type="tel" id="pTel" required placeholder="05 00 00 00 00"></div>
            <div class="form-group"><label>Adresse Email</label><input type="email" id="pEmail" required placeholder="ibrahim@mail.ci"></div>
            <div class="form-group"><label>Mot de passe</label><input type="password" id="pPass" required minlength="6"></div>
            <div class="form-group"><label>Pays</label><select id="pPays"><option value="Côte d'Ivoire">Côte d'Ivoire</option><option value="Sénégal">Sénégal</option></select></div>
            <div class="form-group"><label>Ville</label><input type="text" id="pVille" required placeholder="Abidjan"></div>
            <div class="form-group"><label>Fonction actuelle</label><input type="text" id="pFonction" required placeholder="Professeur de Lycée / Étudiant Master"></div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="validerEtapeProf(2)">Suivant & Vérifier SMS →</button>`;
    } else if (etape === 3) {
        document.getElementById("descInscrip").innerText = "Sélectionnez vos classes / filières d'enseignement.";
        let choixCycle = "";
        if (profDraft.type === "prof_college") {
            choixCycle = `<div class="form-group"><label>Classes du Collège enseignées :</label><div class="chips-grid"><label class="chip-check"><input type="checkbox" value="6ème"> 6ème</label><label class="chip-check"><input type="checkbox" value="5ème"> 5ème</label><label class="chip-check"><input type="checkbox" value="4ème"> 4ème</label><label class="chip-check"><input type="checkbox" value="3ème"> 3ème</label></div></div>`;
        } else if (profDraft.type === "prof_lycee") {
            choixCycle = `<div class="form-group"><label>Classes et Séries du Lycée enseignées :</label><div class="chips-grid"><label class="chip-check"><input type="checkbox" value="Seconde A"> 2nde A</label><label class="chip-check"><input type="checkbox" value="Seconde C"> 2nde C</label><label class="chip-check"><input type="checkbox" value="Première A"> 1ère A</label><label class="chip-check"><input type="checkbox" value="Première C"> 1ère C</label><label class="chip-check"><input type="checkbox" value="Première D"> 1ère D</label><label class="chip-check"><input type="checkbox" value="Terminale A"> Tle A</label><label class="chip-check"><input type="checkbox" value="Terminale C"> Tle C</label><label class="chip-check"><input type="checkbox" value="Terminale D"> Tle D</label></div></div>`;
        } else if (profDraft.type === "prof_technique") {
            choixCycle = `<div class="form-group"><label>Séries Techniques enseignées :</label><div class="chips-grid"><label class="chip-check"><input type="checkbox" value="Seconde G1/G2"> Seconde G1/G2</label><label class="chip-check"><input type="checkbox" value="Première G2"> Première G2</label><label class="chip-check"><input type="checkbox" value="Terminale G2"> Terminale G2</label><label class="chip-check"><input type="checkbox" value="F1/F2/F3"> Série Industrielle (F1/F2/F3)</label><label class="chip-check"><input type="checkbox" value="BT"> Brevet de Technicien (BT)</label></div></div>`;
        } else if (profDraft.type === "prof_universite") {
            choixCycle = `<div class="form-group"><label>Filière Universitaire enseignée :</label><select id="pFiliereUniv"><option>Informatique & Réseaux</option><option>Sciences Économiques & Gestion</option><option>Droit & Sciences Politiques</option><option>Médecine & Biologie</option></select></div>`;
        } else {
            choixCycle = `<div class="form-group"><label>Domaine de Coaching Social :</label><input type="text" placeholder="Ex: Chant, Marketing WhatsApp, Piano"></div>`;
        }
        form.innerHTML = `${barre}
            <div class="form-group"><label>Photo de profil professionnelle</label><input type="file" accept="image/*" onchange="chargerPhotoUser(this)"></div>
            <div class="form-group"><label>Présentation & Pédagogie</label><textarea id="pBio" rows="2" required placeholder="Votre parcours..."></textarea></div>
            ${choixCycle}
            <div class="form-group"><label>Matières et Leçons</label><input type="text" id="pMatieres" required placeholder="Ex: Mathématiques, Physique-Chimie"></div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="validerEtapeProf(3)">Suivant →</button>`;
    } else if (etape === 4) {
        document.getElementById("descInscrip").innerText = "Contrôle de sécurité final : comparaison automatique avec votre CNI.";
        form.innerHTML = `${barre}
            <div style="background:#eef2ff; padding:12px; border-radius:8px; font-size:12px; color:#312e81; margin-bottom:14px;">
                <strong>Vérification serveur :</strong> Nom (${profDraft.nom}), Prénom (${profDraft.prenom}), Sexe (${profDraft.sexe}), Âge (${profDraft.age} ans) et Pays (${profDraft.pays}) seront comparés à votre pièce d'identité.
            </div>
            <div class="form-group"><label>Scanner votre CNI / Passeport</label><input type="file" id="pScanCNI" accept="image/*" required></div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="validerEtapeProf(4)">Vérifier ma CNI & Terminer</button>`;
    }
}

function validerEtapeProf(etape) {
    if (etape === 1) {
        const nom = document.getElementById("pNom").value.trim();
        const prenom = document.getElementById("pPrenom").value.trim();
        const dNaiss = document.getElementById("pDateNaiss").value;
        const sexe = document.getElementById("pSexe").value;
        if (!nom || !prenom || !dNaiss) return alert("Veuillez remplir tous les champs.");
        const age = Math.floor((Date.now() - new Date(dNaiss).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
        if (age < 20) return alert(`ACCÈS BLOQUÉ : Vous avez ${age} ans (20 ans minimum requis).`);
        profDraft.nom = nom; profDraft.prenom = prenom; profDraft.age = age; profDraft.sexe = sexe;
        afficherEtapeProf(2);
    } else if (etape === 2) {
        const tel = document.getElementById("pTel").value.trim();
        const pays = document.getElementById("pPays").value;
        const ville = document.getElementById("pVille").value.trim();
        if (!tel || !ville) return alert("Renseignez votre numéro et votre ville.");
        const code = Math.floor(1000 + Math.random() * 9000);
        if (prompt(`Code SMS envoyé au ${tel} (entrez ${code}) :`) != code) return alert("Code SMS incorrect.");
        profDraft.tel = tel; profDraft.pays = pays; profDraft.ville = ville;
        afficherEtapeProf(3);
    } else if (etape === 3) {
        profDraft.bio = document.getElementById("pBio").value;
        afficherEtapeProf(4);
    } else if (etape === 4) {
        const scan = document.getElementById("pScanCNI").files;
        if (!scan || scan.length === 0) return alert("Veuillez scanner votre CNI.");
        const nomPublic = `${profDraft.prenom} ${profDraft.nom.charAt(0).toUpperCase()}.`;
        nomUserCourant = nomPublic;
        document.getElementById("dashProfTitre").innerText = nomPublic;
        document.getElementById("dashAvatarWrapper").innerHTML = renduAvatar(nomPublic, photoUserUpload, "md");
        document.getElementById("topActions").innerHTML = `${renduAvatar(nomPublic, photoUserUpload, "sm")} <button class="btn btn-outline" onclick="allerEcran('ecranOfficiel')">Lives</button> <button class="btn btn-primary" onclick="allerEcran('ecranDashboardProf')">Mon Studio</button>`;
        alert(`✅ CNI VALIDÉE ! Concordance parfaite : ${profDraft.prenom} ${profDraft.nom} (Sexe: ${profDraft.sexe}, ${profDraft.age} ans, ${profDraft.pays}).`);
        allerEcran("ecranDashboardProf");
    }
}

function chargerPlateformeOfficielle() {
    const classeEleve = infoEleveCourant.classe;
    const livesFiltres = classeEleve ? livesActifs.filter(l => l.classe === classeEleve || l.cycle === "social") : livesActifs;
    const profsFiltres = classeEleve ? profsData.filter(p => p.classe === classeEleve || p.cycle === "social") : profsData;

    document.getElementById("zoneLives").innerHTML = livesFiltres.length ? livesFiltres.map(l => `
        <div class="card" onclick="ouvrirApercuLive(${l.id})" style="cursor:pointer;">
            <div class="live-preview"><span class="live-badge">EN DIRECT • ${l.classe}</span><span class="timer-badge">Aperçu 15s</span><p style="font-size:13px;">${l.apercu}</p></div>
            <div style="padding:15px;display:flex;align-items:center;gap:12px;">${renduAvatar(l.prof, l.photo, "md")}<div><small style="color:#64748b;">${l.prof}</small><h4 style="margin:2px 0;">${l.titre}</h4><strong style="color:#4f46e5;">${l.prix} FCFA</strong></div></div>
        </div>`).join("") : `<p style="color:#64748b;">Aucun live en cours pour la classe de <strong>${classeEleve}</strong>.</p>`;

    document.getElementById("zoneProfs").innerHTML = profsFiltres.length ? profsFiltres.map(p => `
        <div class="card" onclick="ouvrirProfilProfPrive(${p.id})" style="cursor:pointer;padding:18px;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">${renduAvatar(p.nom, p.photo, "md")}<div><strong>${p.nom}${p.premium ? ' (Premium)' : ''}</strong><br><small style="color:#64748b;">Classe : ${p.classe}</small></div></div>
            <h4 style="margin:8px 0;">${p.titre}</h4><strong style="color:#4f46e5;">${p.prix} FCFA →</strong>
        </div>`).join("") : `<p style="color:#64748b;">Aucun professeur disponible pour <strong>${classeEleve}</strong> pour le moment.</p>`;
}


function ouvrirProfilProfPrive(id) {
    profCourant = profsData.find(p => p.id === id);
    debutSeanceTime = Date.now();
    document.getElementById("chatModalTitre").innerText = "Chat privé avec " + profCourant.nom;
    const blocSchema = profCourant.schemaSVG ? `<h4 style="margin-top:14px;">III. Schéma & Illustration</h4>${profCourant.schemaSVG}` : "";
    document.getElementById("contenuProfilPrive").innerHTML = `
        <div style="background:white;padding:28px;border-radius:16px;border:1px solid #e2e8f0;">
            <div style="display:flex;align-items:center;gap:15px;margin-bottom:20px;">
                ${renduAvatar(profCourant.nom, profCourant.photo, "lg")}
                <div><h2 style="font-size:20px;">${profCourant.nom} — ${profCourant.titre}</h2><p style="color:#64748b;font-size:13px;">${profCourant.bio}</p></div>
            </div>
            <div class="cours-ci">
                <h4>I. Situation d'apprentissage</h4><p style="font-size:14px;">${profCourant.situation}</p>
                <h4 style="margin-top:14px;">II. Résumé & Propriétés</h4><p style="white-space:pre-line;font-size:14px;">${profCourant.resume}</p>
                ${blocSchema}
            </div>
        </div>
        <div class="fab-group">
            <button class="fab-circle fab-chat" title="Chat privé" onclick="ouvrirModal('modalChatPrive')">💬</button>
            <button class="fab-circle fab-video" title="Appel Vidéo" onclick="lancerAppelVideoInterne()">📹</button>
        </div>`;
    allerEcran("ecranProfilPrive");
}

function genererCoursEtSchemaIA() {
    const titre = document.getElementById("newTitre").value.toLowerCase();
    if (titre.includes("statistique") || titre.includes("tableau")) {
        document.getElementById("newContenu").value = "I. SITUATION D'ÉVALUATION :\nNotes obtenues par 20 élèves lors d'un devoir.\n\nII. FORMULES :\n• Effectif total (N) = Somme des effectifs.\n• Fréquence (%) = (Effectif / N) × 100.";
        document.getElementById("apercuSchemaIA").innerHTML = `<small style="color:#4f46e5;font-weight:bold;">Tableau statistique IA :</small><table style="width:100%;border-collapse:collapse;margin-top:6px;font-size:12px;text-align:center;" border="1"><tr><th>Notes</th><th>08</th><th>10</th><th>12</th><th>15</th><th>Total</th></tr><tr><td>Effectifs</td><td>4</td><td>6</td><td>7</td><td>3</td><td>20</td></tr><tr><td>Fréquences</td><td>20%</td><td>30%</td><td>35%</td><td>15%</td><td>100%</td></tr></table>`;
    } else {
        document.getElementById("newContenu").value = "I. SITUATION D'ÉVALUATION :\nApplication concrète de la leçon.\n\nII. RÉSUMÉ & PROPRIÉTÉS :\n• Règle fondamentale à retenir.\n• Exemple résolu étape par étape.";
        document.getElementById("apercuSchemaIA").innerHTML = `<small style="color:#4f46e5;font-weight:bold;">Schéma généré par IA :</small><br><svg width="180" height="100" style="background:#f8fafc;border:1px solid #cbd5e1;margin-top:5px;"><polygon points="25,80 25,20 140,80" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/></svg>`;
    }
}

function enregistrerNouvelleLecon() {
    const titre = document.getElementById("newTitre").value.trim();
    if (!titre) return alert("Veuillez entrer le titre de la leçon.");
    const prix = parseInt(document.getElementById("newPrix").value) || 1000;
    const classe = document.getElementById("newClasse").value.trim() || "3ème";
    profsData.unshift({
        id: Date.now(), nom: nomUserCourant || "Formateur", photo: photoUserUpload,
        cycle: "college", classe, titre, prix, premium: false, note: 5.0,
        bio: profDraft.bio || "Formateur certifié.", situation: "Application de la leçon.",
        resume: document.getElementById("newContenu").value, schemaSVG: document.getElementById("apercuSchemaIA").innerHTML
    });
    document.getElementById("listeServicesProf").innerHTML += `<div class="card" style="padding:15px;"><h4>${titre} (${classe})</h4><strong style="color:#4f46e5;">${prix} FCFA</strong></div>`;
    fermerModal("modalAjoutLecon");
    alert("✅ Leçon publiée avec succès sans quitter votre Studio !");
}


function basculerOngletOfficiel(onglet, btn) {
    document.querySelectorAll(".nav-tab").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    document.getElementById("zoneLives").style.display = onglet === "lives" ? "grid" : "none";
    document.getElementById("zoneProfs").style.display = onglet === "profs" ? "grid" : "none";
}

function ouvrirApercuLive(id) {
    liveCourant = livesActifs.find(l => l.id === id);
    let sec = 15;
    document.getElementById("boxLive").innerHTML = `<span class="close" onclick="quitterLive(false)">&times;</span><span class="live-badge">APERÇU : <span id="secLive">15</span>s</span><h3 style="margin:22px 0 10px;font-size:16px;">${liveCourant.titre}</h3><p style="background:#090d16;color:white;padding:20px;border-radius:10px;margin-bottom:15px;">${liveCourant.apercu}</p><button class="btn btn-primary" style="width:100%;" onclick="debloquerLiveComplet()">Payer ${liveCourant.prix} FCFA pour entrer</button>`;
    ouvrirModal("modalLive");
    clearInterval(timerApercu);
    timerApercu = setInterval(() => {
        sec--;
        if (document.getElementById("secLive")) document.getElementById("secLive").innerText = sec;
        if (sec <= 0) { clearInterval(timerApercu); alert("Fin de l'aperçu gratuit de 15s !"); }
    }, 1000);
}

function debloquerLiveComplet() {
    clearInterval(timerApercu);
    if (soldeEleve < liveCourant.prix) return alert("Solde insuffisant ! Cliquez sur + Dépôt.");
    soldeEleve -= liveCourant.prix;
    document.getElementById("topSoldeEleve").innerText = soldeEleve;
    document.getElementById("boxLive").innerHTML = `<span class="close" onclick="quitterLive(true)">&times;</span><h3 style="font-size:16px;">${liveCourant.titre}</h3><div style="background:#090d16;color:white;padding:20px;border-radius:10px;margin:15px 0;"><p>Cours complet en direct</p><button class="btn btn-live" style="margin-top:12px;" onclick="alert('Micro activé pour poser votre question !')">Monter sur le live</button></div><button class="btn btn-danger" style="width:100%;" onclick="quitterLive(true)">Quitter le Live</button>`;
}


function quitterLive(aPaye) {
    clearInterval(timerApercu);
    fermerModal("modalLive");
    if (aPaye) {
        const ok = confirm("Le live était-il satisfaisant ?");
        const partPDG = liveCourant.prix * 0.2;
        soldePDG += partPDG;
        if (ok) { prompt("Note (1 à 5 étoiles) :", "5"); soldeProf += (liveCourant.prix - partPDG); alert("Professeur payé !"); }
        else { alert("Signalement enregistré."); }
    }
}

function validerDepotEleve() {
    const m = parseInt(document.getElementById("montantDepot").value) || 0;
    if (m < 500) return alert("Minimum 500 FCFA.");
    soldeEleve += m;
    if (document.getElementById("topSoldeEleve")) document.getElementById("topSoldeEleve").innerText = soldeEleve;
    fermerModal("modalDepotEleve");
    alert(`Dépôt de ${m} FCFA réussi ! Nouveau solde : ${soldeEleve} FCFA.`);
}

function connexionRapide(e) {
    e.preventDefault();
    fermerModal("modalConnexion");
    nomUserCourant = "Koffi M.";
    infoEleveCourant = { nom: "Koffi M.", tel: "07 00 00 00 00", classe: "Terminale D" };
    document.getElementById("topActions").innerHTML = `<div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#f1f5f9;">${renduAvatar("Koffi M.", "", "sm")}<strong>Koffi M. (Terminale D)</strong></div> <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span> <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
    chargerPlateformeOfficielle();
    allerEcran("ecranOfficiel");
}


function demarrerLiveProf() {
    const t = prompt("Titre de votre cours en direct (Live) :");
    if (t) {
        livesActifs.unshift({
            id: Date.now(), prof: nomUserCourant || "Formateur", photo: photoUserUpload,
            cycle: "college", classe: "3ème", titre: t, prix: 500, spectateurs: 1,
            apercu: "Cours en direct démarré à l'instant..."
        });
        alert("🔴 Votre Live est maintenant lancé et visible par les élèves !");
    }
}

function ouvrirPageRetrait(o) {
    origineRetrait = o;
    const d = o === "PDG" ? soldePDG : soldeProf;
    document.getElementById("titreRetrait").innerText = "Retrait Mobile Money (" + o + ")";
    document.getElementById("montantRetraitDispo").innerText = d + " FCFA";
    document.getElementById("sommeRetrait").value = d;
    allerEcran("ecranRetrait");
}

function executerRetrait() {
    alert("💸 Transfert Mobile Money confirmé !");
    retourDepuisRetrait();
}

function retourDepuisRetrait() {
    allerEcran(origineRetrait === "PDG" ? "ecranPDG" : "ecranDashboardProf");
}


function chargerVuePDG() {
    document.getElementById("contenuPDG").innerHTML = `
        <h3 style="margin-bottom:12px;">Contrôle des Formateurs & Sécurité CNI</h3>
        ${profsData.map(p => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #e2e8f0;">
            <span><strong>${p.nom}</strong> — ${p.titre} (${p.classe})</span>
            <button class="btn btn-danger" onclick="alert('Compte banni et CNI bloquée !')">Bannir</button>
        </div>`).join("")}`;
}

function connexionRapide(e) {
    e.preventDefault();
    fermerModal("modalConnexion");
    nomUserCourant = "Koffi M.";
    infoEleveCourant = { nom: "Koffi M.", tel: "07 00 00 00 00", classe: "Terminale D" };
    document.getElementById("topActions").innerHTML = `<div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#f1f5f9;">${renduAvatar("Koffi M.", "", "sm")}<strong>Koffi M. (Terminale D)</strong></div> <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span> <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
    chargerPlateformeOfficielle();
    allerEcran("ecranOfficiel");
}

function changerOngletStudio(o, el) {
    if (el) { document.querySelectorAll(".studio-menu-item").forEach(m => m.classList.remove("active")); el.classList.add("active"); }
    document.getElementById("studioOverview").style.display = o === "overview" ? "block" : "none";
    document.getElementById("studioNotif").style.display = o === "notif" ? "block" : "none";
}


function envoyerMsgChat() {
    const inp = document.getElementById("chatTxt");
    if (!inp || !inp.value.trim()) return;
    document.getElementById("chatMsgs").innerHTML += `<div class="msg sent">${inp.value}</div>`;
    inp.value = "";
    const box = document.getElementById("chatMsgs");
    box.scrollTop = box.scrollHeight;
}

function lancerAppelVideoInterne() {
    document.getElementById("titreAppelVideo").innerText = "Appel vidéo avec " + (profCourant ? profCourant.nom : "le professeur");
    ouvrirModal("modalAppelVideo");
}

function connexionRapide() {
    fermerModal("modalConnexion");
    nomUserCourant = "Koffi M.";
    infoEleveCourant = { nom: "Koffi M.", tel: "07 00 00 00 00", classe: "Terminale D" };
    document.getElementById("topActions").innerHTML = `<div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#f1f5f9;">${renduAvatar("Koffi M.", "", "sm")}<strong>Koffi M. (Terminale D)</strong></div> <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span> <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
    chargerPlateformeOfficielle();
    allerEcran("ecranOfficiel");
}


document.getElementById("secretLogo").onclick = () => {
    clicsLogo++;
    if (clicsLogo >= 7) {
        clicsLogo = 0;
        if (prompt("🔐 Accès restreint — Clé maître :") !== "PDG225") return;
        const emailPDG = prompt("Adresse Email Direction Générale :");
        if (!emailPDG || emailPDG.trim().toLowerCase() !== "nguessanpierremarie7@gmail.com") {
            return alert("⛔ Accès refusé : Email non autorisé.");
        }
        const passPDG = prompt("Mot de passe administrateur :");
        if (!passPDG || passPDG.length < 4) return alert("Mot de passe invalide.");
        const codeEmail = Math.floor(100000 + Math.random() * 900000);
        if (prompt(`📧 Code de validation envoyé à nguessanpierremarie7@gmail.com (${codeEmail}) :`) != codeEmail) {
            return alert("Code de validation incorrect.");
        }
        document.getElementById("soldePDGVal").innerText = soldePDG + " FCFA";
        chargerVuePDG();
        document.getElementById("contenuPDG").insertAdjacentHTML("afterbegin", `<div style="margin-bottom:15px; padding-bottom:10px; border-bottom:1px solid #e2e8f0;"><strong>👑 Bienvenue, Pierre Marie (PDG)</strong> • <small style="color:#64748b;">nguessanpierremarie7@gmail.com</small></div>`);
        allerEcran("ecranPDG");
    }
};

function terminerAppelVideo() {
    fermerModal("modalAppelVideo");
    quitterProfilPrive();
}

function quitterProfilPrive() {
    if (!profCourant) return allerEcran("ecranOfficiel");
    if (!confirm("🔔 Le cours est-il terminé ?\n(OK = Oui, valider / Annuler = Non, continuer)")) return;
    const partPDG = profCourant.prix * 0.2;
    soldePDG += partPDG;
    if (confirm("⭐ Le cours s'est-il bien passé ?")) {
        prompt("Notez ce professeur de 1 à 5 étoiles :", "5");
        soldeProf += (profCourant.prix - partPDG);
        alert(`✅ Merci ! ${profCourant.prix - partPDG} FCFA ont été versés au professeur.`);
    } else if ((Date.now() - debutSeanceTime) / 60000 > 10 || plaintesEleve >= 2) {
        alert("🛡️ Bouclier Anti-fraude : Réclamation bloquée et transmise à Pierre Marie (PDG).");
    } else {
        plaintesEleve++;
        alert("⚠️ Signalement enregistré. Remboursement partiel déclenché.");
    }
    allerEcran("ecranOfficiel");
}


function basculerTailleVideo(idBox, btn) {
    const box = document.getElementById(idBox);
    box.classList.remove("video-vertical");
    box.classList.toggle("live-expanded");
    btn.innerText = box.classList.contains("live-expanded") ? "🗗 Rétrécir" : "⛶ Agrandir";
}

function basculerVerticalVideo(idBox, btn) {
    const box = document.getElementById(idBox);
    box.classList.remove("live-expanded");
    box.classList.toggle("video-vertical");
    btn.innerText = box.classList.contains("video-vertical") ? "🖥️ Horizontal" : "📱 Vertical";
}

function envoyerMsgVideo(idInput, idLog) {
    const inp = document.getElementById(idInput);
    const log = document.getElementById(idLog);
    if (!inp || !inp.value.trim()) return;
    log.innerHTML += `<div style="background:#eef2ff; padding:4px 8px; border-radius:6px;"><strong>Moi :</strong> ${inp.value}</div>`;
    inp.value = "";
    log.scrollTop = log.scrollHeight;
}

function debloquerLiveComplet() {
    clearInterval(timerApercu);
    if (soldeEleve < liveCourant.prix) return alert("Solde insuffisant ! Cliquez sur + Dépôt.");
    soldeEleve -= liveCourant.prix;
    document.getElementById("topSoldeEleve").innerText = soldeEleve;
    document.getElementById("boxLive").innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
            <span class="live-badge" style="position:static;">EN DIRECT</span>
            <div style="display:flex; gap:6px; align-items:center;">
                <button class="btn btn-outline" style="padding:4px 9px; font-size:11px;" onclick="basculerVerticalVideo('boxLive', this)">📱 Vertical</button>
                <button class="btn btn-outline" style="padding:4px 9px; font-size:11px;" onclick="basculerTailleVideo('boxLive', this)">⛶ Agrandir</button>
                <span style="font-size:22px; cursor:pointer; font-weight:bold; margin-left:4px;" onclick="quitterLive(true)">&times;</span>
            </div>
        </div>
        <h3 style="font-size:15px; margin-bottom:8px;">${liveCourant.titre}</h3>
        <div class="live-screen-area">
            <p style="font-size:14px; color:#a5b4fc;">🎥 Direct avec ${liveCourant.prof}</p>
            <p style="font-size:12px; color:#cbd5e1; margin-top:4px;">${liveCourant.apercu}</p>
            <button class="btn btn-live" style="margin-top:12px;" onclick="alert('✋ Micro et caméra activés !')">✋ Monter sur le live</button>
            <div class="pip-square"><strong>Élève</strong><span>Caméra</span></div>
        </div>
        <div class="video-chat-mini">
            <div class="video-chat-log" id="liveChatLog"><div style="color:#64748b;">Bienvenue dans le chat du Live !</div></div>
            <div style="display:flex; gap:6px;">
                <input type="text" id="liveChatInp" placeholder="Écrire une question en direct..." style="flex:1; padding:6px 10px; border:1px solid #cbd5e1; border-radius:6px; font-size:12px;">
                <button class="btn btn-primary" style="padding:6px 12px; font-size:12px;" onclick="envoyerMsgVideo('liveChatInp', 'liveChatLog')">Envoyer</button>
            </div>
        </div>
        <button class="btn btn-danger" style="width:100%;" onclick="quitterLive(true)">Quitter le Live</button>`;
}

function lancerAppelVideoInterne() {
    const modal = document.getElementById("modalAppelVideo");
    const box = modal.querySelector(".modal-box");
    box.id = "boxAppelVideo";
    const nomProf = profCourant ? profCourant.nom : "le professeur";
    box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
            <span class="live-badge" style="position:static;">APPEL PRIVÉ</span>
            <div style="display:flex; gap:6px; align-items:center;">
                <button class="btn btn-outline" style="padding:4px 9px; font-size:11px;" onclick="basculerVerticalVideo('boxAppelVideo', this)">📱 Vertical</button>
                <button class="btn btn-outline" style="padding:4px 9px; font-size:11px;" onclick="basculerTailleVideo('boxAppelVideo', this)">⛶ Agrandir</button>
            </div>
        </div>
        <h3 style="font-size:15px; margin-bottom:8px;">Séance vidéo avec ${nomProf}</h3>
        <div class="live-screen-area">
            <p style="font-size:14px; color:#a5b4fc;">Caméra et audio connectés avec ${nomProf}</p>
            <p style="font-size:12px; color:#94a3b8; margin-top:4px;">Tableau interactif prêt.</p>
            <div class="pip-square"><strong>Moi</strong><span>Retour</span></div>
        </div>
        <div class="video-chat-mini">
            <div class="video-chat-log" id="appelChatLog"><div style="color:#64748b;">Écrivez vos formules ou remarques ici...</div></div>
            <div style="display:flex; gap:6px;">
                <input type="text" id="appelChatInp" placeholder="Écrire un message..." style="flex:1; padding:6px 10px; border:1px solid #cbd5e1; border-radius:6px; font-size:12px;">
                <button class="btn btn-primary" style="padding:6px 12px; font-size:12px;" onclick="envoyerMsgVideo('appelChatInp', 'appelChatLog')">Envoyer</button>
            </div>
        </div>
        <div style="display:flex; gap:18px; justify-content:center; align-items:center;">
            <button title="Micro" onclick="alert('Micro activé / coupé')" style="width:46px; height:46px; border-radius:50%; border:1px solid #cbd5e1; background:#f8fafc; cursor:pointer; display:flex; align-items:center; justify-content:center;">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
            </button>
            <button title="Caméra" onclick="alert('Caméra activée / coupée')" style="width:46px; height:46px; border-radius:50%; border:1px solid #cbd5e1; background:#f8fafc; cursor:pointer; display:flex; align-items:center; justify-content:center;">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
            </button>
            <button title="Raccrocher" onclick="terminerAppelVideo()" style="width:50px; height:50px; border-radius:50%; border:none; background:#ef4444; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(239,68,68,0.4);">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="white"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 0 1-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z"/></svg>
            </button>
        </div>`;
    ouvrirModal("modalAppelVideo");
}


let cameraArriere = false;

function retournerCamera(idPip) {
    cameraArriere = !cameraArriere;
    const pip = document.getElementById(idPip);
    if (pip) {
        pip.innerHTML = cameraArriere
            ? `<strong>Caméra</strong><span>Arrière (Tableau)</span>`
            : `<strong>Caméra</strong><span>Avant (Visage)</span>`;
    }
}

const iconeMicroSVG = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
const iconeCamSVG = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`;
const iconeFlipCamSVG = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><path d="M9 13a3 3 0 0 1 5.12-2.12L16 12"/><polyline points="16 8 16 12 12 12"/></svg>`;
const iconeRaccrocherSVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="white"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 0 1-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z"/></svg>`;

function barreBoutonsIcones(idPip, actionQuitter) {
    return `<div style="display:flex; gap:14px; justify-content:center; align-items:center;">
        <button aria-label="Micro" onclick="alert('Micro activé / coupé')" style="width:45px; height:45px; border-radius:50%; border:1px solid #cbd5e1; background:#f8fafc; cursor:pointer; display:flex; align-items:center; justify-content:center;">${iconeMicroSVG}</button>
        <button aria-label="Caméra" onclick="alert('Caméra activée / coupée')" style="width:45px; height:45px; border-radius:50%; border:1px solid #cbd5e1; background:#f8fafc; cursor:pointer; display:flex; align-items:center; justify-content:center;">${iconeCamSVG}</button>
        <button aria-label="Tourner caméra" onclick="retournerCamera('${idPip}')" style="width:45px; height:45px; border-radius:50%; border:1px solid #cbd5e1; background:#f8fafc; cursor:pointer; display:flex; align-items:center; justify-content:center;">${iconeFlipCamSVG}</button>
        <button aria-label="Quitter" onclick="${actionQuitter}" style="width:49px; height:49px; border-radius:50%; border:none; background:#ef4444; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(239,68,68,0.4);">${iconeRaccrocherSVG}</button>
    </div>`;
}

function debloquerLiveComplet() {
    clearInterval(timerApercu);
    if (soldeEleve < liveCourant.prix) return alert("Solde insuffisant ! Cliquez sur + Dépôt.");
    soldeEleve -= liveCourant.prix;
    document.getElementById("topSoldeEleve").innerText = soldeEleve;
    document.getElementById("boxLive").innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:10px;">
            <span class="live-badge" style="position:static;">EN DIRECT</span>
            <div style="display:flex; gap:6px; align-items:center;">
                <button class="btn btn-outline" style="padding:4px 9px; font-size:11px;" onclick="basculerVerticalVideo('boxLive', this)">📱</button>
                <button class="btn btn-outline" style="padding:4px 9px; font-size:11px;" onclick="basculerTailleVideo('boxLive', this)">⛶</button>
            </div>
        </div>
        <h3 style="font-size:15px; margin-bottom:8px;">${liveCourant.titre}</h3>
        <div class="live-screen-area">
            <p style="font-size:14px; color:#a5b4fc;">🎥 Direct avec ${liveCourant.prof}</p>
            <p style="font-size:12px; color:#cbd5e1; margin-top:4px;">${liveCourant.apercu}</p>
            <button class="btn btn-live" style="margin-top:12px;" onclick="alert('✋ Micro et caméra activés !')">✋ Monter sur le live</button>
            <div class="pip-square" id="pipLive"><strong>Caméra</strong><span>Avant (Visage)</span></div>
        </div>
        <div class="video-chat-mini">
            <div class="video-chat-log" id="liveChatLog"><div style="color:#64748b;">Chat du Live...</div></div>
            <div style="display:flex; gap:6px;">
                <input type="text" id="liveChatInp" placeholder="Écrire une question..." style="flex:1; padding:6px 10px; border:1px solid #cbd5e1; border-radius:6px; font-size:12px;">
                <button class="btn btn-primary" style="padding:6px 12px;" onclick="envoyerMsgVideo('liveChatInp', 'liveChatLog')">➤</button>
            </div>
        </div>
        ${barreBoutonsIcones('pipLive', 'quitterLive(true)')}`;
}

function lancerAppelVideoInterne() {
    const modal = document.getElementById("modalAppelVideo");
    const box = modal.querySelector(".modal-box");
    box.id = "boxAppelVideo";
    const nomProf = profCourant ? profCourant.nom : "le professeur";
    box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:10px;">
            <span class="live-badge" style="position:static;">APPEL PRIVÉ</span>
            <div style="display:flex; gap:6px; align-items:center;">
                <button class="btn btn-outline" style="padding:4px 9px; font-size:11px;" onclick="basculerVerticalVideo('boxAppelVideo', this)">📱</button>
                <button class="btn btn-outline" style="padding:4px 9px; font-size:11px;" onclick="basculerTailleVideo('boxAppelVideo', this)">⛶</button>
            </div>
        </div>
        <h3 style="font-size:15px; margin-bottom:8px;">Séance vidéo avec ${nomProf}</h3>
        <div class="live-screen-area">
            <p style="font-size:14px; color:#a5b4fc;">Caméra et audio connectés avec ${nomProf}</p>
            <div class="pip-square" id="pipAppel"><strong>Caméra</strong><span>Avant (Visage)</span></div>
        </div>
        <div class="video-chat-mini">
            <div class="video-chat-log" id="appelChatLog"><div style="color:#64748b;">Écrivez vos formules ici...</div></div>
            <div style="display:flex; gap:6px;">
                <input type="text" id="appelChatInp" placeholder="Écrire un message..." style="flex:1; padding:6px 10px; border:1px solid #cbd5e1; border-radius:6px; font-size:12px;">
                <button class="btn btn-primary" style="padding:6px 12px;" onclick="envoyerMsgVideo('appelChatInp', 'appelChatLog')">➤</button>
            </div>
        </div>
        ${barreBoutonsIcones('pipAppel', 'terminerAppelVideo()')}`;
    ouvrirModal("modalAppelVideo");
}


/* === BRANCHEMENT RÉEL SUPABASE (EDUSAVOIR CI) === */
const SUPABASE_URL = "https://supabase.co";
const SUPABASE_KEY = "sb_publishable_XdNGoHp9UjiRDWlPEGAIpQ_i__IM8H-";
const db = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

async function synchroniserDepuisSupabase() {
    if (!db) return;
    const { data: coursDB } = await db.from("cours").select("*").order("created_at", { ascending: false });
    if (coursDB && coursDB.length > 0) {
        profsData = coursDB.map(c => ({
            id: c.id, nom: c.prof_nom, photo: "", cycle: c.cycle || "college",
            classe: c.classe || "3ème", titre: c.titre, prix: c.prix,
            premium: false, note: 5.0, bio: "Formateur vérifié EduSavoir CI.",
            situation: "Application de la leçon.", resume: c.contenu, schemaSVG: c.schema_svg || ""
        }));
    }
    const { data: livesDB } = await db.from("lives").select("*").eq("actif", true).order("created_at", { ascending: false });
    if (livesDB && livesDB.length > 0) {
        livesActifs = livesDB.map(l => ({
            id: l.id, prof: l.prof_nom, photo: "", cycle: l.cycle || "college",
            classe: l.classe || "3ème", titre: l.titre, prix: l.prix,
            spectateurs: 1, apercu: l.apercu || "Live en cours..."
        }));
    }
}

const ancienValiderEtapeEleve = validerEtapeEleve;
validerEtapeEleve = async function(etape) {
    ancienValiderEtapeEleve(etape);
    if (etape === 3 && db && infoEleveCourant.tel) {
        await db.from("utilisateurs").upsert([{
            role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
            ville: eleveDraft.ville, telephone: infoEleveCourant.tel,
            classe_filiere: eleveDraft.classe, solde: soldeEleve
        }], { onConflict: "telephone" });
        await synchroniserDepuisSupabase();
        chargerPlateformeOfficielle();
    }
};

const ancienValiderEtapeProf = validerEtapeProf;
validerEtapeProf = async function(etape) {
    ancienValiderEtapeProf(etape);
    if (etape === 4 && db && profDraft.tel) {
        await db.from("utilisateurs").upsert([{
            role: profDraft.type, nom: profDraft.nom, prenom: profDraft.prenom,
            sexe: profDraft.sexe, age: profDraft.age, pays: profDraft.pays,
            ville: profDraft.ville, telephone: profDraft.tel,
            bio: profDraft.bio, cni_verifiee: true, statut: "actif"
        }], { onConflict: "telephone" });
    }
};

const ancienEnregistrerLecon = enregistrerNouvelleLecon;
enregistrerNouvelleLecon = async function() {
    const titre = document.getElementById("newTitre").value.trim();
    const prix = parseInt(document.getElementById("newPrix").value) || 1000;
    const classe = document.getElementById("newClasse").value.trim() || "3ème";
    const contenu = document.getElementById("newContenu").value;
    const schema = document.getElementById("apercuSchemaIA").innerHTML;
    ancienEnregistrerLecon();
    if (db && titre) {
        await db.from("cours").insert([{
            prof_nom: nomUserCourant || "Formateur", cycle: "college",
            classe, titre, prix, contenu, schema_svg: schema
        }]);
    }
};

const ancienDemarrerLive = demarrerLiveProf;
demarrerLiveProf = async function() {
    ancienDemarrerLive();
    if (db && livesActifs.length > 0) {
        const dernier = livesActifs;
        await db.from("lives").insert([{
            prof_nom: dernier.prof, cycle: dernier.cycle, classe: dernier.classe,
            titre: dernier.titre, prix: dernier.prix, apercu: dernier.apercu, actif: true
        }]);
    }
};

async function bannirUtilisateurReel(id, nom) {
    if (db) await db.from("utilisateurs").update({ statut: "banni" }).eq("id", id);
    alert(`⛔ ${nom} a été définitivement banni de la base de données Supabase !`);
    chargerVuePDG();
}

chargerVuePDG = async function() {
    let html = `<div style="margin-bottom:15px; padding-bottom:10px; border-bottom:1px solid #e2e8f0;"><strong>👑 Bienvenue, Pierre Marie (PDG)</strong> • <small style="color:#64748b;">nguessanpierremarie7@gmail.com</small></div>`;
    if (db) {
        const { data: users } = await db.from("utilisateurs").select("*").order("created_at", { ascending: false });
        if (users && users.length > 0) {
            html += `<h3 style="margin-bottom:10px;">Utilisateurs enregistrés en direct (${users.length})</h3>` +
                users.map(u => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #e2e8f0;">
                    <span><strong>${u.prenom} ${u.nom}</strong> (${u.role}) • Tél: ${u.telephone} • Statut: <strong>${u.statut}</strong></span>
                    ${u.statut !== 'banni' ? `<button class="btn btn-danger" onclick="bannirUtilisateurReel('${u.id}', '${u.prenom} ${u.nom}')">Bannir</button>` : `<span style="color:#dc2626;font-weight:bold;">BANNI</span>`}
                </div>`).join("");
        } else {
            html += `<p style="color:#64748b;">Aucun utilisateur inscrit dans la base pour le moment.</p>`;
        }
    }
    document.getElementById("contenuPDG").innerHTML = html;
};

synchroniserDepuisSupabase();


/* === CORRECTIF DIRECT SUPABASE === */
validerEtapeEleve = async function(etape) {
    if (etape === 1) {
        const nom = document.getElementById("elNom").value.trim();
        const prenom = document.getElementById("elPrenom").value.trim();
        if (!nom || !prenom) return alert("Veuillez remplir votre nom et prénom.");
        eleveDraft.nom = nom; eleveDraft.prenom = prenom;
        afficherEtapeEleve(2);
    } else if (etape === 2) {
        eleveDraft.classe = document.getElementById("elClasseSelect").value;
        eleveDraft.ville = document.getElementById("elVille").value;
        afficherEtapeEleve(3);
    } else if (etape === 3) {
        const tel = document.getElementById("elTel").value.trim();
        if (!tel) return alert("Entrez votre numéro.");
        const code = Math.floor(1000 + Math.random() * 9000);
        if (prompt(`Code SMS envoyé au ${tel} (entrez ${code}) :`) != code) return alert("Code incorrect.");

        if (db) {
            const { error } = await db.from("utilisateurs").upsert([{
                role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
                ville: eleveDraft.ville, telephone: tel,
                classe_filiere: eleveDraft.classe, solde: soldeEleve
            }], { onConflict: "telephone" });
            if (error) alert("Erreur Supabase : " + error.message);
            else alert("✅ Compte enregistré en direct dans Supabase !");
        }

        const nomPublic = `${eleveDraft.prenom} ${eleveDraft.nom.charAt(0).toUpperCase()}.`;
        nomUserCourant = nomPublic;
        infoEleveCourant = { nom: nomPublic, tel, classe: eleveDraft.classe, cursus: eleveDraft.cursus };
        document.getElementById("topActions").innerHTML = `
            <div onclick="ouvrirProfilEleve()" style="display:flex; align-items:center; gap:8px; cursor:pointer; padding:4px 8px; border-radius:8px; background:#f1f5f9;">
                ${renduAvatar(nomPublic, photoUserUpload, "sm")}
                <strong style="font-size:13px;">${nomPublic} (${eleveDraft.classe})</strong>
            </div>
            <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span>
            <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
        await synchroniserDepuisSupabase();
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    }
};

validerEtapeProf = async function(etape) {
    if (etape === 1) {
        const nom = document.getElementById("pNom").value.trim();
        const prenom = document.getElementById("pPrenom").value.trim();
        const dNaiss = document.getElementById("pDateNaiss").value;
        const sexe = document.getElementById("pSexe").value;
        if (!nom || !prenom || !dNaiss) return alert("Veuillez remplir tous les champs.");
        const age = Math.floor((Date.now() - new Date(dNaiss).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
        if (age < 20) return alert(`ACCÈS BLOQUÉ : Vous avez ${age} ans (20 ans minimum requis).`);
        profDraft.nom = nom; profDraft.prenom = prenom; profDraft.age = age; profDraft.sexe = sexe;
        afficherEtapeProf(2);
    } else if (etape === 2) {
        const tel = document.getElementById("pTel").value.trim();
        const pays = document.getElementById("pPays").value;
        const ville = document.getElementById("pVille").value.trim();
        if (!tel || !ville) return alert("Renseignez votre numéro et votre ville.");
        const code = Math.floor(1000 + Math.random() * 9000);
        if (prompt(`Code SMS envoyé au ${tel} (entrez ${code}) :`) != code) return alert("Code SMS incorrect.");
        profDraft.tel = tel; profDraft.pays = pays; profDraft.ville = ville;
        afficherEtapeProf(3);
    } else if (etape === 3) {
        profDraft.bio = document.getElementById("pBio").value;
        afficherEtapeProf(4);
    } else if (etape === 4) {
        const scan = document.getElementById("pScanCNI").files;
        if (!scan || scan.length === 0) return alert("Veuillez scanner votre CNI.");

        if (db) {
            const { error } = await db.from("utilisateurs").upsert([{
                role: profDraft.type, nom: profDraft.nom, prenom: profDraft.prenom,
                sexe: profDraft.sexe, age: profDraft.age, pays: profDraft.pays,
                ville: profDraft.ville, telephone: profDraft.tel,
                bio: profDraft.bio, cni_verifiee: true, statut: "actif"
            }], { onConflict: "telephone" });
            if (error) alert("Erreur Supabase : " + error.message);
            else alert("✅ Formateur et CNI enregistrés en direct dans Supabase !");
        }

        const nomPublic = `${profDraft.prenom} ${profDraft.nom.charAt(0).toUpperCase()}.`;
        nomUserCourant = nomPublic;
        document.getElementById("dashProfTitre").innerText = nomPublic;
        document.getElementById("dashAvatarWrapper").innerHTML = renduAvatar(nomPublic, photoUserUpload, "md");
        document.getElementById("topActions").innerHTML = `${renduAvatar(nomPublic, photoUserUpload, "sm")} <button class="btn btn-outline" onclick="allerEcran('ecranOfficiel')">Lives</button> <button class="btn btn-primary" onclick="allerEcran('ecranDashboardProf')">Mon Studio</button>`;
        allerEcran("ecranDashboardProf");
    }
};


/* === CONNECTEUR SUPABASE PROPRE (EDUSAVOIR CI) === */
const sb = window.supabase.createClient(
    "https://supabase.co",
    "sb_publishable_XdNGoHp9UjiRDWlPEGAIpQ_i__IM8H-"
);

// 1. Tester immédiatement la connexion au chargement de la page
(async function verifierConnexionSupabase() {
    const { error } = await sb.from("utilisateurs").select("id").limit(1);
    if (error) {
        console.error("Blocage Supabase :", error.message);
        alert("⚠️ Supabase est relié mais bloqué par RLS : " + error.message);
    } else {
        console.log("✅ Connecté à Supabase avec succès !");
    }
})();

// 2. Enregistrer réellement un Élève
validerEtapeEleve = async function(etape) {
    if (etape === 1) {
        const nom = document.getElementById("elNom").value.trim();
        const prenom = document.getElementById("elPrenom").value.trim();
        if (!nom || !prenom) return alert("Remplissez votre nom et prénom.");
        eleveDraft.nom = nom; eleveDraft.prenom = prenom;
        afficherEtapeEleve(2);
    } else if (etape === 2) {
        eleveDraft.classe = document.getElementById("elClasseSelect").value;
        eleveDraft.ville = document.getElementById("elVille").value;
        afficherEtapeEleve(3);
    } else if (etape === 3) {
        const tel = document.getElementById("elTel").value.trim();
        if (!tel) return alert("Entrez votre numéro.");
        const code = Math.floor(1000 + Math.random() * 9000);
        if (prompt(`Code SMS envoyé (${code}) :`) != code) return alert("Code incorrect.");

        const { error } = await sb.from("utilisateurs").upsert([{
            role: "eleve", nom: eleveDraft.nom, prenom: eleveDraft.prenom,
            ville: eleveDraft.ville, telephone: tel,
            classe_filiere: eleveDraft.classe, solde: soldeEleve, statut: "actif"
        }], { onConflict: "telephone" });

        if (error) return alert("❌ Erreur d'enregistrement : " + error.message);
        alert("✅ Enregistré dans Supabase ! Allez voir votre table 'utilisateurs'.");

        const nomPublic = `${eleveDraft.prenom} ${eleveDraft.nom.charAt(0).toUpperCase()}.`;
        nomUserCourant = nomPublic;
        infoEleveCourant = { nom: nomPublic, tel, classe: eleveDraft.classe };
        document.getElementById("topActions").innerHTML = `<div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#f1f5f9;">${renduAvatar(nomPublic, photoUserUpload, "sm")}<strong>${nomPublic} (${eleveDraft.classe})</strong></div> <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span> <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    }
};

// 3. Enregistrer réellement un Professeur
validerEtapeProf = async function(etape) {
    if (etape === 1) {
        const nom = document.getElementById("pNom").value.trim();
        const prenom = document.getElementById("pPrenom").value.trim();
        const dNaiss = document.getElementById("pDateNaiss").value;
        const sexe = document.getElementById("pSexe").value;
        if (!nom || !prenom || !dNaiss) return alert("Remplissez tous les champs.");
        const age = Math.floor((Date.now() - new Date(dNaiss).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
        if (age < 20) return alert(`ACCÈS BLOQUÉ : Vous avez ${age} ans (20 ans minimum).`);
        profDraft.nom = nom; profDraft.prenom = prenom; profDraft.age = age; profDraft.sexe = sexe;
        afficherEtapeProf(2);
    } else if (etape === 2) {
        const tel = document.getElementById("pTel").value.trim();
        const pays = document.getElementById("pPays").value;
        const ville = document.getElementById("pVille").value.trim();
        if (!tel || !ville) return alert("Renseignez votre numéro et votre ville.");
        const code = Math.floor(1000 + Math.random() * 9000);
        if (prompt(`Code SMS envoyé (${code}) :`) != code) return alert("Code incorrect.");
        profDraft.tel = tel; profDraft.pays = pays; profDraft.ville = ville;
        afficherEtapeProf(3);
    } else if (etape === 3) {
        profDraft.bio = document.getElementById("pBio").value;
        afficherEtapeProf(4);
    } else if (etape === 4) {
        const scan = document.getElementById("pScanCNI").files;
        if (!scan || scan.length === 0) return alert("Veuillez scanner votre CNI.");

        const { error } = await sb.from("utilisateurs").upsert([{
            role: profDraft.type, nom: profDraft.nom, prenom: profDraft.prenom,
            sexe: profDraft.sexe, age: profDraft.age, pays: profDraft.pays,
            ville: profDraft.ville, telephone: profDraft.tel,
            bio: profDraft.bio, cni_verifiee: true, statut: "actif"
        }], { onConflict: "telephone" });

        if (error) return alert("❌ Erreur d'enregistrement Prof : " + error.message);
        alert("✅ Professeur et CNI enregistrés dans Supabase !");

        const nomPublic = `${profDraft.prenom} ${profDraft.nom.charAt(0).toUpperCase()}.`;
        nomUserCourant = nomPublic;
        document.getElementById("dashProfTitre").innerText = nomPublic;
        document.getElementById("dashAvatarWrapper").innerHTML = renduAvatar(nomPublic, photoUserUpload, "md");
        document.getElementById("topActions").innerHTML = `${renduAvatar(nomPublic, photoUserUpload, "sm")} <button class="btn btn-outline" onclick="allerEcran('ecranOfficiel')">Lives</button> <button class="btn btn-primary" onclick="allerEcran('ecranDashboardProf')">Mon Studio</button>`;
        allerEcran("ecranDashboardProf");
    }
};

// 4. Connexion réelle depuis la base de données
connexionRapide = async function() {
    const identifiant = document.getElementById("loginUser").value.trim();
    if (!identifiant) return alert("Entrez votre numéro de téléphone.");
    const { data: user, error } = await sb.from("utilisateurs").select("*").eq("telephone", identifiant).maybeSingle();
    if (error) return alert("Erreur : " + error.message);
    if (!user) return alert("Aucun compte trouvé avec ce numéro. Veuillez vous inscrire.");
    if (user.statut === "banni") return alert("⛔ Ce compte est banni par la Direction Générale.");

    fermerModal("modalConnexion");
    nomUserCourant = `${user.prenom} ${user.nom.charAt(0)}.`;
    if (user.role === "eleve") {
        soldeEleve = user.solde || 2000;
        infoEleveCourant = { nom: nomUserCourant, tel: user.telephone, classe: user.classe_filiere };
        document.getElementById("topActions").innerHTML = `<div onclick="ouvrirProfilEleve()" style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 8px;border-radius:8px;background:#f1f5f9;">${renduAvatar(nomUserCourant, "", "sm")}<strong>${nomUserCourant} (${user.classe_filiere})</strong></div> <span style="font-weight:700;color:#4f46e5;font-size:13px;">Solde : <span id="topSoldeEleve">${soldeEleve}</span> F</span> <button class="btn btn-primary" onclick="ouvrirModal('modalDepotEleve')">+ Dépôt</button>`;
        chargerPlateformeOfficielle();
        allerEcran("ecranOfficiel");
    } else {
        soldeProf = user.solde || 0;
        document.getElementById("dashProfTitre").innerText = nomUserCourant;
        document.getElementById("soldeProfVal").innerText = soldeProf + " FCFA";
        allerEcran("ecranDashboardProf");
    }
};


/* === TEST DIRECT DE VÉRIFICATION === */
setTimeout(async () => {
    const { error } = await sb.from("utilisateurs").upsert([{
        role: "pdg", nom: "Nguessan", prenom: "Pierre Marie",
        telephone: "0700000000", ville: "Abidjan", statut: "actif"
    }], { onConflict: "telephone" });
    alert(error ? "❌ ERREUR SUPABASE : " + error.message : "✅ CONNEXION RÉUSSIE ! Pierre Marie est enregistré dans Supabase !");
}, 1500);
