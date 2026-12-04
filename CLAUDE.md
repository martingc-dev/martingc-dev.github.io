# CLAUDE.md — Portfolio de Martín García Curto

Portfolio web de una sola página para buscar trabajo como **Game Designer & Gameplay Programmer (Unity / C#)**.
Se publica en GitHub Pages: https://martingc-dev.github.io

> Comunícate con Martín en **español**.

## Objetivo
Que un reclutador entienda en menos de 30 segundos quién es, qué sabe hacer y qué hizo él en cada proyecto.

## Forma de trabajar (importante)
- **Martín quiere aprender HTML/CSS/JS escribiendo él el código** (desde 2026-11-20). Claude actúa de tutor: explica el concepto, propone el ejercicio, revisa lo que Martín escribe y da pistas. **No escribir el código por él** salvo que lo pida expresamente. La base y la portada actuales las escribió Claude; Martín decidió **mantenerlas** (no empezar de cero) y escribir él todo lo demás. Antes de su primera sección, Claude le explica el código de la portada.
- **Erratas, espacios, sangría y guiones los corrige Claude directamente** (pedido por Martín el 2026-11-24) y le dice qué ha cambiado. Los errores de concepto (estructura, etiquetas, clases, CSS) se los explica para que los corrija él.
- **Desde 2026-12-04:** Claude aplica directamente **todas** las correcciones de su código (no solo erratas) y le dice qué ha cambiado. En los ejercicios nuevos, Martín prefiere que se le dé **el código exacto que tiene que escribir, explicado línea a línea** (con analogías de C#/Unity), en lugar de pistas abiertas.
- Se avanza **sección por sección**: construir una, enseñarla, esperar aprobación o cambios, y solo entonces pasar a la siguiente.
- Al proponer textos: dar una lista corta de opciones + una recomendación razonada.
- Si Martín descarta una opción pero quiere conservarla, guardarla como comentario HTML junto al texto elegido.
- Comprobar cada cambio en navegador a tamaño escritorio (1366px) y móvil (375px), sin scroll horizontal.
- Al terminar una sesión, **actualizar la sección "Estado actual"** de este archivo.

## Stack y restricciones
- HTML, CSS y JS puros. Sin build, sin frameworks, sin dependencias npm.
- Listo para GitHub Pages (`.nojekyll` en la raíz).
- Totalmente responsive; muchos reclutadores lo abrirán en el móvil.
- Respetar `prefers-reduced-motion`.

## Estructura de archivos
```
index.html          Esqueleto; la portada es HTML estático, el resto de secciones se rellenan desde JS
css/styles.css      Tokens (:root), componentes, secciones, animaciones
js/projects.js      SOLO DATOS de proyectos (window.PROJECTS). Añadir juegos aquí, no en el HTML
js/data.js          Experiencia, formación, premios, contacto (window.SITE)
js/main.js          Header al hacer scroll, menú móvil, animaciones .reveal (window.revealAll para contenido pintado después)
assets/             favicon.svg; faltan img/profile.webp, cv/Martin-Garcia-Curto-CV.pdf, projects/<slug>/cover.webp + preview.webm
```
Campos de un proyecto: `slug, title, featured, date, genre, role, team, duration, tech[], pitch, contributions[], cover, preview, links{itch, github}`.
`featured: true` → destacados (grande); `false` → tarjetas pequeñas. Enlace vacío = botón oculto.

## Dirección visual (aprobada)
- **Paleta inspirada en Skuld** (cambiada el 2026-11-20; la naranja anterior se descartó porque «parecía de Claude»). Inspirada, no copiada: no usar su marca tal cual.
- Fondo `#071017`, superficie `#0E1A22`, superficie-2 `#13232D`, borde `#1C2C36`, texto `#E9F1F2`, secundario `#8FA3AC`.
- **Único acento: `#2EE6A8`** (verde jade; en `rgb()`: `46 230 168`). Texto sobre el acento: `#04130E`. No usar naranja ni dorado.
- Tipografías (Google Fonts): **Unbounded** (títulos), **Inter** (texto), **JetBrains Mono** (etiquetas/datos).
- Animaciones sutiles al hacer scroll (clase `.reveal`).
- Tarjetas de proyecto: imagen fija; la animación se carga y reproduce al pasar el ratón. En móvil, se reproduce al entrar en pantalla. Preferir WebM/MP4 a GIF (aceptar ambos).

## Secciones (en orden)
1. Portada ✅
2. Experiencia actual: Super Monkey Studio / Skuld ⏳ siguiente
3. Proyectos destacados (3, en grande): GIF, rol, equipo, duración, tecnologías, qué hizo él, enlaces itch.io/GitHub
4. Otros proyectos (tarjetas pequeñas)
5. Premios
6. Habilidades
7. Contacto: email, LinkedIn, GitHub, itch.io

## Perfil (datos para los textos)
- Trabaja en **Super Monkey Studio** en **Skuld**: Tower Defense de acción por oleadas, mitología nórdica. En desarrollo, **sin material público** (no inventar imágenes ni detalles).
- Formación: Grado Superior en Animación 2D, Juegos y Entornos Interactivos (2D confirmado por Martín); Máster en Diseño y Programación de Videojuegos (EVAD).
- Premios: Mejor Diseño en la EVAD Global Game Jam 2024; Top 8 en la VI GameJam Cultura Abierta 2024.
- Proyectos: Elementals (dic 2024, roguelike deck-building) ⭐, Dissonant (jun 2024, aventura) ⭐, Ludophatik (mar 2024, shooter) ⭐, Save The Sausage (mar 2024, arcade), Endless Crusade (dic 2023, endless runner), Fuente de Neptuno (feb 2023, shooter por oleadas). ⭐ = destacado propuesto; confirmar con Martín.

## Decisiones tomadas
- Rol en la portada: **"Game Designer / Gameplay Programmer"**. Martín dudó entre especializarse o poner solo "Programmer"; se mantuvo "Gameplay" (es lo que hace, es el término de las ofertas y refuerza el perfil híbrido).
- Frase de la portada: «Game designer que programa. / Programador que piensa en el jugador.» Alternativa guardada en un comentario de `index.html`: «Del documento de diseño al código jugable, en Unity y C#.»

## Estado actual
_Última actualización: 2026-12-04_

**Publicado:** repo público `martingc-dev/martingc-dev.github.io`, Pages desde `main` / `(root)`. En línea en https://martingc-dev.github.io (verificado 2026-11-19).

**Ejercicios de Martín hechos:** 1) cambiar la paleta (variables CSS, hex → rgb, SVG como texto) ✅ · Lección 1 (etiquetas, class, id/anclas, jerarquía h1/h2) ✅ · 2) HTML de Experiencia, escrito a mano en `index.html` (no desde `data.js`) ✅ — lista de logros de Skuld cerrada (6 puntos, verbo + qué + resultado, `<strong>` en la parte clave). Pendiente confirmar si Martín también programó torretas y bendiciones; si es así, cambiar el punto 1 a «Diseño y programo…».

