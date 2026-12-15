import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { CatalogoService, Producto } from "./catalogo.service";

@Component({
    selector: "ns-catalogo-detalle",
    templateUrl: "./catalogo-detalle.component.html",
    standalone: false
})
export class CatalogoDetalleComponent implements OnInit { 
    producto?: Producto;

    constructor(
        private route: ActivatedRoute,
        private catalogoService: CatalogoService
    ) {}

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get("id"));
        this.producto = this.catalogoService.obtenerPorId(id);
    }
}