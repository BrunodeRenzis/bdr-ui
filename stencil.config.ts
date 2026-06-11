import { Config } from "@stencil/core";

export const config: Config = {
  namespace: "bdr-ui",
  outputTargets: [
    // Para consumir desde un bundler (Vite/Webpack) o el loader.
    { type: "dist", esmLoaderPath: "../loader" },
    // Custom Elements estándar (tree-shakeable). auto-define: al importar
    // "bdr-ui/components" se registran todos los componentes (ideal para Vite).
    { type: "dist-custom-elements", customElementsExportBehavior: "auto-define-custom-elements" },
    // Genera un README.md por componente con su API.
    { type: "docs-readme" },
    // Dev server local para ver los componentes (npm start).
    {
      type: "www",
      serviceWorker: null,
    },
  ],
  testing: {
    browserHeadless: "shell",
  },
};
