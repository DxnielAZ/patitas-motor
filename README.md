# Patitas Motor

Motor de registro clínico y recepción veterinaria desarrollado en JavaScript. Permite organizar historiales de mascotas, gestionar turnos según su prioridad y corregir cambios mediante deshacer y rehacer.

## Tecnologías

- JavaScript (clases, objetos, referencias y callbacks).
- Node.js y módulos CommonJS (`require`, `module.exports`).
- Markdown para la documentación.
- Git y GitHub para el control de versiones.

## Funcionalidades

- Registro, búsqueda, inserción y eliminación de atenciones clínicas.
- Reporte de historiales, costos y últimas vacunaciones.
- Cola de turnos FIFO y prioridad para urgencias.
- Editor con deshacer y rehacer mediante dos pilas.
- Simulación de una mañana de atención, con horas y tiempos de espera.

## Estructuras

- `Nodo`: elemento que almacena un dato y una referencia al siguiente.
- `ListaEnlazada`: historial con cabeza, cola y tamaño.
- `RegistroClinico`: índice Map de historiales por mascota.
- `Cola`: turnos atendidos en orden de llegada.
- `Recepcion`: dos colas, urgencias y generales.
- `Pila`: acciones en orden LIFO.
- `Editor`: acciones reversibles sobre el registro clínico.

## Ejecución

Requiere Node.js. Abre la carpeta del proyecto en VS Code y ejecuta los comandos desde su raíz. No requiere instalar dependencias externas.

```bash
node pruebas/nodos.js
node pruebas/lista.js
node src/reporte.js
node pruebas/cola.js
node pruebas/editor.js
node src/simulacion.js
```

El reporte carga los datos clínicos originales; la simulación utiliza un registro independiente para las siete atenciones del sábado. Los datos de fecha exacta, veterinario y costo no suministrados se mantienen como `null`.

## Documentación

`bitacora.md` contiene diagramas, complejidades, mediciones, cálculo manual de la simulación y traza del editor.

## Patitas v1.0 · Demostración

Con Node.js 18 o posterior, desde la raíz del repositorio clonado, ejecuta:

```bash
git clone https://github.com/DxnielAZ/patitas-motor.git
cd patitas-motor
node demo.js
node pruebas/todo.js
```

La demo muestra el catálogo, los tiempos de espera, la corrección de un duplicado, los historiales finales y la ruta de Gata. El paquete de Cirugías cuesta $702.000. Las pruebas imprimen OK o FALLA y terminan con código distinto de cero si falla una comprobación. El desbordamiento de la prueba de 100.000 nodos se captura de forma intencional.

Las clases se encuentran en `src/estructuras` y los servicios de la clínica en `src/dominio`. Las rutas anteriores siguen disponibles para los ejercicios de los dos primeros días. El catálogo incluye una extensión de ejemplo en Oftalmología. Los precios están en pesos colombianos.

| Estructura | Operaciones | Tiempo en el peor caso salvo indicación | Memoria auxiliar |
|---|---|---|---|
| Nodo | Crear, enlazar | O(1) | O(1) |
| Lista enlazada | Insertar en extremos, tamaño, vacía | O(1) | O(1) |
| Lista enlazada | Buscar, recorrer, insertar tras coincidencia, eliminar | O(n) | O(1) |
| Lista enlazada | Copiar a arreglo, invertir al imprimir, sumar, contar o buscar por recursión | O(n) | O(n) |
| Map de historiales | Registrar y consultar por mascota | O(1) promedio | O(1) por alta |
| Cola y recepción | Encolar, desencolar, frente, tamaño, registrar y llamar turno | O(1) | O(1) por operación |
| Pila | Apilar, desapilar, tope y tamaño | O(1) | O(1) por operación |
| Editor | Agregar, eliminar, deshacer y rehacer | O(1) al agregar, O(n) en las demás | O(1) por acción guardada |
| Árbol de servicios | Contar, profundidad, buscar, ruta y paquete | O(N) | O(h) |
| Árbol de servicios | Listar con sangría o filtrar por rango | O(N + caracteres impresos) al listar, O(N) al filtrar | O(h²) con márgenes pendientes, O(h + k) al filtrar |

n representa las atenciones de una mascota, N las categorías más servicios, h la altura y k las coincidencias. La bitácora detalla las trazas y decisiones.

