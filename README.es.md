# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Herramienta de escritorio para el aprovisionamiento de productos multiplataforma de un clic

**3.4.0** · Una herramienta de escritorio para el aprovisionamiento de productos entre plataformas con un clic. Busque bienes en sitios de compras y venta al por menor, con el estado de inicio persistido por plataforma.

- Búsqueda y comparación de un clic en varias plataformas de comercio electrónico.
- Añada una plataforma editando `src/platforms.js` con su URL de búsqueda, cookie de inicio de sesión y matriz de capacidades.
- Cada plataforma tiene una sesión `persist:<id>` (Taobao / Tmall / Xianyu comparten `persist:taobao`). Los datos viven en `%APPDATA%/维维找货` en Windows.

- Electron
- JavaScript

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm start
```

- [Estudio de agrupaciones industriales](产业带研究.md)
- [Revisión de la IU 3.4](ui-review-3.4.md)

Se agradece informar de incidencias y solicitudes de incorporación. Véase [CONTRIBUTING.md](CONTRIBUTING.md). Informe las vulnerabilidades en privado a través de [SECURITY.md](SECURITY.md). Este proyecto sigue [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

No se incluye un archivo LICENSE en este repositorio; la licencia no está especificada.

## Capturas de pantalla

![Inicio de búsqueda (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*Inicio de búsqueda (v3.3)*

![Resultados de búsqueda de un termo (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*Resultados de búsqueda de un termo (v3.3)*

![Comparación de productos (v3.3)](docs/screenshots/03-compare-v3.3.png)

*Comparación de productos (v3.3)*

![Ajustes: preferencias generales (v3.3)](docs/screenshots/04-settings-v3.3.png)

*Ajustes: preferencias generales (v3.3)*

## Funciones

- Búsqueda y comparación de un clic en varias plataformas de comercio electrónico.
- Añada una plataforma editando `src/platforms.js` con su URL de búsqueda, cookie de inicio de sesión y matriz de capacidades.
- Cada plataforma tiene una sesión `persist:<id>` (Taobao / Tmall / Xianyu comparten `persist:taobao`). Los datos viven en `%APPDATA%/维维找货` en Windows.

## Requisitos

- Electron
- JavaScript

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm start
```

## Stack tecnológico

- Electron
- JavaScript

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.
