<<<<<<< HEAD

const pruebas = [
    "100 C", "200 C",
    "100 E", "200 E",
    "100 B", "200 B",
    "100 M", "200 M",
    "100 X", "200 X",
    "400 L"
];

const TOTAL_PRUEBAS = pruebas.length;

const grid = document.getElementById("grid");
const counter = document.getElementById("counter");
const resetButton = document.getElementById("resetButton");
const progressBar = document.getElementById("progressBar");
const progressTrack = document.getElementById("progressTrack");
const message = document.querySelector(".message");

// Las asignaciones solo duran durante esta sesión
let asignaciones = {};

// Crear las casillas
function crearCalendario() {
    grid.innerHTML = "";

    for (let i = 0; i < TOTAL_PRUEBAS; i++) {
        const boton = document.createElement("button");

        boton.classList.add("door");

        const prueba = asignaciones[i];

        if (prueba) {
            boton.disabled = true;

            boton.innerHTML = `
                <span class="result">${prueba}</span>
                <span class="decoration">❄ DESCUBIERTA</span>
            `;
        } else {
            boton.innerHTML = `
                <span class="number">${i + 1}</span>
                <span class="decoration">🎁 DESCUBRIR</span>
            `;

            boton.addEventListener("click", () => {
                descubrirPrueba(i);
            });
        }

        grid.appendChild(boton);
    }

    actualizarContador();
}

// Descubrir una prueba aleatoria
function descubrirPrueba(indice) {
    const utilizadas = Object.values(asignaciones);

    const disponibles = pruebas.filter(
        prueba => !utilizadas.includes(prueba)
    );

    if (disponibles.length === 0) {
        return;
    }

    const posicion = Math.floor(
        Math.random() * disponibles.length
    );

    const pruebaElegida = disponibles[posicion];

    asignaciones[indice] = pruebaElegida;

    const boton = grid.children[indice];

    // Evitar pulsaciones repetidas
    boton.disabled = true;

    // Ocultar el contenido durante la animación
    boton.innerHTML = "";

    boton.classList.add("opening");

    setTimeout(() => {
        boton.innerHTML = `
            <span class="result">${pruebaElegida}</span>
            <span class="decoration">❄ DESCUBIERTA</span>
        `;

        boton.classList.remove("opening");
        boton.classList.add("revealed");

        actualizarContador();

    }, 650);
}

// Actualizar contador y barra de progreso
function actualizarContador() {
    const descubiertas = Object.keys(asignaciones).length;

    counter.textContent =
        `${descubiertas} de ${TOTAL_PRUEBAS} descubiertas`;

    const progreso = (descubiertas / TOTAL_PRUEBAS) * 100;

    progressBar.style.width = `${progreso}%`;
    progressTrack.setAttribute("aria-valuenow", descubiertas);

    // Comprobar si se ha completado el calendario
    if (descubiertas === TOTAL_PRUEBAS) {
        mostrarCelebracion();
    }
}

// Celebración final
function mostrarCelebracion() {
    message.textContent =
        "🎉 ¡ENHORABUENA! HAS DESCUBIERTO LAS 11 PRUEBAS 🎄";

    message.classList.add("completed");
}

// Reiniciar calendario
resetButton.addEventListener("click", () => {
    const confirmar = confirm(
        "¿Seguro que quieres reiniciar el calendario? Se perderán todas las pruebas asignadas."
    );

    if (confirmar) {
        asignaciones = {};

        message.textContent = "🎄 ¡Mucha suerte! 🎄";
        message.classList.remove("completed");

        crearCalendario();
    }
});

// Crear nieve animada
const snow = document.getElementById("snow");

if (snow) {
    for (let i = 0; i < 25; i++) {
        const flake = document.createElement("span");

        flake.classList.add("snowflake");
        flake.textContent = "❄";

        flake.style.left = Math.random() * 100 + "%";
        flake.style.fontSize = (10 + Math.random() * 12) + "px";
        flake.style.animationDuration = (7 + Math.random() * 12) + "s";
        flake.style.animationDelay = (-Math.random() * 15) + "s";

        snow.appendChild(flake);
    }
}

