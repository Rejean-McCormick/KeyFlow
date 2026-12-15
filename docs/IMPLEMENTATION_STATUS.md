# KeyFlow · état 0.1.0 (candidat local)

Origine : snapshot KeyFlow du 15 décembre 2026. Les documents propriétaires
historiques sont préservés ; ils décrivent la cible et non la preuve de livraison.
Le moteur v0.1 est une tranche verticale dédiée au futur consommateur Katalyse.

| Domaine | Présent | Frontière |
|---|---|---|
| Import | JSON 1.0 borné en UI, contrôle structure, IDs uniques | YAML non livré |
| Bibliothèque | Registre local de champs et blocs de mesure/méthode ; composition | Pas de registre multi-utilisateur |
| Lexique | FR/EN candidats, clés stables, repli anglais signalé ou manque explicite | Pas de validation humaine de langue ni diK |
| Rendu Web | Formulaire, composition, validation, export de brouillon | Pas de publication officielle / serveur d'API |
| Workflow | Vérification de déclaration statuts | Pas d'exécution des transitions |
| Sécurité | Pas de scripts dynamiques ni envoi réseau externe ; champs sensibles refusés | Pas de sandbox, authentification, autorisation institutionnelle, chiffrement |
| Réponses | Validation locale et téléchargement explicite d'un test | Pas de Response Hub, audit durable, outbox ou stockage PostgreSQL |
| Formats | JSON | PDF/Google Forms non implémentés |
| Science | Mesure numérique, unité par clé et incertitude positive | Matrices, tableaux d'objets, sélecteurs de références à définir |
| Conditions | Refus explicite des déclarations non supportées | Pas de logique conditionnelle, computed, fichier, signature |

Types supportés : text, textarea, email, phone, date, datetime, number, integer,
boolean, select, multi_select, radio, checkbox, checkbox_group, consent, display,
hidden (valeur littérale). Un formulaire peut réutiliser un bloc local par
`id` et `reuse_existing: true`. Une définition de champ inline utilise
`id`, `type`, `label_key`, `required`, options à clés stables et bornes
simples. Les blocs locaux référencent leurs champs par `field_id`. Les règles
non implémentées doivent être refusées, pas ignorées. Ce prototype n'est pas une
implémentation exhaustive du schéma historique. Les widgets UI utilisent une
palette locale provisoire — aucun actif Facet officiel ni conformité Facet
n'est revendiqué.

Une intégration Katalyse nécessitera un adaptateur explicite des blueprints vers
OpenAPI, un contrat de références autorisées et des tests côté serveur sur
les commandes Katalyse. Aucune API ni base Katalyse ne change dans cette livraison.
