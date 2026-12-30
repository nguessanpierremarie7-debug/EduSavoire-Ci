/* ==========================================================================
   CORE-PRO.JS (1/2) — BIO RÉELLE, CYCLE EXACT (COLLÈGE/LYCÉE/UNIV) & PREMIUM
   ========================================================================== */
(function() {
    const cssPC = document.createElement("style");
    cssPC.textContent = "@media (min-width: 769px) { #ecranInscriptionGaranti, #ecranBienvenue, #ecranChoix, #ecranChoixEleve, #ecranChoixProf { max-width: 520px !important; margin: 0 auto !important; left: 0 !important; right: 0 !important; } #ecranInscriptionGaranti button, #ecranChoix button, #ecranChoixEleve button, #ecranChoixProf button { max-width: 440px !important; margin-left: auto !important; margin-right: auto !important; } }";
    document.head.appendChild(cssPC);
})();

// 1. Capture le cycle exact (Collège, Lycée, Technique, Université) au clic sur l'écran de choix Prof
document.addEventListener("click", function(e) {
    const el = e.target.closest("button, a, div[onclick]");
    if (!el) return;
    const oncl = (el.getAttribute("onclick") || "").toLowerCase();
    const txt = (el.textContent || "").toLowerCase();
    if (!oncl.includes("preparerinscriptionprof") && !oncl.includes("prof")) return;

    if (txt.includes("collège") || txt.includes("college")) {
        localStorage.setItem("edusavoir_cycle_exact", "Enseignement Général • Collège");
    } else if (txt.includes("lycée") || txt.includes("lycee")) {
        localStorage.setItem("edusavoir_cycle_exact", "Enseignement Général • Lycée");
    } else if (txt.includes("technique")) {
        localStorage.setItem("edusavoir_cycle_exact", "Enseignement Technique");
    } else if (txt.includes("universit") || txt.includes("supérieur")) {
        localStorage.setItem("edusavoir_cycle_exact", "Enseignement Universitaire");
    } else if (txt.includes("coach") || txt.includes("social")) {
        localStorage.setItem("edusavoir_cycle_exact", "Formation & Coaching Social");
    }
}, true);

// 2. Sauvegarde la vraie Biographie + le Cycle exact dans Supabase lors de l'inscription Prof
const origEtapeProfBio = afficherEtapeProf;
afficherEtapeProf = function(etape, zone) {
    if (etape === 3) {
        const bioEl = document.getElementById("pBio");
        if (bioEl && bioEl.value.trim()) {
            profDraft.vraieBio = bioEl.value.trim();
        }
    }
    if (etape === 5) {
        const cycleMem = localStorage.getItem("edusavoir_cycle_exact") || "Enseignement Général";
        const vraieBio = profDraft.vraieBio || profDraft.bio || "Enseignant certifié EduSavoir CI.";
        profDraft.bio = "[CYCLE:" + cycleMem + "] " + vraieBio;
    }
    origEtapeProfBio(etape, zone);
};

function lireCycleProfesseur(u) {
    const bio = (u && u.bio) ? u.bio : "";
    const m = bio.match(/\[CYCLE:([^\]]+)\]/);
    if (m && m[1]) return m[1];
    return localStorage.getItem("edusavoir_cycle_exact") || "Enseignement Général";
}

function lireBioPropreProfesseur(bioBrute) {
    if (!bioBrute) return "Enseignant certifié EduSavoir CI.";
    const propre = bioBrute.replace(/\[CYCLE:[^\]]+\]\s*/g, "").trim();
    return propre || "Enseignant certifié EduSavoir CI.";
}

