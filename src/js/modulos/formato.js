// Formatea un importe como moneda argentina (ej. $ 40.000,00).
export function formatearPrecio(precio) {
    return Number(precio).toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
});
}

// Las imágenes se guardan en los JSON como rutas "./recursos/..." (relativas a
// la raíz del sitio, donde está index.html). Pero las vistas del catálogo y de
// la cotización viven en /html/, así que hay que subir un nivel: "../recursos/...".
export function rutaImagen(ruta) {
    return String(ruta ?? "").replace(/^\.\/recursos\//, "../recursos/");
}

// Pasa a minúsculas y quita tildes, para que "estandar" encuentre "Estándar".
export function normalizarTexto(texto) {
    return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}