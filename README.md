# Revue de presse cyber : site éducatif

Petit site statique (HTML, CSS, JavaScript purs) créé pour la revue de presse BTS CIEL n°1, octobre 2026. Il couvre trois actualités : une faille dans PHP, une fuite de données en Hauts-de-France et un nombre record de correctifs Microsoft.

## Utilisation

Double-clique sur `index.html`. Aucune installation n'est nécessaire. La police Google Fonts est facultative : sans internet, le site utilise des polices du système.

## Structure des pages

| Page | Contenu | Script |
|---|---|---|
| `index.html` | Accueil : 3 cartes vers les analyses, quiz du mois (6 questions), lexique complet, toutes les sources | `script.js`, `index.js` |
| `php.html` | Faille PHP : jauge CVSS, chronologie, schéma, outil de version, étapes, questions de réflexion, quiz PHP | `script.js`, `php.js` |
| `fuite-donnees.html` | Fuite Hauts-de-France : chiffres clés animés, schéma du sous-traitant, jeu « Vrai ou faux message ? », que faire, questions de réflexion | `script.js`, `fuite.js` |
| `microsoft.html` | Patch Tuesday : compteur, mini-calendrier d'octobre 2026, encadrés zero-day et VPN Ivanti, exercice « Par quoi je commence ? », questions de réflexion | `script.js`, `microsoft.js` |

Autres fichiers :

- `style.css` : mise en page partagée (adaptée au mobile et au PC), menu avec page courante en évidence (`aria-current="page"`).
- `script.js` : fonctions communes (compteurs animés, moteur de quiz, respect de `prefers-reduced-motion`).
- `php.js` : jauge animée, `checkVersion` (logique testable avec node) et quiz PHP.
- `index.js` : questions du quiz du mois.
- `fuite.js` : messages fictifs du jeu (aucune vraie adresse).
- `microsoft.js` : machines fictives et `checkPriority` (logique testable avec node).

## Règles de l'outil de version (php.html)

- 8.2 à partir de 8.2.35, 8.3 à partir de 8.3.36, 8.4 à partir de 8.4.27, 8.5 à partir de 8.5.12 : corrigé.
- Une version plus basse dans ces branches : à mettre à jour.
- 8.1 et avant (7.x, 5.x) : plus supporté.
- Numéro invalide : message d'erreur.

## Règle de l'exercice de priorité (microsoft.html)

Ordre de priorité : exposée à Internet ET faille déjà exploitée, puis faille déjà exploitée, puis exposée à Internet, puis le reste. Les machines au même niveau peuvent être dans n'importe quel ordre.

## Tests rapides

```
node --check script.js php.js index.js fuite.js microsoft.js
```

## Sources

Revue de presse BTS CIEL n°1, octobre 2026. Aucune information n'a été ajoutée en dehors de ce document. Les messages du jeu et les machines de l'exercice sont fictifs.
