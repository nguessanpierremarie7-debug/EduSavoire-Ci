/* ==========================================================================
   LIVE-SYNC.JS (1/2) — SONNERIES, NOTIFS VERROUILLAGE, AVIS & BANNISSEMENT
   ========================================================================== */
const AudioSonnerie = {
    timerAppel: null,
    jouerBipNotif: function() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(880, ctx.currentTime);
            osc.frequency.setValueAtTime(1174, ctx.currentTime + 0.12);
            gain.gain.setValueAtTime(0.18, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(); osc.stop(ctx.currentTime + 0.45);
        } catch (e) {}
    },
    demarrerSonnerieAppel: function() {
        this.arreterSonnerieAppel();
        const jouerCycle = function() {
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = "triangle";
                osc.frequency.setValueAtTime(650, ctx.currentTime);
                osc.frequency.setValueAtTime(820, ctx.currentTime + 0.25);
                gain.gain.setValueAtTime(0.25, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
                osc.connect(gain); gain.connect(ctx.destination);
                osc.start(); osc.stop(ctx.currentTime + 0.8);
            } catch (e) {}
        };
        jouerCycle();
        this.timerAppel = setInterval(jouerCycle, 1600);
    },
    arreterSonnerieAppel: function() {
        if (this.timerAppel) { clearInterval(this.timerAppel); this.timerAppel = null; }
    }
};

function envoyerNotifVerrouillage(titre, corps, onClickAction) {
    if (localStorage.getItem("edusavoir_notifs_lock") === "0") return;
    if (!("Notification" in window)) return;
    if (Notification.permission === "granted") {
        const n = new Notification(titre, { body: corps, tag: "edusavoir-alert" });
        n.onclick = function() { window.focus(); if (onClickAction) onClickAction(); n.close(); };
    } else if (Notification.permission !== "denied") {
        Notification.requestPermission();
    }
}

// Commutateur "Notifications écran de verrouillage" dans Paramètres
const prevParamLock = ouvrirPageParametres;
ouvrirPageParametres = function() {
    prevParamLock();
    const sec = document.getElementById("ecranParametresPro");
    if (!sec) return;
    const estActive = localStorage.getItem("edusavoir_notifs_lock") !== "0";

    const rowLock = creerEl("div", { className: "niche-card" }, "flex-direction:row;align-items:center;margin-top:12px;");
    const txtBox = creerEl("div");
    txtBox.appendChild(creerEl("strong", { textContent: "Notifications écran de verrouillage" }, "font-size:14px;display:block;"));
    txtBox.appendChild(creerEl("span", { textContent: "Alertes messages et appels sur écran verrouillé" }, "font-size:11.5px;color:#64748b;"));
    rowLock.appendChild(txtBox);

    const sw = creerEl("button", { type: "button" }, "width:50px;height:28px;border-radius:999px;border:none;background:" + (estActive ? "#10b981" : "#cbd5e1") + ";position:relative;cursor:pointer;flex-shrink:0;");
    const kb = creerEl("span", {}, "position:absolute;top:3px;left:" + (estActive ? "25px" : "3px") + ";width:22px;height:22px;border-radius:50%;background:#fff;");
    sw.appendChild(kb);
    sw.onclick = async function() {
        const act = localStorage.getItem("edusavoir_notifs_lock") !== "0";
        if (!act && "Notification" in window) await Notification.requestPermission();
        localStorage.setItem("edusavoir_notifs_lock", act ? "0" : "1");
        sw.style.background = act ? "#cbd5e1" : "#10b981";
        kb.style.left = act ? "3px" : "25px";
    };
    rowLock.appendChild(sw);
    sec.appendChild(rowLock);
};

// Sauvegarde réelle des avis et notes 5 étoiles dans Supabase + chargement sur la fiche du prof
const prevEval5 = ouvrirEvaluation5Etoiles;
ouvrirEvaluation5Etoiles = function(prix, nomProf) {
    prevEval5(prix, nomProf);
    const mod = document.getElementById("modalEval5Etoiles");
    if (!mod) return;
    const inpAvis = mod.querySelector("input");
    const btnOk = mod.querySelector("button.btn-primary");
    if (btnOk) {
        const oldClick = btnOk.onclick;
        btnOk.onclick = async function() {
            const texteAvis = (inpAvis && inpAvis.value.trim()) ? inpAvis.value.trim() : "Très bon cours, explications claires.";
            const auteur = nomUserCourant || "Élève vérifié";
            const note = noteEtoileChoisie || 5;

            const cleLocal = "edusavoir_avis_" + (nomProf || "");
            const liste = JSON.parse(localStorage.getItem(cleLocal) || "[]");
            liste.unshift({ auteur: auteur, note: note, texte: texteAvis });
            localStorage.setItem(cleLocal, JSON.stringify(liste));

            try {
                await insererSupabase("messages", {
                    salle: "avis_prof_" + (nomProf || "").toLowerCase().trim(),
                    expediteur: auteur,
                    destinataire: String(note),
                    contenu: texteAvis
                });
            } catch (e) {}

            if (typeof oldClick === "function") oldClick();
        };
    }
};

