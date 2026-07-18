// =====================================
// CineMaxPro API
// =====================================

const API = {

    async obtenerPelicula(id) {

        const respuesta = await fetch(
            `${CONFIG.BASE_URL}/movie/${id}?api_key=${CONFIG.API_KEY}&language=${CONFIG.LANGUAGE}`
        );

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener la película.");
        }

        return await respuesta.json();

    },

    async obtenerSerie(id) {

        const respuesta = await fetch(
            `${CONFIG.BASE_URL}/tv/${id}?api_key=${CONFIG.API_KEY}&language=${CONFIG.LANGUAGE}`
        );

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener la serie.");
        }

        return await respuesta.json();

    },

    async obtenerVariasPeliculas(ids) {

        const lista = [];

        for (const id of ids) {

            try {

                const pelicula = await this.obtenerPelicula(id);

                lista.push(pelicula);

            } catch (error) {

                console.error(error);

            }

        }

        return lista;

    }

};
