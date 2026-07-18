const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const parametros = new URLSearchParams(window.location.search);

const id = parametros.get("id");

const tipo = parametros.get("tipo") || "movie";

const contenedor = document.getElementById("detalle-pelicula");

let datosActuales = {};
const URL = `https://api.themoviedb.org/3/${tipo}/${id}?api_key=${API_KEY}&language=es-ES&append_to_response=videos,watch/providers,credits`;
fetch(URL)
    .then(respuesta => respuesta.json())
    .then(item => {

        datosActuales = item;

        let titulo = item.title || item.name;

let fecha = item.release_date || item.first_air_date;

const logosPlataformas = {
    "Netflix": "netflix.png",
	    "Disney+": "disney.png",
    "Prime Video": "prime.png",
    "Max": "max.png",
    "Paramount+": "paramount.png",
    "Apple TV+": "apple.png",
    "Crunchyroll": "crunchyroll.png",
    "ViX": "vix.png",
    "Peacock": "peacock.png"
};

let plataformas = "";

if (item["watch/providers"] && item["watch/providers"].results) {

    const pais = item["watch/providers"].results.DO;

    if (pais && pais.flatrate) {

        plataformas = pais.flatrate.map(p => {

            const logo = logosPlataformas[p.provider_name];

            return `
                <div class="plataforma">
                    ${logo ? `<img src="assets/logos/${logo}" width="40">` : ""}
                    <span>${p.provider_name}</span>
                </div>
            `;

        }).join("");

    }
}

if (item["watch/providers"] && item["watch/providers"].results) {

    const pais = item["watch/providers"].results.DO;

    if (pais && pais.flatrate) {

        plataformas = pais.flatrate.map(p => p.provider_name).join(", ");

    }
}

        let trailer = "";
        if (item.videos && item.videos.results.length > 0) {

            const video = item.videos.results.find(
                v => v.type === "Trailer" && v.site === "YouTube"
            );

            if (video) {

                trailer = `
                    <h3>▶️ Tráiler</h3>

                    <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/${video.key}"
                        frameborder="0"
                        allowfullscreen>
                    </iframe>
                `;
            }
        }
      contenedor.innerHTML = `

<img src="https://image.tmdb.org/t/p/w500${item.poster_path}">

<h2>${titulo}</h2>

<p>⭐ Puntuación: ${item.vote_average}</p>

<p>📅 Estreno: ${fecha}</p>

<p>🎭 Géneros:
${item.genres.map(g => g.name).join(", ")}
</p>

<div>
    <h3>📺 Disponible en:</h3>
    ${plataformas || "No disponible actualmente"}
</div>

<p>${item.overview}</p>

<button id="botonReproducir">
    ▶ Reproducir
</button>

<button onclick="agregarFavorito()">
    ⭐ Agregar a favoritos
</button>

${trailer}

<h3>👥 Reparto principal</h3>

<p>
${item.credits.cast
.slice(0, 5)
.map(actor => actor.name)
.join(", ")}
</p>

`;


const botonReproducir = document.getElementById("botonReproducir");

if (botonReproducir) {
    botonReproducir.onclick = () => {
        window.location.href = "reproductor.html?id=" + id;
    };
}

})
.catch(error => {
    console.log(error);

        contenedor.innerHTML = `
            <p>Error al cargar la información</p>
        `;
    });


function agregarFavorito() {

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritos.push({
        id: datosActuales.id,
        titulo: datosActuales.title || datosActuales.name,
        imagen: datosActuales.poster_path
    });

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    alert("Agregado a favoritos ⭐");
}
fetch("datos/peliculas.json")
.then(res => res.json())
.then(videos => {

    const videoInfo = videos.find(v => v.id == id);

    if (videoInfo) {

        document.getElementById("reproductor").innerHTML = `
            <h2>Ver película</h2>

            <video controls width="100%">
                <source src="${videoInfo.video}" type="video/mp4">
            </video>
        `;

    }

});
