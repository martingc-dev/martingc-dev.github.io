/* render.js · crea las tarjetas de proyectos */
const projects = window.PROJECTS;
const featuredList = document.getElementById("featured");
const othersList = document.getElementById("others");

/* Convierte "2024-12" en "Dic 2024" */
const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

function formatDate(date) {
    const [year, month] = date.split("-");   // "2024-12" → year "2024", month "12"
    return `${MONTHS[month - 1]} ${year}`;   // el mes 12 está en la posición 11 de la lista
}

/* Devuelve una línea <li> de datos, o nada si el dato está vacío o es null */
function fact(label, value) {
    if (!value) {
        return "";
    }
    return `<li><strong>${label}:</strong> ${value}</li>`;
}

/* Convierte una lista de textos en varios <li> seguidos */
function listItems(items) {
    return items.map((item) => `<li>${item}</li>`).join("");
}

/* Botones: solo se crea el de los enlaces que no están vacíos */
function links(project) {
    let html = "";
    if (project.links.itch) {
        html += `<a class="btn btn--primary" href="${project.links.itch}" target="_blank" rel="noopener">Jugar en itch.io</a>`;
    }
    if (project.links.gdd) {
        html += `<a class="btn btn--ghost" href="${project.links.gdd}" target="_blank" rel="noopener">Leer GDD</a>`;
    }
    if (project.links.github) {
        html += `<a class="btn btn--ghost" href="${project.links.github}" target="_blank" rel="noopener">Ver código</a>`;
    }
    return html;
}

projects.forEach((project) => {
    if (project.featured) {
        // Destacados: tarjeta grande. De momento solo los que tienen datos (frase)
        if (project.pitch) {
            const html = `
              <article class="project reveal">
                <div class="project__media">
                  <img src="${project.cover}" alt="${project.coverAlt || "Captura de " + project.title}" loading="lazy">
                </div>
                <div class="project__body">
                  <p class="project__meta mono">${formatDate(project.date)} · ${project.genre}</p>
                  <h3 class="project__title">${project.title}</h3>
                  <p class="project__pitch">${project.pitch}</p>
                  <ul class="project__facts">
                    ${fact("Rol", project.role)}
                    ${fact("Equipo", project.team)}
                    ${fact("Duración", project.duration)}
                  </ul>
                  <ul class="project__tags">${listItems(project.tech)}</ul>
                  <ul class="project__list">${listItems(project.contributions)}</ul>
                  ${project.credit ? `<p class="project__credit">${project.credit}</p>` : ""}
                  <div class="project__links">${links(project)}</div>
                </div>
              </article>
            `;
            featuredList.insertAdjacentHTML("beforeend", html);
        }
    } else {
        // Otros proyectos: tarjeta pequeña
        const html = `
          <article class="mini reveal">
            <img src="${project.cover}" alt="${project.coverAlt || "Captura de " + project.title}" loading="lazy">
            <h4>${project.title}</h4>
            <p class="mono">${formatDate(project.date)} · ${project.genre}</p>
            <div>${links(project)}</div>
          </article>
        `;
        othersList.insertAdjacentHTML("beforeend", html);
    }
});
