# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Ferramenta de ambiente de trabalho para o aprovisionamento de produtos multiplataforma com um clique

**3.4.0** · Uma ferramenta de ambiente de trabalho para o aprovisionamento transplataforma de produtos com um clique. Pesquise bens em sítios de compras e de retalho, com o estado de início persistido por plataforma.

- Pesquisa e comparação com um clique em várias plataformas de comércio eletrónico.
- Adicione uma plataforma editando `src/platforms.js` com o respetivo URL de pesquisa, cookie de início de sessão e matriz de capacidades.
- Cada plataforma tem uma sessão `persist:<id>` (Taobao / Tmall / Xianyu partilham `persist:taobao`). Os dados vivem em `%APPDATA%/维维找货` no Windows.

- Electron
- JavaScript

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm start
```

- [Estudo de agrupamentos industriais](产业带研究.md)
- [Revisão da IU 3.4](ui-review-3.4.md)

Problemas e pedidos de incorporação são bem-vindos. Ver [CONTRIBUTING.md](CONTRIBUTING.md). Reporte vulnerabilidades em privado através de [SECURITY.md](SECURITY.md). Este projeto segue [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

Não está incluído um ficheiro LICENSE neste repositório; a licença não está especificada.

## Capturas de ecrã

![Início da pesquisa (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*Início da pesquisa (v3.3)*

![Resultados da pesquisa de um termo (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*Resultados da pesquisa de um termo (v3.3)*

![Comparação de produtos (v3.3)](docs/screenshots/03-compare-v3.3.png)

*Comparação de produtos (v3.3)*

![Definições: preferências gerais (v3.3)](docs/screenshots/04-settings-v3.3.png)

*Definições: preferências gerais (v3.3)*

## Funcionalidades

- Pesquisa e comparação com um clique em várias plataformas de comércio eletrónico.
- Adicione uma plataforma editando `src/platforms.js` com o respetivo URL de pesquisa, cookie de início de sessão e matriz de capacidades.
- Cada plataforma tem uma sessão `persist:<id>` (Taobao / Tmall / Xianyu partilham `persist:taobao`). Os dados vivem em `%APPDATA%/维维找货` no Windows.

## Requisitos

- Electron
- JavaScript

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm start
```

## Stack tecnológica

- Electron
- JavaScript

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.
