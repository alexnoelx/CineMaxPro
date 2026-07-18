const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const entrada = document.getElementById("busqueda");
const boton = document.getElementById("botonBuscar");
const resultados = document.getElementById("resultados");
function buscarPeliculas() {

    const texto = entrada.value;

    if (texto === "") {
        return;
    }

    const URL = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=es-ES&query=${texto}`;

    fetch(URL)
        .then(respuesta => respuesta.json())
        .then(datos => {
            resultados.innerHTML = "";

            datos.results.forEach(pelicula => {

                const tarjeta = document.createElement("div");
                tarjeta.classList.add("pelicula");

                tarjeta.innerHTML = `
                    <img src="https://image.tmdb.org/t/p/w500${pelicula.poster_path}" alt="${pelicula.title}">

                    <h3>${pelicula.title}</h3>

                    <p>⭐ ${pelicula.vote_average}</p>

                    <button onclick="verPelicula(${pelicula.id})">
                        Ver detalles
                    </button>
                `;

                resultados.appendChild(tarjeta);

            });
        })
        .catch(error => console.log(error));
}

boton.addEventListener("click", () => {
    buscarPeliculas();
});

function verPelicula(id) {
    window.location.href = "pelicula.html?id=" + id;
}