// Iniciar aplicación
crearCalendario();
=======

const pruebas = [
    "100 C", "200 C",
    "100 E", "200 E",
    "100 B", "200 B",
    "100 M", "200 M",
    "100 X", "200 X",
    "400 L"
];

const TOTAL_PRUEBAS = pruebas.length;

const grid = document.getElementById("grid");
const counter = document.getElementById("counter");
const resetButton = document.getElementById("resetButton");

// Guardar las asignaciones únicamente durante esta sesión
let asignaciones = {};

// Crear las casillas
function crearCalendario() {
    grid.innerHTML = "";

    for (let i = 0; i < TOTAL_PRUEBAS; i++) {
        const boton = document.createElement("button");

        boton.classList.add("door");

        const prueba = asignaciones[i];

        if (prueba) {
            boton.disabled = true;

            boton.innerHTML = `
                <span class="result">${prueba}</span>
                <span class="decoration">❄ DESCUBIERTA</span>
            `;
        } else {
            boton.innerHTML = `
                <span class="number">${i + 1}</span>
                <span class="decoration">🎁 DESCUBRIR</span>
            `;

            boton.addEventListener("click", () => {
                descubrirPrueba(i);
            });
        }

        grid.appendChild(boton);
    }

    actualizarContador();
}

// Asignar una prueba aleatoria
function descubrirPrueba(indice) {
    const utilizadas = Object.values(asignaciones);

    const disponibles = pruebas.filter(
        prueba => !utilizadas.includes(prueba)
    );

    if (disponibles.length === 0) {
        return;
    }

    const posicion = Math.floor(
        Math.random() * disponibles.length
    );

    const pruebaElegida = disponibles[posicion];

    // Guardar la asignación en memoria
    asignaciones[indice] = pruebaElegida;

    // Obtener únicamente el botón pulsado
    const boton = grid.children[indice];

    // Evitar pulsaciones repetidas
    boton.disabled = true;

    //Ocultar el contenido del boton durante la apertura
    boton.innerHTML = "";

    // Animación de apertura
    boton.classList.add("opening");

    setTimeout(() => {
        // Actualizar únicamente esta casilla
        boton.innerHTML = `
            <span class="result">${pruebaElegida}</span>
            <span class="decoration">❄ DESCUBIERTA</span>
        `;

        boton.classList.remove("opening");
        boton.classList.add("revealed");

        // Actualizar contador
        actualizarContador();

    }, 650);
}

// Actualizar contador
function actualizarContador() {
    const descubiertas = Object.keys(asignaciones).length;

    counter.textContent =
        `${TOTAL_PRUEBAS - descubiertas} / ${TOTAL_PRUEBAS} disponibles`;
}

// Reiniciar calendario
resetButton.addEventListener("click", () => {
    const confirmar = confirm(
        "¿Seguro que quieres reiniciar el calendario? Se perderán todas las pruebas asignadas."
    );

    if (confirmar) {
        asignaciones = {};
        crearCalendario();
    }
});

// Crear nieve animada
const snow = document.getElementById("snow");

if (snow) {
    for (let i = 0; i < 25; i++) {
        const flake = document.createElement("span");

        flake.classList.add("snowflake");
        flake.textContent = "❄";

        flake.style.left = Math.random() * 100 + "%";
        flake.style.fontSize = (10 + Math.random() * 12) + "px";
        flake.style.animationDuration = (7 + Math.random() * 12) + "s";
        flake.style.animationDelay = (-Math.random() * 15) + "s";

        snow.appendChild(flake);
    }
}

// Iniciar aplicación
crearCalendario();
>>>>>>> 681af204959bed413745ce9b766d38850640960a
