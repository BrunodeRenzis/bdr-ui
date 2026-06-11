# bdr-ui

[![npm version](https://img.shields.io/npm/v/bdr-ui.svg)](https://www.npmjs.com/package/bdr-ui)
[![license](https://img.shields.io/npm/l/bdr-ui.svg)](./LICENSE)

Librería de **Web Components** premium construida con [Stencil](https://stenciljs.com/).
Componentes estándar (Custom Elements + Shadow DOM): funcionan en cualquier framework
—React, Vue, Angular, Svelte— o en HTML puro, sin dependencias.

## Instalación

```bash
npm install bdr-ui
```

## Uso

### Con bundler (Vite, Webpack, …)

Importá cada componente que necesites: se registra solo y es tree-shakeable.

```js
import "bdr-ui/components/bdr-button.js";
```

```html
<bdr-button variant="primary">Comprar</bdr-button>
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

Cada componente incluye un `readme.md` autogenerado con su API completa (props, eventos y slots).

## Desarrollo

```bash
npm install
npm start        # dev server con todos los componentes
npm run build    # compila la librería a dist/
```

## Licencia

MIT © Bruno De Renzis Rubinetti
