/* Page « Microsoft » : exercice « Par quoi je commence ? ». Nécessite script.js.
   Les machines sont fictives. */

var MACHINES = [
  { id: "vpn", nom: "Serveur VPN", desc: "Permet aux employés de se connecter de l'extérieur.", exposee: true, exploitee: true },
  { id: "fichiers", nom: "Serveur de fichiers interne", desc: "Contient les documents de l'entreprise.", exposee: false, exploitee: true },
  { id: "web", nom: "Serveur du site vitrine", desc: "Site de présentation de l'entreprise.", exposee: true, exploitee: false },
  { id: "vieuxpc", nom: "Vieux PC de l'atelier", desc: "Ne reçoit plus de mises à jour.", exposee: false, exploitee: false },
  { id: "imprimante", nom: "Imprimante du couloir", desc: "Imprimante réseau.", exposee: false, exploitee: false }
];

/* Ordre de départ (volontairement faux) */
var ORDRE_DEPART = ["imprimante", "web", "vieuxpc", "fichiers", "vpn"];

/* Règle de l'exercice : cumul des deux > déjà exploitée > exposée > le reste */
function priorite(m) { return (m.exploitee ? 2 : 0) + (m.exposee ? 1 : 0); }

var RAISONS = {
  vpn: "À corriger en premier : exposé à Internet ET faille déjà exploitée par des pirates.",
  fichiers: "Pas exposé à Internet, mais la faille est déjà exploitée : à corriger vite, juste après le cumul des deux.",
  web: "Exposé à Internet, mais aucune exploitation connue : à corriger après les failles déjà exploitées.",
  vieuxpc: "Ni exposé ni exploité, mais il ne reçoit plus de mises à jour : il faudra le remplacer ou l'isoler. Il passe après les urgences.",
  imprimante: "Ni exposée ni exploitée : priorité la plus faible, à mettre à jour avec le reste."
};

/* Logique pure (testable avec node).
   ordre = liste d'identifiants dans l'ordre choisi par l'élève.
   Les égalités de priorité sont acceptées dans n'importe quel ordre. */
function checkPriority(ordre, machines) {
  var par = {};
  machines.forEach(function (m) { par[m.id] = m; });
  var attendu = machines.map(priorite).sort(function (a, b) { return b - a; });
  var details = ordre.map(function (id, i) {
    return { id: id, bienPlace: priorite(par[id]) === attendu[i] };
  });
  var bons = details.filter(function (d) { return d.bienPlace; }).length;
  return { details: details, bons: bons, total: ordre.length, parfait: bons === ordre.length };
}

function etatMachines(id) {
  var m = null;
  MACHINES.forEach(function (x) { if (x.id === id) m = x; });
  return m;
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    var list = document.getElementById("prio-list");
    if (!list) return;
    var live = document.getElementById("prio-live");
    var result = document.getElementById("prio-result");
    var ordre = ORDRE_DEPART.slice();
    var verifie = false;
    var details = null;

    function tag(txt, hot) {
      var s = document.createElement("span");
      s.className = "tag" + (hot ? " tag-hot" : "");
      s.textContent = txt;
      return s;
    }

    function render(focusId, focusDir) {
      list.innerHTML = "";
      ordre.forEach(function (id, i) {
        var m = etatMachines(id);
        var li = document.createElement("li");
        var d = details && details[i];
        if (d) li.className = d.bienPlace ? "ok" : "bad";

        var txt = document.createElement("div");
        var b = document.createElement("b"); b.textContent = m.nom;
        var desc = document.createElement("span"); desc.className = "desc"; desc.textContent = m.desc;
        var tags = document.createElement("div"); tags.className = "tags";
        tags.appendChild(tag("Exposée à Internet : " + (m.exposee ? "oui" : "non"), m.exposee));
        tags.appendChild(tag("Faille déjà exploitée : " + (m.exploitee ? "oui" : "non"), m.exploitee));
        txt.appendChild(b); txt.appendChild(desc); txt.appendChild(tags);
        li.appendChild(txt);

        var moves = document.createElement("div");
        moves.className = "moves";
        [["up", "▲", "Monter"], ["down", "▼", "Descendre"]].forEach(function (c) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "mini";
          btn.textContent = c[1];
          btn.setAttribute("aria-label", c[2] + " : " + m.nom);
          btn.setAttribute("data-id", id);
          btn.setAttribute("data-dir", c[0]);
          if ((c[0] === "up" && i === 0) || (c[0] === "down" && i === ordre.length - 1)) btn.disabled = true;
          btn.addEventListener("click", function () { move(id, c[0]); });
          moves.appendChild(btn);
        });
        li.appendChild(moves);

        if (verifie) {
          var why = document.createElement("p");
          why.className = "why";
          why.textContent = (d && d.bienPlace ? "Bien placé. " : "Mal placé. ") + RAISONS[id];
          li.appendChild(why);
        }
        list.appendChild(li);
      });
      if (focusId) {
        var target = list.querySelector('button[data-id="' + focusId + '"][data-dir="' + focusDir + '"]');
        if (target && target.disabled) target = list.querySelector('button[data-id="' + focusId + '"]:not([disabled])');
        if (target) target.focus();
      }
    }

    function move(id, dir) {
      var i = ordre.indexOf(id);
      var j = dir === "up" ? i - 1 : i + 1;
      if (j < 0 || j >= ordre.length) return;
      ordre.splice(i, 1);
      ordre.splice(j, 0, id);
      verifie = false; details = null;
      result.textContent = "";
      live.textContent = etatMachines(id).nom + " est maintenant en position " + (j + 1) + " sur " + ordre.length + ".";
      render(id, dir);
    }

    document.getElementById("prio-check").addEventListener("click", function () {
      var r = checkPriority(ordre, MACHINES);
      verifie = true; details = r.details;
      render();
      result.textContent = r.parfait
        ? "Bravo : " + r.bons + " / " + r.total + ". Ton ordre respecte la règle."
        : r.bons + " / " + r.total + " machines bien placées. Lis les explications sous chaque machine et réessaie.";
    });

    document.getElementById("prio-reset").addEventListener("click", function () {
      ordre = ORDRE_DEPART.slice(); verifie = false; details = null;
      result.textContent = ""; live.textContent = "Exercice remis à zéro.";
      render();
    });

    render();
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { checkPriority: checkPriority, MACHINES: MACHINES, ORDRE_DEPART: ORDRE_DEPART };
}
