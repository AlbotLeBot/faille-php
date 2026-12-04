/* Page PHP : jauge, outil de version et quiz. Nécessite script.js. */

/* ---------- Outil de version (logique pure, testable avec node) ---------- */
var MINIMA = { "8.2": 35, "8.3": 36, "8.4": 27, "8.5": 12 };

function checkVersion(input) {
  var raw = String(input == null ? "" : input).trim();
  var m = /^(?:php\s*)?v?(\d+)\.(\d+)(?:\.(\d+))?$/i.exec(raw);
  if (!m) {
    return { status: "invalide",
      titre: "Version non reconnue",
      texte: "Écris un numéro comme 8.3.20 (chiffres séparés par des points). Tu peux le trouver avec la commande php -v." };
  }
  var major = parseInt(m[1], 10), minor = parseInt(m[2], 10);
  var patch = m[3] === undefined ? null : parseInt(m[3], 10);
  var branche = major + "." + minor;

  if (major < 8 || (major === 8 && minor <= 1)) {
    return { status: "non-supporte",
      titre: "Plus supportée",
      texte: "PHP " + branche + " (8.1 et avant) ne reçoit plus de correctifs officiels : elle reste exposée. Il faut passer à une branche encore supportée (8.2, 8.3, 8.4 ou 8.5) en version corrigée." };
  }
  if (major === 8 && MINIMA[branche] !== undefined) {
    var min = MINIMA[branche];
    var cible = branche + "." + min;
    if (patch === null) {
      return { status: "incomplet",
        titre: "Numéro incomplet",
        texte: "Donne le numéro complet (trois nombres), par exemple " + branche + ".10. Pour la branche " + branche + ", la version corrigée minimale est " + cible + "." };
    }
    if (patch >= min) {
      return { status: "corrige",
        titre: "Version corrigée",
        texte: "PHP " + branche + "." + patch + " contient les correctifs (minimum " + cible + "). N'oublie pas d'avoir redémarré PHP-FPM ou le serveur web après la mise à jour." };
    }
    return { status: "a-mettre-a-jour",
      titre: "À mettre à jour",
      texte: "PHP " + branche + "." + patch + " est vulnérable. Passe à la version " + cible + " (ou plus récente de la même branche), puis redémarre PHP-FPM ou le serveur web." };
  }
  return { status: "inconnue",
    titre: "Version non couverte par l'article",
    texte: "L'article ne donne de règle que pour les branches 8.2 à 8.5. Vérifie la version corrigée sur cert.ssi.gouv.fr ou auprès des développeurs de PHP." };
}

/* ---------- Quiz PHP ---------- */
var QUIZ_PHP = [
  { q: "Où se trouvent les deux failles ?",
    o: ["Dans le code de chaque site web", "Dans PHP lui-même", "Dans le navigateur des visiteurs"], a: 1,
    e: "Les failles sont dans PHP lui-même, pas dans le site. Un site bien programmé est quand même concerné tant que le serveur n'est pas mis à jour." },
  { q: "Quelle est la note de gravité (CVSS) des deux failles ?",
    o: ["4,5 sur 10", "7,0 sur 10", "9,2 sur 10"], a: 2,
    e: "Les deux failles sont notées 9,2 sur 10 : c'est une gravité critique." },
  { q: "Que peut faire un pirate avec ces failles ?",
    o: ["Prendre le contrôle d'un serveur à distance, sans mot de passe", "Seulement changer la couleur d'un site", "Lire les mots de passe écrits sur papier"], a: 0,
    e: "C'est une exécution de code à distance : le pirate fait tourner ses propres commandes sur le serveur, depuis internet." },
  { q: "Que faut-il faire après avoir mis PHP à jour ?",
    o: ["Rien, c'est automatique", "Redémarrer le service (PHP-FPM ou le serveur web)", "Réinstaller tout le site"], a: 1,
    e: "Sans redémarrage, le service continue de tourner avec l'ancienne version en mémoire." },
  { q: "Quelle version de PHP 8.3 est corrigée ?",
    o: ["8.3.10", "8.3.20", "8.3.36"], a: 2,
    e: "Pour la branche 8.3, il faut au minimum la version 8.3.36." },
  { q: "Que dire d'un serveur qui utilise PHP 8.1 ?",
    o: ["Il est protégé, 8.1 est stable", "Il ne reçoit plus de correctifs officiels et reste exposé", "Il suffit de le redémarrer"], a: 1,
    e: "PHP 8.1 et les versions avant ne reçoivent plus de correctifs officiels. Il faut changer de branche." },
  { q: "Au 23 octobre, combien de failles PHP sont signalées par le CERT-EU et le CERT-FR ?",
    o: ["Deux", "Trois", "Dix"], a: 1,
    e: "Les deux failles PHP2Shell (CVE-2026-109618 et CVE-2026-109619), plus une troisième, CVE-2026-115560, publiée le 23 octobre. Pour cette dernière, PHP juge les conditions d'exploitation peu probables." }
];

/* ---------- Page ---------- */
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    // Jauge animée : 0 -> 9,2
    var gauge = document.querySelector(".gauge");
    var num = document.getElementById("score-num");
    if (gauge && num) {
      if (Site.reduced()) {
        gauge.classList.add("on");
        num.textContent = "9,2";
      } else {
        requestAnimationFrame(function () { requestAnimationFrame(function () { gauge.classList.add("on"); }); });
        var start = null, dur = 2200;
        (function tick(t) {
          if (start === null) start = t;
          var k = Math.min((t - start) / dur, 1);
          var eased = 1 - Math.pow(1 - k, 3);
          num.textContent = (9.2 * eased).toFixed(1).replace(".", ",");
          if (k < 1) requestAnimationFrame(tick);
        })(performance.now());
      }
    }

    // Outil de version
    var form = document.getElementById("form-version");
    var res = document.getElementById("resultat");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var r = checkVersion(document.getElementById("version").value);
        var cls = { "corrige": "ok", "a-mettre-a-jour": "warn", "non-supporte": "bad" }[r.status] || "err";
        res.className = "result show " + cls;
        res.innerHTML = "";
        var s = document.createElement("strong"); s.textContent = r.titre;
        var p = document.createElement("p"); p.textContent = r.texte;
        res.appendChild(s); res.appendChild(p);
      });
    }

    // Quiz
    Site.initQuiz(QUIZ_PHP, "Relis les sections « Ce qui s'est passé » et « Que faire ? », puis recommence.");
  });
}

if (typeof module !== "undefined" && module.exports) { module.exports = { checkVersion: checkVersion }; }
