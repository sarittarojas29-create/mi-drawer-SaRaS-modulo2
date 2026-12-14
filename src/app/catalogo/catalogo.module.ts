import { NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { NativeScriptCommonModule, NativeScriptFormsModule } from "@nativescript/angular";
import { CatalogoRoutingModule } from "./catalogo-routing.module";
import { CatalogoComponent } from "./catalogo.component";

@NgModule({
    imports: [
        NativeScriptCommonModule,
        NativeScriptFormsModule,
        CatalogoRoutingModule
    ],
    declarations: [CatalogoComponent],
    schemas: [NO_ERRORS_SCHEMA]
})

export class CatalogoModule {}