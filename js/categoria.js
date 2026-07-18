const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const parametros = new URLSearchParams(window.location.search);

const genero = parametros.get("genero");

const catalogo = document.getElementById("catalogoCategoria");

let pagina = 1;
let cargando = false;

function cargarPeliculas() {

    if (cargando) return;

    cargando = true;

    const URL =
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=es-ES&with_genres=${genero}&page=${pagina}`;

    fetch(URL)
    .then(res => res.json())
    .then(datos => {

        datos.results.forEach(item => {

            const tarjeta = document.createElement("div");

            tarjeta.classList.add("pelicula");

            tarjeta.innerHTML = `
                <img src="https://image.tmdb.org/t/p/w500${item.poster_path}" alt="${item.title}">

                <h3>${item.title}</h3>

                <p>⭐ ${item.vote_average}</p>

                <button onclick="verPelicula(${item.id})">
                    Ver detalles
                </button>
            `;

            catalogo.appendChild(tarjeta);

        });

        pagina++;
        cargando = false;

    })
    .catch(error => {
        console.log(error);
        cargando = false;
    });
}

function verPelicula(id) {
    localStorage.setItem("posicionScroll", window.scrollY);
    localStorage.setItem("ultimaPagina", window.location.pathname);
    window.location.href = "pelicula.html?id=" + id + "&tipo=movie";
}

cargarPeliculas();

window.addEventListener("scroll", () => {

    if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 300 &&
        !cargando
    ) {
        cargarPeliculas();
    }

});

