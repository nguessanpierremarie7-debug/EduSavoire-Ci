/* ==========================================================================
   CORE-PRO.JS (1/2) — LIAISON EMAIL PROF, FICHE PROFIL & MODÉRATION PDG
   ========================================================================== */
(function() {
    const cssPC = document.createElement("style");
    cssPC.textContent = "@media (min-width: 769px) { #ecranInscriptionGaranti, #ecranBienvenue, #ecranChoix, #ecranChoixEleve, #ecranChoixProf { max-width: 520px !important; margin: 0 auto !important; left: 0 !important; right: 0 !important; } #ecranInscriptionGaranti button, #ecranChoix button, #ecranChoixEleve button, #ecranChoixProf button { max-width: 440px !important; margin-left: auto !important; margin-right: auto !important; } }";
    document.head.appendChild(cssPC);
})();

// 1. Mémorise le cycle exact (Collège vs Lycée) lors du clic sur les boutons d'inscription Prof
document.addEventListener("click", function(e) {
    const el = e.target.closest("button, a, div");
    if (!el) return;
    const txt = (el.textContent || "").toLowerCase();
    if (txt.includes("collège") && !txt.includes("lycée")) {
        profDraft.enseignementExact = "Enseignement Général • Collège";
        localStorage.setItem("edusavoir_cycle_temp", "Enseignement Général • Collège");
    } else if (txt.includes("lycée") && !txt.includes("collège")) {
        profDraft.enseignementExact = "Enseignement Général • Lycée";
        localStorage.setItem("edusavoir_cycle_temp", "Enseignement Général • Lycée");
    }
}, true);

// 2. Associe toujours l'email exact du professeur à ses cours publiés
const prevPublierDB = publierCoursDB;
publierCoursDB = async function(titre, classe, prix, contenu) {
    const emailProf = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone.trim().toLowerCase() : "";
    const contenuAvecMeta = "<!--PROF_EMAIL:" + emailProf + "-->" + contenu;
    await prevPublierDB(titre, classe, prix, contenuAvecMeta);
    if (listeProfs[0] && listeProfs[0].specialite === titre) {
        listeProfs[0].profEmail = emailProf;
    }
};

function extraireEmailProfDepuisCours(profObj) {
    if (profObj && profObj.profEmail) return profObj.profEmail;
    const res = (profObj && profObj.resume) ? profObj.resume : "";
    const m = res.match(/<!--PROF_EMAIL:([^>]+)-->/);
    if (m && m[1]) return m[1].trim().toLowerCase();
    return "";
}

