const servicio = (nombre, precio) => ({ nombre, precio });
const categoria = (nombre, servicios = [], subcategorias = []) =>
    ({ nombre, servicios, subcategorias });

const catalogo = categoria('Patitas', [], [
    categoria('Consultas', [
        servicio('Consulta general', 60000), servicio('Consulta a domicilio', 90000)
    ], [
        categoria('Especializada', [
            servicio('Dermatología', 110000), servicio('Cardiología', 130000)
        ], [categoria('Oftalmología', [servicio('Examen ocular', 120000)])])
    ]),
    categoria('Cirugías', [], [
        categoria('Esterilización', [servicio('Gata', 280000), servicio('Perra', 350000)]),
        categoria('Limpieza dental', [servicio('Con anestesia', 150000)])
    ]),
    categoria('Vacunas', [servicio('Rabia', 45000), servicio('Triple felina', 85000)])
]);

function contarServicios(cat) {
    let total = cat.servicios.length;
    for (const hija of cat.subcategorias) total += contarServicios(hija);
    return total;
}

function listarCatalogo(cat, nivel = 0, imprimir = console.log) {
    const margen = '  '.repeat(nivel);
    imprimir(margen + cat.nombre);
    for (const s of cat.servicios) {
        imprimir(margen + '  • ' + s.nombre + ' $' + s.precio.toLocaleString('es-CO'));
    }
    for (const hija of cat.subcategorias) listarCatalogo(hija, nivel + 1, imprimir);
}

function profundidad(cat) {
    let niveles = 1;
    for (const hija of cat.subcategorias) niveles = Math.max(niveles, 1 + profundidad(hija));
    return niveles;
}

function buscarServicio(cat, nombre) {
    for (const s of cat.servicios) if (s.nombre === nombre) return s;
    for (const hija of cat.subcategorias) {
        const encontrado = buscarServicio(hija, nombre);
        if (encontrado) return encontrado;
    }
    return null;
}

function rutaDeServicio(cat, nombre) {
    const ruta = [];
    function visitar(actual) {
        ruta.push(actual.nombre);
        if (actual.servicios.some(s => s.nombre === nombre)) {
            ruta.push(nombre);
            return true;
        }
        for (const hija of actual.subcategorias) if (visitar(hija)) return true;
        ruta.pop();
        return false;
    }
    return visitar(cat) ? ruta : null;
}

function subtotal(cat) {
    let suma = 0;
    for (const s of cat.servicios) suma += s.precio;
    for (const hija of cat.subcategorias) suma += subtotal(hija);
    return suma;
}

function precioPaquete(cat) {
    return subtotal(cat) * 0.9;
}

function serviciosEnRango(cat, min, max) {
    const encontrados = [];
    function visitar(actual) {
        for (const s of actual.servicios) {
            if (min <= s.precio && s.precio <= max) encontrados.push(s);
        }
        for (const hija of actual.subcategorias) visitar(hija);
    }
    visitar(cat);
    return encontrados;
}

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango };
