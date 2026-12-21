const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    tamanioRecursivo() {
        function contar(nodo) {
            return nodo === null ? 0 : 1 + contar(nodo.siguiente);
        }
        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            if (nodo === null) return 0;
            return (nodo.dato.costo ?? 0) + sumar(nodo.siguiente);
        }
        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function visitar(nodo) {
            if (nodo === null) return null;
            if (condicion(nodo.dato)) return nodo.dato;
            return visitar(nodo.siguiente);
        }
        return visitar(this.cabeza);
    }

    imprimirAlReves(imprimir = console.log) {
        function visitar(nodo) {
            if (nodo === null) return;
            visitar(nodo.siguiente);
            imprimir(nodo.dato);
        }
        visitar(this.cabeza);
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }
        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const datos = [];
        this.recorrer(dato => datos.push(dato));
        return datos;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;
                if (actual === this.cola) {
                    this.cola = nuevo;
                }
                this.tamanio++;
                return;
            }
            actual = actual.siguiente;
        }
    }

    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }
                if (actual === this.cola) {
                    this.cola = anterior;
                }
                this.tamanio--;
                actual.siguiente = null;
                return actual.dato;
            }
            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }
}

module.exports = ListaEnlazada;
