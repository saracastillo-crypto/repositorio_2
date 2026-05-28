const formulario = document.getElementById("formulario");
const tablaDatos = document.getElementById("tablaDatos");
const btnActualizar = document.getElementById("btnActualizar");
const archivoTxt = document.getElementById("archivoTxt");


// GUARDAR DATOS EN TXT
formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const direccion = document.getElementById("direccion").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;

    const datos = `${nombre},${direccion},${correo},${telefono}\n`;

    // Crear archivo txt
    const blob = new Blob([datos], {type: "text/plain"});

    // Crear enlace de descarga
    const enlace = document.createElement("a");

    enlace.href = URL.createObjectURL(blob);

    enlace.download = "datos.txt";

    enlace.click();

    formulario.reset();

    alert("Archivo TXT descargado correctamente");
});


// LEER ARCHIVO TXT Y MOSTRAR EN TABLA
btnActualizar.addEventListener("click", function(){

    const archivo = archivoTxt.files[0];

    if(!archivo){
        alert("Seleccione un archivo TXT");
        return;
    }

    const lector = new FileReader();

    lector.onload = function(e){

        const contenido = e.target.result;

        const lineas = contenido.split("\n");

        tablaDatos.innerHTML = "";

        lineas.forEach(function(linea){

            if(linea.trim() !== ""){

                const datos = linea.split(",");

                const fila = `
                    <tr>
                        <td>${datos[0]}</td>
                        <td>${datos[1]}</td>
                        <td>${datos[2]}</td>
                        <td>${datos[3]}</td>
                    </tr>
                `;

                tablaDatos.innerHTML += fila;
            }

        });

    };

    lector.readAsText(archivo);

});