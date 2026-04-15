const formulario = document.querySelector("#formulario");
const contenedor = document.querySelector("#contenedorTarjetas");

// Captura de eventos (submit del formulario)
formulario.addEventListener("submit", function(e) {

    // Prevención por defecto (evita que la página se recargue)
    e.preventDefault();

    // Obtener datos del formulario
    const nombre = document.querySelector("#nombre").value;
    const especialidad = document.querySelector("#especialidad").value;

    // Creación dinámica de la tarjeta
    const tarjeta = document.createElement("div");

    // Inyección de datos usando Template Strings
    tarjeta.innerHTML = `
        <h3>${nombre}</h3>
        <p>Especialidad: ${especialidad}</p>
        <button class="eliminar">Eliminar</button>
    `;

    // Interactividad: botón eliminar
    const botonEliminar = tarjeta.querySelector(".eliminar");

    botonEliminar.addEventListener("click", function() {
        tarjeta.remove();
    });

    // Agregar tarjeta al contenedor
    contenedor.appendChild(tarjeta);

    // Limpiar formulario
    formulario.reset();

});
