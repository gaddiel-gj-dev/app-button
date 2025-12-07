import { LitElement, css, html } from 'lit'
import '@g-components/lit-button'

/**
 * An example element.
 *
 * @slot - This element has a slot
 * @csspart button - The button
 */
export class MyElement extends LitElement {
  static get properties() {
    return {
      /**
       * Copy for the read the docs hint.
       */
      _textVariant: { type: String, reflect: true },
    }
  }

  constructor() {
    super()
    this._textVariant = '';
  }

  render() {
    return html`
      <div>
        <lit-button variant="primary" text="Primary" @button-click=${this._onClick}></lit-button>
        <lit-button variant="secondary" text="Secondary" @button-click=${this._onClick}></lit-button>
        <lit-button variant="danger" text="Danger" @button-click=${this._onClick}></lit-button>
        <p>Se hizo click en el botón con variante de: ${this._textVariant}</p>
      </div>
    `
  }

  _onClick(event) {
    this._textVariant = event.detail.variant; 
  }

  static get styles() {
    return css`
    `
  }
}

window.customElements.define('my-element', MyElement)
