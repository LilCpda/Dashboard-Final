import { proyectos } from "./proyectos.js";
import { juegos } from "./juegos.js";

const dashboard = document.querySelector("#dashboard");
const proyectosSection = document.querySelector("#proyectos");
const juegosSection = document.querySelector("#juegos");

const contenedorProyectos = document.querySelector(".contenedor-proyectos");
const contenedorJuegos = document.querySelector(".contenedor-juegos");

const btnDashboard = document.querySelector("#btnDashboard");
const btnProyectos = document.querySelector("#btnProyectos");
const btnJuegos = document.querySelector("#btnJuegos");

function mostrarSeccion(seccion) {

    dashboard.classList.add("oculto");
    proyectosSection.classList.add("oculto");
    juegosSection.classList.add("oculto");

    seccion.classList.remove("oculto");
}

btnDashboard.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarSeccion(dashboard);
});

btnProyectos.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarSeccion(proyectosSection);
});

btnJuegos.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarSeccion(juegosSection);
});

function crearCard(app, textoBoton) {

    return `
        <div class="card">

            <h3>${app.nombre}</h3>

            <p>${app.descripcion}</p>

            <a href="${app.ruta}" target="_blank">
                ${textoBoton}
            </a>

        </div>
    `;
}

proyectos.forEach((proyecto) => {
    contenedorProyectos.innerHTML += crearCard(proyecto, "Abrir Proyecto");
});

juegos.forEach((juego) => {
    contenedorJuegos.innerHTML += crearCard(juego, "Jugar");
});