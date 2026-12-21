---
name: SocialMKT
version: "0.2"
colors:
  primary: "#0142FC"
  secondary: "#01B355"
  tertiary: "#2DFBB7"
  neutral: "#FEFEFE"
  brand-navy: "#010E57"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
typography:
  display:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 700
    fontSize: "2rem"
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 500
    fontSize: "1rem"
    lineHeight: 1.5
    letterSpacing: "normal"
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 600
    fontSize: "0.875rem"
    lineHeight: 1.25
    letterSpacing: "normal"
---

# SocialMKT — sistema visual de trabajo para Postiz

Sistema de trabajo del piloto SocialMKT. La dirección visual fue aprobada por Marcelo Ortega el 2026-12-21 y se implementó en la rama `feat/socialmkt-ui`. Evidencia y resultados en [IMPLEMENTACION-QA.md](IMPLEMENTACION-QA.md). No es un manual de marca oficial ni inventa una tipografía de marca.

## Principio estructural

El rediseño es visual, no de layout: se conservan la navegación, la jerarquía de componentes, las posiciones, los textos, los flujos y el comportamiento existentes de Postiz. Stitch debe aplicar únicamente color, tipografía de interfaz, tratamiento del logo y detalles visuales asociados.

## Paleta medida

Valores tomados de la hoja de identidad `referencia/socialmkt-identidad.png` el 2026-12-20:

| Rol de trabajo | HEX medido | Uso propuesto |
|---|---|---|
| Azul eléctrico | `#0142FC` | Acción primaria, enlaces y foco. Con blanco `#FEFEFE` tiene contraste 6.49:1. |
| Verde | `#01B355` | Acento y elementos no textuales. **No usar blanco encima para texto normal:** el contraste es 2.75:1. Con azul marino da 6.32:1. |
| Menta | `#2DFBB7` | Resaltados y superficies de apoyo con texto azul marino: 13.01:1. |
| Azul marino profundo | `#010E57` | Fondo oscuro, titulares y texto de marca. Con blanco: 17.37:1. |
| Blanco | `#FEFEFE` | Superficies claras y tinta del logotipo blanco. |

La hoja contiene gradientes azul/verde y pequeñas variaciones dentro de las muestras. Para interfaz se usan los valores representativos de arriba, no cada píxel del gradiente. Reservar los gradientes para acentos de marca, no para fondos de texto ni controles densos.

## Tipografía de trabajo

La identidad recibida incluye un logotipo dibujado; no especifica una familia tipográfica para la interfaz. Hasta que el cliente ratifique una fuente de marca, el piloto usa **Plus Jakarta Sans**, la fuente local ya cargada por Postiz (pesos 500–700). No afirmar que Plus Jakarta Sans sea la tipografía oficial de SocialMKT.

## Reglas visuales para Stitch

- Aplicar la paleta y la tipografía de trabajo sin cambiar estructura, rejilla, espaciado, número de componentes, copy ni flujos.
- Mantener el fondo oscuro y los tokens semánticos que ya usa Postiz; introducir la identidad de forma controlada en marca, acciones primarias, enlaces, foco y acentos.
- No poner texto blanco pequeño sobre verde ni sobre menta. Preferir azul marino sobre menta y blanco sobre azul eléctrico o azul marino.
- Sustituir la marca por los activos SocialMKT: logotipo blanco en superficies oscuras, negro en superficies claras, ícono para espacios cuadrados.
- Cualquier contraste final se mide sobre los colores reales implementados; estos ratios parten de los HEX de la hoja.
- No inventar claims, nombres de funciones ni secciones nuevas.

## Modos de tema requeridos

La interfaz debe ofrecer tres opciones de tema: **Oscuro**, **Claro** y **Sistema**. La opción Sistema sigue la preferencia del sistema operativo (`prefers-color-scheme`) y debe actualizarse si esta cambia. El control debe ser explícito y accesible, con icono y etiqueta para cada opción; no es suficiente el toggle binario actual de sol/luna.

- **Oscuro:** superficies base oscuras (azul marino profundo `#010E57` y neutros oscuros existentes), texto blanco `#FEFEFE`, acciones primarias azul eléctrico `#0142FC`, verde `#01B355` y menta `#2DFBB7` como acentos. El riel de navegación izquierdo usa azul marino profundo con el ícono de SocialMKT.
- **Claro:** superficies base claras (blanco `#FEFEFE` y neutros claros existentes), texto principal azul marino `#010E57`, acciones primarias azul eléctrico con texto blanco, verde y menta como acentos. El riel de navegación izquierdo conserva el azul marino como ancla de marca. No usar blanco como texto sobre verde o menta.
- **Sistema:** no tiene una paleta propia; hereda Oscuro o Claro según el sistema operativo. El selector debe mostrar que está siguiendo al sistema.
- El selector de tema debe presentar las tres opciones: **Claro**, **Oscuro**, **Sistema**. Proponer Sistema como opción por defecto para usuarios nuevos.
- En todos los modos: logotipo blanco sobre fondos oscuros, logotipo negro sobre fondos claros e ícono de SocialMKT para espacios cuadrados o rieles de marca.

## Decisiones ratificadas y pendientes abiertos

- Ratificado: dirección visual del piloto, selector con Claro/Oscuro/Sistema, Sistema como opción por defecto, login sin testimonios ni la cifra de Postiz, y Plus Jakarta Sans como fuente de trabajo hasta definir la oficial.
- Idioma de este despliegue: español por defecto en la interfaz y en la pestaña; el selector de idioma existente permite cambiarlo.
- QA local de contraste y de los tres modos: ejecutada el 2026-12-21; ver [IMPLEMENTACION-QA.md](IMPLEMENTACION-QA.md).
- Familia tipográfica oficial y licencia.
- Roles definitivos de cada color en todos los estados (hover, disabled, error, éxito).
- Versión vectorial/SVG de los logos y set de favicon a tamaños pequeños.
- QA en otros navegadores y despliegue fuera del entorno demo local.
