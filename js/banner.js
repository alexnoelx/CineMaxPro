document.addEventListener("DOMContentLoaded", async () => {

const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const imagen = document.getElementById("bannerImagen");
const titulo = document.getElementById("bannerTitulo");
const etiqueta = document.getElementById("bannerEtiqueta");
const boton = document.getElementById("bannerBoton");

let banners = [];
let indice = 0;

try {

    const [bannerRes, disponiblesRes] = await Promise.all([
        fetch("datos/banner.json"),
        fetch("datos/peliculas.json")
    ]);

    const bannerJson = await bannerRes.json();
    const disponibles = await disponiblesRes.json();

    for (const item of bannerJson) {

        const res = await fetch(
            `https://api.themoviedb.org/3/movie/${item.id}?api_key=${API_KEY}&language=es-ES`
        );

        const pelicula = await res.json();

        const disponible = disponibles.find(
            p => p.id === item.id && p.tipo === "movie"
        );

        banners.push({
            ...pelicula,
            disponible: !!disponible,
            video: disponible ? disponible.video : null
        });

    }

    mostrarBanner();

    setInterval(() => {

        indice++;

        if (indice >= banners.length) {

            indice = 0;

        }

        mostrarBanner();

    }, 10000);

} catch (error) {

    console.log(error);

}

function mostrarBanner() {

    const pelicula = banners[indice];

    if (!pelicula) return;

    imagen.src =
        "https://image.tmdb.org/t/p/original" +
        pelicula.backdrop_path;

    titulo.textContent =
        pelicula.title || pelicula.name;

    if (pelicula.disponible) {

        etiqueta.textContent = "🎬 Disponible en CineMaxPro";

        boton.textContent = "▶ Ver ahora";

        boton.onclick = () => {

window.location.href =
"pelicula.html?id=" +
pelicula.id +
"&tipo=movie" +
"&video=" +
encodeURIComponent(pelicula.video);

};

    } else {

        etiqueta.textContent = "🔜 Próximamente en CineMaxPro";

        boton.textContent = "Ver detalles";

        boton.onclick = () => {

            window.location.href =
                "pelicula.html?id=" +
                pelicula.id +
                "&tipo=movie";

        };

    }

}

});
