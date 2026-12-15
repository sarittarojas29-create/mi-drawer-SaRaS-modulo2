import { Component } from "@angular/core";
import { RouterExtensions } from "@nativescript/angular";
import { CatalogoService } from "./catalogo.service";
import { validarNombre } from "./nombre-producto.directive";

@Component({
    selector: "ns-agregar-producto",
    templateUrl: "./agregar-producto.component.html",
    standalone: false
})
export class AgregarProductoComponent {
    nombre: string = "";
    categoria: string = "";
    precio: string = "";

    constructor(
        private catalogoService: CatalogoService,
        private routerExtensions: RouterExtensions
    ) {}

    get nombreValido(): boolean {
        return validarNombre(this.nombre) === null;
    }

    get precioValido(): boolean {
        const numero = Number(this.precio);
        return !isNaN(numero) && numero > 0;
    }
    
    guardar(): void {
        this.catalogoService.agregarProducto(
            this.nombre.trim(),
            this.categoria.trim() || "General",
            Number(this.precio)
        );
        this.routerExtensions.back();
    }
}