3) CSS de la tarjeta de Experiencia ✅ (2026-11-23): clases BEM `xp__meta` (+ `mono`), `xp__title`, `xp__desc`, `xp__role`, `xp__list`; aprendió `font-family` vs `color`, `li + li`, especificidad (clase > etiqueta, para recuperar los puntos que quita la regla global `ul`), `::marker`. Comprobado a 1366px y 375px sin scroll horizontal.

4) Estilo general `.section h2` ✅ (2026-11-23): aprendió clase (`.x`) vs etiqueta (`x`), selector descendiente, `clamp()`, `rem` vs `em`. Comprobado: 44.8px en escritorio, 30.4px en móvil (Skuld 24px), sin scroll horizontal.

5) Retoques de la tarjeta ✅ (2026-11-23): sangría, `padding: clamp(20px, 4vw, 32px)` (20px móvil / 32px escritorio, comprobado), líneas en blanco entre reglas.

**Elementals (datos cerrados 2026-11-24):** TFM del Máster EVAD, en solitario, 3–4 meses, Unity · C# · ScriptableObjects. Frase: «Combate por turnos con cartas, inspirado en Slay the Spire y construido desde cero en Unity como Trabajo Fin de Máster.» Logros: 1) diseñó y programó el juego en solitario (TFM); 2) combate por turnos con cartas: mazo, mano, energía, turnos enemigos; 3) sistema de cartas y efectos de estado (quemadura, vulnerable, bloqueo) con ScriptableObjects; 4) mazos iniciales de guardianes y enemigos con comportamientos distintos (p. ej. que se curan). Créditos: «Arte: assets de terceros (itch.io)». GitHub: `https://github.com/martingc-dev/TFM_ElementalGuardians` — ⚠️ Martín lo hizo público temporalmente y piensa volver a hacerlo privado al terminar la sección: **si lo hace, hay que quitar el enlace de GitHub** (daría 404).

