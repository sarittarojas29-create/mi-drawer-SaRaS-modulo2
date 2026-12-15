import { NgModule } from "@angular/core";
import { Routes } from "@angular/router";
import { NativeScriptRouterModule } from "@nativescript/angular";
import { CatalogoComponent } from "./catalogo.component";
import { CatalogoDetalleComponent } from "./catalogo-detalle.component";
import { AgregarProductoComponent } from "./agregar-producto.component";

const routes: Routes = [
    { path: "", component: CatalogoComponent },
    { path: "detalle/:id", component: CatalogoDetalleComponent },
    { path: "agregar", component: AgregarProductoComponent } 
];

@NgModule({
    imports: [NativeScriptRouterModule.forChild(routes)],
    exports: [NativeScriptRouterModule]
})
export class CatalogoRoutingModule {}
