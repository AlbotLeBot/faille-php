/* Page « Fuite de données » : jeu « Vrai ou faux message ? ». Nécessite script.js.
   Tous les messages, expéditeurs et liens sont fictifs. */

var MESSAGES = [
  { canal: "SMS", from: "Numéro inconnu",
    texte: ["Aide régionale bloquée ! Confirmez votre RIB dans les 2 heures pour la recevoir :"],
    lien: "aide-regionale-paiement.exemple-fictif.test/rib",
    piege: true,
    indices: ["Expéditeur inconnu.", "Urgence (« dans les 2 heures »).", "Demande de RIB par message.", "Adresse de lien étrange, qui n'a rien d'officiel."] },
  { canal: "SMS", from: "Secrétariat du lycée (numéro enregistré dans ton téléphone)",
    texte: ["Bonjour, ton rendez-vous avec la vie scolaire est déplacé à jeudi 10 h. Passe au secrétariat si tu as une question."],
    lien: "",
    piege: false,
    indices: ["Expéditeur connu et déjà enregistré.", "Aucun lien à ouvrir.", "Aucune information personnelle demandée.", "Pas d'urgence ni de menace."] },
  { canal: "E-mail", from: "support@carte-jeune-paiement.exemple-fictif.test",
    objet: "URGENT : votre carte est suspendue",
    texte: ["Cher utilisateur, votre carte est suspendue.", "Connectez-vous maintenant avec votre mot de passe pour la réactiver :"],
    lien: "liens-courts.test/aB3x",
    piege: true,
    indices: ["Adresse d'expéditeur bizarre, avec une fin de domaine inhabituelle.", "Message d'urgence en majuscules.", "Lien raccourci : on ne voit pas où il mène.", "Demande de mot de passe : un vrai service ne la demande jamais par message."] },
  { canal: "E-mail", from: "notifications de ma banque (adresse habituelle)",
    objet: "Un virement a été effectué",
    texte: ["Bonjour, un virement de 25 € a été effectué depuis votre compte.", "Si vous ne le reconnaissez pas, ouvrez l'application habituelle de votre banque ou appelez le numéro au dos de votre carte."],
    lien: "",
    piege: false,
    indices: ["Adresse habituelle de l'expéditeur.", "Aucun lien à cliquer : on est invité à passer par l'application habituelle.", "Aucune demande de mot de passe ni de RIB.", "Ton calme, sans menace."] },
  { canal: "E-mail", from: "indemnisation@donnees-fuitees.exemple-fictif.test",
    objet: "Vos donnees ont fuitée !!!",
    texte: ["Cher client, vos donnees ont fuitée. Pour recevoir une indemnisation, cliquez ici et répondez avec votre mot de passe :"],
    lien: "indemnisation-recuperer-vite.exemple-fictif.test",
    piege: true,
    indices: ["Expéditeur et adresse de lien inventés, sans rapport avec un organisme officiel.", "Fautes d'orthographe (« donnees », « fuitée »).", "Promesse d'argent pour te faire cliquer.", "Demande de mot de passe."] },
  { canal: "SMS", from: "Numéro inconnu",
    texte: ["Votre contrat d'apprentissage doit être mis à jour. Répondez à ce message avec une photo de votre carte d'identité et de votre RIB."],
    lien: "",
    piege: true,
    indices: ["Expéditeur inconnu.", "Demande de documents très sensibles (carte d'identité, RIB) par SMS.", "Un vrai organisme passerait par un canal officiel, pas par une réponse à un SMS."] }
];

function buildMessages() {
  var box = document.getElementById("msgs");
  var answers = {};
  var score = 0;
  var scoreEl = document.getElementById("game-score");
  box.innerHTML = "";
  scoreEl.textContent = "";

  MESSAGES.forEach(function (m, i) {
    var art = document.createElement("article");
    art.className = "msg";
    var h = document.createElement("h3");
    h.className = "sr-only";
    h.textContent = "Message " + (i + 1) + " sur " + MESSAGES.length;
    art.appendChild(h);

    var meta = document.createElement("p");
    meta.className = "msg-meta";
    meta.textContent = m.canal + " · De : " + m.from + (m.objet ? " · Objet : " + m.objet : "");
    art.appendChild(meta);

    var bub = document.createElement("div");
    bub.className = "bubble";
    m.texte.forEach(function (t) {
      var p = document.createElement("p");
      p.textContent = t;
      bub.appendChild(p);
    });
    if (m.lien) {
      var p2 = document.createElement("p");
      var s = document.createElement("span");
      s.className = "fakelink";
      s.textContent = m.lien;
      p2.appendChild(s);
      bub.appendChild(p2);
    }
    art.appendChild(bub);

    var actions = document.createElement("div");
    actions.className = "msg-actions";
    var fb = document.createElement("div");
    fb.className = "msg-fb";
    fb.setAttribute("role", "status");
    fb.setAttribute("aria-live", "polite");

    [["Fiable", false], ["Piège", true]].forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-ghost btn-sm";
      b.textContent = c[0];
      b.setAttribute("aria-label", c[0] + " : message " + (i + 1));
      b.addEventListener("click", function () {
        if (answers[i] !== undefined) return;
        answers[i] = c[1];
        var ok = (c[1] === m.piege);
        if (ok) score++;
        art.classList.add(ok ? "right" : "wrong");
        Array.prototype.forEach.call(actions.querySelectorAll("button"), function (x) { x.disabled = true; });
        fb.innerHTML = "";
        var st = document.createElement("strong");
        st.textContent = (ok ? "Bonne réponse. " : "Raté. ") + "Ce message est " + (m.piege ? "un piège." : "fiable.");
        fb.appendChild(st);
        var ul = document.createElement("ul");
        m.indices.forEach(function (t) {
          var li = document.createElement("li");
          li.textContent = t;
          ul.appendChild(li);
        });
        fb.appendChild(ul);
        var done = Object.keys(answers).length;
        scoreEl.textContent = done === MESSAGES.length
          ? "Terminé : " + score + " / " + MESSAGES.length + (score === MESSAGES.length ? ". Bravo, tu as l'œil." : ". Relis les indices pour t'améliorer.")
          : "Score provisoire : " + score + " / " + done;
      });
      actions.appendChild(b);
    });
    art.appendChild(actions);
    art.appendChild(fb);
    box.appendChild(art);
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("msgs")) {
      buildMessages();
      document.getElementById("game-reset").addEventListener("click", buildMessages);
    }
  });
}

if (typeof module !== "undefined" && module.exports) { module.exports = { MESSAGES: MESSAGES }; }
