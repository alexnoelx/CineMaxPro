const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const contenedor = document.getElementById("catalogo-disponible");


fetch("datos/peliculas.json")
.then(res => res.json())
.then(peliculas => {

    peliculas.forEach(pelicula => {

        // Solo muestra las que tienen video
        if (!pelicula.video) return;


        fetch(`https://api.themoviedb.org/3/${pelicula.tipo}/${pelicula.id}?api_key=${API_KEY}&language=es-ES`)
        .then(res => res.json())
        .then(datos => {


            contenedor.innerHTML += `

            <div class="pelicula">

                <img src="https://image.tmdb.org/t/p/w500${datos.poster_path}">

                <h3>${datos.title || datos.name}</h3>

                <p>⭐ ${datos.vote_average}</p>

                <p>${datos.overview ? datos.overview.substring(0,120) + "..." : ""}</p>


                <button onclick="verPelicula('${pelicula.video}')">
                    ▶ Reproducir
                </button>

            </div>

            `;


        });

    });

});


function verPelicula(video){

    localStorage.setItem("videoSeleccionado", video);

    window.location.href = "reproductor.html";

}
