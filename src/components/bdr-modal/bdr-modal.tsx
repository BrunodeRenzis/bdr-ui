import { Component, Prop, Event, EventEmitter, h } from "@stencil/core";

@Component({
  tag: "bdr-modal",
  shadow: true,
  styles: `
    .overlay {
      position: fixed; inset: 0; display: none; place-items: center; padding: 16px;
      background: rgba(8, 10, 15, .72); backdrop-filter: blur(4px); z-index: 50;
    }
    .overlay[data-open="true"] { display: grid; }
    .dialog {
      width: min(92vw, 420px); background: #12151f; border: 1px solid #232838;
      border-radius: 16px; padding: 24px; box-shadow: 0 30px 80px -20px rgba(0, 0, 0, .9);
      font-family: "Inter", sans-serif;
    }
    h3 { margin: 0 0 10px; color: #e6e8ef; font: 700 18px/1.2 "Inter", sans-serif; }
    .body { color: #aab0c2; font: 400 14px/1.6 "Inter", sans-serif; }
    .close {
      margin-top: 20px; font: 600 14px/1 "Inter", sans-serif; padding: 11px 18px;
      border-radius: 10px; border: 1px solid transparent; cursor: pointer;
      background: linear-gradient(135deg, #7c5cff, #22d3ee); color: #0b0e14;
    }
  `,
})
export class BdrModal {
  /** Controla la visibilidad (refleja el atributo `open`). */
  @Prop({ mutable: true, reflect: true }) open = false;
  /** Título del diálogo. */
  @Prop() heading = "";

  /** Se emite al cerrar el modal. */
  @Event() bdrClose: EventEmitter<void>;

  private close = () => {
    this.open = false;
    this.bdrClose.emit();
  };

  private onOverlayClick = (e: MouseEvent) => {
    if ((e.target as HTMLElement).classList.contains("overlay")) this.close();
  };

  render() {
    return (
      <div class="overlay" data-open={String(this.open)} onClick={this.onOverlayClick}>
        <div class="dialog" role="dialog" aria-modal="true">
          {this.heading ? <h3>{this.heading}</h3> : null}
          <div class="body">
            <slot></slot>
          </div>
          <button class="close" onClick={this.close}>
            Cerrar
          </button>
        </div>
      </div>
    );
  }
}
