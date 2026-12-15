import { NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from "@nativescript/angular";
import { PullToRefresh } from "@nativescript-community/ui-pulltorefresh";
import { CatalogoRoutingModule } from "./catalogo-routing.module";
import { CatalogoComponent } from "./catalogo.component";
import { CatalogoDetalleComponent } from "./catalogo-detalle.component";

registerElement("PullToRefresh", () => PullToRefresh);

@NgModule({
    imports: [
        NativeScriptCommonModule,
        NativeScriptFormsModule,
        CatalogoRoutingModule
    ],
    declarations: [CatalogoComponent, CatalogoDetalleComponent],
    schemas: [NO_ERRORS_SCHEMA]
})

export class CatalogoModule {}