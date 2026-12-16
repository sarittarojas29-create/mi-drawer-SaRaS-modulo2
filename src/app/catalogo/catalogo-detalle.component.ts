import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { View } from "@nativescript/core";
import { Toasty } from "@triniwiz/nativescript-toasty";
import { CatalogoService, Producto } from "./catalogo.service";

@Component({
    selector: "ns-catalogo-detalle",
    templateUrl: "./catalogo-detalle.component.html",
    standalone: false
})
export class CatalogoDetalleComponent implements OnInit { 
    producto?: Producto;

    @ViewChild("estrella") estrella!: ElementRef;

    constructor(
        private route: ActivatedRoute,
        private catalogoService: CatalogoService
    ) {}

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get("id"));
        this.producto = this.catalogoService.obtenerPorId(id);
    }

    alternarFavorito(): void {
        if (!this.producto) {
            return;
        }

        this.producto.favorito = !this.producto.favorito;

        new Toasty({
            text: this.producto.favorito ? "Agregado a favoritos" : "Quitado de favoritos"
        }).show();

        this.animarEstrella();
    }
    
    private animarEstrella(): void {
        const vista = this.estrella.nativeElement as View;

        vista
            .animate({ scale: { x: 1.8, y: 1.8}, duration: 200 })
            .then(() => vista.animate({ scale: { x: 1, y: 1 }, duration: 200 }));
    }
}