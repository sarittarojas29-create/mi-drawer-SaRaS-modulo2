import { NgModule } from "@angular/core";
import { Routes } from "@angular/router";
import { NativeScriptRouterModule } from "@nativescript/angular";
import { CatalogoComponent } from "./catalogo.component";

const routes: Routes = [
    { path: "", component: CatalogoComponent}
];

@NgModule({
    imports: [NativeScriptRouterModule.forChild(routes)],
    exports: [NativeScriptRouterModule]
})
export class CatalogoRoutingModule {}
