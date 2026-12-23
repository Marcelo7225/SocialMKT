# SocialMKT — implementación del piloto y QA

**Fecha:** 2026-12-21  
**Rama:** `feat/socialmkt-ui`  
**Estado:** piloto visual aprobado por Marcelo Ortega e implementado en la app web de Postiz (frontend).

Se implementó la dirección aprobada de las siete pantallas piloto sin copiar el HTML estático de Stitch ni cambiar la estructura del calendario. La copy del login es la existente en Postiz, traducida por su i18n; no se añadieron claims.

## Alcance implementado

- **Tema:** tokens SocialMKT en `apps/frontend/src/app/colors.scss` y `global.scss`: azul eléctrico `#0142FC`, azul marino `#010E57`, menta `#2DFBB7`, superficies claras y neutras oscuras. El riel izquierdo usa el gradiente navy aprobado; las acciones primarias y los badges de Hoy usan los acentos del piloto. Se conservaron los colores de previews de redes y proveedores.
- **Selector de tema:** `Claro`, `Oscuro` y `Sistema`, con icono, etiqueta y descripción. `Sistema` sigue `prefers-color-scheme` en vivo; la preferencia se guarda en la cookie `mode` existente (`dark`, `light`, `system`). Sin cookie, el comportamiento efectivo es Sistema. El control se maneja con botones `menuitemradio`, flechas, Home/End, Escape, clic exterior y devuelve el foco al botón.
- **Sin destello y tema global:** `ThemeManager` se monta en el layout raíz (también cubre `/auth/login`). El layout lee la cookie en servidor y un script mínimo resuelve el tema antes de pintar.
- **Marca:** icono real SocialMKT en el riel y espacios cuadrados; wordmark blanco/negro según tema; logo nuevo en login y en la vista pública de publicación; en el enlace público oscuro el wordmark es siempre blanco; favicon e iconos PNG generados desde el activo de marca. `/brand/` quedó permitido por el proxy para que los logos carguen sin sesión. Los PNG públicos son derivados optimizados (icono 128×128; wordmarks 600×200, ~73 KB total) a partir de los originales de `brand/socialmkt/`.
- **Login:** dos columnas: tarjeta clara/oscura y panel navy más oscuro con destello azul eléctrico (`rgba(1,66,252,.9)`) y destello fucsia (`rgba(252,105,255,.45)`); ya no usa el fondo azul/verde anterior. El wordmark de la tarjeta y el del panel miden ambos **216×72**. El icono de Google pasó de 21 a **24 px** (+14,3%). Se retiró la cifra de Postiz y el antiguo muro de testimonios.
- **Muro del login:** 10 perfiles de ejemplo con retratos de 128×128 y 4 tarjetas de prestaciones reales (calendario unificado, programación por canal, borradores con IA y analíticas), intercaladas en dos columnas de marquesina continua. La única etiqueta visible es **“Ejemplos de uso”**. La animación corre sola, se pausa al pasar el mouse por el muro y queda quieta con `prefers-reduced-motion`; por decisión del cliente no hay botón pausa/play.
- **Idioma, pestaña y favicon:** español por defecto para que `/auth/login` se renderice en español desde el servidor; el selector de idioma existente sigue disponible. Los títulos de las 21 rutas de la app pasaron de Postiz/Gitroom a SocialMKT (por ejemplo `SocialMKT Login`, `SocialMKT Register`, `SocialMKT Calendar`). Los layouts enlazan un favicon nuevo versionado bajo `/brand/socialmkt/favicon.ico?v=socialmkt` (ICO, PNG 32, apple-touch) para evitar la caché de `/favicon.ico`.
- **Barrido de nombre:** 820 líneas de copy en 91 archivos (frontend, backend, orquestador, librerías y los 16 JSON de idioma) cambiaron “Postiz”/“Gitroom” por “SocialMKT”. Es un reemplazo de texto: no se tocaron rutas, variables de entorno, paquetes, tablas, colores, flujos ni condiciones. Se excluyeron URLs/dominios, user-agents técnicos, copyright y los testimonios de clientes reales sobre Postiz; no se reetiquetaron ni se reutilizan en el muro de ejemplos del login.
- **Consistencia de tema:** el selector del editor de publicaciones (`EmojiPicker`) ahora usa el tema resuelto, no un `localStorage.mode` inexistente. Los `!important` de botones primarios se retiraron para no pisar los estados `disabled`.
- **Enlaces públicos que ya usaban el logo:** se actualizaron el logo y los acentos del enlace de conexión; su copy funcional quedó igual. Las demás pantallas fuera del piloto no se rediseñaron.

