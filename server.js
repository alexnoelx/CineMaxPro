const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

const PORT = process.env.PORT || 8080;


app.use(express.json());

app.use(express.static(__dirname));



// ===============================
// FUNCIONES DE ARCHIVOS
// ===============================


function leerJSON(archivo){

    if(!fs.existsSync(archivo)){
        return [];
    }

    return JSON.parse(
        fs.readFileSync(
            archivo,
            "utf8"
        )
    );

}



function guardarJSON(archivo,datos){

    fs.writeFileSync(
        archivo,
        JSON.stringify(
            datos,
            null,
            2
        )
    );

}



function crearBackup(archivo){

    if(fs.existsSync(archivo)){

        const copia =
        archivo.replace(
            ".json",
            "_backup.json"
        );


        fs.copyFileSync(
            archivo,
            copia
        );

    }

}
// ===============================
// BÚSQUEDA DE CONTENIDO
// ===============================


function buscarContenido(id){

    const archivos = [
        "datos/peliculas.json",
        "datos/series.json",
        "datos/anime.json",
        "datos/proximamente.json"
    ];


    for(const archivo of archivos){

        const datos = leerJSON(archivo);


        const encontrado = datos.find(
            item => item.id == id
        );


        if(encontrado){

            return {
                existe:true,
                archivo,
                contenido:encontrado
            };

        }

    }


    return {
        existe:false
    };

}




// ===============================
// BANNER INTELIGENTE
// ===============================


function actualizarBanner(id){

    const archivo =
    "datos/banner.json";


    let banner =
    leerJSON(archivo);



    banner =
    banner.filter(
        item => item.id != id
    );



    banner.unshift({
        id:id
    });



    guardarJSON(
        archivo,
        banner
    );

}
// ===============================
// AGREGAR CONTENIDO INTELIGENTE
// ===============================


app.post("/agregar",(req,res)=>{


    const contenido = req.body;


    contenido.id = Number(contenido.id);


    contenido.fechaAgregado =
    new Date().toISOString();



    const existe =
    buscarContenido(contenido.id);



    // SI YA EXISTE COMO DISPONIBLE
    if(
        existe.existe &&
        existe.archivo !== "datos/proximamente.json"
    ){

        return res.json({
            mensaje:
            "⚠️ Este contenido ya existe en CineMaxPro"
        });

    }




    // CONVERSIÓN:
    // PRÓXIMAMENTE -> DISPONIBLE

    if(
        existe.existe &&
        existe.archivo === "datos/proximamente.json" &&
        contenido.estado === "disponible"
    ){


        crearBackup(
            existe.archivo
        );


        let proximamente =
        leerJSON(
            "datos/proximamente.json"
        );


        proximamente =
        proximamente.filter(
            item => item.id != contenido.id
        );


        guardarJSON(
            "datos/proximamente.json",
            proximamente
        );

    }




    let archivo;


    if(contenido.estado === "proximamente"){

        archivo =
        "datos/proximamente.json";

    }else{

        archivo =
        `datos/${contenido.categoria}.json`;

    }




    const datos =
    leerJSON(archivo);



    crearBackup(archivo);



    datos.push(contenido);



    guardarJSON(
        archivo,
        datos
    );



    actualizarBanner(
        contenido.id
    );



    res.json({

        mensaje:
        "✅ Contenido agregado correctamente"

    });


});
// ===============================
// EDITAR CONTENIDO
// ===============================


app.put("/editar/:id",(req,res)=>{

    const id =
    Number(req.params.id);


    const nuevo =
    req.body;


    const archivos = [
        "datos/peliculas.json",
        "datos/series.json",
        "datos/anime.json",
        "datos/proximamente.json"
    ];



    for(const archivo of archivos){

        let datos =
        leerJSON(archivo);



        const indice =
        datos.findIndex(
            item => item.id == id
        );



        if(indice !== -1){

            crearBackup(archivo);


            datos[indice] = {
    ...datos[indice],
    ...nuevo
};


            guardarJSON(
                archivo,
                datos
            );


            actualizarBanner(id);



            return res.json({
                mensaje:
                "✅ Contenido editado correctamente"
            });

        }

    }



    res.json({
        mensaje:
        "❌ No encontrado"
    });


});




// ===============================
// ELIMINAR CONTENIDO
// ===============================


app.delete("/eliminar/:id",(req,res)=>{


    const id =
    Number(req.params.id);



    const archivos = [
        "datos/peliculas.json",
        "datos/series.json",
        "datos/anime.json",
        "datos/proximamente.json"
    ];



    for(const archivo of archivos){


        let datos =
        leerJSON(archivo);



        const nuevo =
        datos.filter(
            item => item.id != id
        );



        if(nuevo.length !== datos.length){


            crearBackup(archivo);


            guardarJSON(
                archivo,
                nuevo
            );


            return res.json({

                mensaje:
                "🗑️ Contenido eliminado correctamente"

            });

        }

    }



    res.json({

        mensaje:
        "❌ No encontrado"

    });


});



// ===============================
// RUTAS PANEL ADMIN
// ===============================


// Ver todo el contenido

app.get("/admin/contenidos",(req,res)=>{


    const archivos = {

        peliculas:
        "datos/peliculas.json",

        series:
        "datos/series.json",

        anime:
        "datos/anime.json",

        proximamente:
        "datos/proximamente.json"

    };


    const resultado = {};


    for(const nombre in archivos){

        resultado[nombre] =
        leerJSON(
            archivos[nombre]
        );

    }


    res.json(resultado);

});
// ===============================
// LISTAR VIDEOS DE LA BIBLIOTECA
// ===============================

app.get("/api/videos", (req,res)=>{

    const carpeta = path.join(__dirname, "videos");

    fs.readdir(carpeta, (error, archivos)=>{

        if(error){
            return res.status(500).json({
                error:"No se pudo leer la carpeta videos"
            });
        }


        const videos = archivos
        .filter(archivo =>
            /\.(mp4|mkv|webm)$/i.test(archivo)
        )
        .map(archivo=>{

            const ruta = path.join(
                carpeta,
                archivo
            );

            const info = fs.statSync(ruta);

            return {
                nombre: archivo,
                ruta: "videos/" + archivo,
                tamano: info.size
            };

        });


        res.json(videos);

    });

});
// ===============================
// INICIAR SERVIDOR
// ===============================


app.listen(
    PORT,
    "0.0.0.0",
    ()=>{

        console.log(
        "🚀 CineMaxPro Smart Server iniciado en 8080"
        );

    }
);
