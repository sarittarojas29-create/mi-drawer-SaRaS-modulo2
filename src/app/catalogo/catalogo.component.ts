import { Component, OnInit } from "@angular/core"; 
import { CatalogoService, Producto } from "./catalogo.service";

@Component({
    selector: "ns-catalogo",
    templateUrl: "./catalogo.component.html",
    styleUrls: ["./catalogo.component.css"],
    standalone: false
})
export class CatalogoComponent implements OnInit {
    productos: Producto[] = [];
    productosFiltrados: Producto[] = [];
    textoBusqueda: string = "";

    constructor(private catalogoService: CatalogoService) {}

    ngOnInit(): void {
        this.productos = this.catalogoService.obtenerTodos();
        this.productosFiltrados = this.productos;
    }

    filtrar(): void {
        const texto = this.textoBusqueda.toLowerCase();
        this.productosFiltrados = this.productos.filter(p =>
            p.nombre.toLowerCase().includes(texto) ||
            p.categoria.toLowerCase().includes(texto)
        );
    }
}