### Archivos principales

- `apps/frontend/src/app/colors.scss`, `global.scss`, `(app)/layout.tsx`, `(app)/auth/layout.tsx`, `proxy.ts`
- `apps/frontend/src/components/layout/mode.component.tsx`
- `apps/frontend/src/components/new-layout/layout.component.tsx`, `logo.tsx`, `menu-item.tsx` (sin cambios)
- `apps/frontend/src/components/ui/logo-text.component.tsx`, `ui/icons/index.tsx`
- `apps/frontend/src/components/auth/testimonial.component.tsx`, `auth/testimonial.tsx` (el antiguo queda sin uso), `auth/providers/google.provider.tsx`
- `apps/frontend/public/brand/socialmkt/people/` (10 retratos de ejemplo, 128×128)
- `apps/frontend/src/components/billing/embedded.billing.tsx`, `launches/launches.component.tsx`, `platform-analytics/analytics.chart.tsx`, `new-launch/editor.tsx`
- `apps/frontend/src/components/launches/connect.link.tsx`, `app/(app)/(preview)/p/[id]/page.tsx`
- `apps/frontend/public/brand/socialmkt/` (incluye `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`), `favicon.ico`, `favicon.png`
- `libraries/react-shared-libraries/src/translation/i18n.config.ts`, `locales/en/translation.json`, `.../es/translation.json`
- Títulos de rutas en `apps/frontend/src/app/(app)/**/page.tsx` y `layout.tsx` (21 archivos)

## QA automatizada de interfaz

**Ambiente:** app de producción compilada dentro del contenedor demo de Postiz, `http://localhost:4007`, sobre datos sintéticos. Sin canales sociales reales.  
**Método:** Chrome headless por CDP, sesión demo, interfaz en español. Vista inicial 1280×1024; prueba móvil 390×844. Capturas en `capturas/`. Datos crudos de la corrida en `qa-result.json`; script reproducible en `demo-local/qa/qa-full.mjs` (fuera del repo).

**Resultado: 32/32 comprobaciones PASS.**

| Comprobación | Resultado |
|---|---|
| Oscuro explícito: clase `dark`, riel navy, botón `#0142FC`, botón con texto `#FEFEFE` | PASS |
| Selector: `role=menu`, tres `menuitemradio` (Claro, Oscuro, Sistema), foco inicial en la opción marcada | PASS |
| Botón primario con clases de `disabled`: conserva fondo `rgb(49,48,48)` y texto `rgb(153,153,153)` | PASS |
| Elegir Sistema guarda `mode=system`; con SO oscuro resuelve `dark` | PASS |
| Abrir con Sistema: opción marcada y descripción visible | PASS |
| Escape cierra el menú y devuelve foco al trigger | PASS |
| Sistema cambia a claro al cambiar el SO, sin recargar; vuelve a oscuro sin recargar | PASS |
| Teclado: ArrowDown abre y enfoca Sistema; ArrowUp pasa a Oscuro | PASS |
| Claro explícito gana aunque el SO esté oscuro; persiste tras recarga | PASS |
| Mes claro y mes oscuro conservan su tema; badge de Hoy es menta `#2DFBB7` con texto navy `#010E57` en ambos | PASS |
| Login claro: clase `light`, wordmark negro cargado (natural 600×200, CSS 216×72) | PASS |
| Login oscuro: clase `dark`, wordmark blanco cargado (natural 600×200, CSS 216×72) | PASS |
| Login: sin `20,000`/`Entrepreneurs`; texto visible en español; ambos logos miden 216×72 y tienen `naturalWidth > 0` | PASS |
| Sin cookie de modo: resuelve `light` con SO claro y `dark` con SO oscuro sin recargar | PASS |
| Primer acceso a la app sin cookie: opción `Sistema` marcada por defecto en el menú | PASS |
| Vista móvil 390×844: menú dentro del viewport (`x=48`, ancho `248`) | PASS |
| Cookie `mode` inválida con payload de cierre de `<script>`: no se ejecuta ni aparece en el script; se normaliza a Sistema | PASS |

