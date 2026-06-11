import { Component, Prop, Event, EventEmitter, h, Host } from "@stencil/core";

@Component({
  tag: "bdr-input",
  shadow: true,
  styles: `
    :host { display: block; width: 100%; max-width: 340px; }
    label { display: block; font: 500 13px/1 "Inter", sans-serif; color: #aab0c2; margin-bottom: 7px; }
    input {
      width: 100%; box-sizing: border-box;
      font: 400 14px/1 "Inter", sans-serif; color: #e6e8ef;
      background: #0b0e14; border: 1px solid #2e3447;
      border-radius: 10px; padding: 12px 14px; outline: none;
      transition: border-color .15s ease, box-shadow .15s ease;
    }
    input::placeholder { color: #5b6275; }
    input:focus { border-color: #7c5cff; box-shadow: 0 0 0 3px rgba(124, 92, 255, .18); }
  `,
})
export class BdrInput {
  /** Etiqueta visible sobre el campo. */
  @Prop() label = "";
  /** Texto de ejemplo dentro del campo. */
  @Prop() placeholder = "";
  /** Tipo de input (text, email, password…). */
  @Prop() type = "text";

  /** Se emite en cada cambio con el valor actual. */
  @Event() bdrInput: EventEmitter<{ value: string }>;

  private onInput = (e: InputEvent) => {
    this.bdrInput.emit({ value: (e.target as HTMLInputElement).value });
  };

  render() {
    return (
      <Host>
        {this.label ? <label>{this.label}</label> : null}
        <input type={this.type} placeholder={this.placeholder} onInput={this.onInput} />
      </Host>
    );
  }
}
