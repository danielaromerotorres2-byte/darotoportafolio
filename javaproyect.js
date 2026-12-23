const botonesCategorias = document.querySelectorAll("[data-categoria]");
const proyectos = document.querySelectorAll(".proyectos");

const controles = document.getElementById("controles");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");
const contador = document.getElementById("contador");

let categoriaActual = null;
let indiceActual = 0;

// Mostrar la categoría seleccionada
function mostrar(categoria) {
    const seleccionada = document.getElementById(categoria);

    if (!seleccionada || !seleccionada.classList.contains("proyectos")) {
        return;
    }

    categoriaActual = seleccionada;
    indiceActual = 0;

    proyectos.forEach(proyecto => {
        proyecto.hidden = proyecto !== categoriaActual;
    });

    botonesCategorias.forEach(boton => {
        boton.setAttribute(
            "aria-pressed",
            String(boton.dataset.categoria === categoria)
        );
    });

    actualizarGaleria();
}

// Mostrar una sola imagen
function actualizarGaleria() {
    if (!categoriaActual) return;

    const imagenes = categoriaActual.querySelectorAll(".diapositiva");

    imagenes.forEach((imagen, indice) => {
        imagen.hidden = indice !== indiceActual;
    });

    contador.textContent = imagenes.length
        ? `${indiceActual + 1} / ${imagenes.length}`
        : "";

    controles.hidden = imagenes.length <= 1;
}

// Avanzar
function siguienteImagen() {
    if (!categoriaActual) return;

    const total = categoriaActual.querySelectorAll(".diapositiva").length;
    if (total <= 1) return;

    indiceActual = (indiceActual + 1) % total;
    actualizarGaleria();
}

// Retroceder
function anteriorImagen() {
    if (!categoriaActual) return;

    const total = categoriaActual.querySelectorAll(".diapositiva").length;
    if (total <= 1) return;

    indiceActual = (indiceActual - 1 + total) % total;
    actualizarGaleria();
}

// Botones de categorías
botonesCategorias.forEach(boton => {
    boton.addEventListener("click", () => {
        mostrar(boton.dataset.categoria);
    });
});

// Flechas
botonAnterior.addEventListener("click", anteriorImagen);
botonSiguiente.addEventListener("click", siguienteImagen);

// Navegación con teclado
document.addEventListener("keydown", evento => {
    if (!categoriaActual || controles.hidden) return;

    if (evento.altKey || evento.ctrlKey ||
        evento.metaKey || evento.shiftKey) return;

    if (evento.target instanceof Element &&
        evento.target.closest("input, textarea, select, iframe, [contenteditable]")) {
        return;
    }

    if (evento.key === "ArrowRight") {
        evento.preventDefault();
        siguienteImagen();
    }

    if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        anteriorImagen();
    }
});