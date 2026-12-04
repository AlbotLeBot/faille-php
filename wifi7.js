/* Page « Wi-Fi 7 » : outil « Le maillon le plus lent ». Nécessite script.js.
   Aucune valeur par défaut : seuls les débits saisis par l'élève sont utilisés. */

/* Lit un débit saisi. Retourne { etat, valeur }.
   etat : "vide" | "ok" | "invalide" | "negatif" | "zero" */
function parseDebit(brut) {
  var s = String(brut == null ? "" : brut).replace(/\s+/g, "").replace(",", ".");
  if (s === "") return { etat: "vide" };
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return { etat: "invalide" };
  var n = Number(s);
  if (!isFinite(n)) return { etat: "invalide" };
  if (n < 0) return { etat: "negatif" };
  if (n === 0) return { etat: "zero" };
  return { etat: "ok", valeur: n };
}

/* entrees = [{ nom, brut }]
   Retourne { statut: "erreur" | "insuffisant" | "ok", erreurs, valides, min, max, plusLents, tous egaux } */
function analyserDebits(entrees) {
  var erreurs = [], valides = [];
  entrees.forEach(function (e) {
    var r = parseDebit(e.brut);
    if (r.etat === "ok") valides.push({ nom: e.nom, valeur: r.valeur });
    else if (r.etat !== "vide") erreurs.push({ nom: e.nom, etat: r.etat });
  });
  if (erreurs.length) return { statut: "erreur", erreurs: erreurs, valides: valides };
  if (valides.length < 2) return { statut: "insuffisant", erreurs: [], valides: valides };
  var min = Infinity, max = -Infinity;
  valides.forEach(function (v) { if (v.valeur < min) min = v.valeur; if (v.valeur > max) max = v.valeur; });
  var plusLents = valides.filter(function (v) { return v.valeur === min; }).map(function (v) { return v.nom; });
  return { statut: "ok", erreurs: [], valides: valides, min: min, max: max, plusLents: plusLents, egaux: min === max };
}

/* 1234.5 -> "1 234,5" */
function formatDebit(n) {
  var parts = String(n).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return parts.join(",");
}

function messageErreur(err) {
  var texte = {
    invalide: "ce n'est pas un nombre. Écris par exemple 250 ou 12,5.",
    negatif: "un débit ne peut pas être négatif. Écris un nombre positif.",
    zero: "un débit de 0 ne permet pas de comparer. Écris un nombre plus grand que 0."
  };
  return "Case « " + err.nom + " » : " + texte[err.etat];
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("chain-form");
    if (!form) return;
    var res = document.getElementById("chain-result");
    var champs = [
      { id: "d-internet", nom: "Connexion internet" },
      { id: "d-wifi", nom: "Wi-Fi" },
      { id: "d-appareil", nom: "Appareil" }
    ];

    function vider() {
      res.textContent = "";
      res.className = "result";
    }

    function afficher(classe, titre, lignes) {
      res.textContent = "";
      res.className = "result show " + classe;
      var st = document.createElement("strong");
      st.textContent = titre;
      res.appendChild(st);
      lignes.forEach(function (t) {
        var p = document.createElement("p");
        p.textContent = t;
        res.appendChild(p);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var r = analyserDebits(champs.map(function (c) {
        return { nom: c.nom, brut: document.getElementById(c.id).value };
      }));

      if (r.statut === "erreur") {
        afficher("err", "Il y a un souci dans ce que tu as écrit", r.erreurs.map(messageErreur));
        return;
      }
      if (r.statut === "insuffisant") {
        afficher("err", "Il me faut au moins 2 débits", ["Remplis au moins 2 cases pour comparer, par exemple ta connexion internet et ton Wi-Fi."]);
        return;
      }

      var lignes = r.egaux
        ? ["Les débits que tu as saisis sont tous égaux : aucun maillon n'est plus lent que les autres. Le débit réel est limité à " + formatDebit(r.min) + " Mbit/s."]
        : ["Le débit réel est limité par le maillon le plus faible : " + r.plusLents.join(" et ") + ", à " + formatDebit(r.min) + " Mbit/s."];
      lignes.push("Un maillon plus rapide ne rattrape pas le plus lent. Ces valeurs sont celles que tu as saisies.");
      afficher("ok", "Débit réel limité à " + formatDebit(r.min) + " Mbit/s", lignes);

      var bars = document.createElement("div");
      bars.className = "bars";
      r.valides.forEach(function (v) {
        var lent = v.valeur === r.min && !r.egaux;
        var row = document.createElement("div");
        row.className = "bar-row" + (lent ? " slow" : "");
        var lab = document.createElement("span");
        lab.className = "bar-label";
        lab.textContent = v.nom + " : " + formatDebit(v.valeur) + " Mbit/s" + (lent ? " (le plus lent)" : "");
        var track = document.createElement("span");
        track.className = "bar-track";
        track.setAttribute("aria-hidden", "true");
        var fill = document.createElement("span");
        fill.className = "bar-fill";
        fill.style.width = Math.max(3, Math.round(v.valeur / r.max * 100)) + "%";
        track.appendChild(fill);
        row.appendChild(lab);
        row.appendChild(track);
        bars.appendChild(row);
      });
      res.appendChild(bars);
    });

    document.getElementById("chain-reset").addEventListener("click", function () {
      champs.forEach(function (c) { document.getElementById(c.id).value = ""; });
      vider();
      document.getElementById(champs[0].id).focus();
    });
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { parseDebit: parseDebit, analyserDebits: analyserDebits, formatDebit: formatDebit };
}