// Charge les avis réels depuis Supabase avant d'ouvrir la fiche du prof
const prevFicheAvis = ouvrirEspaceCoursPrive;
ouvrirEspaceCoursPrive = async function(prof) {
    if (prof && prof.nom) {
        try {
            const res = await fetch(SB_URL + "/rest/v1/messages?salle=eq." + encodeURIComponent("avis_prof_" + prof.nom.toLowerCase().trim()) + "&select=*&order=id.desc", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (res.ok) {
                const rows = await res.json();
                if (Array.isArray(rows) && rows.length > 0) {
                    const avisSupabase = rows.map(function(r) {
                        return { auteur: r.expediteur || "Élève", note: parseInt(r.destinataire || "5", 10), texte: r.contenu || "" };
                    });
                    localStorage.setItem("edusavoir_avis_" + prof.nom, JSON.stringify(avisSupabase));
                }
            }
        } catch (e) {}
    }
    await prevFicheAvis(prof);
};

// Vérification permanente du bannissement en temps réel (déconnecte immédiatement un compte banni par le PDG)
setInterval(async function() {
    if (!utilisateurActif || !utilisateurActif.telephone || utilisateurActif.role === "admin") return;
    try {
        const res = await fetch(SB_URL + "/rest/v1/utilisateurs?telephone=ilike." + encodeURIComponent(utilisateurActif.telephone.trim()) + "&select=statut", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        const rows = await res.json();
        if (rows && rows[0] && rows[0].statut === "banni") {
            localStorage.removeItem("edusavoir_session");
            alert("Votre compte a été suspendu par la Direction Générale EduSavoir-CI.");
            location.reload();
        }
    } catch (e) {}
}, 8000);
/* ==========================================================================
   SYNC.JS (2/2) — CLOCHE INTERACTIVE, APPELS, LIVES SUPABASE & CHAT IA SOREN
   ========================================================================== */
let listeNotifsRecues = [];

// 1. Cloche de notifications interactive (affiche les messages reçus de EduSavoir-CI -> ouvre le chat)
function ouvrirCentreNotifications() {
    let mod = document.getElementById("modalCentreNotifs");
    if (!mod) { mod = creerEl("div", { id: "modalCentreNotifs", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";

    const box = creerEl("div", { className: "modal-box" }, "max-width:420px;");
    const head = creerEl("div", {}, "display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;");
    head.appendChild(creerEl("h3", { textContent: "Notifications EduSavoir-CI" }, "margin:0;font-size:16px;"));
    head.appendChild(creerEl("button", { type: "button", textContent: "✕", onclick: function() { fermerModal("modalCentreNotifs"); } }, "background:#f1f5f9;border:none;width:30px;height:30px;border-radius:8px;font-weight:800;"));
    box.appendChild(head);

    if (listeNotifsRecues.length === 0) {
        box.appendChild(creerEl("p", { textContent: "Aucune nouvelle notification pour le moment." }, "font-size:13px;color:#64748b;text-align:center;padding:16px 0;"));
    } else {
        listeNotifsRecues.forEach(function(n) {
            const item = creerEl("div", {
                onclick: function() {
                    fermerModal("modalCentreNotifs");
                    if (n.expediteurChat) {
                        const retour = (utilisateurActif && utilisateurActif.role !== "eleve") ? "ecranDashboardProf" : "ecranOfficiel";
                        ouvrirChatDirect(n.expediteurChat, retour);
                    }
                }
            }, "padding:10px 12px;border-radius:12px;background:#eef2ff;border:1px solid #c7d2fe;margin-bottom:8px;cursor:pointer;");
            item.appendChild(creerEl("div", { textContent: "EduSavoir-CI • " + n.heure }, "font-size:10.5px;font-weight:800;color:#4f46e5;margin-bottom:2px;"));
            item.appendChild(creerEl("div", { textContent: n.message }, "font-size:13px;font-weight:700;color:#0f172a;"));
            item.appendChild(creerEl("div", { textContent: "Touchez pour ouvrir le chat →" }, "font-size:11px;color:#059669;font-weight:700;margin-top:4px;"));
            box.appendChild(item);
        });
    }
    mod.appendChild(box);
    mod.classList.add("active");
}

// Rebranche la cloche du haut sur ouvrirCentreNotifications
const prevBarreHaut = mettreAJourBarreHaut;
mettreAJourBarreHaut = function(nomPublic, sousTitre, solde, estProf) {
    prevBarreHaut(nomPublic, sousTitre, solde, estProf);
    const top = document.getElementById("topActions");
    if (top && top.children[2]) {
        top.children[2].onclick = function() {
            top.children[2].style.background = "#f8fafc";
            ouvrirCentreNotifications();
        };
    }
};

// 2. Écoute temps réel globale (Messages, Appels vidéo entrants avec sonnerie, Notifications verrouillage)
(function ecouteGlobaleTempsReel() {
    let dernierIdGlobal = 0;
    setInterval(async function() {
        if (!utilisateurActif) return;
        const monEmail = (utilisateurActif.telephone || "").trim().toLowerCase();
        const monNom = (nomUserCourant || "").trim();
        if (!monEmail && !monNom) return;

        try {
            const query = monEmail
                ? "or=(destinataire.ilike." + encodeURIComponent(monEmail) + ",destinataire.ilike." + encodeURIComponent(monNom) + ")"
                : "destinataire=ilike." + encodeURIComponent(monNom);
            const res = await fetch(SB_URL + "/rest/v1/messages?" + query + "&select=*&order=id.desc&limit=5", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (!res.ok) return;
            const rows = await res.json();
            if (!Array.isArray(rows) || rows.length === 0) return;

            const dernier = rows[0];
            if (dernier.id && dernier.id > dernierIdGlobal) {
                dernierIdGlobal = dernier.id;
                const exp = dernier.expediteur || "Un utilisateur";
                const contenu = dernier.contenu || "";

                if (contenu.indexOf("__APPEL_VIDEO__:") === 0) {
                    AudioSonnerie.demarrerSonnerieAppel();
                    envoyerNotifVerrouillage("Appel vidéo EduSavoir-CI", exp + " vous appelle en vidéo", function() {
                        AudioSonnerie.arreterSonnerieAppel();
                        ouvrirChatDirect(exp, "ecranDashboardProf");
                    });
                    afficherAppelEntrant(exp);
                    const modApp = document.getElementById("modalAppelEntrantPro");
                    if (modApp) {
                        modApp.querySelectorAll("button").forEach(function(b) {
                            const oldFn = b.onclick;
                            b.onclick = function() {
                                AudioSonnerie.arreterSonnerieAppel();
                                if (typeof oldFn === "function") oldFn();
                            };
                        });
                    }
                } else {
                    AudioSonnerie.jouerBipNotif();
                    const msgNotif = "Vous avez reçu un message de " + exp + " : « " + contenu + " »";
                    listeNotifsRecues.unshift({
                        expediteurChat: exp,
                        message: msgNotif,
                        heure: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
                    });
                    const cloche = document.querySelector("#topActions button:nth-child(3)");
                    if (cloche) cloche.style.background = "#fef08a";
                    envoyerNotifVerrouillage("EduSavoir-CI • Nouveau message", msgNotif, function() {
                        ouvrirChatDirect(exp, "ecranDashboardProf");
                    });
                }
            }
        } catch (e) {}
    }, 3000);
})();

// 3. Synchronisation réelle des Lives depuis Supabase (visibles chez tous les élèves de la classe)
async function chargerLivesReelsSupabase() {
    try {
        const res = await fetch(SB_URL + "/rest/v1/lives?en_ligne=eq.true&select=*&order=id.desc", {
            headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
        });
        if (!res.ok) return;
        const rows = await res.json();
        if (!Array.isArray(rows)) return;

        rows.forEach(function(l) {
            const existe = listeLives.some(function(ex) { return ex.id === l.id || (ex.prof === l.prof_nom && ex.titre === l.titre); });
            if (!existe) {
                listeLives.unshift({
                    id: l.id,
                    titre: l.titre || "Cours en Direct",
                    matiere: "Direct",
                    classe: l.classe || "Toutes classes",
                    prof: l.prof_nom || "Enseignant",
                    prix: l.prix || 1000,
                    enLigne: true,
                    vues: 1,
                    categorie: "academique"
                });
            }
        });
        if (utilisateurActif && ongletActifOfficiel === "lives") {
            chargerPlateformeOfficielle("lives");
        }
    } catch (e) {}
}
setInterval(chargerLivesReelsSupabase, 6000);
chargerLivesReelsSupabase();

// 4. Espace Chat plein écran dédié pour "IA Soren" avec bouton d'insertion directe dans la feuille
function ouvrirChatPleinEcranSoren(titreCours, classeCours, zoneRicheCible) {
    let sec = document.getElementById("ecranChatSorenPro");
    if (!sec) { sec = creerEl("section", { id: "ecranChatSorenPro", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:100010;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;overflow:hidden;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid #e2e8f0;background:#0f172a;color:#fff;");
    top.appendChild(creerEl("button", {
        type: "button", textContent: "← Retour au cours",
        onclick: function() { sec.style.display = "none"; sec.classList.remove("active"); }
    }, "background:rgba(255,255,255,0.15);color:#fff;border:none;padding:7px 12px;border-radius:8px;font-weight:700;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: "Soren • Assistant Pédagogique" }, "font-size:13.5px;color:#facc15;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:14px 14px 90px 14px;display:flex;flex-direction:column;gap:10px;min-height:0;");
    fil.appendChild(creerEl("div", {
        textContent: "Bonjour ! Je suis Soren. Demandez-moi de rédiger une leçon, un schéma, un tableau ou un exercice corrigé pour « " + titreCours + " » (" + classeCours + ")."
    }, "align-self:flex-start;background:#fff;border:1px solid #cbd5e1;color:#0f172a;padding:12px 14px;border-radius:16px;font-size:13.5px;max-width:85%;"));
    sec.appendChild(fil);

    const bar = creerEl("div", {}, "position:fixed;bottom:0;left:0;right:0;display:flex;gap:8px;padding:10px 14px;border-top:1px solid #e2e8f0;background:#ffffff;z-index:100012;box-sizing:border-box;");
    const inp = creerEl("input", { type: "text", placeholder: "Demandez un schéma, exercice ou chapitre à Soren..." }, "margin:0;flex:1;padding:11px 14px;border-radius:999px;border:1.5px solid #cbd5e1;background:#f8fafc;");
    const btnSend = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: async function() {
            const q = inp.value.trim();
            if (!q) return;
            fil.appendChild(creerEl("div", { textContent: q }, "align-self:flex-end;background:#4f46e5;color:#fff;padding:10px 14px;border-radius:16px;font-size:13.5px;max-width:82%;"));
            inp.value = "";
            fil.scrollTop = fil.scrollHeight;

            const cardRep = creerEl("div", {}, "align-self:flex-start;background:#ffffff;border:1px solid #cbd5e1;color:#0f172a;padding:12px 14px;border-radius:16px;font-size:13.5px;max-width:88%;white-space:pre-line;line-height:1.55;");
            const txtRep = creerEl("div", { textContent: "Soren rédige votre contenu..." });
            cardRep.appendChild(txtRep);
            fil.appendChild(cardRep);
            fil.scrollTop = fil.scrollHeight;

            const consigne = "Tu es Soren, l'assistant pédagogique officiel des enseignants sur EduSavoir CI. Rédige une réponse complète, claire et structurée pour le cours '" + titreCours + "' (" + classeCours + ").";
            const rep = await interrogerVraieIA(q, consigne);
            txtRep.textContent = rep;

            const btnIns = creerEl("button", {
                type: "button", textContent: "Appliquer & Insérer dans mon cours",
                onclick: function() {
                    if (zoneRicheCible) {
                        const bloc = document.createElement("div");
                        bloc.style.marginTop = "12px";
                        bloc.innerText = rep;
                        zoneRicheCible.appendChild(bloc);
                    }
                    sec.style.display = "none";
                    sec.classList.remove("active");
                }
            }, "margin-top:10px;width:100%;background:#10b981;color:#fff;border:none;padding:9px 12px;border-radius:10px;font-weight:800;font-size:12.5px;cursor:pointer;");
            cardRep.appendChild(btnIns);
            fil.scrollTop = fil.scrollHeight;
        }
    }, "width:44px;height:44px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;flex-shrink:0;");
    btnSend.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp);
    bar.appendChild(btnSend);
    sec.appendChild(bar);

    sec.style.display = "flex";
    sec.classList.add("active");
}

const prevBlocSorenPage = ouvrirFeuilleBlocNotes;
ouvrirFeuilleBlocNotes = function(titre, classe, prix, contenuExistant) {
    prevBlocSorenPage(titre, classe, prix, contenuExistant);
    const ed = document.getElementById("editeurDocumentOfficiel");
    if (!ed) return;
    const zoneRiche = ed.querySelector("div[contenteditable='true']");
    const btnSoren = ed.querySelector(".btn-soren-toolbar");
    if (btnSoren) {
        btnSoren.onclick = function() {
            ouvrirChatPleinEcranSoren(titre, classe, zoneRiche);
        };
    }
};
