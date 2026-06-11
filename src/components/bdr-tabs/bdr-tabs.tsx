import { Component, Prop, State, Element, h } from "@stencil/core";

@Component({
  tag: "bdr-tabs",
  shadow: true,
  styles: `
    :host { display: block; width: 100%; max-width: 440px; }
    .tabs { display: flex; gap: 4px; border-bottom: 1px solid #232838; }
    .tab {
      padding: 10px 16px; font: 600 13px/1 "Inter", sans-serif; color: #8a90a2;
      background: none; border: none; border-bottom: 2px solid transparent; cursor: pointer;
    }
    .tab[aria-selected="true"] { color: #e6e8ef; border-bottom-color: #7c5cff; }
    .panel { padding: 18px 4px; color: #aab0c2; font: 400 14px/1.6 "Inter", sans-serif; }
  `,
})
export class BdrTabs {
  /** Títulos de las pestañas, separados por coma. Un hijo por panel, en orden. */
  @Prop() labels = "";

  @State() active = 0;

  @Element() host: HTMLElement;

  private get titles(): string[] {
    return this.labels
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  private syncPanels() {
    Array.from(this.host.children).forEach((child, i) => {
      (child as HTMLElement).style.display = i === this.active ? "" : "none";
    });
  }

  componentDidLoad() {
    this.syncPanels();
  }
  componentDidRender() {
    this.syncPanels();
  }

  render() {
    return (
      <div>
        <div class="tabs" role="tablist">
          {this.titles.map((title, i) => (
            <button
              class="tab"
              role="tab"
              aria-selected={String(i === this.active)}
              onClick={() => (this.active = i)}
            >
              {title}
            </button>
          ))}
        </div>
        <div class="panel">
          <slot></slot>
        </div>
      </div>
    );
  }
}
