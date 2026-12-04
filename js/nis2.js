/* Page « NIS2 » : exercice « Vrai ou faux ? ». Nécessite script.js.
   Les affirmations reposent sur la revue de presse, corrigée par les sources (report du 7 octobre, adoption du 17 novembre). */

var AFFIRMATIONS = [
  { t: "NIS2 est une loi inventée par la France.", v: false,
    e: "NIS2 est une directive européenne. Chaque pays, dont la France, doit ensuite l'appliquer dans sa propre loi." },
  { t: "La France aurait dû appliquer NIS2 avant le 17 octobre 2024.", v: true,
    e: "C'était la date limite. La France a du retard." },
  { t: "La loi française sur NIS2 est déjà votée depuis 2024.", v: false,
    e: "Le 17 octobre 2024 était la date limite, pas la date du vote. L'examen prévu à l'Assemblée le 7 octobre 2026 a été reporté. Le texte n'a été adopté en première lecture que le 17 novembre 2026, et le parcours n'est pas terminé." },
  { t: "En juillet 2026, la Commission européenne a renvoyé la France devant la justice européenne pour son retard.", v: true,
    e: "C'est bien ce qui s'est passé en juillet 2026, à cause du retard pour appliquer la directive." },
  { t: "L'ANSSI a publié un guide de bonnes pratiques appelé ReCyF.", v: true,
    e: "L'ANSSI, l'agence française de cybersécurité, a publié ce guide en attendant que la loi soit votée." },
  { t: "L'Assemblée nationale a adopté le texte en première lecture le 17 novembre 2026.", v: true,
    e: "C'est exact. Ce n'est pas la fin du parcours : une commission mixte paritaire (CMP) doit encore se réunir, sans date donnée." }
];

/* Logique pure (testable avec node) */
function checkAnswer(item, reponse) {
  return reponse === item.v;
}

/* reponses = { indice: true|false } ; ne compte que les réponses données */
function computeScore(data, reponses) {
  var bons = 0, repondues = 0;
  data.forEach(function (item, i) {
    if (reponses[i] === undefined) return;
    repondues++;
    if (checkAnswer(item, reponses[i])) bons++;
  });
  return { bons: bons, repondues: repondues, total: data.length, fini: repondues === data.length };
}

function buildVF() {
  var box = document.getElementById("vf");
  var scoreEl = document.getElementById("vf-score");
  var reponses = {};
  box.textContent = "";
  scoreEl.textContent = "";

  AFFIRMATIONS.forEach(function (item, i) {
    var art = document.createElement("article");
    art.className = "msg";
    var h = document.createElement("h3");
    h.className = "sr-only";
    h.textContent = "Affirmation " + (i + 1) + " sur " + AFFIRMATIONS.length;
    art.appendChild(h);

    var bub = document.createElement("div");
    bub.className = "bubble";
    var p = document.createElement("p");
    p.textContent = (i + 1) + ". " + item.t;
    bub.appendChild(p);
    art.appendChild(bub);

    var actions = document.createElement("div");
    actions.className = "msg-actions";
    var fb = document.createElement("div");
    fb.className = "msg-fb";
    fb.setAttribute("role", "status");
    fb.setAttribute("aria-live", "polite");

    [["Vrai", true], ["Faux", false]].forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-ghost btn-sm";
      b.textContent = c[0];
      b.setAttribute("aria-label", c[0] + " : affirmation " + (i + 1));
      b.addEventListener("click", function () {
        if (reponses[i] !== undefined) return;
        reponses[i] = c[1];
        var ok = checkAnswer(item, c[1]);
        art.classList.add(ok ? "right" : "wrong");
        Array.prototype.forEach.call(actions.querySelectorAll("button"), function (x) { x.disabled = true; });
        fb.textContent = "";
        var st = document.createElement("strong");
        st.textContent = (ok ? "Bonne réponse. " : "Raté. ") + "Cette affirmation est " + (item.v ? "vraie." : "fausse.");
        fb.appendChild(st);
        var ex = document.createElement("p");
        ex.textContent = item.e;
        fb.appendChild(ex);
        var s = computeScore(AFFIRMATIONS, reponses);
        scoreEl.textContent = s.fini
          ? "Terminé : " + s.bons + " / " + s.total + (s.bons === s.total ? ". Bravo, tu as tout compris." : ". Relis les corrections pour t'améliorer.")
          : "Score provisoire : " + s.bons + " / " + s.repondues;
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
    if (document.getElementById("vf")) {
      buildVF();
      document.getElementById("vf-reset").addEventListener("click", buildVF);
    }
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { AFFIRMATIONS: AFFIRMATIONS, checkAnswer: checkAnswer, computeScore: computeScore };
}
