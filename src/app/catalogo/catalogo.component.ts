import { Component, OnInit } from "@angular/core"; 
import { RouterExtensions } from "@nativescript/angular";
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

    constructor(
        private catalogoService: CatalogoService,
        private routerExtensions: RouterExtensions
    ) {}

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

    verDetalle(args: any): void {
        const producto = this.productosFiltrados[args.index];
        this.routerExtensions.navigate(["/catalogo/detalle", producto.id], {
            transition: { name: "slide" }
        });
    }

    refrescar(args: any): void { 
        const pullRefresh = args.object;
        setTimeout(() => {
            this.catalogoService.agregarNuevo();
            this.productos = this.catalogoService.obtenerTodos();
            this.filtrar();
            pullRefresh.refreshing = false;
        }, 1500);
    }
}