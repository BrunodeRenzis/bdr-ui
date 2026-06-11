import { Component, Prop, Event, EventEmitter, h } from "@stencil/core";

@Component({
  tag: "bdr-slider",
  shadow: true,
  styles: `
    :host { display: block; width: 100%; max-width: 320px; }
    .wrap { display: flex; align-items: center; gap: 14px; }
    input[type=range] {
      flex: 1; -webkit-appearance: none; appearance: none;
      height: 6px; border-radius: 999px; background: #232838; outline: none;
    }
    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; cursor: pointer;
      background: linear-gradient(135deg, #7c5cff, #22d3ee);
      box-shadow: 0 4px 12px -2px rgba(124, 92, 255, .6);
    }
    input[type=range]::-moz-range-thumb {
      width: 18px; height: 18px; border: 0; border-radius: 50%; background: #7c5cff; cursor: pointer;
    }
    .val { font: 600 13px/1 "JetBrains Mono", monospace; color: #7c5cff; min-width: 38px; text-align: right; }
  `,
})
export class BdrSlider {
  /** Valor mínimo. */
  @Prop() min = 0;
  /** Valor máximo. */
  @Prop() max = 100;
  /** Valor actual. */
  @Prop({ mutable: true }) value = 50;

  /** Se emite al mover el control. */
  @Event() bdrChange: EventEmitter<{ value: number }>;

  private onInput = (e: InputEvent) => {
    this.value = Number((e.target as HTMLInputElement).value);
    this.bdrChange.emit({ value: this.value });
  };

  render() {
    return (
      <div class="wrap">
        <input
          type="range"
          min={this.min}
          max={this.max}
          value={this.value}
          onInput={this.onInput}
        />
        <span class="val">{this.value}</span>
      </div>
    );
  }
}
