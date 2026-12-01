
// =====================================
// MENU PRINCIPAL
// =====================================

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {

    menuToggle.addEventListener("click", function() {

        const abierto = menu.classList.toggle("activo");

        menuToggle.setAttribute("aria-expanded", abierto);
        menuToggle.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

        menuToggle.textContent = abierto ? "✕" : "☰";
    });

    menu.querySelectorAll("a").forEach(function(enlace) {

        enlace.addEventListener("click", function() {

            menu.classList.remove("activo");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");

            menuToggle.textContent = "☰";
        });

    });

}


// =====================================
// FORMULARIO DE CONTACTO
// =====================================

const formulario = document.getElementById("formularioContacto");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const mensaje = document.getElementById("mensajeFormulario");

        if (mensaje) {

            mensaje.textContent =
                "Formulario preparado. Próximamente conectaremos el envío real de consultas.";

        }

        formulario.reset();

    });

}


// =====================================
// ORDENAR NOTICIAS POR FECHA
// =====================================

const listaNoticias = document.getElementById("listaNoticias");

if (listaNoticias) {

    const noticias = Array.from(
        listaNoticias.querySelectorAll(".noticia-card")
    );

    noticias.sort(function(a, b) {

        const fechaA = a.dataset.fecha || "";
        const fechaB = b.dataset.fecha || "";

        if (!fechaA) return 1;
        if (!fechaB) return -1;

        return fechaB.localeCompare(fechaA);

    });

    noticias.forEach(function(noticia) {
        listaNoticias.appendChild(noticia);
    });

}
