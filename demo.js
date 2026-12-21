const { catalogo, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete } = require('./src/dominio/catalogo');

console.log('1. Catálogo de servicios');
listarCatalogo(catalogo);

console.log('\n2. Turnos de la mañana y urgencias');
const { editor } = require('./src/simulacion');

console.log('\n3. Corrección de una atención duplicada');
const historial = editor.registro.historiales.get('Toby');
const cantidad = () => historial.obtenerTamanio();
editor.agregar('Toby', { ...historial.cabeza.dato, duplicado: true });
console.log('Con duplicado:', cantidad());
editor.eliminar('Toby', a => a.duplicado);
console.log('Corregido:', cantidad());
editor.deshacer();
console.log('Deshacer eliminación:', cantidad());
editor.rehacer();
console.log('Rehacer eliminación:', cantidad());

console.log('\n4. Historiales finales');
for (const [nombre, lista] of editor.registro.historiales) {
    lista.recorrer(a => console.log(nombre, a.horaInicio, a.motivo));
}

console.log('\n5. Búsqueda y paquete');
const servicio = buscarServicio(catalogo, 'Gata');
console.log(rutaDeServicio(catalogo, servicio.nombre).join(' › '), '$' + servicio.precio);
const cirugias = catalogo.subcategorias.find(c => c.nombre === 'Cirugías');
console.log('Paquete Cirugías con 10 % de descuento: $' + precioPaquete(cirugias));