// 3. Fiche Profil Enseignant avant paiement : charge la vraie Bio depuis Supabase + Badge Premium uniquement si note >= 4.9 et >= 3 avis
ouvrirEspaceCoursPrive = async function(prof) {
    const emailProf = extraireEmailProfDepuisCours(prof);
    let vraieBio = lireBioPropreProfesseur(prof.bio);
    let nbVentes = 0;

    if (emailProf) {
        try {
            const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=ilike." + encodeURIComponent(emailProf) + "&select=bio,solde", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            const rows = await res.json();
            if (rows && rows[0]) {
                if (rows[0].bio) vraieBio = lireBioPropreProfesseur(rows[0].bio);
                nbVentes = Math.floor((rows[0].solde || 0) / 800);
            }
        } catch (e) {}
    }

    const avisSauves = JSON.parse(localStorage.getItem("edusavoir_avis_" + (prof.nom || "")) || "[]");
    const estPremium = avisSauves.length >= 3 && parseFloat(prof.note || "0") >= 4.9;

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
    info.appendChild(creerEl("div", { textContent: "Note : " + (prof.note || "5.0") + "/5 ★ • " + (prof.enLigne ? "En ligne" : "Hors ligne") }, "font-size:11.5px;color:#059669;font-weight:700;margin-top:2px;"));
    head.appendChild(info);
    box.appendChild(head);

    const bioBox = creerEl("div", {}, "background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin-bottom:12px;");
    bioBox.appendChild(creerEl("div", { textContent: "Biographie de l'enseignant" }, "font-size:11px;font-weight:800;color:#64748b;margin-bottom:4px;"));
    bioBox.appendChild(creerEl("p", { textContent: vraieBio }, "font-size:12.5px;color:#1e293b;margin:0;line-height:1.5;"));
    box.appendChild(bioBox);

    const avisBox = creerEl("div", {}, "margin-bottom:14px;");
    avisBox.appendChild(creerEl("div", { textContent: "Avis des élèves (" + avisSauves.length + ")" }, "font-size:11.5px;font-weight:800;color:#0f172a;margin-bottom:6px;"));
    if (avisSauves.length === 0) {
        avisBox.appendChild(creerEl("div", { textContent: "Aucun avis laissé pour le moment. Soyez le premier à noter ce cours !" }, "font-size:12px;color:#64748b;font-style:italic;"));
    } else {
        avisSauves.slice(0, 3).forEach(function(a) {
            const item = creerEl("div", {}, "background:#fff;border:1px solid #f1f5f9;border-radius:10px;padding:8px 10px;margin-bottom:6px;font-size:12px;");
            item.appendChild(creerEl("div", { textContent: a.auteur + " • " + a.note + "/5 ★" }, "font-weight:700;color:#d97706;margin-bottom:2px;"));
            item.appendChild(creerEl("div", { textContent: a.texte }, "color:#475569;"));
            avisBox.appendChild(item);
        });
    }
    box.appendChild(avisBox);

    box.appendChild(creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Accéder au cours (" + prof.tarif + " FCFA)",
        onclick: function() {
            fermerModal("modalFicheProfComplete");
            if (emailProf) prof.profEmail = emailProf;
            lancerLectureCoursPrive(prof);
        }
    }, "width:100%;padding:12px;margin-bottom:8px;"));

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
   CORE-PRO.JS (2/2) — FILTRE STRICT CLASSE, BOUTON SUPPRIMER & IA SOREN
   ========================================================================== */
function extraireEmailProfDepuisCours(profObj) {
    if (profObj && profObj.profEmail) return profObj.profEmail;
    const res = (profObj && profObj.resume) ? profObj.resume : "";
    const m = res.match(/<!--PROF_EMAIL:([^>]+)-->/);
    if (m && m[1]) return m[1].trim().toLowerCase();
    return "";
}

