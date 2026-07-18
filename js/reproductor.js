document.addEventListener("DOMContentLoaded", async () => {

const parametros = new URLSearchParams(window.location.search);

const id = parametros.get("id");
const videoDirecto = parametros.get("video");

const reproductor = document.getElementById("player");
const info = document.getElementById("info-pelicula");


let video = videoDirecto;


// Si viene por ID, buscar en la biblioteca
if(id){

    try{

        const respuesta = await fetch("datos/peliculas.json");

        const peliculas = await respuesta.json();


        const pelicula = peliculas.find(
            item => item.id == id
        );


        if(pelicula){

            video = pelicula.video;

        }


    }catch(error){

        console.log(error);

    }

}


console.log("Video cargado:", video);


if(!video){

    info.innerHTML = `
    <h2>Video no encontrado</h2>
    `;

    return;

}


reproductor.src = video;


const nombre = video
.split("/")
.pop()
.replace(".mp4","")
.replace(".mkv","")
.replaceAll("-"," ");


info.innerHTML = `

<h2>${nombre}</h2>

<p>🎬 Reproduciendo ahora en CineMaxPro</p>

`;


});
