import { Component, Prop, h } from "@stencil/core";

@Component({
  tag: "bdr-spinner",
  shadow: true,
  styles: `
    :host { display: inline-block; }
    .s {
      border-radius: 50%; border: 3px solid #232838;
      border-top-color: #7c5cff; border-right-color: #22d3ee;
      animation: spin .8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `,
})
export class BdrSpinner {
  /** Diámetro del spinner en px. */
  @Prop() size = 40;

  render() {
    return <div class="s" style={{ width: `${this.size}px`, height: `${this.size}px` }}></div>;
  }
}
