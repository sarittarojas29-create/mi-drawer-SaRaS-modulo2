import { Injectable } from "@angular/core";

export interface Producto {
    id: number;
    nombre: string;
    categoria: string;
    precio: number;
    favorito: boolean;
    precioOriginal?: number;
}

@Injectable({
    providedIn: "root"
})
export class CatalogoService {
    private productos: Producto[] = [
        {id: 1, nombre: "Audífonos Bluetooth", categoria: "Electrónica", precio: 450, favorito: false },
        {id: 2, nombre: "Mochila para laptop", categoria: "Accesorios", precio: 600, favorito: false },
        {id: 3, nombre: "Teclado mecánico", categoria: "Electrónica", precio: 900, favorito: false },
        {id: 4, nombre: "Mouse inalámbrico", categoria: "Electrónica", precio: 250, favorito: false },
        {id: 5, nombre: "Libreta de apuntes", categoria: "Papelería", precio: 80, favorito: false },
        {id: 6, nombre: "Lámpara de escritorio", categoria: "Hogar", precio: 320, favorito: false },
    ];

    obtenerTodos(): Producto[]{
        return this.productos;
    }

    obtenerPorId(id: number): Producto | undefined {
         return this.productos.find(p => p.id === id);
    }
    private contadorNuevos = 0;

    agregarNuevo(): void {
        this.contadorNuevos++;
        this.productos.push({
            id: this.productos.length + 1,
            nombre: "Producto nuevo " + this.contadorNuevos,
            categoria: "Novedades",
            precio: 100 + this.contadorNuevos * 10,
            favorito: false
        });
    }

    agregarProducto(nombre: string, categoria: string, precio: number): void {
        this.productos.push({
            id: this.productos.length + 1,
            nombre: nombre, 
            categoria: categoria,
            precio: precio,
            favorito: false
        });
    }
}
