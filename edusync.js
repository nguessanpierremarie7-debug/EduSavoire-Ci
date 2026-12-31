/* ==========================================================================
   EDUSYNC.JS (1/2) — SONNERIES, NOTIFS, PAIEMENTS +80% & LIVES SUPABASE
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

// 1. Enregistrement réel des Lives dans Supabase (avec affichage précis si erreur de colonne)
ouvrirConfigurationLiveProf = function() {
    let mod = document.getElementById("modalConfigLiveProf");
    if (!mod) { mod = creerEl("div", { id: "modalConfigLiveProf", className: "modal" }); document.body.appendChild(mod); }
    mod.innerHTML = "";
    const box = creerEl("div", { className: "modal-box" }, "max-width:400px;");
    box.appendChild(creerEl("h3", { textContent: "Démarrer un Cours en Direct" }, "margin-bottom:10px;"));
    const t = creerEl("input", { type: "text", placeholder: "Titre du Live" }, "margin-bottom:8px;");
    const cl = creerEl("input", { type: "text", placeholder: "Classe (ex: 3ème, Terminale D)" }, "margin-bottom:8px;");
    const pr = creerEl("input", { type: "number", placeholder: "Tarif FCFA", value: "1000" }, "margin-bottom:12px;");
    box.appendChild(t); box.appendChild(cl); box.appendChild(pr);

    const btnGo = creerEl("button", {
        type: "button", className: "btn btn-primary", textContent: "Lancer le Live",
        onclick: async function() {
            const titreL = t.value.trim() || "Cours en Direct";
            const classeL = cl.value.trim() || "Toutes";
            const prixL = parseInt(pr.value || "1000", 10);
            const profNom = nomUserCourant || "Enseignant";
            btnGo.innerText = "Enregistrement Supabase..."; btnGo.disabled = true;

            try {
                const res = await fetch(SB_URL + "/rest/v1/lives", {
                    method: "POST",
                    headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json", "Prefer": "return=representation" },
                    body: JSON.stringify({ prof_nom: profNom, titre: titreL, classe: classeL, prix: prixL, en_ligne: true })
                });
                if (!res.ok) {
                    const err = await res.json();
                    btnGo.innerText = "Lancer le Live"; btnGo.disabled = false;
                    return afficherMessagePro("Erreur table lives Supabase", (err.message || err.details || JSON.stringify(err)), "erreur");
                }
                const rows = await res.json();
                const idCree = (rows && rows[0] && rows[0].id) ? rows[0].id : Date.now();
                liveActifProfId = idCree;
                listeLives.unshift({ id: idCree, titre: titreL, matiere: "Direct", classe: classeL, prof: profNom, prix: prixL, enLigne: true, vues: 1, categorie: "academique" });
                fermerModal("modalConfigLiveProf");
                ouvrirSalleLivePro(titreL, profNom, prixL, 1, true);
            } catch (e) {
                btnGo.innerText = "Lancer le Live"; btnGo.disabled = false;
                afficherMessagePro("Erreur réseau Supabase", e.message, "erreur");
            }
        }
    }, "width:100%;margin-bottom:6px;");
    box.appendChild(btnGo);
    box.appendChild(creerEl("button", { type: "button", textContent: "Annuler", onclick: function() { fermerModal("modalConfigLiveProf"); } }, "width:100%;background:#f1f5f9;padding:8px;border-radius:10px;border:none;"));
    mod.appendChild(box); mod.classList.add("active");
};

// 2. Paiement cours privé : débite l'élève ET crédite réellement +80% au professeur dans Supabase
lancerLectureCoursPrive = function(prof) {
    if (soldeEleve < prof.tarif) {
        return afficherMessagePro("Solde insuffisant (" + soldeEleve + " FCFA)", "Rechargez votre compte pour ouvrir ce cours privé (" + prof.tarif + " FCFA).", "erreur");
    }
    soldeEleve -= prof.tarif;
    const topS = document.getElementById("topSoldeEleve");
    if (topS) topS.innerText = soldeEleve;
    synchroniserProfilSupabase({ solde: soldeEleve });
    enregistrerHistMembre("Cours Privé : " + prof.specialite + " (" + prof.nom + ")", "-" + prof.tarif);

    const gainNet = Math.round(prof.tarif * 0.80);
    const emailProf = extraireEmailProfDepuisCours(prof);
    const filtreProf = emailProf ? ("telephone=ilike." + encodeURIComponent(emailProf)) : ("prenom=ilike." + encodeURIComponent((prof.nom || "").split(" ")[0].trim()));

    fetch(SB_URL + "/rest/v1/utilisateurs?" + filtreProf + "&select=*", {
        headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
    }).then(function(r) { return r.json(); }).then(function(rows) {
        const cible = Array.isArray(rows) ? rows.find(function(x) { return x.role !== "eleve"; }) : null;
        if (cible && cible.telephone) {
            const nvSolde = (cible.solde || 0) + gainNet;
            fetch(SB_URL + "/rest/v1/utilisateurs?telephone=ilike." + encodeURIComponent(cible.telephone), {
                method: "PATCH",
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json" },
                body: JSON.stringify({ solde: nvSolde })
            });
        }
    }).catch(function() {});

    let sec = document.getElementById("ecranCoursPriveDetail");
    if (!sec) { sec = creerEl("section", { id: "ecranCoursPriveDetail", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#ffffff;z-index:99993;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;";

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #e2e8f0;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() { allerEcran("ecranOfficiel"); ouvrirEvaluation5Etoiles(prof.tarif, prof.nom); }
    }, "padding:6px 12px;font-size:12px;"));
    const lg = creerEl("div"); lg.innerHTML = LOGO_ACADEMIQUE;
    top.appendChild(lg); sec.appendChild(top);

    const corps = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;padding:18px 20px 120px 20px;font-family:Georgia,serif;font-size:15.5px;line-height:1.8;color:#0f172a;");
    const contenuPropre = (prof.resume || "").replace(/<!--PROF_EMAIL:[^>]+-->/g, "");
    corps.innerHTML = '<div style="font-family:sans-serif;border-bottom:2px solid #4f46e5;padding-bottom:10px;margin-bottom:14px;"><h2 style="margin:0;font-size:18px;">' + esc(prof.specialite) + '</h2><div style="font-size:12px;color:#64748b;">Professeur : ' + esc(prof.nom) + ' • ' + esc(prof.classe) + '</div></div>' + contenuPropre;
    sec.appendChild(corps);

    const destinataireCible = emailProf || prof.nom;
    const dock = creerEl("div", {}, "position:fixed;bottom:24px;right:18px;background:rgba(15,23,42,0.92);padding:8px 12px;border-radius:999px;display:flex;align-items:center;gap:12px;z-index:99995;box-shadow:0 10px 28px rgba(0,0,0,0.3);");
    const btnChat = creerEl("button", { type: "button", onclick: function() { ouvrirChatDirect(destinataireCible, "ecranCoursPriveDetail"); } }, "width:48px;height:48px;border-radius:50%;background:#4f46e5;color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnChat.innerHTML = SVG_ICONS.chat;

    const btnAppel = creerEl("button", {
        type: "button",
        onclick: async function() {
            if (!prof.enLigne) return afficherMessagePro("Professeur hors ligne", prof.nom + " est hors ligne.", "info");
            const monIdentifiant = (utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : (nomUserCourant || "Élève");
            await insererSupabase("messages", {
                salle: "appel_direct",
                expediteur: monIdentifiant,
                destinataire: destinataireCible,
                contenu: "__APPEL_VIDEO__:" + (nomUserCourant || monIdentifiant)
            });
            ouvrirSalleLivePro("Appel Privé : " + prof.specialite, prof.nom, prof.tarif, 2, false);
        }
    }, "width:48px;height:48px;border-radius:50%;background:#10b981;color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;");
    btnAppel.innerHTML = SVG_ICONS.video;

    dock.appendChild(btnChat);
    dock.appendChild(btnAppel);
    sec.appendChild(dock);
    allerEcran("ecranCoursPriveDetail");
};


/* ==========================================================================
   EDUSYNC.JS (2/2) — CHAT TEMPS RÉEL, SONNERIE APPEL & BOUTON SUPPRIMER COURS
   ========================================================================== */
