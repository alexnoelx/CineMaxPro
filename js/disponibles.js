document.addEventListener("DOMContentLoaded", async () => {


const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";


const contenedor = document.getElementById("catalogo-disponibles");


console.log("🎬 Cargando Disponible en CineMaxPro");


if (!contenedor) {

    console.log("❌ No existe catalogo-disponibles");

    return;

}



try {


const respuesta = await fetch("datos/peliculas.json");


const lista = await respuesta.json();



console.log("Disponibles encontrados:", lista);



contenedor.innerHTML = "";



for (const item of lista) {



const respuestaPelicula = await fetch(

`https://api.themoviedb.org/3/${item.tipo}/${item.id}?api_key=${API_KEY}&language=es-ES`

);



const pelicula = await respuestaPelicula.json();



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


<button onclick="verDisponible('${item.video}')">
▶ Ver ahora
</button>


`;



contenedor.appendChild(tarjeta);



}



} catch(error) {


console.log("Error cargando disponibles:", error);


}



});



function verDisponible(video) {


window.location.href =
"reproductor.html?video=" + encodeURIComponent(video);


}
