import { Component, Prop, Event, EventEmitter, h } from "@stencil/core";

@Component({
  tag: "bdr-switch",
  shadow: true,
  styles: `
    :host { display: inline-block; }
    .track {
      width: 52px; height: 30px; border-radius: 999px;
      background: #232838; border: 1px solid #2e3447;
      cursor: pointer; position: relative;
      transition: background .25s ease, border-color .25s ease;
    }
    .track[data-on="true"] { background: linear-gradient(135deg, #7c5cff, #22d3ee); border-color: transparent; }
    .knob {
      position: absolute; top: 3px; left: 3px; width: 22px; height: 22px;
      border-radius: 50%; background: #fff;
      transition: transform .25s cubic-bezier(.3, 1.4, .5, 1);
    }
    .track[data-on="true"] .knob { transform: translateX(22px); }
  `,
})
export class BdrSwitch {
  /** Estado del interruptor (refleja el atributo `on`). */
  @Prop({ mutable: true, reflect: true }) on = false;

  /** Se emite al togglear, con el nuevo estado. */
  @Event() bdrChange: EventEmitter<{ on: boolean }>;

  private toggle = () => {
    this.on = !this.on;
    this.bdrChange.emit({ on: this.on });
  };

  render() {
    return (
      <div class="track" data-on={String(this.on)} onClick={this.toggle}>
        <div class="knob"></div>
      </div>
    );
  }
}