Evidencia visual seleccionada:

- [Semana oscura](capturas/01-oscuro-semana.png)
- [Selector con Sistema](capturas/03-selector-sistema.png)
- [Sistema siguiendo SO claro](capturas/04-sistema-so-claro.png)
- [Semana clara](capturas/05-claro-semana.png)
- [Selector en claro](capturas/05b-selector-claro.png)
- [Mes claro](capturas/06-claro-mes.png)
- [Mes oscuro](capturas/07-oscuro-mes.png)
- [Login claro](capturas/08-claro-login.png)
- [Login oscuro](capturas/09-oscuro-login.png)
- [Selector móvil](capturas/11-movil-selector.png)

### Marca, título de pestaña y favicon — 14/14 PASS

Evidencia cruda en `qa-brand-result.json` (script `demo-local/qa/qa-brand.mjs`). Comprueba el HTML servido antes de hidratar y el navegador:

- HTML del servidor para `/auth/login`: `<title>SocialMKT Login</title>`, contiene “Iniciar sesión” y no “Sign In”; sin “Postiz Login”.
- Los layouts enlazan `/brand/socialmkt/favicon.ico?v=socialmkt`, `favicon-32x32.png?v=socialmkt` y `apple-touch-icon.png`; el `href="/favicon.ico"` antiguo ya no aparece. El ICO nuevo responde `200 image/x-icon` (85 298 bytes).
- Navegador: pestaña `SocialMKT Login`; login en español sin cookie de idioma; cero errores de consola en esa carga.
- `/auth`: pestaña `SocialMKT Register` y copy de registro en español.
- `/launches`: pestaña `SocialMKT Calendar`; `/settings`: pestaña `SocialMKT Settings`.
- Con cookie `i18next=en` el login cambia a inglés; ver limitación de hidratación abajo.

### Barrido de nombre — 23/23 PASS

Evidencia cruda en `qa-name-sweep-result.json` (script `demo-local/qa/qa-name-sweep.mjs`). Se recorrió el navegador en español y se leyó `document.body.innerText` de login, registro, calendario, ajustes, analíticas, automatizaciones, agentes, medios, facturación, plugs, terceros y el compositor de publicación.

- **0 coincidencias visibles** de `Postiz` o `Gitroom` en todas las vistas comprobadas.
- Títulos de pestaña de las vistas cargadas: comienzan por `SocialMKT`.
- **0 errores de consola**. La QA funcional completa volvió a pasar **32/32**.
- Algunas rutas de la cuenta demo redirigieron a Calendario o Ajustes; no se forzó acceso a vistas no disponibles para esa cuenta.

### Muro de ejemplos y prestaciones — 23/23 PASS

Evidencia cruda en `qa-proof-wall-result.json` (script local `demo-local/qa/qa-proof-wall.mjs`). Medido en Chrome headless sobre el build de producción:

- **Contenido:** 10 ejemplos visibles (sin duplicar para lector de pantalla), con retratos únicos de 128×128 cargados; 4 tarjetas de prestaciones reales intercaladas. La única etiqueta visible es **“Ejemplos de uso”**; “ficticio” no aparece en el texto visible.
- **Movimiento:** la marquesina cambia de `transform` entre mediciones; al pasar el mouse se detiene y conserva la posición; al salir se reanuda. Con `prefers-reduced-motion: reduce` queda pausada y vuelve a animarse al retirarlo. No existe botón pausa/play.
- **Layout:** dos columnas a 1280×1024 y una columna a 1024×768; sin desborde horizontal ni vertical en esos viewports. A 1024 el panel se limita a la altura del viewport y la tarjeta reduce su relleno vertical para que el logo grande quepa sin scroll.
- **Marca:** ambos wordmarks miden **216×72** en claro, oscuro y 1024 px. El fondo computado incluye los destellos azul `rgba(1,66,252,.9)` y fucsia `rgba(252,105,255,.45)` sobre la base navy `rgb(2,11,61) → rgb(1,14,87) → rgb(2,7,38)`.
- **Contraste del muro:** textos sobre tarjetas sólidas: `#FEFEFE`/`#071444` **17.46:1**, `#C2CEE8`/`#071444` **11.14:1**, `#F2F6FF`/`#071444` **16.27:1**, `#FEFEFE`/`#06164F` **16.85:1**, `#C2CEE8`/`#06164F` **10.76:1** y menta `#2DFBB7`/`#06164F` **12.62:1**.
- La QA funcional general volvió a pasar **32/32**, sin errores de consola.