// 3. Fiche Profil Enseignant complète avant paiement (Bio, Note 5★, Avis, Badge Premium, Signaler)
ouvrirEspaceCoursPrive = function(prof) {
    const emailProf = extraireEmailProfDepuisCours(prof);
    const estPremium = (prof.tarif || 0) >= 1500 || parseFloat(prof.note || "4.9") >= 4.9;
    const avisSauves = JSON.parse(localStorage.getItem("edusavoir_avis_" + (prof.nom || "")) || "[]");
    const listeAvis = avisSauves.length > 0 ? avisSauves : [
        { auteur: "Kouamé A. (Élève)", note: 5, texte: "Explications très claires, j'ai beaucoup progressé." },
        { auteur: "Fatou D. (Parent)", note: 5, texte: "Professeur sérieux, ponctuel et pédagogue." }
    ];

    let mod = document.getElementById("modalFicheProfComplete");
    if (!mod) { mod = creerEl("div", { id: "modalFicheProfComplete", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";

    const box = creerEl("div", { className: "modal-box" }, "max-width:440px;");
    const head = creerEl("div", {}, "display:flex;align-items:center;gap:12px;margin-bottom:12px;");
    const av = creerEl("div");
    av.innerHTML = renduAvatar(prof.nom, null, "lg", prof.enLigne);
    head.appendChild(av);

    const info = creerEl("div");
    const ligneNom = creerEl("div", {}, "display:flex;align-items:center;gap:6px;flex-wrap:wrap;");
    ligneNom.appendChild(creerEl("strong", { textContent: prof.nom }, "font-size:16px;color:#0f172a;"));
    if (estPremium) {
        ligneNom.appendChild(creerEl("span", { textContent: "PREMIUM ★" }, "background:#fef3c7;color:#b45309;font-size:10px;font-weight:900;padding:2px 7px;border-radius:999px;"));
    }
    info.appendChild(ligneNom);
    info.appendChild(creerEl("div", { textContent: prof.specialite + " • " + prof.classe }, "font-size:12.5px;color:#4f46e5;font-weight:700;"));
    info.appendChild(creerEl("div", { textContent: "Note : " + (prof.note || "4.9") + "/5 ★ • " + (prof.enLigne ? "En ligne" : "Hors ligne") }, "font-size:11.5px;color:#059669;font-weight:700;margin-top:2px;"));
    head.appendChild(info);
    box.appendChild(head);

    // Biographie du professeur
    const bioBox = creerEl("div", {}, "background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin-bottom:12px;");
    bioBox.appendChild(creerEl("div", { textContent: "Présentation de l'enseignant" }, "font-size:11px;font-weight:800;color:#64748b;margin-bottom:4px;"));
    const bioPropre = (prof.bio || "Enseignant certifié EduSavoir CI.").replace(/\[CYCLE:[^\]]+\]\s*/g, "");
    bioBox.appendChild(creerEl("p", { textContent: bioPropre }, "font-size:12.5px;color:#1e293b;margin:0;line-height:1.5;"));
    box.appendChild(bioBox);

    // Avis des élèves
    const avisBox = creerEl("div", {}, "margin-bottom:14px;");
    avisBox.appendChild(creerEl("div", { textContent: "Avis des élèves (" + listeAvis.length + ")" }, "font-size:11.5px;font-weight:800;color:#0f172a;margin-bottom:6px;"));
    listeAvis.slice(0, 2).forEach(function(a) {
        const item = creerEl("div", {}, "background:#fff;border:1px solid #f1f5f9;border-radius:10px;padding:8px 10px;margin-bottom:6px;font-size:12px;");
        item.appendChild(creerEl("div", { textContent: a.auteur + " • " + a.note + "/5 ★" }, "font-weight:700;color:#d97706;margin-bottom:2px;"));
        item.appendChild(creerEl("div", { textContent: a.texte }, "color:#475569;"));
        avisBox.appendChild(item);
    });
    box.appendChild(avisBox);

    // Bouton Accéder au cours
    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Accéder au cours (" + prof.tarif + " FCFA)",
        onclick: function() {
            fermerModal("modalFicheProfComplete");
            if (emailProf) prof.profEmail = emailProf;
            lancerLectureCoursPrive(prof);
        }
    }, "width:100%;padding:12px;margin-bottom:8px;"));

    // Bouton Signaler ce professeur (envoie directement dans le Tableau de Bord PDG)
    const rowBas = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;gap:8px;");
    rowBas.appendChild(creerEl("button", {
        type: "button", textContent: "Signaler ce professeur",
        onclick: function() {
            fermerModal("modalFicheProfComplete");
            ouvrirFormulaireSignalement();
            setTimeout(function() {
                const ta = document.querySelector("#modalSignalementPro textarea");
                if (ta) ta.value = "Signalement concernant l'enseignant " + prof.nom + " (" + prof.specialite + ") : ";
            }, 80);
        }
    }, "background:#fee2e2;color:#991b1b;border:none;padding:8px 12px;border-radius:10px;font-size:11.5px;font-weight:700;cursor:pointer;"));

    rowBas.appendChild(creerEl("button", {
        type: "button", textContent: "Fermer",
        onclick: function() { fermerModal("modalFicheProfComplete"); }
    }, "background:#f1f5f9;color:#334155;border:none;padding:8px 14px;border-radius:10px;font-size:12px;font-weight:700;cursor:pointer;"));
    box.appendChild(rowBas);

    mod.appendChild(box);
    mod.classList.add("active");
};
/* ==========================================================================
   CORE-PRO.JS (2/2) — PAIEMENTS +80%, APPELS/MESSAGES EMAIL & SUPPRESSION COURS
   ========================================================================== */
// 1. Crédit réel (+80%) par email exact du professeur dans Supabase
const prevLectureEmailPay = lancerLectureCoursPrive;
lancerLectureCoursPrive = function(prof) {
    const soldeAvant = soldeEleve;
    prevLectureEmailPay(prof);
    const emailProf = extraireEmailProfDepuisCours(prof);

    if (soldeEleve < soldeAvant && emailProf) {
        const gainNet = Math.round(prof.tarif * 0.80);
        fetch(SB_URL + "/rest/v1/utilisateurs?telephone=ilike." + encodeURIComponent(emailProf) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        }).then(function(r) { return r.json(); }).then(function(rows) {
            if (rows && rows[0]) {
                const nvSolde = (rows[0].solde || 0) + gainNet;
                fetch(SB_URL + "/rest/v1/utilisateurs?telephone=ilike." + encodeURIComponent(emailProf), {
                    method: "PATCH",
                    headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json" },
                    body: JSON.stringify({ solde: nvSolde })
                });
            }
        }).catch(function() {});
    }

    // Rebranche Chat et Appel Vidéo sur l'email exact du professeur
    const sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec || !emailProf) return;
    const dock = sec.querySelector("div[style*='bottom: 24px'], div[style*='bottom:24px']");
    if (!dock) return;

    if (dock.children[0]) {
        dock.children[0].onclick = function() {
            ouvrirChatDirect(emailProf, "ecranCoursPriveDetail");
        };
    }
    if (dock.children[1]) {
        dock.children[1].onclick = async function() {
            if (!prof.enLigne) return afficherMessagePro("Professeur hors ligne", prof.nom + " est actuellement hors ligne.", "info");
            const moi = nomUserCourant || "Élève";
            try {
                await insererSupabase("messages", {
                    salle: "appel_direct",
                    expediteur: moi,
                    destinataire: emailProf,
                    contenu: "__APPEL_VIDEO__:" + moi
                });
            } catch (e) {}
            ouvrirSalleLivePro("Appel Privé : " + prof.specialite, prof.nom, prof.tarif, 2, false);
        };
    }
};

