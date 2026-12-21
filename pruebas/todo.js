const assert = require('node:assert/strict');
const Lista = require('../src/estructuras/ListaEnlazada');
const { catalogo, contarServicios, listarCatalogo, profundidad, buscarServicio,
    rutaDeServicio, precioPaquete, serviciosEnRango } = require('../src/dominio/catalogo');

function prueba(nombre, ejecutar) {
    try {
        ejecutar();
        console.log('OK', nombre);
    } catch (error) {
        console.error('FALLA', nombre, error);
        process.exitCode = 1;
    }
}

for (const archivo of ['nodos', 'lista', 'cola', 'editor']) {
    prueba(archivo, () => require('./' + archivo));
}
prueba('Prioridad y esperas', () => require('../src/simulacion'));
prueba('Catálogo antes y después de ampliar Especializada', () => {
    const original = structuredClone(catalogo);
    original.subcategorias[0].subcategorias[0].subcategorias = [];
    for (const [cat, cantidad, niveles] of [[original,9,3],[catalogo,10,4]]) {
        assert.equal(contarServicios(cat), cantidad);
        assert.equal(profundidad(cat), niveles);
        const lineas = [];
        listarCatalogo(cat, 0, linea => lineas.push(linea));
        assert.equal(lineas.filter(l => l.includes('$')).length, cantidad);
        assert.equal(lineas.some(l => l.startsWith('        • Examen ocular')), cantidad === 10);
    }
});
prueba('Búsquedas, rutas y precios', () => {
    for (const [nombre, precio, ruta] of [
        ['Rabia',45000,['Vacunas']],
        ['Gata',280000,['Cirugías','Esterilización']],
        ['Examen ocular',120000,['Consultas','Especializada','Oftalmología']]
    ]) {
        assert.equal(buscarServicio(catalogo, nombre).precio, precio);
        assert.deepEqual(rutaDeServicio(catalogo, nombre), ['Patitas', ...ruta, nombre]);
    }
    assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
    assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
    assert.equal(precioPaquete(catalogo.subcategorias[1]), 702000);
    assert.equal(precioPaquete(catalogo), 1278000);
    assert.deepEqual(serviciosEnRango(catalogo, 45000, 60000).map(s => s.nombre), ['Consulta general','Rabia']);
    assert.deepEqual(serviciosEnRango(catalogo, 2, 1), []);
});
prueba('Categoría y lista vacías', () => {
    const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };
    assert.equal(contarServicios(vacia), 0);
    assert.equal(profundidad(vacia), 1);
    assert.equal(precioPaquete(vacia), 0);
    assert.equal(buscarServicio(vacia,'Gata'), null);
    assert.equal(rutaDeServicio(vacia,'Gata'), null);
    assert.deepEqual(serviciosEnRango(vacia,0,1), []);
    const l = new Lista();
    assert.equal(l.tamanioRecursivo(), 0);
    assert.equal(l.costoTotalRecursivo(), 0);
    assert.equal(l.buscarRecursivo(() => true), null);
    l.imprimirAlReves(() => assert.fail());
});
for (const [nombre, lista] of require('../src/reporte').historiales) {
    prueba('Historial de ' + nombre, () => {
        const datos = lista.aArreglo();
        assert.equal(lista.tamanioRecursivo(), lista.obtenerTamanio());
        assert.equal(lista.costoTotalRecursivo(), datos.reduce((s,a) => s+a.costo,0));
        for (const condicion of [a => a === datos.at(-1), () => false]) {
            assert.equal(lista.buscarRecursivo(condicion), lista.buscar(condicion));
        }
        const salida = [];
        lista.imprimirAlReves(a => salida.push(a));
        assert.deepEqual(salida, datos.reverse());
    });
}
prueba('100.000 nodos', () => {
    const lista = new Lista();
    for (let i = 0; i < 100000; i++) lista.agregarAlFinal({ costo: i });
    assert.equal(lista.obtenerTamanio(), 100000);
    try {
        assert.equal(lista.tamanioRecursivo(), 100000);
    } catch (e) {
        if (!(e instanceof RangeError) || !/call stack/i.test(e.message)) throw e;
        console.log('Límite observado:', e.toString());
    }
});
