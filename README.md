# Módulo 2 · Catálogo con ListView, navegación, diálogos y animaciones

Segunda entrega del curso de **NativeScript + Angular**. Sobre la app del Módulo 1 se agregó un módulo **Catálogo** con una lista de productos que se puede buscar, abrir en detalle, refrescar, marcar como favorita y ampliar con un formulario validado.

- **Autora:** Saray (GitHub: `sarittarojas29-create`)
- **Repositorio:** https://github.com/sarittarojas29-create/mi-drawer-modulo2
- **Módulo anterior:** [mi-drawer-SaRaS](https://github.com/sarittarojas29-create/mi-drawer-SaRaS) · **Siguiente:** [mi-drawer-modulo3](https://github.com/sarittarojas29-create/mi-drawer-modulo3)

## Requisitos y dónde se cumplen

Todos están en `src/app/catalogo/` salvo el splash.

| # | Requisito | Cómo y dónde | Estado |
|---|---|---|---|
| 1 | `ListView` con `FlexboxLayout` anidado | `catalogo.component.html`: cada fila es un `FlexboxLayout` en fila con otro en columna para nombre y categoría | Hecho y probado |
| 2 | Navegar al detalle con `RouterExtensions.navigate` | `verDetalle()` en `catalogo.component.ts`; ruta `detalle/:id` en `catalogo-routing.module.ts`; pantalla `catalogo-detalle.component.*` | Hecho y probado |
| 3 | Pull to refresh | `PullToRefresh` de `@nativescript-community/ui-pulltorefresh`, registrado con `registerElement` en `catalogo.module.ts`; `refrescar()` agrega un producto nuevo | Hecho y probado |
| 4 | Diálogo `action` que modifica un atributo | `abrirOpciones()`: marcar o quitar favorito y aplicar o quitar un descuento del 10 % (guarda `precioOriginal`) | Hecho y probado |
| 5 | Toast | `@triniwiz/nativescript-toasty`, usado al confirmar cada acción | Hecho y probado |
| 6 | `[(ngModel)]` | Buscador con `textoBusqueda`, que filtra por nombre o categoría | Hecho y probado |
| 7 | Validador personalizado con directiva | `nombre-producto.directive.ts` (`nsNombreProducto`, mínimo 3 caracteres, solo letras, números y espacios); formulario en `agregar-producto.component.*` | Hecho y probado |
| 8 | Gesto | Doble toque (`(doubleTap)`) en el detalle para marcar o quitar favorito | Hecho y probado |
| 9 | Animación | `animarEstrella()` agranda la estrella (escala 1.8) y la regresa a su tamaño | Hecho y probado |
| 10 | Splash screen personalizado en Android | `App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml` (fondo `#0f1821` + `splash_logo.png`), usado por `LaunchScreenThemeBase` | Hecho y probado |

## Tecnologías

NativeScript 9 con Angular 22, TypeScript, `@nativescript-community/ui-pulltorefresh`, `@triniwiz/nativescript-toasty`. Probado en emulador Android (API 28).

## Estructura principal

```
src/app/catalogo/
├── catalogo.service.ts              datos y métodos de la lista
├── catalogo.component.*             lista, buscador, pull to refresh, diálogo
├── catalogo-detalle.component.*     detalle, doble toque y animación
├── agregar-producto.component.*     formulario con validador
├── nombre-producto.directive.ts     directiva validadora
├── catalogo.module.ts
└── catalogo-routing.module.ts
App_Resources/Android/src/main/res/drawable-nodpi/   splash
```

## Instalación y ejecución

En PowerShell:

```
git clone https://github.com/sarittarojas29-create/mi-drawer-modulo2
cd mi-drawer-modulo2
npm install
ns run android
```

## Cómo probar cada función

1. Menú lateral → **Catálogo**: se ve la lista. Escribe `tec` en el buscador y se filtra.
2. Toca un producto: abre el **detalle**.
3. Jala la lista hacia abajo: aparece "Producto nuevo N".
4. Toca la estrella de una fila: se abre el diálogo; elige favorito o descuento y sale el toast.
5. En el detalle, da **doble toque**: cambia el favorito y la estrella se anima.
6. Botón **Agregar**: con nombre de menos de 3 caracteres o símbolos aparece el error y el botón queda desactivado.
7. Cierra la app y ábrela desde su ícono: se ve el splash con el logo.

## Problemas encontrados y cómo se resolvieron

- **Nombres con tilde:** `producto.categoría` rompió la compilación; los identificadores van sin tilde (solo los textos visibles la llevan).
- **Archivo vacío:** `catalogo-detalle.component.ts` sin `export` provocó el error "is not a module" y decenas de errores en cadena. Se corrigió y se aprendió a leer primero el error raíz.
- **Typos que no avisan:** `Component.OnInit` en lugar de coma, `ItemsEventData` en lugar de `ItemEventData`, `comunity` en lugar de `community`, y un `then` sin punto.
- **Eventos de NativeScript:** `$event` llega como `Event` de Angular; el parámetro de `verDetalle` se tipó como `any`.
- **La lista no se podía deslizar:** el `PullToRefresh` necesitaba `height="100%"` y `width="100%"`.
- **La pantalla no se actualizaba tras el diálogo:** el diálogo nativo responde fuera de Angular; se envolvió en `NgZone.run` y se llamó a `filtrar()`.
- **Descuento acumulativo:** se guardó `precioOriginal` para poder quitarlo.

## Limitaciones

Los datos del catálogo viven en memoria (se reinician al cerrar la app).

## Capturas

![Catálogo](docs/catalogo.png)
![Diálogo](docs/dialogo.png)
![Validador](docs/validador.png)
![Detalle](docs/detalle.png)
![Splash](docs/splash.png)

## Uso de herramientas de IA

Se usó **Claude (Anthropic)** como asistente para guiar los pasos, explicar comandos y depurar errores de compilación. La autora ejecutó, probó y corrigió el proyecto. 

## Autoría

Saray · Ingeniería en Sistemas
