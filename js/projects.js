/* =========================================================
   PROYECTOS
   ---------------------------------------------------------
   Para añadir un juego: copia un bloque { ... }, pégalo
   en la lista y cambia los datos. No hace falta tocar el HTML.

   - featured: true  → aparece en "Proyectos destacados" (grande)
   - featured: false → aparece en "Otros proyectos" (tarjeta pequeña)
   - cover:   imagen fija (.webp / .jpg / .png)
   - preview: animación al pasar el ratón (.webm / .mp4 / .gif)
   - Si un enlace está vacío (""), su botón no se muestra.
   - El orden de la lista es el orden en la página.
   ========================================================= */

window.PROJECTS = [
  {
    slug: "elementals",
    title: "Elementals",
    featured: true,
    date: "2024-12",
    genre: "Roguelike deck-building",
    role: "Game Designer & Programmer",
    team: "En solitario",
    duration: "3–4 meses",
    tech: ["Unity", "C#", "ScriptableObjects"],
    pitch: "Combate por turnos con cartas, inspirado en Slay the Spire y construido desde cero en Unity como Trabajo Fin de Máster.",
    contributions: [
      "<strong>Diseñé y programé el juego en solitario</strong> como Trabajo Fin de Máster (EVAD), desde el GDD hasta la build final.",
      "<strong>Programé el combate por turnos con cartas:</strong> mazo, mano, energía, efectos de estado e intenciones de los enemigos, con ScriptableObjects para añadir contenido sin tocar el código.",
      "<strong>Programé la estructura roguelike:</strong> mapa ramificado procedural, tienda, tesoros, zonas de descanso y logros.",
      "<strong>Diseñé el contenido:</strong> 17 cartas, 11 enemigos (7 menores, 2 élites y 2 jefes) y 2 niveles.",
      "<strong>Añadí opciones de accesibilidad:</strong> tamaño de texto ajustable y filtros para daltonismo."
    ],
    credit: "Arte: assets de terceros (itch.io)",
    cover: "assets/projects/elementals/cover.jpg",
    coverAlt: "Combate de Elementals: el Elemental de Fuego contra un gólem de hielo, con la mano de cartas abajo",
    preview: "assets/projects/elementals/preview.webm",
    links: { itch: "https://mrlegotl.itch.io/elementals", github: "", gdd: "assets/projects/elementals/GDD_Elementals.pdf" }
  },
  {
    slug: "dissonant",
    title: "Dissonant",
    featured: true,
    date: "2024-06",
    genre: "Aventura de puzles en 3D",
    role: "Game Designer & Programmer",
    team: "En solitario",
    duration: "3 meses",
    tech: ["Unity", "C#"],
    pitch: "Aventura de puzles en 3D: viaja por portales a distintos mundos para recuperar los objetos disonantes, guiado por un dron.",
    contributions: [
      "<strong>Diseñé y programé el juego en solitario</strong> como proyecto del Máster (EVAD).",
      "<strong>Diseñé los puzles</strong> de los 2 mundos y de la nave base.",
      "<strong>Programé los portales</strong> entre la nave y los mundos, y la interacción con los objetos.",
      "<strong>Programé el dron guía:</strong> una pequeña IA que habla con el jugador y le enseña la nave."
    ],
    credit: "Arte 2D y 3D: assets de terceros",
    cover: "assets/projects/dissonant/cover.jpg",
    coverAlt: "Portada de Dissonant: un astronauta de traje rojo en un planeta rojo, frente a una luna gigante",
    preview: "assets/projects/dissonant/preview.webm",
    links: { itch: "https://mrlegotl.itch.io/dissonat", github: "" }
  },
  {
    slug: "ludophatik",
    title: "Ludophatik",
    featured: true,
    date: "2024-03",
    genre: "Twin-stick shooter por oleadas",
    role: "Game Designer & Programmer",
    team: "En solitario",
    duration: "3 meses",
    tech: ["Unity", "C#"],
    pitch: "Twin-stick shooter por oleadas inspirado en el modo Zombies de Black Ops: eres un alien ludópata que roba el dinero de otros aliens para gastárselo en las tragaperras.",
    contributions: [
      "<strong>Diseñé y programé el juego en solitario</strong> como proyecto del Máster (EVAD).",
      "<strong>Programé las mecánicas del protagonista:</strong> movimiento y disparo con doble stick, y un dash en el que rueda como una pelota.",
      "<strong>Diseñé y programé las oleadas:</strong> rondas cada vez más difíciles con 3 tipos de enemigos y un jefe.",
      "<strong>Diseñé la economía:</strong> los enemigos sueltan dinero que se gasta en tragaperras que dan mejoras y en abrir nuevas zonas del mapa."
    ],
    credit: "Arte: assets de terceros",
    cover: "assets/projects/ludophatik/cover.jpg",
    coverAlt: "Portada de Ludophatik: un grupo de aliens con sombreros y bigotes delante de un casino",
    preview: "assets/projects/ludophatik/preview.webm",
    links: { itch: "https://mrlegotl.itch.io/ludophatick", github: "" }
  },
  {
    slug: "save-the-sausage",
    title: "Save The Sausage",
    featured: false,
    date: "2024-03",
    genre: "Arcade",
    role: "",
    team: null,
    duration: "",
    tech: ["Unity", "C#"],
    pitch: "",
    contributions: [],
    cover: "assets/projects/save-the-sausage/cover.jpg",
    coverAlt: "Portada de Save The Sausage: una salchicha huye por la barra de un bar mientras los clientes intentan comérsela",
    preview: "assets/projects/save-the-sausage/preview.webm",
    links: { itch: "https://mrlegotl.itch.io/save-the-sausage", github: "" }
  },
  {
    slug: "endless-crusade",
    title: "Endless Crusade",
    featured: false,
    date: "2023-12",
    genre: "Endless runner",
    role: "",
    team: null,
    duration: "",
    tech: ["Unity", "C#"],
    pitch: "",
    contributions: [],
    cover: "assets/projects/endless-crusade/cover.jpg",
    coverAlt: "Endless Crusade: un caballero pixel art corre por un puente de piedra junto a una hoguera",
    preview: "assets/projects/endless-crusade/preview.webm",
    links: { itch: "https://mrlegotl.itch.io/endless-crusade", github: "" }
  },
  {
    slug: "fuente-de-neptuno",
    title: "Fuente de Neptuno",
    featured: false,
    date: "2023-02",
    genre: "Shooter por oleadas",
    role: "",
    team: null,
    duration: "",
    tech: ["Unity", "C#"],
    pitch: "",
    contributions: [],
    cover: "assets/projects/fuente-de-neptuno/cover.jpg",
    coverAlt: "Fuente de Neptuno: el dios Neptuno en pixel art con su tridente, frente a unas ruinas bajo el mar",
    preview: "assets/projects/fuente-de-neptuno/preview.webm",
    links: { itch: "https://carlozzz.itch.io/fuente-de-neptuno", github: "" }
  }
];
