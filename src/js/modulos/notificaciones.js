// =====================================================
// NOTIFICACIONES — avisos flotantes en la interfaz.
// Crea (una sola vez) un contenedor con aria-live y va
// apilando mensajes que se borran solos a los 4 segundos.
// La persistencia del pedido vive en almacenamiento.js;
// este módulo solo se ocupa de la UI de avisos.
// =====================================================

const ID_CONTENEDOR = "avisos";
const DURACION_MS = 4000;

function obtenerContenedor() {
    let contenedor = document.getElementById(ID_CONTENEDOR);

    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = ID_CONTENEDOR;
        contenedor.className = "avisos";
        contenedor.setAttribute("role", "status");
        contenedor.setAttribute("aria-live", "polite");
        document.body.appendChild(contenedor);
    }

    return contenedor;
}

export function mostrarAviso(mensaje, tipo = "info") {
    const aviso = document.createElement("p");

    aviso.className = `aviso aviso--${tipo}`;
    aviso.textContent = mensaje;

    obtenerContenedor().appendChild(aviso);

    setTimeout(() => aviso.remove(), DURACION_MS);
}
