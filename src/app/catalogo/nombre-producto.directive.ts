import { Directive, forwardRef } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from "@angular/forms";

export function validarNombre(valor: string): ValidationErrors | null {
    const texto = (valor || "").trim();

    if (texto.length < 3) {
        return { longitudMinima: true };
    }
    
    if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 ]+$/.test(texto)) {
        return { caracteresInvalidos: true };
    }

    return null;
}

@Directive({
    selector: "[nsNombreProducto]",
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: forwardRef(() => NombreProductoDirective),
            multi: true
        }
    ],
    standalone: false
})
export class NombreProductoDirective implements Validator {
    validate(control: AbstractControl): ValidationErrors | null {
        return validarNombre(control.value);
    }
}