Capturas: [muro oscuro](capturas/12-login-oscuro-muro.png), [pausa con hover](capturas/13-login-oscuro-muro-hover.png), [muro claro](capturas/14-login-claro-muro.png), [muro a 1024 px](capturas/15-login-muro-1024.png).

### Icono de Google — 3/3 PASS

Evidencia cruda en `qa-google-icon-result.json` (script local `demo-local/qa/qa-google-icon.mjs`). En login y registro el SVG de Google mide **24×24 px CSS** y sus atributos `width`/`height` son `24px` (antes 21 px; +14,3 %). Sin errores de consola. Captura: [registro con Google a 24 px](capturas/16-registro-google-24.png).

### Fase 1 — consistencia interior — 23/23 PASS

**Fecha:** 2026-12-22. **Alcance:** Calendario, Analíticas, Agent, Medios y Configuración, en claro y oscuro, a 1280×1024. Es una pasada visual: no cambia rutas, navegación, permisos, datos, acciones ni lógica.

Evidencia cruda en `qa-phase1-result.json` (script local `demo-local/qa/qa-phase1.mjs`):

- **Acento:** se retiraron los morados/magentas heredados del frontend interior (47 archivos y 137 líneas en el barrido inicial; 66 archivos de frontend/librerías tocados en total). Se mapearon a `#0142FC`, hover `#0135CC` y al token adaptativo `--new-table-text-focused`: azul en claro y menta `#2DFBB7` en oscuro. El gráfico de Analíticas elige el acento según el tema. Quedan fuera de este barrido los colores propietarios de redes, la paleta categórica de gráficos y la sintaxis de código de Polonto.
- **Traducciones:** se añadieron 38 claves nuevas en español (17 también en inglés), incluidas notificaciones por correo, formato de fecha, opciones de enlaces cortos, borrado de cuenta, estados vacíos y textos de Medios; se corrigió el placeholder de Agent a «Escribe un mensaje…». Las vistas abiertas no muestran inglés residual.
- **Riel:** el ancho real de la etiqueta «Configuración» era 69 px en un contenedor de 64 px. Se ajustó la etiqueta de 10 a **9 px** con peso 600; ahora `scrollWidth = clientWidth = 64`, sin truncar.
- **Tipografía:** título de página 24/600 se mantiene; títulos contextuales («Canales», «Seleccionar canales») pasan a **18/600**; títulos de panel a **16/600**; los botones medidos («Agregar canal», «Crear publicación», «Iniciar un nuevo chat», «Subir», «Reconectar canal») quedan en **14/600**. El cuerpo principal sigue en 16/400 y las descripciones de apoyo en 13–14 px.
- **Paneles y controles:** los paneles de Configuración usan radio 12, borde `newTableBorder`, fondo `newTableHeader` y padding 20; los switches usan azul primario, knob blanco y foco visible. El botón compartido `Button` hereda 14/600.
- **Empty states:** Analíticas tiene título («Aún no hay análisis para este canal»), explicación y CTA «Reconectar canal» en azul SocialMKT. Medios usa el icono oficial `socialmkt-icono.png` (natural 128×128, render 96×96), con textos en español.

Regresión: QA funcional **32/32**, QA del muro **23/23**, sin errores de consola. TypeScript y build Next.js correctos. El detector de Impeccable no reportó errores bloqueantes; solo 2 warnings preexistentes de fuentes de respaldo (`Helvetica`/`Arial`), en líneas no tocadas por esta pasada.

Capturas: [Calendario claro](capturas/18-fase1-calendario-claro.png), [Calendario oscuro](capturas/19-fase1-calendario-oscuro.png), [Analíticas claro](capturas/20-fase1-analiticas-claro.png), [Analíticas oscuro](capturas/21-fase1-analiticas-oscuro.png), [Ajustes claro](capturas/22-fase1-ajustes-claro.png), [Ajustes oscuro](capturas/23-fase1-ajustes-oscuro.png), [Agent claro](capturas/24-fase1-agent-claro.png), [Agent oscuro](capturas/25-fase1-agent-oscuro.png), [Medios claro](capturas/26-fase1-medios-claro.png), [Medios oscuro](capturas/27-fase1-medios-oscuro.png).

