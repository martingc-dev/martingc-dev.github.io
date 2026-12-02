/* render.js · crea las tarjetas de proyectos */
const projects = window.PROJECTS;
projects.forEach((project) => {
    if (project.featured) {
        console.log(project.title);
    }
});