**Elementals, comprobado en el proyecto final (2026-11-24):** el proyecto final es `../TFM_ProyectoMaster2D` (el repo público `TFM_ElementalGuardians` es un **prototipo antiguo**, sin mapa ni tienda). Implementado: mapa ramificado procedural (`Scripts/Map`, programado por Martín **siguiendo un tutorial de YouTube** → decirlo así), tienda, tesoro, descanso, logros, notas de tutorial, tamaño de texto. El filtro de daltonismo es un **asset comprado** (`Assets/ColorblindFilter`, «Thank you for purchasing») → decir «integré», no «programé», y no publicar ese proyecto. **Decidido:** sin botón de GitHub; en su lugar «Leer GDD» → `assets/projects/elementals/GDD_Elementals.pdf` (Martín puede volver a poner privado el repo). Cuando se haga el JS (6c), añadir un campo `gdd` a los enlaces de `projects.js` (PDF corregido y comprimido ✅ en `assets/projects/elementals/GDD_Elementals.pdf`, 832 KB, 26 págs.).

6a) HTML de la tarjeta de Elementals ✅ (2026-11-24): `<article class="project reveal">` con `project__media` (img) + `project__body` (meta, title, pitch, facts, tags, list, credit, links). Aprendió `<article>`, `<img>` (src/alt/loading), `target="_blank" rel="noopener"`, rutas relativas, **`<a>` para navegar vs `<button>` para acciones**. Parte del HTML apareció escrito sin que Martín lo escribiera (¿Copilot/otra sesión?); se le recomendó desactivar Copilot mientras aprende.
6b) CSS de la tarjeta ✅ (2026-11-24): grid (`fr`, `gap`, `align-items`), `aspect-ratio`, `object-fit`, `overflow`, media query a 860px, flexbox (`flex-wrap`, `gap` doble), etiquetas en píldora (`border-radius: 999px`); reutilizó por su cuenta el patrón de `.xp__list`. Comprobado a 1366px (2 columnas) y 375px (1 columna, sin scroll horizontal).

