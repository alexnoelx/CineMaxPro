const contenedor = document.getElementById("favoritos");

const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
favoritos.forEach(pelicula => {

    const tarjeta = document.createElement("div");

    tarjeta.classList.add("pelicula");

    tarjeta.innerHTML = `
        <img src="https://image.tmdb.org/t/p/w500${pelicula.imagen}" alt="${pelicula.titulo}">

        <h3>${pelicula.titulo}</h3>

        <button onclick="verPelicula(${pelicula.id})">
            Ver detalles
        </button>
    `;

    contenedor.appendChild(tarjeta);

});
function verPelicula(id) {
    window.location.href = "pelicula.html?id=" + id + "&tipo=movie";
}

