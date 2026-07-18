const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const contenedorAnime = document.getElementById("anime");
const URL1 =
`https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&language=es-ES&with_genres=16&page=1`;

const URL2 =
`https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&language=es-ES&with_genres=16&page=2`;
Promise.all([
    fetch(URL1).then(res => res.json()),
    fetch(URL2).then(res => res.json())
])
.then(resultados => {
console.log(resultados);

    const animes = [
        ...resultados[0].results,
        ...resultados[1].results
    ].slice(0, 30);

    animes.forEach(anime => {

            const tarjeta = document.createElement("div");

            tarjeta.classList.add("pelicula");

            tarjeta.innerHTML = `
                <img src="https://image.tmdb.org/t/p/w500${anime.poster_path}" alt="${anime.name}">

                <h3>${anime.name}</h3>

                <p>⭐ ${anime.vote_average}</p>

                <button onclick="verAnime(${anime.id})">
                    Ver detalles
                </button>
            `;

            contenedorAnime.appendChild(tarjeta);

        });

    })
    .catch(error => {
        console.log(error);
    });
function verAnime(id) {
    window.location.href = "pelicula.html?id=" + id + "&tipo=tv";
}