### Fase 2 — cabeceras con propósito y controles — 27/27 PASS

**Fecha:** 2026-12-22. **Alcance:** las mismas cinco vistas interiores, en claro y oscuro, a 1280×1024. No se cambiaron rutas, datos, acciones ni lógica.

Evidencia cruda en `qa-phase2-result.json` (script local `demo-local/qa/qa-phase2.mjs`):

- **Cabecera con propósito:** debajo del título se añade una línea de 13 px/400. Calendario: «Planifica, programa y revisa tu contenido». Agent: «Conversa con tu agente para crear y programar publicaciones». Analíticas: «Consulta el rendimiento de tus canales». Medios: «Guarda y reutiliza tus imágenes y videos». Configuración: «Administra tu cuenta, tu equipo y tus integraciones». La cabecera conserva 80 px, el título sigue en 24/600 y no hay desbordes.
- **CTA principal:** en Calendario la única CTA azul visible es «Crear publicación»; en Agent, «Iniciar un nuevo chat»; en Analíticas, «Reconectar canal»; en Medios, «Subir». Configuración no lleva CTA porque guarda automáticamente. El hover primario quedó unificado en `--smk-blue-hover` (`#0135CC`) y se midió en `rgb(1, 53, 204)`.
- **Selector de periodo de Analíticas:** es un grupo con nombre accesible («Periodo de analíticas»), botones con `aria-pressed`, contenedor de radio 10, texto 13 px, activo 600 e inactivo 500. Cambiar de 7 a 30 días actualiza el estado de selección. Al pasar el puntero por la opción activa se conserva su fondo y texto (`rgb(230, 237, 255)` / `rgb(1, 14, 87)`), sin perder el indicador.
- **Límite de esta pasada:** no se renombraron ni se rediseñaron los formularios compartidos, listados/tablas, avisos o modales generales. Las 226 claves sin español de flujos avanzados se resolverían después en la Fase 3.

Regresión: Fase 1 **23/23**, QA funcional **32/32** y QA del muro **23/23**. TypeScript y build Next.js correctos. En una primera corrida funcional inmediatamente posterior al reinicio apareció un 502 transitorio de `/api/copilot/chat`; el backend tenía el mismo PID y 0 reinicios, y la corrida repetida con el backend caliente terminó con **0 errores de consola**. El detector de Impeccable volvió a mostrar solo los 2 warnings preexistentes de fuentes de respaldo.

Capturas: [Calendario claro](capturas/28-fase2-calendario-claro.png), [Calendario oscuro](capturas/29-fase2-calendario-oscuro.png), [Analíticas claro](capturas/30-fase2-analiticas-claro.png), [Analíticas oscuro](capturas/31-fase2-analiticas-oscuro.png), [Ajustes claro](capturas/32-fase2-ajustes-claro.png), [Ajustes oscuro](capturas/33-fase2-ajustes-oscuro.png), [Agent claro](capturas/34-fase2-agent-claro.png), [Agent oscuro](capturas/35-fase2-agent-oscuro.png), [Medios claro](capturas/36-fase2-medios-claro.png), [Medios oscuro](capturas/37-fase2-medios-oscuro.png).

### Fase 3 — traducciones interiores, formularios accesibles y avisos — 9/9 PASS

**Fecha:** 2026-12-22. **Alcance:** cierre de textos interiores, controles de Configuración y toaster global. No cambia lógica, rutas, valores persistidos ni permisos.

Evidencia cruda en `qa-phase3-result.json` (script local `demo-local/qa/qa-phase3.mjs`):

