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
      "<strong>Programé la estructura roguelike:</strong> mapa ramificado procedural (a partir de un tutorial), tienda, tesoros, zonas de descanso y logros.",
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
    genre: "Aventura",
    role: "",
    team: null,
    duration: "",
    tech: ["Unity", "C#"],
    pitch: "",
    contributions: [],
    cover: "assets/projects/dissonant/cover.webp",
    preview: "assets/projects/dissonant/preview.webm",
    links: { itch: "https://mrlegotl.itch.io/dissonat", github: "" }
  },
  {
    slug: "ludophatik",
    title: "Ludophatik",
    featured: true,
    date: "2024-03",
    genre: "Shooter",
    role: "",
    team: null,
    duration: "",
    tech: ["Unity", "C#"],
    pitch: "",
    contributions: [],
    cover: "assets/projects/ludophatik/cover.webp",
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
    cover: "assets/projects/save-the-sausage/cover.webp",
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
    cover: "assets/projects/endless-crusade/cover.webp",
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
    cover: "assets/projects/fuente-de-neptuno/cover.webp",
    preview: "assets/projects/fuente-de-neptuno/preview.webm",
    links: { itch: "https://carlozzz.itch.io/fuente-de-neptuno", github: "" }
  }
];