let listeNotifsRecues = [];

// 1. Chat Direct temps réel unifié (fonctionne par email ou par nom entre PC et Mobile)
ouvrirChatDirect = function(destinataireCible, ecranRetour) {
    if (intervalChatSync) { clearInterval(intervalChatSync); intervalChatSync = null; }
    let sec = document.getElementById("ecranChatDirectPro");
    if (!sec) { sec = creerEl("section", { id: "ecranChatDirectPro", className: "screen" }); document.body.appendChild(sec); }
    sec.innerHTML = "";
    sec.style.cssText = "position:fixed;inset:0;width:100vw;height:100dvh;background:#f8fafc;z-index:999999;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;overflow:hidden;";

    const monId = ((utilisateurActif && utilisateurActif.telephone) ? utilisateurActif.telephone : (nomUserCourant || "membre")).trim().toLowerCase();
    const cibleId = (destinataireCible || "").trim().toLowerCase();
    const salleId = [monId, cibleId].sort().join("__");

    const top = creerEl("div", {}, "flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid #e2e8f0;background:#ffffff;z-index:2;");
    top.appendChild(creerEl("button", {
        type: "button", className: "btn btn-outline", textContent: "← Retour",
        onclick: function() {
            if (intervalChatSync) { clearInterval(intervalChatSync); intervalChatSync = null; }
            sec.classList.remove("active");
            sec.style.display = "none";
            if (ecranRetour) allerEcran(ecranRetour);
        }
    }, "padding:6px 12px;font-size:12px;"));
    top.appendChild(creerEl("strong", { textContent: destinataireCible }, "font-size:14px;color:#0f172a;"));
    top.appendChild(creerEl("span", { textContent: "En direct" }, "font-size:11px;font-weight:800;color:#10b981;"));
    sec.appendChild(top);

    const fil = creerEl("div", {}, "flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 14px 90px 14px;display:flex;flex-direction:column;gap:8px;min-height:0;");
    sec.appendChild(fil);

    async function chargerFilSupabase() {
        try {
            const res = await fetch(SB_URL + "/rest/v1/messages?salle=eq." + encodeURIComponent(salleId) + "&select=*&order=id.asc", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (!res.ok) return;
            const msgs = await res.json();
            if (!Array.isArray(msgs)) return;
            fil.innerHTML = "";
            msgs.forEach(function(m) {
                const estMoi = (m.expediteur || "").trim().toLowerCase() === monId;
                const b = creerEl("div", {}, "align-self:" + (estMoi ? "flex-end" : "flex-start") + ";background:" + (estMoi ? "#4f46e5" : "#ffffff") + ";color:" + (estMoi ? "#ffffff" : "#0f172a") + ";border:" + (estMoi ? "none" : "1px solid #cbd5e1") + ";padding:10px 14px;border-radius:15px;font-size:13.5px;max-width:80%;");
                b.textContent = m.contenu || "";
                fil.appendChild(b);
            });
            fil.scrollTop = fil.scrollHeight;
        } catch (e) {}
    }

    const bar = creerEl("div", {}, "position:fixed;bottom:0;left:0;right:0;display:flex;gap:8px;padding:10px 14px;border-top:1px solid #e2e8f0;background:#ffffff;z-index:1000000;box-sizing:border-box;");
    const inp = creerEl("input", { type: "text", placeholder: "Écrire un message..." }, "margin:0;flex:1;padding:11px 14px;border-radius:999px;border:1.5px solid #cbd5e1;background:#f8fafc;");
    const btnS = creerEl("button", {
        type: "button", className: "btn btn-primary",
        onclick: async function() {
            const val = inp.value.trim();
            if (!val) return;
            inp.value = "";
            try {
                const res = await fetch(SB_URL + "/rest/v1/messages", {
                    method: "POST",
                    headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json" },
                    body: JSON.stringify({ salle: salleId, expediteur: monId, destinataire: cibleId, contenu: val })
                });
                if (!res.ok) {
                    const err = await res.json();
                    return afficherMessagePro("Erreur table messages", err.message || "Vérifiez la table messages dans Supabase.", "erreur");
                }
            } catch (e) {}
            chargerFilSupabase();
        }
    }, "width:44px;height:44px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;flex-shrink:0;");
    btnS.innerHTML = SVG_ICONS.send;
    bar.appendChild(inp);
    bar.appendChild(btnS);
    sec.appendChild(bar);

    sec.style.display = "flex";
    sec.classList.add("active");
    chargerFilSupabase();
    intervalChatSync = setInterval(chargerFilSupabase, 2500);
};

// 2. Écoute en temps réel des messages & appels entrants (PC <-> Mobile)
(function ecouteTempsReelUnifiee() {
    let dernierIdRecu = 0;
    setInterval(async function() {
        if (!utilisateurActif) return;
        const monEmail = (utilisateurActif.telephone || "").trim().toLowerCase();
        const monNom = (nomUserCourant || "").trim().toLowerCase();
        if (!monEmail && !monNom) return;

        try {
            const filtre = monEmail
                ? "or=(destinataire.ilike." + encodeURIComponent(monEmail) + ",destinataire.ilike." + encodeURIComponent(monNom) + ")"
                : "destinataire.ilike." + encodeURIComponent(monNom);
            const res = await fetch(SB_URL + "/rest/v1/messages?" + filtre + "&select=*&order=id.desc&limit=3", {
                headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            });
            if (!res.ok) return;
            const rows = await res.json();
            if (!Array.isArray(rows) || rows.length === 0) return;

            const d = rows[0];
            if (d.id && d.id > dernierIdRecu) {
                dernierIdRecu = d.id;
                const exp = d.expediteur || "Un utilisateur";
                const txt = d.contenu || "";

                if (txt.indexOf("__APPEL_VIDEO__:") === 0) {
                    AudioSonnerie.demarrerSonnerieAppel();
                    envoyerNotifVerrouillage("Appel vidéo EduSavoir-CI", "Appel entrant de " + exp, function() {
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
                    const msgAlert = "Vous avez reçu un message de " + exp + " : « " + txt + " »";
                    listeNotifsRecues.unshift({
                        expediteurChat: exp,
                        message: msgAlert,
                        heure: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
                    });
                    const cloche = document.querySelector("#topActions button:nth-child(3)");
                    if (cloche) cloche.style.background = "#fef08a";
                    envoyerNotifVerrouillage("EduSavoir-CI • Nouveau message", msgAlert, function() {
                        ouvrirChatDirect(exp, "ecranDashboardProf");
                    });
                }
            }
        } catch (e) {}
    }, 2500);
})();

// 3. Verrouille le Type d'enseignement exact (Collège/Lycée) et le bouton Supprimer sur le Dashboard Prof
setInterval(function() {
    const dash = document.getElementById("ecranDashboardProf");
    if (!dash || !utilisateurActif || utilisateurActif.role === "eleve" || utilisateurActif.role === "admin") return;

    const cycleExact = lireCycleProfesseur(utilisateurActif);
    dash.querySelectorAll("div").forEach(function(row) {
        if (row.firstElementChild && row.firstElementChild.textContent === "Type d'enseignement" && row.lastElementChild) {
            if (row.lastElementChild.textContent !== cycleExact) {
                row.lastElementChild.textContent = cycleExact;
            }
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
                    construireDashboardProfComplet(utilisateurActif);
                    afficherMessagePro("Cours supprimé", "Le cours « " + coursCible.specialite + " » a été supprimé.", "info");
                }
            }, "margin-left:6px;background:#fee2e2;color:#dc2626;border:none;padding:5px 10px;border-radius:8px;font-size:11.5px;font-weight:700;cursor:pointer;");
            btnMod.parentNode.appendChild(btnDel);
        }
    });
}, 1200);
