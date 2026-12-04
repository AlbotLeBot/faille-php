# Revue de presse cyber : site éducatif

Petit site statique (HTML, CSS, JavaScript purs) créé pour la revue de presse BTS CIEL n°1, octobre 2026. Il couvre les cinq actualités de la revue de presse : une faille dans PHP, une fuite de données en Hauts-de-France, un nombre record de correctifs Microsoft, la directive européenne NIS2 et le Wi-Fi 7 dans les box 5G.

## Utilisation

Double-clique sur `index.html`. Aucune installation n'est nécessaire. La police Google Fonts est facultative : sans internet, le site utilise des polices du système.

## Structure des pages

| Page | Contenu | Script |
|---|---|---|
| `index.html` (racine) | Accueil : 5 cartes vers les analyses, quiz du mois (8 questions), lexique complet, toutes les sources | `js/script.js`, `js/index.js` |
| `pages/php.html` | Faille PHP : jauge CVSS, chronologie, schéma, outil de version, étapes, questions de réflexion, quiz PHP (7 questions) | `js/script.js`, `js/php.js` |
| `pages/fuite-donnees.html` | Fuite Hauts-de-France : chiffres clés animés, schéma du sous-traitant, jeu « Vrai ou faux message ? », que faire, questions de réflexion | `js/script.js`, `js/fuite.js` |
| `pages/microsoft.html` | Patch Tuesday : compteur, mini-calendrier d'octobre 2026, encadrés zero-day et VPN Ivanti, exercice « Par quoi je commence ? », questions de réflexion | `js/script.js`, `js/microsoft.js` |
| `pages/nis2.html` | NIS2 : frise du retard (17 oct. 2024, juillet 2026, 7 oct. 2026), schéma Europe, France, entreprises avec l'ANSSI et le ReCyF, exercice « Vrai ou faux ? » (6 affirmations, mises à jour avec le report du 7 octobre et l'adoption du 17 novembre), questions de réflexion | `js/script.js`, `js/nis2.js` |
| `pages/wifi7.html` | Wi-Fi 7 : comparatif 8 flux contre 16 flux (voies animées), bande 6 GHz, outil « Le maillon le plus lent », questions de réflexion | `js/script.js`, `js/wifi7.js` |

Chaque page (sauf l'accueil) a une section « En détail » avec des précisions tirées des sources (numéros CVE, versions, dates, chiffres) et des encadrés jaunes « À noter : mise à jour » ou « Les sources ne sont pas d'accord » quand les sources corrigent ou contredisent la revue de presse.

Arborescence : `index.html`, `README.md` et `.gitignore` à la racine ; les autres pages dans `pages/`, la feuille de style dans `css/`, les scripts dans `js/`.

Autres fichiers :

- `css/style.css` : mise en page partagée (adaptée au mobile et au PC), menu avec page courante en évidence (`aria-current="page"`).
- `js/script.js` : fonctions communes (compteurs animés, moteur de quiz, respect de `prefers-reduced-motion`).
- `js/php.js` : jauge animée, `checkVersion` (logique testable avec node) et quiz PHP.
- `js/index.js` : questions du quiz du mois.
- `js/fuite.js` : messages fictifs du jeu (aucune vraie adresse).
- `js/microsoft.js` : machines fictives et `checkPriority` (logique testable avec node).
- `js/nis2.js` : affirmations « Vrai ou faux ? » et `checkAnswer` / `computeScore` (testables avec node).
- `js/wifi7.js` : `parseDebit` et `analyserDebits` pour « Le maillon le plus lent » (testables avec node).

## Règles de l'outil de version (php.html)

- 8.2 à partir de 8.2.35, 8.3 à partir de 8.3.36, 8.4 à partir de 8.4.27, 8.5 à partir de 8.5.12 : corrigé.
- Une version plus basse dans ces branches : à mettre à jour.
- 8.1 et avant (7.x, 5.x) : plus supporté.
- Numéro invalide : message d'erreur.

## Règle de l'exercice de priorité (microsoft.html)

Ordre de priorité : exposée à Internet ET faille déjà exploitée, puis faille déjà exploitée, puis exposée à Internet, puis le reste. Les machines au même niveau peuvent être dans n'importe quel ordre.

## Outil « Le maillon le plus lent » (wifi7.html)

L'élève saisit 2 ou 3 débits en Mbit/s (connexion internet, Wi-Fi, appareil). Aucune valeur par défaut : les nombres dans les cases sont des exemples. Les cases vides sont ignorées, un texte, un nombre négatif ou 0 donne un message d'aide. Le plus petit débit saisi est mis en évidence : c'est lui qui limite le débit réel.

## Tests rapides

```
for f in js/*.js; do node --check "$f"; done
```

## Sources et précisions

La revue de presse BTS CIEL n°1 (octobre 2026) reste la base du contenu. Une vérification du 4 décembre 2026 a ajouté des précisions, lues sur des pages web ; chaque source est un lien cliquable (pages et pied de page de l'accueil). Une source dont le lien n'a pas été retrouvé (IT-Connect pour PHP, AFP, OpenKRITIS) reste en texte seul. Aucun détail d'exploitation n'est donné.

Encadrés « À noter » :

- PHP : les versions 8.1 et avant n'ont plus de correctifs officiels, mais le CERT-EU cite des correctifs minimaux à compiler soi-même (7.4, 8.0, 8.1). Une troisième faille, CVE-2026-115560 (23 octobre), n'a pas de nouvelle version corrigée : les règles de l'outil de version ne changent pas.
- Fuite Hauts-de-France : chiffres annoncés par la Région et chiffres revendiqués par le pirate (non confirmés) sont séparés.
- Microsoft : total d'environ 1 400 failles (1 411 selon BleepingComputer, 1 407 selon IT-Connect) ; nuance sur Ivanti (une faille enchaînée sans correctif à la date de l'article).
- NIS2 : l'examen prévu le 7 octobre 2026 a été reporté le 6 octobre ; texte adopté en première lecture le 17 novembre 2026. La frise et le « Vrai ou faux ? » sont mis à jour.
- Wi-Fi 7 : « 16 flux contre 8 » (Selectra) est contredit par Wikipédia (8 flux pour les deux) ; la bande 6 GHz n'est pas prouvée pour la SFR Box 5G (double bande selon JustGeek).

Les messages du jeu et les machines de l'exercice sont fictifs. Dans le quiz du mois, les questions 7 et 8 portent sur NIS2 et le Wi-Fi 7.
