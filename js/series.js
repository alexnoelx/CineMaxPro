const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const series = document.getElementById("series");

const URL1 =
`https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}&language=es-ES&page=1`;

const URL2 =
`https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}&language=es-ES&page=2`;

Promise.all([
    fetch(URL1).then(res => res.json()),
    fetch(URL2).then(res => res.json())
])
.then(resultados => {
console.log("TMDB series:", resultados);
    const seriesLista = [
        ...resultados[0].results,
        ...resultados[1].results
    ].slice(0, 30);

    seriesLista.forEach(serie => {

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

            series.appendChild(tarjeta);

        });
    })
    .catch(error => {
        console.log(error);
    });

function verSerie(id) {
    localStorage.setItem("posicionScroll", window.scrollY);
    localStorage.setItem("ultimaPagina", window.location.pathname);
    window.location.href = "pelicula.html?id=" + id + "&tipo=tv";
}
