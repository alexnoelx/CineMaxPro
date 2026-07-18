// =====================================
// CineMaxPro 2.0
// Detalle Futurista
// =====================================

const parametros =
new URLSearchParams(window.location.search);

const id =
parametros.get("id");

const tipo =
parametros.get("tipo") || "movie";


const contenedor =
document.getElementById("detalle-pelicula");


let datosActuales = {};


const URL =
`${CONFIG.BASE_URL}/${tipo}/${id}?api_key=${CONFIG.API_KEY}&language=${CONFIG.LANGUAGE}&append_to_response=videos,watch/providers,credits`;



fetch(URL)

.then(res => res.json())

.then(item => {


datosActuales = item;


const titulo =
item.title || item.name;


const fecha =
item.release_date || item.first_air_date;



const generos =
item.genres
.map(g => g.name)
.join(" • ");



let plataformas = "";


const pais =
item["watch/providers"]?.results?.DO;



if(pais?.flatrate){


plataformas =
pais.flatrate.map(p => `

<span class="chip">

${p.provider_name}

</span>

`).join("");


}



let trailer = "";


if(item.videos?.results){


const video =
item.videos.results.find(
v => v.type === "Trailer" &&
v.site === "YouTube"
);


if(video){

trailer = `

<section class="bloque-detalle">

<h3>🎬 Tráiler</h3>

<iframe
src="https://www.youtube.com/embed/${video.key}"
allowfullscreen>
</iframe>

</section>

`;

}

}
contenedor.innerHTML = `

<div class="tarjeta-detalle">


    <div class="portada-futurista">

        <img
        src="https://image.tmdb.org/t/p/w500${item.poster_path}">

    </div>



    <div class="detalle-datos">


        <h1>${titulo}</h1>



        <div class="chips-info">

            <span class="chip">

            ⭐ ${item.vote_average}

            </span>


            <span class="chip">

            📅 ${fecha}

            </span>


        </div>



        <div class="chips-info">

            ${generos}

        </div>



        <section class="bloque-detalle">

            <h3>
            📝 Sinopsis
            </h3>


            <p>

            ${item.overview ||
            "Sin información disponible"}

            </p>


        </section>



        <section class="bloque-detalle">

            <h3>
            📺 Disponible en
            </h3>


            <div>

            ${
            plataformas ||
            "No disponible actualmente"
            }

            </div>


        </section>



        <div class="acciones-detalle">


            <button id="botonReproducir">

            ▶ Reproducir

            </button>


            <button onclick="agregarFavorito()">

            ⭐ Favorito

            </button>


        </div>


    </div>


</div>



${trailer}



<section class="bloque-detalle">

<h3>
👥 Reparto principal
</h3>


<p>

${item.credits.cast
.slice(0,5)
.map(actor => actor.name)
.join(" • ")}

</p>


</section>


`;
const botonReproducir =
document.getElementById("botonReproducir");


if(botonReproducir){


    botonReproducir.onclick = () => {


        window.location.href =
        "reproductor.html?id=" + id;


    };


}



})

.catch(error => {


    console.error(
        "Error:",
        error
    );


    contenedor.innerHTML = `

    <div class="bloque-detalle">

    Error al cargar información

    </div>

    `;


});





function agregarFavorito(){


    let favoritos =

    JSON.parse(
        localStorage.getItem("favoritos")
    ) || [];



    favoritos.push({

        id: datosActuales.id,

        titulo:
        datosActuales.title ||
        datosActuales.name,

        imagen:
        datosActuales.poster_path

    });



    localStorage.setItem(

        "favoritos",

        JSON.stringify(favoritos)

    );



    alert(
        "⭐ Agregado a favoritos"
    );


}





fetch("datos/peliculas.json")

.then(res => res.json())

.then(videos => {


    const videoInfo =

    videos.find(
        v => v.id == id
    );



    if(videoInfo){
console.log("VIDEO ENCONTRADO:", videoInfo);


        document.getElementById("reproductor").innerHTML = `


        <section class="bloque-detalle">


        <h3>

        ▶ Ver película

        </h3>


        <video

        controls

        class="video-futurista">


        <source

        src="${videoInfo.video}"

        type="video/mp4">


        </video>


        </section>


        `;


    }


});
