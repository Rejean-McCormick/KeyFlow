<!-- koa-multilingual-v6-20261129:begin -->
> **Référence de développement multilingue :** [Architecture multilingue du dépôt](docs/MULTILINGUE_ARCHITECTURE.md). Elle décrit le fonctionnement cible achevé et prévaut sur les anciennes orientations linguistiques. Les [adaptations et vérifications du code](docs/CODE_A_METTRE_A_JOUR_MULTILINGUE.md) sont suivies séparément. Les états de version, preuves historiques, verrous et contrats d’exécution propriétaires restent inchangés.
<!-- koa-multilingual-v6-20261129:end -->

# Consignes agents — KeyFlow(formulaires)

> Proposition rédigée à partir du SmartDump du 20 novembre 2026. Ce fichier ne remplace pas une décision, un contrat ni une politique du propriétaire. En cas de consigne plus récente, **la consigne propriétaire prévaut**.

- Commencer par [`docs/ai/INDEX.md`](docs/ai/INDEX.md), puis [`docs/ai/AI_CONTEXT.md`](docs/ai/AI_CONTEXT.md).
- Domaine : Spécification de moteur de formulaires multilingues, blocs réutilisables, lexique et workflows de soumission.
- Autorité : La structure canonique de formulaire et ses identifiants de champs conditionnent les projections Web/PDF/Google Forms; la capture est surtout documentaire.
- Précaution principale : Aucun moteur de publication exécutable n’est attesté par ce snapshot minimal; un schéma proposé n’est pas une intégration déployée.
- Avant de modifier, relire les sources propriétaire listées dans l'index, les éventuels locks et les tests du dépôt actif.
- Ne lancer ni effet distant, ni déploiement, ni publication, ni migration, ni promotion de preuves sans approbation explicite.
- Les rapports RepoSurveyor sont des **profils d'ingénierie**, pas des certificats de maturité. Ne pas les inventer.
- Le Framework Kristal v11 reste facultatif et non bloquant, sauf contrat adopté explicitement par ce propriétaire.

## État d'implémentation 0.1.0
Lire également `docs/IMPLEMENTATION_STATUS.md`. Le candidat Web local ne
modifie pas l'autorité des contrats historiques. Les traductions et les
exports de test ne sont pas des publications ni des preuves institutionnelles.
Exécuter `npm test` pour les contrats du moteur avant toute modification.