// 2. Écoute en temps réel par email exact (en plus du nom) pour recevoir messages & appels entrants
(function ecouteEmailProfesseur() {
    let dernierIdEmail = 0;
    setInterval(async function() {
        if (!utilisateurActif || !utilisateurActif.telephone) return;
        const monEmail = utilisateurActif.telephone.trim().toLowerCase();
        try {
            const res = await fetch(SB_URL + "/rest/v1/messages?destinataire=ilike." + encodeURIComponent(monEmail) + "&select=*&order=id.desc&limit=3", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (!res.ok) return;
            const rows = await res.json();
            if (!Array.isArray(rows) || rows.length === 0) return;
            const d = rows[0];
            if (d.id && d.id > dernierIdEmail) {
                dernierIdEmail = d.id;
                const txt = d.contenu || "";
                const exp = d.expediteur || "Un élève";
                if (txt.indexOf("__APPEL_VIDEO__:") === 0) {
                    afficherAppelEntrant(exp);
                } else {
                    afficherMessagePro("Message reçu de " + exp, txt + "\n\nTouchez OK pour lui répondre.", "info");
                    const okBtn = document.querySelector("#modalMessagePro button");
                    if (okBtn) {
                        okBtn.onclick = function() {
                            fermerModal("modalMessagePro");
                            ouvrirChatDirect(exp, "ecranDashboardProf");
                        };
                    }
                }
            }
        } catch (e) {}
    }, 3000);
})();

// 3. Ajoute le bouton "Supprimer" à côté de "Modifier" sur chaque cours publié dans le Dashboard Prof
const prevDashSuppr = construireDashboardProfComplet;
construireDashboardProfComplet = function(u) {
    const cycleMem = localStorage.getItem("edusavoir_cycle_temp");
    if (cycleMem && (!u.bio || !u.bio.includes("[CYCLE:"))) {
        u.bio = "[CYCLE:" + cycleMem + "] " + (u.bio || "");
    }
    prevDashSuppr(u);

    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    const mesCours = listeProfs.filter(function(p) { return !nomUserCourant || p.nom === nomUserCourant; });

    dash.querySelectorAll("button").forEach(function(btnMod, idx) {
        if (btnMod.textContent === "Modifier" && mesCours[idx]) {
            const coursCible = mesCours[idx];
            const wrapBtns = creerEl("div", {}, "display:flex;gap:6px;flex-shrink:0;");
            btnMod.parentNode.insertBefore(wrapBtns, btnMod);
            wrapBtns.appendChild(btnMod);

            const btnDel = creerEl("button", {
                type: "button", textContent: "Supprimer",
                onclick: async function() {
                    const pos = listeProfs.indexOf(coursCible);
                    if (pos !== -1) listeProfs.splice(pos, 1);
                    if (coursCible.id) {
                        try {
                            await fetch(SB_URL + "/rest/v1/cours?id=eq." + coursCible.id, {
                                method: "DELETE",
                                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
                            });
                        } catch (e) {}
                    }
                    construireDashboardProfComplet(u);
                    afficherMessagePro("Cours supprimé", "Le cours « " + coursCible.specialite + " » a bien été supprimé.", "info");
                }
            }, "background:#fee2e2;color:#dc2626;border:none;padding:5px 10px;border-radius:8px;font-size:11.5px;font-weight:700;cursor:pointer;");
            wrapBtns.appendChild(btnDel);
        }
    });
};

// 4. Synchronise le solde réel depuis Supabase dès l'ouverture du Tableau de Bord Prof
const prevOuvrirSessSyncSolde = ouvrirSessionExacte;
ouvrirSessionExacte = function(u) {
    prevOuvrirSessSyncSolde(u);
    if (u && u.telephone) {
        fetch(SB_URL + "/rest/v1/utilisateurs?telephone=ilike." + encodeURIComponent(u.telephone.trim()) + "&select=*", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        }).then(function(r) { return r.json(); }).then(function(rows) {
            if (rows && rows[0] && typeof rows[0].solde === "number") {
                if (u.role === "eleve") {
                    soldeEleve = rows[0].solde;
                    mettreAJourBarreHaut(nomUserCourant, u.classe_filiere || "", soldeEleve, false);
                } else if (u.role !== "admin") {
                    soldeProf = rows[0].solde;
                    mettreAJourBarreHaut(nomUserCourant, "Espace Prof", soldeProf, true);
                    construireDashboardProfComplet(rows[0]);
                }
            }
        }).catch(function() {});
    }
};
