function agregar() {

    const categoria = document.getElementById("categoria").value;

const estado = document.getElementById("estado").value;

const contenido = {

    id: Number(document.getElementById("id").value),

    categoria: categoria,

    estado: estado,

    tipo:
        categoria === "peliculas"
        ? "movie"
        : categoria === "series"
        ? "tv"
        : "tv",

    video: document.getElementById("video").value

};


    fetch("/agregar", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(contenido)

    })

    .then(res => res.json())

    .then(data => {

        alert(data.mensaje);

    })

    .catch(error => {

        console.log(error);

        alert("Error al agregar contenido");

    });

}

const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";


function buscarTMDB() {

    const id = document.getElementById("id").value;

    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=es-ES`)
    .then(respuesta => respuesta.json())
    .then(datos => {

        document.getElementById("vista-previa").innerHTML = `

        <h2>${datos.title}</h2>

        <img src="https://image.tmdb.org/t/p/w300${datos.poster_path}" width="150">

        <p>⭐ ${datos.vote_average}</p>

        <p>📅 ${datos.release_date}</p>

        `;

    });

}

// ===============================
// CARGAR BIBLIOTECA ADMIN
// ===============================


document.addEventListener(
"DOMContentLoaded",
cargarBiblioteca
);



async function cargarBiblioteca(){


    const lista =
    document.getElementById(
        "lista-admin"
    );


    if(!lista){
        return;
    }



    try{


        const respuesta =
        await fetch(
            "/admin/contenidos"
        );


        const datos =
        await respuesta.json();



        lista.innerHTML = "";




        mostrarGrupo(
            "🎬 Películas",
            datos.peliculas,
            lista
        );


        mostrarGrupo(
            "📺 Series",
            datos.series,
            lista
        );


        mostrarGrupo(
            "🍥 Anime",
            datos.anime,
            lista
        );


        mostrarGrupo(
            "🔜 Próximamente",
            datos.proximamente,
            lista
        );



    }catch(error){

        console.log(
            "Error cargando biblioteca:",
            error
        );

    }


}




async function mostrarGrupo(
titulo,
listaContenido,
contenedor
){


    const bloque =
    document.createElement(
        "div"
    );


    bloque.innerHTML = `

    <h3>${titulo}</h3>

    <div class="admin-grid"></div>

    `;


    contenedor.appendChild(
        bloque
    );



    const grid =
    bloque.querySelector(
        ".admin-grid"
    );



    for(const item of listaContenido){

    console.log("Cargando contenido:", item.id);

    try{



            const tipo =
            item.tipo || "movie";



            const respuesta =
            await fetch(
            `https://api.themoviedb.org/3/${tipo}/${item.id}?api_key=364cf4795b38b12e60bcf7e2f0e4c26c&language=es-ES`
            );


            const pelicula =
            await respuesta.json();



            const tarjeta =
            document.createElement(
                "div"
            );


            tarjeta.className =
            "admin-card";



            tarjeta.innerHTML = `

            <img src="https://image.tmdb.org/t/p/w300${pelicula.poster_path}">


            <h4>
            ${pelicula.title || pelicula.name}
            </h4>


            <p>
            ⭐ ${pelicula.vote_average || 0}
            </p>


            <p>
            ${item.estado || "Disponible"}
            </p>


            <button onclick="editarContenido(${item.id})">
✏️ Editar
</button>


            <button onclick="eliminarContenido(${item.id})">
🗑️ Eliminar
</button>


            `;



            grid.appendChild(
                tarjeta
            );


        }catch(error){

            console.log(
            "Error cargando tarjeta",
            error
            );

        }


    }


}

async function eliminarContenido(id){

    if(!confirm("¿Eliminar este contenido?")){
        return;
    }


    const respuesta = await fetch(
    `/eliminar/${id}`,
    {
        method:"DELETE"
    }
);


    const data = await respuesta.json();


    alert(data.mensaje);


    cargarBiblioteca();

}

async function editarContenido(id){

    const selector = document.getElementById("video");

    const nuevoVideo = selector.value;


    if(!nuevoVideo){

        alert("Selecciona un video primero");
        return;

    }


    const editar = await fetch(
        `/editar/${id}`,
        {
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                video:nuevoVideo
            })
        }
    );


    const data = await editar.json();


    alert(data.mensaje);


    cargarBiblioteca();




}


// ===============================
// Cargar biblioteca de videos
// ===============================

async function cargarVideos(){

    try{

        const respuesta = await fetch("/api/videos");
        const videos = await respuesta.json();

        const selector = document.getElementById("video");

        selector.innerHTML = "";

        videos.forEach(video=>{

            const opcion = document.createElement("option");

            opcion.value = video.ruta;
            opcion.textContent = video.nombre;

            selector.appendChild(opcion);

        });

    }catch(error){

        console.log(error);

    }

}

window.addEventListener("load", cargarVideos);