- **Traducciones:** se añadieron 231 claves nuevas al español y se completó el inglés; `es` y `en` quedaron sincronizados en **1482 claves** en esa fase (1554 tras la revisión de tooltips), sin placeholders discrepantes ni claves `t()` sin traducir en el escaneo del frontend. Se cubren aprobaciones, activación de cuenta, facturación, developer/OAuth, lanzamientos, layout, nuevo lanzamiento, onboarding, preview, API pública, terceros y pasos CLI. Las cadenas con interpolación JavaScript incrustada se formularon sin marcador para no mostrar `${...}` crudo; los marcadores i18next `{{platform}}` y `{{tagName}}` se conservaron y se verificaron.
- **Formularios:** los 10 `Slider` del frontend tienen `label` accesible; los cinco switches de Configuración y los selects de formato de fecha, zona horaria y enlaces cortos tienen nombre accesible. Los cambios de etiquetas no alteran valores controlados ni peticiones.
- **Avisos:** `Toaster` usa superficie semántica `newBgColorInner`, borde `newTableBorder`, radio 12 y texto `newTextColor`; expone `role="status"` y `aria-live="polite"`. Se validó con un toast real «Configuración actualizada» al cambiar «Publicaciones exitosas», y se restauró el estado del switch a su valor original.
- **Límite de esta pasada:** quedaban textos hardcodeados fuera de i18n en flujos avanzados (por ejemplo, el formulario OAuth «Use self-hosted»). Los formularios compartidos, listados/tablas y modales generales se retomaron en la Fase 4.

Regresión: Fase 1 **23/23**, Fase 2 **27/27**, QA funcional **32/32** y QA del muro **23/23**, sin errores de consola. TypeScript y build Next.js correctos. Captura: [toast de configuración actualizada](capturas/38-fase3-toast-ajustes.png).

### Fase 4 — formularios compartidos, modales, listados y copy avanzado — 13/13 PASS

**Fecha:** 2026-12-22. **Alcance:** componentes compartidos de formulario, modal general, listados de integraciones/Apps/Sets y textos hardcodeados en flujos avanzados. No cambia lógica, rutas, valores persistidos ni permisos.

Evidencia cruda en `qa-phase4-result.json` (script local `demo-local/qa/qa-phase4.mjs`):

- **Traducciones fuera de i18n:** 1554 claves sincronizadas en `es` y `en`, 0 `t()` sin traducir y 0 discrepancias de placeholders. Se tradujeron OAuth (errores, consentimiento, scopes, self-hosted), precondición de pago, facturación, auth, Sets, desarrollador, ajustes, medios, layout, integraciones/terceros, new-launch/video y avisos de extensión. El escáner AST de cadenas visibles baja de 369 a 300 (69 retiradas). En la revisión posterior se tradujeron los cinco tooltips de proveedores que llegan desde la API (X, Instagram, Bluesky, Nostr y Whop), conservando el texto original como fallback.
- **Formularios compartidos:** `Input`, `Select`, `Textarea`, `CustomSelect`, `MultiSelect` y `Checkbox` usan etiquetas 13/600, controles con radio 10, borde `newTableBorder`, superficie `newBgColorInner` y texto `newTextColor`; Input/Select/Textarea muestran foco de 2 px con el acento del tema. En login se midió `labelSize=13px`, `labelWeight=600`, radio 10 y anillo azul `rgb(1, 66, 252)`; en Configuración, Select de radio 10 y 42 px. Los valores y acciones no cambian.
- **Modal compartido:** el diálogo de «Agregar canal» mide radio 20, borde y sombra, título 20/600, cierre 32×32 con `aria-label="Cerrar"`; expone `role="dialog"`, `aria-modal` y `aria-labelledby`, y Escape lo cierra. Se verificó en el navegador real.
- **Listados/tablas:** tarjetas de terceros con radio 12, borde y hover suave, título 16/600 y descripción 13; listado de integraciones y Sets con panel radio 12/padding 20; sub-pestañas Apps/Aprobadas como control segmentado con `aria-pressed`.
- **Límite:** quedan 139 cadenas visibles fuera de i18n según el AST (excluyendo `label`, `alt` y `&nbsp;`), concentradas en admin (48) y opciones internas/previews de proveedores (new-launch, terceros, videos); no se tocaron en esta pasada.

Regresión: Fase 1 **23/23**, Fase 2 **27/27**, Fase 3 **9/9**, QA funcional **32/32** y QA del muro **23/23**, sin errores de consola. TypeScript y build Next.js correctos. Impeccable: exit 0, con 1 advisory preexistente (`animate-bounce` en el selector de organización, línea no tocada). Capturas: [modal Agregar canal](capturas/39-fase4-modal-agregar-canal.png), [error OAuth en español](capturas/40-fase4-oauth-error.png).

