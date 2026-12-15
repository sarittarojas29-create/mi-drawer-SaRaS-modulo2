import { Component, NgZone, OnInit } from "@angular/core"; 
import { RouterExtensions } from "@nativescript/angular";
import { Dialogs, Page } from "@nativescript/core";
import { Toasty } from "@triniwiz/nativescript-toasty";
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
        private routerExtensions: RouterExtensions,
        private zone: NgZone,
        private page: Page
    ) {}

    ngOnInit(): void {
        this.productos = this.catalogoService.obtenerTodos();
        this.productosFiltrados = this.productos;

        this.page.on("navigatedTo", () => {
            this.zone.run(() => this.filtrar());
        });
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

    irAgregar(): void {
        this.routerExtensions.navigate(["/catalogo/agregar"]);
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

    abrirOpciones(producto: Producto): void {
        const textoFavorito = producto.favorito
            ? "Quitar de favoritos"
            : "Marcar como favorito";
        const textoDescuento = producto.precioOriginal
        ? "Quitar descuento"
        : "Aplicar descuento del 10%";

        Dialogs.action({
            title: producto.nombre,
            message: "¿Qué quieres hacer?",
            cancelButtonText: "Cancelar",
            actions: [textoFavorito, textoDescuento]
        }).then(resultado => {
            this.zone.run(() => {
                if (resultado === textoFavorito) {
                    producto.favorito = !producto.favorito;
                    this.mostrarToast(
                        producto.favorito ? "Agregado a favoritos" : "Quitado de favoritos"
                    );
                } else if (resultado === textoDescuento) {
                    if (producto.precioOriginal) {
                        producto.precio = producto.precioOriginal;
                        producto.precioOriginal = undefined;
                        this.mostrarToast("Descuento quitado: $" + producto.precio);
                    } else {
                        producto.precioOriginal = producto.precio;
                        producto.precio = Math.round(producto.precio * 0.9);
                        this.mostrarToast("Nuevo precio: $" + producto.precio);
                    }
                }
                this.filtrar();
            });
        });
    }
    private mostrarToast(texto: string): void {
        new Toasty({ text: texto }).show();
    }
}