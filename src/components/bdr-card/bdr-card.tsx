import { Component, h } from "@stencil/core";

@Component({
  tag: "bdr-card",
  shadow: true,
  styles: `
    :host { display: block; max-width: 320px; }
    .card {
      background: #12151f; border: 1px solid #232838;
      border-radius: 16px; overflow: hidden;
      box-shadow: 0 18px 50px -20px rgba(0, 0, 0, .8);
    }
    .top { height: 92px; background: linear-gradient(135deg, #7c5cff, #22d3ee); }
    .body { padding: 18px; }
    h3 { margin: 0 0 6px; font: 700 17px/1.2 "Inter", sans-serif; color: #e6e8ef; }
    ::slotted([slot="desc"]) { color: #aab0c2; font: 400 14px/1.5 "Inter", sans-serif; }
  `,
})
export class BdrCard {
  render() {
    return (
      <div class="card">
        <div class="top"></div>
        <div class="body">
          <h3>
            <slot name="title">Título</slot>
          </h3>
          <slot name="desc">Descripción del componente.</slot>
        </div>
      </div>
    );
  }
}
