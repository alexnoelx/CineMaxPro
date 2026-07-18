(const API_KEY = "364cf4795b38b12e60bcf7e2f0e4c26c";

const catalogo = document.getElementById("catalogo");

const bannerImagen = document.getElementById("bannerImagen");
const bannerEtiqueta = document.getElementById("bannerEtiqueta");
const bannerTitulo = document.getElementById("bannerTitulo");
const bannerBoton = document.getElementById("bannerBoton");
const puntosBanner = document.getElementById("puntosBanner");


function verPelicula(id) {
    localStorage.setItem("posicionScroll", window.scrollY);
    localStorage.setItem("ultimaPagina", window.location.pathname);
    window.location.href = "pelicula.html?id=" + id;
}

// Exclusiva CineMaxPro
const exclusiva = {
    id: 786892,
    title: "Furiosa: De la saga Mad Max",
    poster_path: "/8tV8kF2l0vYJf3W1Q9X9n9YJ5Qj.jpg",
    backdrop_path: "/raph7qjAGTMXaIjVxt6ZDSXRzUr.jpg",
    exclusiva: true
};

const culpaTuya = {
    id: 1294203,
    title: "Culpa mía: Londres",
    backdrop_path: "/uJK0jjJ8QDOQw5lcNBwu059ht4D.jpg",
    poster_path: "/adu1IOlleVSh3lEYnUfw7eWYJHD.jpg",
    exclusiva: true
};


fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=es-ES`)
.then(res => res.json())
.then(datos => {

    console.log("DATOS TMDB:", datos);

console.log("TOTAL PELICULAS:", datos.results.length);

const peliculasBanner = [
    exclusiva,
    culpaTuya,
    ...datos.results.slice(0,4)
];


    let actual = 0;
let tiempo;
let inicioX = 0;


    function mostrarBanner() {

        const pelicula = peliculasBanner[actual];

console.log("PELICULA DEL BANNER:", pelicula);


        bannerImagen.style.opacity = 0;


        setTimeout(() => {

            bannerImagen.src =
            "https://image.tmdb.org/t/p/original" + pelicula.backdrop_path;


            bannerTitulo.textContent =
            pelicula.title;


            if (pelicula.exclusiva) {

                bannerEtiqueta.textContent =
                "🎬 Disponible en CineMaxPro";

                bannerBoton.textContent =
                "▶ Reproducir";


                bannerBoton.onclick = () => {
                    window.location.href =
                    "reproductor.html?id=" + pelicula.id;
                };


            } else {

                bannerEtiqueta.textContent = "";

                bannerBoton.textContent =
                "▶ Ver detalles";


                bannerBoton.onclick = () => {
                    verPelicula(pelicula.id);
                };
            }


            bannerImagen.style.opacity = 1;


            actualizarPuntos();


        },300);

    }



    function actualizarPuntos(){

        puntosBanner.innerHTML = "";


        peliculasBanner.forEach((p,i)=>{

            const punto =
            document.createElement("span");


            punto.className =
            "punto";


            if(i === actual){
                punto.classList.add("activo");
            }


           punto.onclick = () => {

    actual = i;
    console.log("INICIANDO BANNER");

    mostrarBanner();
    iniciarAuto();

};


puntosBanner.appendChild(punto);

});

}



    function siguiente(){

        actual++;

        if(actual >= peliculasBanner.length){
            actual = 0;
        }

        mostrarBanner();

    }



   function anterior(){

    actual--;

    if(actual < 0){
        actual = peliculasBanner.length - 1;
    }

    mostrarBanner();

}
    
 

bannerImagen.addEventListener("touchstart", (e)=>{

    inicioX = e.touches[0].clientX;

    clearInterval(tiempo);

});


bannerImagen.addEventListener("touchend", (e)=>{

    let finalX = e.changedTouches[0].clientX;

    if(inicioX - finalX > 50){
        siguiente();
    }

    if(finalX - inicioX > 50){
        anterior();
    }

    iniciarAuto();

});



        document.querySelector(".banner").addEventListener("touchend",(e)=>{

    let finalX = e.changedTouches[0].clientX;


    if(inicioX - finalX > 50){
        siguiente();
    }


    if(finalX - inicioX > 50){
        anterior();
    }


    iniciarAuto();

});



    function iniciarAuto(){

        clearInterval(tiempo);

        tiempo = setInterval(()=>{
            siguiente();
        },5000);

    }



    mostrarBanner();

    iniciarAuto();

const exclusivaCineMax = document.getElementById("exclusivaCineMax");

const tarjetaExclusiva = document.createElement("div");

tarjetaExclusiva.className = "pelicula";

tarjetaExclusiva.innerHTML = `
    <img src="https://image.tmdb.org/t/p/w500${exclusiva.poster_path}">
    <h3>${exclusiva.title}</h3>
    <p>🎬 Disponible en CineMaxPro</p>
    <button onclick="window.location.href='reproductor.html?id=${exclusiva.id}'">
        ▶ Reproducir
    </button>
`;

exclusivaCineMax.appendChild(tarjetaExclusiva);


        const tarjeta =
        document.createElement("div");


        tarjeta.className =
        "pelicula";


        tarjeta.innerHTML = `

        <img src="https://image.tmdb.org/t/p/w500${pelicula.poster_path}">

        <h3>${pelicula.title}</h3>

        <p>⭐ ${pelicula.vote_average.toFixed(1)}</p>


        <button onclick="verPelicula(${pelicula.id})">
        Ver detalles
        </button>

        `;


        catalogo.appendChild(tarjeta);


    });


})
.catch(error => console.log(error));



history.scrollRestoration = "manual";


window.addEventListener("pageshow",()=>{

    const posicion =
    localStorage.getItem("posicionScroll");


    if(posicion){

        requestAnimationFrame(()=>{

            window.scrollTo(0,Number(posicion));

        });

    }

});