// 1. Filtrage strict des classes dans "Ajouter un Cours" selon le cycle exact du Professeur
ouvrirChoixPublicationCours = function() {
    let sec = document.getElementById("ecranNouveauCoursPro");
    if (!sec) { sec = creerEl("section", { id: "ecranNouveauCoursPro", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:99995;padding:16px 18px;box-sizing:border-box;overflow-y:auto;display:flex;flex-direction:column;";

    const top = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;");
    top.appendChild(creerEl("button", { type: "button", className: "btn btn-outline", textContent: "← Retour", onclick: function() { sec.style.display = "none"; allerEcran("ecranDashboardProf"); } }, "padding:7px 14px;font-size:12px;"));
    const lg = creerEl("div"); lg.innerHTML = LOGO_ACADEMIQUE;
    top.appendChild(lg);
    sec.appendChild(top);

    sec.appendChild(creerEl("h2", { textContent: "Créer & Publier un Cours" }, "margin:0 0 6px 0;font-size:19px;color:#0f172a;"));
    const u = utilisateurActif || {};
    const cycle = lireCycleProfesseur(u).toLowerCase();

    const formCard = creerEl("div", { className: "niche-card" }, "padding:16px;display:flex;flex-direction:column;gap:12px;");
    const inpTitre = creerEl("input", { type: "text", placeholder: "Titre du cours" }, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;");
    const selClasse = creerEl("select", {}, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff;");

    let optionsClasses = ["2nde A", "2nde C", "1ère A", "1ère C", "1ère D", "Terminale A", "Terminale C", "Terminale D", "Tout le Lycée"];
    if (cycle.includes("collège") || cycle.includes("college")) {
        optionsClasses = ["6ème", "5ème", "4ème", "3ème", "Tout le Collège"];
    } else if (cycle.includes("universit")) {
        optionsClasses = ["BTS 1", "BTS 2", "Licence 1", "Licence 2", "Licence 3", "Master"];
    } else if (cycle.includes("technique")) {
        optionsClasses = ["Technique G1/G2", "Technique F1/F2/F3", "Brevet de Technicien (BT)"];
    } else if (cycle.includes("coach") || u.role === "prof_social") {
        optionsClasses = ["Formation & Coaching (Tout public)"];
    }

    optionsClasses.forEach(function(cl) {
        selClasse.appendChild(creerEl("option", { value: cl, textContent: "Classe ciblée : " + cl }));
    });

    const inpPrix = creerEl("input", { type: "number", placeholder: "Tarif en FCFA", value: "1000" }, "padding:12px;border-radius:10px;border:1.5px solid #cbd5e1;");
    formCard.appendChild(inpTitre); formCard.appendChild(selClasse); formCard.appendChild(inpPrix);

    const rowOpt = creerEl("div", {}, "display:flex;justify-content:space-around;align-items:center;padding:14px 4px;border-top:1px solid #e2e8f0;margin-top:4px;gap:10px;");
    function creerRadioLien(label, fn) {
        const a = creerEl("a", { href: "#", onclick: function(e) { e.preventDefault(); r.style.background = "#4f46e5"; setTimeout(fn, 100); } }, "display:inline-flex;align-items:center;gap:8px;color:#0f172a;font-weight:800;font-size:13.5px;text-decoration:underline;");
        const r = creerEl("span", {}, "width:15px;height:15px;border-radius:50%;border:2px solid #4f46e5;display:inline-block;");
        a.appendChild(r); a.appendChild(document.createTextNode(label));
        return a;
    }

    const filePdf = creerEl("input", { type: "file", accept: "application/pdf,.pdf" }, "display:none;");
    filePdf.onchange = function() {
        const f = filePdf.files && filePdf.files.item(0);
        if (!f) return;
        const reader = new FileReader();
        reader.onload = async function(ev) {
            const titreCours = inpTitre.value.trim() || f.name.replace(/\.pdf$/i, "");
            const htmlPdf = '<div style="margin-bottom:10px;font-weight:700;color:#4f46e5;">Document PDF : ' + esc(f.name) + '</div><iframe src="' + ev.target.result + '" style="width:100%;height:72vh;border:1px solid #cbd5e1;border-radius:12px;"></iframe>';
            sec.style.display = "none";
            await publierCoursDB(titreCours, selClasse.value, parseInt(inpPrix.value || "1000", 10), htmlPdf);
            allerEcran("ecranDashboardProf");
        };
        reader.readAsDataURL(f);
    };
    formCard.appendChild(filePdf);

    rowOpt.appendChild(creerRadioLien("Rédiger le cours", function() {
        sec.style.display = "none";
        ouvrirFeuilleBlocNotes(inpTitre.value.trim() || "Cours Officiel", selClasse.value, parseInt(inpPrix.value || "1000", 10));
    }));
    rowOpt.appendChild(creerRadioLien("Publier par PDF", function() { filePdf.click(); }));
    formCard.appendChild(rowOpt);
    sec.appendChild(formCard);

    sec.style.display = "flex";
    sec.classList.add("active");
};

// 2. Tableau de bord Professeur : affiche le cycle exact + bouton Supprimer à côté de Modifier
const origDashCycle = construireDashboardProfComplet;
construireDashboardProfComplet = function(u) {
    origDashCycle(u);
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash) return;
    const cycleExact = lireCycleProfesseur(u);

    dash.querySelectorAll("div").forEach(function(row) {
        if (row.firstElementChild && row.firstElementChild.textContent === "Type d'enseignement" && row.lastElementChild) {
            row.lastElementChild.textContent = cycleExact;
        }
    });

    const mesCours = listeProfs.filter(function(p) { return !nomUserCourant || p.nom === nomUserCourant; });
    dash.querySelectorAll("button").forEach(function(btnMod, idx) {
        if (btnMod.textContent === "Modifier" && mesCours[idx] && !btnMod.parentElement.querySelector(".btn-del-cours")) {
            const coursCible = mesCours[idx];
            const btnDel = creerEl("button", {
                type: "button", className: "btn-del-cours", textContent: "Supprimer",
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
                    afficherMessagePro("Cours supprimé", "Le cours « " + coursCible.specialite + " » a été supprimé.", "info");
                }
            }, "margin-left:6px;background:#fee2e2;color:#dc2626;border:none;padding:5px 10px;border-radius:8px;font-size:11.5px;font-weight:700;cursor:pointer;");
            btnMod.parentNode.appendChild(btnDel);
        }
    });
};

// 3. Garantit la présence du bouton IA "Soren" dans la barre d'outils de l'éditeur de cours
const origBlocNotesSoren = ouvrirFeuilleBlocNotes;
ouvrirFeuilleBlocNotes = function(titre, classe, prix, contenuExistant) {
    origBlocNotesSoren(titre, classe, prix, contenuExistant);
    const ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) return;
    const barOutils = ed.children[1];
    const zoneRiche = ed.querySelector("div[contenteditable='true']");
    if (barOutils && zoneRiche && !barOutils.querySelector(".btn-soren-toolbar")) {
        const btnSoren = creerEl("button", {
            type: "button", className: "btn-soren-toolbar", textContent: "IA Soren",
            onclick: async function() {
                const q = prompt("Posez votre question ou demande de cours/schéma à Soren :");
                if (!q || !q.trim()) return;
                const rep = await interrogerVraieIA(q.trim(), "Tu es Soren, l'assistant pédagogique d'EduSavoir CI. Rédige une réponse complète et structurée pour le cours '" + titre + "' (" + classe + ").");
                zoneRiche.innerHTML += "<br><div>" + rep.replace(/\n/g, "<br>") + "</div><br>";
            }
        }, "background:#0f172a;color:#facc15;border:none;border-radius:7px;padding:5px 10px;font-size:12px;font-weight:800;cursor:pointer;");
        barOutils.appendChild(btnSoren);
    }
};
