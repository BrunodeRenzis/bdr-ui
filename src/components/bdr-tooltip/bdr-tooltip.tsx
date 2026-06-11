import { Component, Prop, h, Host } from "@stencil/core";

@Component({
  tag: "bdr-tooltip",
  shadow: true,
  styles: `
    :host { display: inline-block; position: relative; }
    .tip {
      position: absolute; bottom: calc(100% + 8px); left: 50%;
      transform: translateX(-50%) translateY(4px);
      background: #1a1d29; color: #e6e8ef; border: 1px solid #2e3447;
      padding: 7px 11px; border-radius: 8px;
      font: 500 12px/1.3 "Inter", sans-serif; white-space: nowrap;
      opacity: 0; pointer-events: none;
      transition: opacity .15s ease, transform .15s ease;
      box-shadow: 0 10px 30px -12px rgba(0, 0, 0, .8);
    }
    :host(:hover) .tip { opacity: 1; transform: translateX(-50%) translateY(0); }
    .tip::after {
      content: ""; position: absolute; top: 100%; left: 50%;
      transform: translateX(-50%);
      border: 5px solid transparent; border-top-color: #1a1d29;
    }
  `,
})
export class BdrTooltip {
  /** Texto que se muestra al pasar el mouse. */
  @Prop() text = "";

  render() {
    return (
      <Host>
        <slot></slot>
        <span class="tip">{this.text}</span>
      </Host>
    );
  }
}
