import { Component, Prop, h } from "@stencil/core";

@Component({
  tag: "bdr-badge",
  shadow: true,
  styles: `
    :host { display: inline-block; }
    .badge {
      font: 600 12px/1 "Inter", system-ui, sans-serif;
      padding: 5px 11px; border-radius: 999px; letter-spacing: .02em;
    }
    .accent { background: #7c5cff; color: #0b0e14; }
    .cian   { background: #22d3ee; color: #0b0e14; }
    .ok     { background: #34d399; color: #06281c; }
    .warn   { background: #fbbf24; color: #2a1f02; }
  `,
})
export class BdrBadge {
  /** Tono semántico de la etiqueta. */
  @Prop() tone: "accent" | "cian" | "ok" | "warn" = "accent";

  render() {
    return (
      <span class={`badge ${this.tone}`}>
        <slot>badge</slot>
      </span>
    );
  }
}
