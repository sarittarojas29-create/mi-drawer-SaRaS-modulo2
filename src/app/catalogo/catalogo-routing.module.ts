import { NgModule } from "@angular/core";
import { Routes } from "@angular/router";
import { NativeScriptRouterModule } from "@nativescript/angular";
import { CatalogoComponent } from "./catalogo.component";
import { CatalogoDetalleComponent } from "./catalogo-detalle.component";

const routes: Routes = [
    { path: "", component: CatalogoComponent },
    { path: "detalle/:id", component: CatalogoDetalleComponent }
];

@NgModule({
    imports: [NativeScriptRouterModule.forChild(routes)],
    exports: [NativeScriptRouterModule]
})
export class CatalogoRoutingModule {}
