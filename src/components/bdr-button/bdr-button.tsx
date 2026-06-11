import { Component, Prop, h } from "@stencil/core";

@Component({
  tag: "bdr-button",
  shadow: true,
  styles: `
    :host { display: inline-block; }
    button {
      font: 600 15px/1 "Inter", system-ui, sans-serif;
      padding: 13px 24px; border-radius: 12px; border: 1px solid transparent;
      cursor: pointer; transition: transform .15s ease, box-shadow .15s ease, opacity .15s;
    }
    button:hover { transform: translateY(-2px); }
    button:active { transform: translateY(0); opacity: .9; }
    .primary {
      background: linear-gradient(135deg, #7c5cff, #22d3ee); color: #0b0e14;
      box-shadow: 0 12px 34px -12px rgba(124, 92, 255, .7);
    }
    .ghost { background: transparent; color: #e6e8ef; border-color: #2e3447; }
    .ghost:hover { border-color: #7c5cff; }
  `,
})
export class BdrButton {
  /** Variante visual del botón. */
  @Prop() variant: "primary" | "ghost" = "primary";

  render() {
    return (
      <button class={this.variant}>
        <slot>Botón</slot>
      </button>
    );
  }
}
