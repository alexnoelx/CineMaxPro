document.addEventListener("DOMContentLoaded", async () => {

const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const catalogo = document.getElementById("catalogo");

if (!catalogo) return;


try {

catalogo.innerHTML = "";

// ===============================
// PELICULAS AGREGADAS DESDE PANEL
// ===============================

const propias = await fetch(
"datos/peliculas.json"
);

const listaPropias = await propias.json();


for (const item of listaPropias) {


if(item.estado && item.estado !== "disponible"){
    continue;
}


const respuesta = await fetch(
`https://api.themoviedb.org/3/${item.tipo}/${item.id}?api_key=${API_KEY}&language=es-ES`
);


const pelicula = await respuesta.json();


crearTarjeta(pelicula);

}


// ===============================
// PELICULAS POPULARES TMDB
// ===============================

const respuesta = await fetch(
`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=es-ES&page=1`
);


const datos = await respuesta.json();


datos.results.slice(0,30).forEach(
pelicula => {

crearTarjeta(pelicula);

});


} catch(error){

console.log(error);

}



function crearTarjeta(pelicula){


const tarjeta = document.createElement("div");


tarjeta.className = "pelicula";


tarjeta.innerHTML = `

<img src="https://image.tmdb.org/t/p/w500${pelicula.poster_path}">


<h3>${pelicula.title}</h3>


<p>⭐ ${pelicula.vote_average}</p>


<button onclick="verDetalles(${pelicula.id})">
Ver detalles
</button>

`;


catalogo.appendChild(tarjeta);


}


});


function verDetalles(id){

window.location.href =
"pelicula.html?id=" + id + "&tipo=movie";

}