## Contraste medido

**Método:** luminancia relativa sRGB y fórmula WCAG 2.1. Umbral 4.5:1 para texto normal y 3:1 para indicadores de foco no textuales. Se usaron valores computados reales de la app (`qa-result.json`), no solo la paleta. **30 pares, 0 fallas.** El detalle está en `contraste.json` y `contraste-tabla.md`.

| Par | Primer plano | Fondo | Ratio | Umbral | Resultado |
|---|---|---|---:|---:|---|
| Texto principal oscuro / fondo | `#FFFFFF` | `#0E0E0E` | **19.3:1** | 4.5:1 | OK |
| Texto sobre superficie oscura | `#FFFFFF` | `#1A1919` | **17.54:1** | 4.5:1 | OK |
| Texto tabular oscuro | `#9C9C9C` | `#1A1919` | **6.39:1** | 4.5:1 | OK |
| Texto tabular oscuro / cabecera | `#9C9C9C` | `#1E1D1D` | **6.13:1** | 4.5:1 | OK |
| Placeholder oscuro | `#94A3B8` | `#1A1919` | **6.84:1** | 4.5:1 | OK |
| Navegación inactiva del riel (pie) | `#C2CEE8` | `#010E57` | **11.06:1** | 4.5:1 | OK |
| Navegación inactiva del riel (tope) | `#C2CEE8` | `#01136E` | **10.07:1** | 4.5:1 | OK |
| Navegación activa: navy sobre blanco | `#010E57` | `#FEFEFE` | **17.33:1** | 4.5:1 | OK |
| Botón primario: blanco sobre azul | `#FEFEFE` | `#0142FC` | **6.54:1** | 4.5:1 | OK |
| Badge Hoy oscuro: navy sobre menta | `#010E57` | `#2DFBB7` | **12.98:1** | 4.5:1 | OK |
| Badge Hoy oscuro: menta sobre cabecera | `#2DFBB7` | `#1E1D1D` | **12.49:1** | 4.5:1 | OK |
| Texto principal claro / fondo | `#010E57` | `#EEF2F7` | **15.54:1** | 4.5:1 | OK |
| Texto sobre superficie clara | `#010E57` | `#FEFEFE` | **17.33:1** | 4.5:1 | OK |
| Texto tabular claro | `#4B587C` | `#F4F6FA` | **6.5:1** | 4.5:1 | OK |
| Texto secundario claro | `#4B587C` | `#FEFEFE` | **6.97:1** | 4.5:1 | OK |
| Placeholder claro (ajustado) | `#5F7088` | `#F6F8FB` | **4.75:1** | 4.5:1 | OK |
| Enlace claro: azul sobre blanco | `#0142FC` | `#FEFEFE` | **6.54:1** | 4.5:1 | OK |
| Botón primario claro: blanco sobre azul | `#FEFEFE` | `#0142FC` | **6.54:1** | 4.5:1 | OK |
| Badge Hoy claro: navy sobre menta | `#010E57` | `#2DFBB7` | **12.98:1** | 4.5:1 | OK |
| Popover oscuro: texto normal | `#C2CEE8` | `#141824` | **11.2:1** | 4.5:1 | OK |
| Popover oscuro: hover | `#FEFEFE` | `#1D2335` | **15.49:1** | 4.5:1 | OK |
| Popover claro: texto normal | `#4B587C` | `#FEFEFE` | **6.97:1** | 4.5:1 | OK |
| Popover claro: opción seleccionada | `#010E57` | `#E6EDFF` | **14.91:1** | 4.5:1 | OK |
| Popover claro: subtexto seleccionado | `#4B587C` | `#E6EDFF` | **6.0:1** | 4.5:1 | OK |
| Foco oscuro: menta vs superficie | `#2DFBB7` | `#1A1919` | **13.03:1** | 3.0:1 | OK |
| Foco oscuro: menta vs fondo | `#2DFBB7` | `#0E0E0E` | **14.34:1** | 3.0:1 | OK |
| Foco claro: azul vs blanco | `#0142FC` | `#FEFEFE` | **6.54:1** | 3.0:1 | OK |
| Foco claro: azul vs campo | `#0142FC` | `#F6F8FB` | **6.19:1** | 3.0:1 | OK |
| Popover oscuro: selección (texto blanco) | `#FEFEFE` | `#102154` | **15.23:1** | 4.5:1 | OK |
| Popover oscuro: selección (subtexto) | `#C2CEE8` | `#102154` | **9.72:1** | 4.5:1 | OK |

