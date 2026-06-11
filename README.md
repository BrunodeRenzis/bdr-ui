# bdr-ui

Librería de **Web Components** premium de Bruno De Renzis Rubinetti, construida con
[Stencil](https://stenciljs.com/). Componentes estándar (Custom Elements + Shadow DOM):
funcionan en cualquier framework o en HTML puro.

> Estos componentes nacieron en el playground del portfolio y se empaquetaron acá
> como librería instalable.

## Instalación

```bash
npm install bdr-ui
```

## Uso

### Con bundler (Vite, Webpack, etc.)

```js
import { defineCustomElements } from "bdr-ui/loader";
defineCustomElements();
```

```html
<bdr-button variant="primary">Comprar</bdr-button>
<bdr-badge tone="ok">activo</bdr-badge>
```

### Desde HTML puro (CDN)

```html
<script type="module" src="https://unpkg.com/bdr-ui/dist/bdr-ui/bdr-ui.esm.js"></script>
<bdr-spinner size="44"></bdr-spinner>
```

## Componentes

| Tag | Descripción |
|---|---|
| `<bdr-button>` | Botón con variantes (`primary`, `ghost`). |
| `<bdr-input>` | Campo de texto con etiqueta; emite `bdrInput`. |
| `<bdr-slider>` | Rango con valor en vivo; emite `bdrChange`. |
| `<bdr-switch>` | Interruptor on/off; emite `bdrChange`. |
| `<bdr-badge>` | Etiqueta con tonos (`accent`, `cian`, `ok`, `warn`). |
| `<bdr-tabs>` | Pestañas; títulos en `labels`, un hijo por panel. |
| `<bdr-tooltip>` | Tooltip en hover; texto en `text`. |
| `<bdr-modal>` | Diálogo modal; atributo `open`, emite `bdrClose`. |
| `<bdr-card>` | Tarjeta con slots `title` y `desc`. |
| `<bdr-spinner>` | Indicador de carga; atributo `size`. |

Cada componente tiene su `readme.md` autogenerado con su API completa.

## Desarrollo

```bash
npm start        # dev server con todos los componentes
npm run build    # compila la librería a dist/
```

## Publicar

```bash
npm run build
npm publish      # requiere estar logueado en npm (npm login)
```
