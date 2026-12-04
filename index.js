/* Accueil : quiz du mois. Nécessite script.js. */
var QUIZ_MOIS = [
  { q: "Où se trouvent les failles découvertes le 21 octobre : dans les sites web, ou dans PHP lui-même ?",
    o: ["Dans les sites web", "Dans PHP lui-même", "Dans le navigateur des visiteurs"], a: 1,
    e: "Les failles sont dans PHP lui-même. Un site bien programmé est concerné tant que le serveur n'est pas mis à jour." },
  { q: "Une fois PHP mis à jour, que faut-il faire pour que le correctif soit pris en compte ?",
    o: ["Rien, c'est automatique", "Réinstaller tout le site", "Redémarrer le service (PHP-FPM ou le serveur web)"], a: 2,
    e: "Sans redémarrage, le service continue de tourner avec l'ancienne version en mémoire." },
  { q: "Comment s'appelle un faux message qui cherche à voler vos informations ?",
    o: ["Le patch", "Le phishing (ou hameçonnage)", "Le zero-day", "Le CVSS"], a: 1,
    e: "Le phishing utilise de faux e-mails ou SMS pour piéger la victime et lui voler des informations." },
  { q: "Dans la fuite de données en Hauts-de-France, qui a été piraté ?",
    o: ["La Région directement", "Deux de ses prestataires informatiques, Atexo et Docaposte", "Tous les lycées de la région"], a: 1,
    e: "L'attaque n'a pas visé la Région directement, mais ses prestataires. La sécurité du sous-traitant devient aussi le problème de l'entreprise qui lui confie des données." },
  { q: "Quel jour du mois Microsoft publie-t-il ses mises à jour de sécurité ?",
    o: ["Le premier lundi du mois", "Le dernier vendredi du mois", "Le deuxième mardi du mois (Patch Tuesday)"], a: 2,
    e: "C'est le « Patch Tuesday ». En octobre 2026, c'était le mardi 13." },
  { q: "Environ combien de failles le Patch Tuesday d'octobre 2026 a-t-il corrigées ?",
    o: ["Environ 14", "Environ 140", "Environ 1 400", "Environ 14 000"], a: 2,
    e: "Environ 1 400 failles : c'est un record." },
  { q: "Quelle agence française de l'État s'occupe de la cybersécurité, et quelle directive européenne impose de nouvelles règles aux entreprises ?",
    o: ["L'ANSSI, et la directive NIS2", "L'ANSSI, et le Patch Tuesday", "Microsoft, et la directive NIS2"], a: 0,
    e: "L'ANSSI est l'agence française de cybersécurité, et la directive européenne NIS2 oblige de nombreuses entreprises et administrations à mieux se protéger." },
  { q: "Quelle bande de fréquences le Wi-Fi 7 utilise-t-il particulièrement ?",
    o: ["La bande 6 GHz", "La bande 16 GHz", "La bande 8 GHz"], a: 0,
    e: "Le Wi-Fi 7 utilise particulièrement la bande 6 GHz, peu encombrée." }
];

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    Site.initQuiz(QUIZ_MOIS, "Relis les cinq pages d'analyse, puis recommence.");
  });
}

if (typeof module !== "undefined" && module.exports) { module.exports = { QUIZ_MOIS: QUIZ_MOIS }; }
