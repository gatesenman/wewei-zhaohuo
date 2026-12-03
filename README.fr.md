# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Outil de bureau pour l'approvisionnement de produits multiplateforme en un clic

**3.4.0** · Un outil de bureau pour l'approvisionnement transplateforme de produits en un clic. Recherchez des marchandises sur des sites d'achat et de vente au détail, l'état de connexion étant conservé par plateforme.

- Recherche et comparaison en un clic sur plusieurs plateformes de commerce électronique.
- Ajoutez une plateforme en éditant `src/platforms.js` avec son URL de recherche, son cookie de connexion et sa matrice de capacités.
- Chaque plateforme a une session `persist:<id>` (Taobao / Tmall / Xianyu partagent `persist:taobao`). Les données vivent dans `%APPDATA%/维维找货` sous Windows.

- Electron
- JavaScript

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm start
```

- [Étude des grappes industrielles](产业带研究.md)
- [Relecture de l'IU 3.4](ui-review-3.4.md)

Les signalements et les demandes d'intégration sont les bienvenus. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Signalez les vulnérabilités en privé via [SECURITY.md](SECURITY.md). Ce projet suit [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

Aucun fichier LICENSE n'est inclus dans ce dépôt ; la licence n'est pas spécifiée.

## Captures d'écran

![Accueil de recherche (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*Accueil de recherche (v3.3)*

![Résultats de recherche pour une thermos (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*Résultats de recherche pour une thermos (v3.3)*

![Comparaison de produits (v3.3)](docs/screenshots/03-compare-v3.3.png)

*Comparaison de produits (v3.3)*

![Paramètres : préférences générales (v3.3)](docs/screenshots/04-settings-v3.3.png)

*Paramètres : préférences générales (v3.3)*

## Fonctionnalités

- Recherche et comparaison en un clic sur plusieurs plateformes de commerce électronique.
- Ajoutez une plateforme en éditant `src/platforms.js` avec son URL de recherche, son cookie de connexion et sa matrice de capacités.
- Chaque plateforme a une session `persist:<id>` (Taobao / Tmall / Xianyu partagent `persist:taobao`). Les données vivent dans `%APPDATA%/维维找货` sous Windows.

## Prérequis

- Electron
- JavaScript

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm start
```

## Pile technique

- Electron
- JavaScript

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.
