
// =====================================
// NOTICIAS DE DOJO GUERRERO
// =====================================

// Aquí añadiremos y modificaremos las noticias.
// Las más recientes deben colocarse primero.

const noticias = [

    {
        categoria: "PRÓXIMO CAMPEONATO",
        fecha: "Fecha por confirmar",
        titulo: "Próximamente en competición",
        descripcion: "Aquí anunciaremos los próximos campeonatos en los que participarán nuestros competidores.",
        imagen: "img/galeria-1.jpg",
        alt: "Campeonato de karate"
    },

    {
        categoria: "RESULTADOS",
        fecha: "Próximamente",
        titulo: "Resultados de nuestros competidores",
        descripcion: "Publicaremos los resultados y logros conseguidos por los alumnos del dojo.",
        imagen: "img/galeria-2.jpg",
        alt: "Competidores de karate"
    },

    {
        categoria: "ACTIVIDADES",
        fecha: "Actualidad del club",
        titulo: "La actividad del dojo",
        descripcion: "Cursos, exhibiciones, entrenamientos especiales y otras actividades de DOJO GUERRERO.",
        imagen: "img/galeria-3.jpg",
        alt: "Actividad del dojo"
    }

];


// =====================================
// CREAR TARJETAS
// =====================================

function crearTarjetaNoticia(noticia) {

    return `
        <article class="noticia-card">

            <div class="noticia-imagen">
                <img src="${noticia.imagen}" alt="${noticia.alt}">
                <span class="noticia-tipo">${noticia.categoria}</span>
            </div>

            <div class="noticia-contenido">
                <span class="noticia-fecha">${noticia.fecha}</span>
                <h3>${noticia.titulo}</h3>
                <p>${noticia.descripcion}</p>
            </div>

        </article>
    `;
}


// =====================================
// MOSTRAR NOTICIAS EN INICIO
// =====================================

const listaInicio = document.getElementById("listaNoticiasInicio");

if (listaInicio) {

    listaInicio.innerHTML = noticias
        .slice(0, 3)
        .map(crearTarjetaNoticia)
        .join("");

}


// =====================================
// MOSTRAR TODAS LAS NOTICIAS
// =====================================

const listaCompleta = document.getElementById("listaNoticias");

if (listaCompleta) {

    listaCompleta.innerHTML = noticias
        .map(crearTarjetaNoticia)
        .join("");

}
