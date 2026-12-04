/* Revue de presse cyber : fonctions communes à toutes les pages. Aucune dépendance. */

var Site = (function () {
  function reduced() {
    return typeof window !== "undefined" && !!window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* 515000 -> "515 000" (espace fine insécable) */
  function fmt(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  /* Compteurs animés : <span data-to="515000">515 000</span>
     Le texte final est déjà dans le HTML (lisible sans JS). */
  function initCounters() {
    var els = document.querySelectorAll("[data-to]");
    Array.prototype.forEach.call(els, function (el) {
      var to = parseInt(el.getAttribute("data-to"), 10);
      if (reduced() || isNaN(to)) { el.textContent = fmt(to); return; }
      var start = null, dur = 1800;
      function tick(t) {
        if (start === null) start = t;
        var k = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(Math.round(to * eased));
        if (k < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* Quiz QCM : data = [{q, o:[...], a:index, e:"explication"}] */
  function buildQuiz(data) {
    var box = document.getElementById("quiz-questions");
    box.innerHTML = "";
    data.forEach(function (item, i) {
      var fs = document.createElement("fieldset");
      fs.className = "q";
      var lg = document.createElement("legend");
      lg.textContent = (i + 1) + ". " + item.q;
      fs.appendChild(lg);
      item.o.forEach(function (txt, j) {
        var lab = document.createElement("label");
        lab.className = "opt";
        var inp = document.createElement("input");
        inp.type = "radio"; inp.name = "q" + i; inp.value = j;
        lab.appendChild(inp);
        lab.appendChild(document.createTextNode(txt));
        fs.appendChild(lab);
      });
      var ex = document.createElement("p");
      ex.className = "expl"; ex.hidden = true; ex.id = "expl" + i;
      fs.appendChild(ex);
      box.appendChild(fs);
    });
    document.getElementById("quiz-score").textContent = "";
  }

  function gradeQuiz(data, lowMsg) {
    var score = 0, unanswered = 0;
    data.forEach(function (item, i) {
      var opts = document.querySelectorAll('input[name="q' + i + '"]');
      var chosen = -1;
      Array.prototype.forEach.call(opts, function (o) { if (o.checked) chosen = parseInt(o.value, 10); });
      Array.prototype.forEach.call(opts, function (o, j) {
        var lab = o.parentNode;
        lab.classList.remove("right", "wrong");
        if (j === item.a) lab.classList.add("right");
        else if (j === chosen) lab.classList.add("wrong");
      });
      var ex = document.getElementById("expl" + i);
      ex.hidden = false;
      if (chosen === -1) { unanswered++; ex.textContent = "Pas de réponse. Bonne réponse : " + item.o[item.a] + ". " + item.e; }
      else if (chosen === item.a) { score++; ex.textContent = "Bonne réponse. " + item.e; }
      else { ex.textContent = "Mauvaise réponse. Bonne réponse : " + item.o[item.a] + ". " + item.e; }
    });
    var msg = score === data.length ? "Parfait, tu as tout compris."
            : score >= Math.ceil(data.length * 2 / 3) ? "Bien joué, relis les corrections pour finir."
            : lowMsg;
    var out = document.getElementById("quiz-score");
    out.innerHTML = "";
    out.appendChild(document.createTextNode("Score : " + score + " / " + data.length));
    var p = document.createElement("p");
    p.textContent = msg + (unanswered ? " (" + unanswered + " question(s) sans réponse.)" : "");
    out.appendChild(p);
  }

  function initQuiz(data, lowMsg) {
    var form = document.getElementById("quiz-form");
    if (!form) return;
    buildQuiz(data);
    form.addEventListener("submit", function (e) { e.preventDefault(); gradeQuiz(data, lowMsg); });
    document.getElementById("quiz-reset").addEventListener("click", function () { buildQuiz(data); });
  }

  return { reduced: reduced, fmt: fmt, initCounters: initCounters, initQuiz: initQuiz };
})();

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () { Site.initCounters(); });
}

if (typeof module !== "undefined" && module.exports) { module.exports = { Site: Site }; }
