const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const contenedorSeries = document.getElementById("series");

const URL_SERIES =
`https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}&language=es-ES`;
fetch(URL_SERIES)
    .then(respuesta => respuesta.json())
    .then(datos => {
        datos.results.forEach(serie => {

            const tarjeta = document.createElement("div");

            tarjeta.classList.add("pelicula");

            tarjeta.innerHTML = `
                <img src="https://image.tmdb.org/t/p/w500${serie.poster_path}" alt="${serie.name}">

                <h3>${serie.name}</h3>

                <p>⭐ ${serie.vote_average}</p>

                <button onclick="verSerie(${serie.id})">
                    Ver detalles
                </button>
            `;

            contenedorSeries.appendChild(tarjeta);

        });
    })
    .catch(error => {
        console.log(error);
    });

function verSerie(id) {
    window.location.href = "pelicula.html?id=" + id + "&tipo=tv";
}
