# Gilded Rose — TypeScript

Refactoring du kata [Gilded Rose](https://github.com/emilybache/GildedRose-Refactoring-Kata) en TypeScript, réalisé à petits pas : un commit par étape, tests au vert à chaque commit.

## Lancer les tests

```bash
npm install
npm test
```

## Démarche

1. Import du kata d'origine, sans modification du code.
2. Tests de caractérisation : un test unitaire par règle métier et un golden master qui fige 30 jours d'inventaire.
3. Nommer : constantes pour les noms d'articles, les bornes de qualité et les seuils des billets de concert.
4. Découper : extraction de la mise à jour d'un seul article.
5. Éviter la duplication : augmentation et diminution bornées de la qualité extraites.
6. Une règle par type d'article : normal, Aged Brie, Backstage passes, Sulfuras.
7. Une classe par catégorie d'article (`ItemUpdater`), et un calcul de qualité pur, testé seul.
8. Nouvelle fonctionnalité : les articles Conjured perdent leur qualité deux fois plus vite. Les tests ont été écrits avant le code, et seule la ligne Conjured du golden master a changé.

La classe `Item` n'a pas été modifiée, comme l'exigent les règles du kata.

## Structure

- `app/gilded-rose.ts` : `Item` (inchangé) et `GildedRose`, qui parcourt l'inventaire
- `app/item-updaters.ts` : une règle par catégorie et `updaterFor`, qui choisit la règle selon le nom
- `app/quality.ts` : bornes et calcul de la qualité
- `test/` : tests unitaires et golden master (`test/approved/thirty_days.txt`)

## Grille de relecture

| Principe | Application |
|---|---|
| Nommer | Plus de nombres magiques ni de chaînes répétées |
| Fonctions | Chaque updater ne fait qu'une chose |
| Effets de bord | Le calcul de qualité est pur ; seuls les updaters modifient l'article |
| Immuable | Updaters sans état, taux de dégradation en lecture seule |
| Erreurs | Aucun `null` renvoyé, aucune exception avalée |
| Duplication | Les bornes 0 et 50 vivent à un seul endroit |