Dos notas de uso:

- El texto blanco normal sobre verde `#01B355` queda en 2.75:1; **no se usa**. El verde se reserva para el punto de Hoy (no textual) y acentos. Sobre menta se usa navy.
- El foco usa el acento del tema (`--new-table-text-focused`): menta en oscuro y azul en claro. Así cumple 3:1 también sobre fondos oscuros.

## Hallazgos y pendientes

1. **Hidratación multilingüe fuera del idioma por defecto (limitación existente).** Con el español por defecto, `/auth/login` coincide servidor/cliente y la corrida completa terminó con **0 errores de consola**. Al forzar `i18next=en` por cookie y recargar, el SSR del login sigue saliendo en español y el cliente lo hidrata en inglés: React registra `#418` una vez y luego el texto queda en inglés. La sincronización SSR por idioma para el login queda pendiente; el selector de idioma existente sigue cambiando el idioma en cliente.
2. **Acentos antiguos fuera del piloto.** Resuelto en la Fase 1 (2026-12-22): se retiraron los morados y magentas heredados del frontend interior y se mapearon a azul primario, hover o al acento adaptativo del tema. Se excluyeron de este barrido los colores propietarios de redes, la paleta categórica de gráficos y la sintaxis de Polonto.
3. **Tipografía oficial y formatos vectoriales.** Se mantiene Plus Jakarta Sans (fuente local existente) como supuesto de trabajo. Los favicons se generaron desde el PNG de marca porque no hay SVG vectorial; falta que el cliente aporte versión vectorial e idioma/licencia definitivos.
4. **Traducciones.** El español es el idioma por defecto/fallback. Entre Fase 3 y Fase 4 se añadieron las claves `t()` pendientes y nuevos textos avanzados: `es` y `en` quedan sincronizados con **1554 claves**, 0 `t()` sin traducir y sin diferencias de placeholders. El escáner AST todavía ve **139 textos visibles fuera de i18n** (excluyendo `label`, `alt` y `&nbsp;`), sobre todo en admin y opciones internas/previews de proveedores. El resto de locales mantiene sus traducciones existentes y usa español para claves ausentes.
5. **Alcance de QA.** QA local con el build de producción en el contenedor demo. No se desplegó a un entorno público ni se probaron navegadores distintos de Chromium. Las pantallas fuera del piloto no tienen QA visual de este cambio.
6. **Backend/orquestador no recompilados en el demo.** Las cadenas fuente ya usan SocialMKT, pero `pnpm run build:backend` falla con 3 errores TypeScript en líneas que este cambio no tocó (`ioRedis.get` en `no.auth.integrations.controller.ts` y `getAutoLinkPreview`/`updateAutoLinkPreview` en `organization.service.ts`). Se restauró el `dist` original del backend desde la imagen para mantener el demo operativo; los correos/mensajes del backend aún no reflejan el renombre hasta resolver esos errores ajenos al nombre.
7. **Pausa sin botón.** Por decisión expresa del cliente se retiró el botón pausa/play: la marquesina se pausa con hover y con `prefers-reduced-motion`. No hay un control persistente activable por teclado; si se requiere cumplimiento estricto de WCAG 2.2.2, conviene reponer un control de pausa visible.
8. **Fase 2 — alcance ejecutado y límite.** Se añadieron los subtítulos de propósito en la cabecera, se auditaron las CTA principales y se afinó el selector de periodo de Analíticas. La Fase 3 añadió etiquetas accesibles y toaster; la Fase 4 rediseñó los formularios compartidos, el modal general y los listados de integraciones/Apps/Sets.
9. **QA de Fases 1–4.** Se hicieron 23, 27, 9 y 13 comprobaciones automatizadas respectivamente. Fase 4 prueba además un modal real con foco/Escape, campos compartidos, error OAuth, Apps/Dev y los tooltips de proveedores. No se probaron móvil, zoom ni todos los flujos avanzados en estas pasadas.
