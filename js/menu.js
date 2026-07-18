const botonCategorias = document.getElementById("botonCategorias");
const menuCategorias = document.getElementById("menuCategorias");

botonCategorias.onclick = (e) => {
    e.stopPropagation();

    menuCategorias.classList.toggle("mostrar");

    if (menuCategorias.classList.contains("mostrar")) {
        botonCategorias.innerHTML = "Explorar categorías 🎭 ▲";
    } else {
        botonCategorias.innerHTML = "Explorar categorías 🎭 ▼";
    }
};

menuCategorias.onclick = (e) => {
    e.stopPropagation();
};

document.onclick = () => {
    menuCategorias.classList.remove("mostrar");
    botonCategorias.innerHTML = "Explorar categorías 🎭 ▼";
};
