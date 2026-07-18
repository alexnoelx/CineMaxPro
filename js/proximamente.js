document.addEventListener("DOMContentLoaded", async () => {

const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const contenedor = document.getElementById("catalogo-proximamente");


if (!contenedor) {
    return;
}


try {

    const respuesta = await fetch("datos/proximamente.json");

    const lista = await respuesta.json();


    contenedor.innerHTML = "";


    for (const item of lista) {


        const datos = await fetch(
            `https://api.themoviedb.org/3/${item.tipo}/${item.id}?api_key=${API_KEY}&language=es-ES`
        );


        const pelicula = await datos.json();


        if (!pelicula || !pelicula.id) {
            continue;
        }


        const tarjeta = document.createElement("div");

        tarjeta.className = "pelicula";


        tarjeta.innerHTML = `

        <img src="https://image.tmdb.org/t/p/w500${pelicula.poster_path}">

        <h3>
        ${pelicula.title || pelicula.name}
        </h3>

        <p>
        ⭐ ${pelicula.vote_average}
        </p>

        <button onclick="verProximamente('${item.id}','${item.tipo}')">
        Ver detalles
        </button>

        `;


        contenedor.appendChild(tarjeta);

    }


} catch(error) {

    console.log("Error cargando próximamente:", error);

}


});


function verProximamente(id,tipo) {

window.location.href =
"pelicula.html?id=" + id + "&tipo=" + tipo;

}