6c) JavaScript en `js/render.js` (cargado entre `data.js` y `main.js`), por pasos:
- 6c-1 ✅ datos de Elementals en `projects.js` (con `gdd`).
- 6c-2 ✅ (2026-12-02) primer bucle: `forEach` + función flecha + `if (project.featured)` + `console.log` (comparado con C#). Lo escribió Martín.
- 6c-3 ✅ `getElementById("featured")`, template literal `${}`, `insertAdjacentHTML("beforeend", …)`; contenedor `<div class="projects" id="featured">` bajo la tarjeta estática. Lo escribió Martín con el código explicado.
- 6c-4 ✅ (2026-12-03, **lo escribió Claude a petición de Martín**): template literal de varias líneas con la parte de arriba de la tarjeta (media, meta, título, pitch, facts). Comprobado: 3 tarjetas, sin scroll horizontal a 375px.
- Arreglos (2026-12-03, Claude, a petición de Martín): función `formatDate` (`2024-12` → «Dic 2024», con `split` y desestructuración), función `fact(label, value)` que no pinta datos vacíos/`null` (`if (!value)`), y condición `project.featured && project.pitch` para no pintar todavía Dissonant ni Ludophatik (sin datos ni portada). Explicarle las tres cosas mañana.
- 6c-5 ✅ (2026-12-03, **Claude, a petición de Martín**, para quitar la tarjeta duplicada): `listItems()` con `.map(...).join("")` para `tech` y `contributions`; `links()` con `let` + `+=` que solo crea los botones con enlace (itch → «Jugar en itch.io», gdd → «Leer GDD», github → «Ver código»); `credit` con operador ternario; campo nuevo `coverAlt` en `projects.js` (con `||` de respaldo «Captura de …»). **Tarjeta estática borrada** de `index.html`: ahora la de Elementals sale solo de `render.js`. Comprobado a escritorio y 375px, `.reveal` funciona.
- 2026-12-04: explicado a Martín todo `render.js` (funciones, `split`/desestructuración, `!value`, `.map`/`.join`, `let`/`+=`, ternario, `||`) con preguntas de comprobación; lo entendió (fallos menores: `return` sale antes; `listItems` devuelve texto, no lista).
- 6c-6 ✅ (2026-12-04): tarjetas pequeñas «Otros proyectos» (`<h3>` + `<div class="minis" id="others">` en `index.html`, escrito por Martín; `if (featured) { if (pitch) … } else { article.mini }` en `render.js`, empezado por Martín y terminado por Claude a petición suya: se lió con nombres `other`/`others`). Salen sin estilo y con imagen rota (faltan portadas). 6c-7 ✅ (2026-12-04): CSS de `.minis` (`repeat(3, 1fr)` → 1 columna a 860px) y `.mini` (tarjeta, img 16/10 con fondo `--surface-2`, h4, botón), escrito por Martín con el código explicado. Comprobado: 3 columnas a 1366px, 1 a 375px, sin scroll horizontal. Portadas ✅ (2026-12-04, Claude, con permiso de Martín): `og:image` de cada página de itch.io → `assets/projects/<slug>/cover.jpg` (960px, 36–76 KB, convertidas con System.Drawing) + `coverAlt` en `projects.js`; la tarjeta pequeña también usa `coverAlt`. La de Endless Crusade es 4:3 y el recorte 16/10 corta un poco el título de arriba (aceptable; si molesta, `object-position: bottom` para esa). Equipos (según itch.io): Save The Sausage con YoungMute, PeJota Dev, yanthena, Pacoart, Xemoxa; Fuente de Neptuno con carlozzz, jasjimenez, Xemoxa, Pacoart, edunavrio; Endless Crusade solo MrLegoTL. Dissonant y Ludophatik ✅ (2026-12-04, datos de Martín, textos de Claude, portadas de itch.io): proyectos 3.º y 2.º del Máster EVAD (oct 2023–jun 2024 en 3 partes: Endless Crusade → Ludophatik → Dissonant), **los tres en solitario, ~3 meses**, programación y diseño suyos, arte de assets. Dissonant: 2 mundos + la nave, dron = pequeña IA que habla y hace un recorrido por la nave; lo que más le enorgullece: el diseño de puzles. Ludophatik: twin-stick shooter por oleadas a lo Zombies de Black Ops (alien ludópata, casino); rondas más difíciles, tragaperras que dan mejoras, zonas que se abren pagando, 3 enemigos + jefe; NO compra de armas. Textos ajustados por Martín (2026-12-04): en ambos «como proyecto del Máster (EVAD)» (sin «segundo/tercero»), y en Elementals **quitado «(a partir de un tutorial)»** del mapa procedural (decisión suya; en entrevista conviene decir con naturalidad que partió de un tutorial). Confirmado: los enemigos sueltan dinero; el protagonista tiene un dash rodando como una pelota. ⚠️ Por confirmar: un ejemplo de puzle de Dissonant. Endless Crusade (1.er proyecto) aún sin datos en `projects.js`. **Siguiente:** tráileres de Vimeo (campo `trailer` + botón «Ver tráiler»), Premios y Habilidades.
- (Hecho) explicarle a Martín todo lo de 6c-4 y 6c-5 (no lo escribió él): `formatDate`, `fact`, `listItems`/`.map`, `links`, ternario, `||`. Después: tarjetas pequeñas para los no destacados (ejercicio para él) y datos de Dissonant y Ludophatik. Al empezar la sesión, recordarle a Martín qué hace el código del 6c-4, ya que no lo escribió él.
- ⚠️ Lección: el 2026-12-02 VS Code guardó una versión vieja de `index.html` (borraba Contacto) tras un aviso de «archivo más nuevo»; se detectó revisando el diff antes del commit. Revisar siempre el diff antes de que haga commit.

Después: datos de Dissonant y Ludophatik. Portada hecha: `assets/projects/elementals/cover.jpg`. (Detalles mínimos opcionales: espacio tras la coma en el `clamp` de `.xp-card`, línea en blanco antes del comentario «Experiencia».)

**Vista previa:** en el PC de casa hay Python (`python -m http.server 5500`); en el de la oficina no hay Python y se usa un servidor PowerShell desde `.claude/launch.json` (el script está en la carpeta temporal de la sesión; si desaparece, hay que regenerarlo).

Skuld: Martín está en Super Monkey Studio desde **enero 2024** (miembro del equipo, no cofundador; el estudio se constituyó en marzo 2024; su LinkedIn dice marzo → se le recomendó cambiarlo a enero). Máster EVAD: oct 2023 – dic 2024.

**LinkedIn:** https://www.linkedin.com/in/martingarciacurto

**Vimeo (vídeos de los juegos):** https://vimeo.com/user104105187 — tráileres de Ludophatik (https://vimeo.com/1011142670), Dissonant (https://vimeo.com/1010783582) y Endless Crusade (https://vimeo.com/1010770909), todos de sept. 2024; demo reels antiguos (2023 y anteriores, uno de animación). No hay vídeo de Elementals. Idea: botón «Ver tráiler» en cada tarjeta (campo `trailer` en `projects.js` en el 6c) y recortar clips cortos WebM/MP4 para la vista previa al pasar el ratón. El título del reel de 2023 tiene errata: «Progemación».

**Situación laboral (2026-12-02):** Skuld es un proyecto del equipo **sin sueldo** (L–V); da clase en EVAD viernes tarde y sábado mañana. Busca trabajo remunerado sin abandonar Skuld (pasaría a dedicarle menos horas).

**Segundo trabajo actual:** Instructor Experto en EVAD (Málaga, presencial), oct 2026 – actualidad: curso «Programación Avanzada I» para alumnos de 7 a 16 años (corregido también en LinkedIn el 2026-12-02); lógica de programación y desarrollo de videojuegos con Unity / C#. Va en el CV debajo de Super Monkey Studio; pendiente decidir si añadirlo a la sección Experiencia del portfolio. Vive en **Málaga**.

**Candidatura en curso (2026-12-02):** oferta de UNIR «Programador/a para videojuego pixel art (Unity o Unreal)», remoto, vía LinkedIn. Encaja (piden su Grado Superior, Unity/C#, Git, 2D, UI, guardado). No ha usado cámara pixel-perfect ni tilemaps (puede aprenderlo). Plan paso a paso: 1) ✅ CV actualizado en Canva (2026-12-02; enlaces comprobados; CV web subido a `assets/cv/`, subido) (Claude le dio los textos: título Game Designer & Gameplay Programmer, Skuld como experiencia, Elementals como proyecto, habilidades técnicas, sin tienda/bachillerato/marketing; dos PDF: con teléfono para solicitudes y **sin teléfono ni calle para la web** → `assets/cv/Martin-Garcia-Curto-CV.pdf`); 2) ✅ sección Contacto (2026-12-02, hecha por Claude: email, LinkedIn, GitHub, itch.io, CV; título alternativo «Trabajemos juntos» en comentario); 3) ✅ imagen de Elementals (`cover.jpg`, captura del gólem sacada de su página de itch.io; no hay conversor a WebP en este PC); 4) foto; 5) revisar CV; 6) carta; 7) ✅ solicitud ENVIADA el 2026-12-02 (perfil en Proeduca Connect creado, presentación de 140 car.: «Gameplay Programmer y Game Designer (Unity/C#). Del papel al código: mecánicas que se sienten bien al jugar. martingc-dev.github.io»; el puesto es de «Personal Investigador», ligado a un proyecto de UNIR; formulario de Grupo Proeduca: jornada completa, expectativa 22.000–25.000 € brutos/año, carta con enlaces al portfolio y al GDD). Si le llaman: preparar entrevista (Skuld, Elementals, Pixel Perfect Camera y Tilemaps). Estos arreglos urgentes los hace Claude, no son ejercicios.

**Hecho:** base del sitio (header fijo, menú móvil, footer, tokens CSS, animaciones) y portada completa. Datos de los 6 proyectos en `js/projects.js` con huecos `TODO`.

**Siguiente paso:** sección 3, Proyectos destacados (Experiencia terminada salvo retoques menores).

**Pendiente de que Martín aporte:**
- Skuld: fecha de inicio y qué hace él (3–4 puntos).
- Por proyecto: rol, tamaño del equipo, duración, qué hizo él, frase del juego, enlace a GitHub si existe.
- Contacto: email público y URL de LinkedIn.
- Carpeta `assets`: foto, CV en PDF, portadas y GIF/vídeos de los juegos, `og-image.png`. (Mientras falte la foto se muestran las iniciales "MGC".)

**Cuenta de GitHub:** usuario cambiado de `mrlegotl` a `martingc-dev` (2026-11-19) para que la web quede en `martingc-dev.github.io`. GitHub: `https://github.com/martingc-dev`. Su itch.io sigue siendo `mrlegotl`. El repo debe ser **público** (Pages en cuenta gratuita).

## Vista previa local
Abrir `index.html` como archivo no carga bien; usar un servidor:
```
python -m http.server 5500
```
y abrir http://localhost:5500
