// ===============================
// CineMaxPro Banner v2 - Módulo 1
// ===============================

const bannerImagen = document.getElementById("bannerImagen");
const bannerEtiqueta = document.getElementById("bannerEtiqueta");
const bannerTitulo = document.getElementById("bannerTitulo");
const bannerDescripcion = document.getElementById("bannerDescripcion");
const bannerBoton = document.getElementById("bannerBoton");
const puntosBanner = document.getElementById("puntosBanner");

const banners = [
{
    id: 786892,
    titulo: "Furiosa: De la saga Mad Max",
    etiqueta: "🎬 Exclusivo CineMaxPro",
    descripcion: "Acción explosiva en un mundo postapocalíptico.",
    imagen: "https://image.tmdb.org/t/p/original/raph7qjAGTMXaIjVxt6ZDSXRzUr.jpg"
},
{
    id: 447365,
    titulo: "Guardianes de la Galaxia Vol. 3",
    etiqueta: "⭐ Recomendado",
    descripcion: "Una aventura épica llena de humor y acción.",
    imagen: "https://image.tmdb.org/t/p/original/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg"
},
{
    id: 872585,
    titulo: "Oppenheimer",
    etiqueta: "🔥 Tendencia",
    descripcion: "La historia del creador de la bomba atómica.",
    imagen: "https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg"
}
];

let indiceBanner = 0;

function crearPuntos() {

    puntosBanner.innerHTML = "";

    banners.forEach((banner, indice) => {

        const punto = document.createElement("span");

        punto.className = "punto";

        if (indice === indiceBanner) {
            punto.classList.add("activo");
        }

        punto.onclick = () => {

            indiceBanner = indice;

          mostrarBanner();

        };

        puntosBanner.appendChild(punto);

    });

}



function mostrarBanner() {

    const banner = banners[indiceBanner];

    bannerImagen.src = banner.imagen;

    bannerEtiqueta.textContent = banner.etiqueta;

    bannerTitulo.textContent = banner.titulo;

    bannerDescripcion.textContent = banner.descripcion;

    bannerBoton.onclick = () => {

        window.location.href =
        "reproductor.html?id=" + banner.id;

    };

    crearPuntos();

}



function siguiente(){

    indiceBanner++;

    if(indiceBanner >= banners.length){
        indiceBanner = 0;
    }

    mostrarBanner();

}


function anterior(){

    indiceBanner--;

    if(indiceBanner < 0){
        indiceBanner = banners.length - 1;
    }

    mostrarBanner();

}


let tiempo;


function iniciarAuto(){

    clearInterval(tiempo);

    tiempo = setInterval(()=>{

        siguiente();

    },5000);

}


let inicioX = 0;


bannerImagen.addEventListener("touchstart",(e)=>{

    inicioX = e.touches[0].clientX;

    clearInterval(tiempo);

});


bannerImagen.addEventListener("touchend",(e)=>{

    let finalX = e.changedTouches[0].clientX;

    if(inicioX - finalX > 50){
        siguiente();
    }

    if(finalX - inicioX > 50){
        anterior();
    }

    iniciarAuto();

});
mostrarBanner();
iniciarAuto();
