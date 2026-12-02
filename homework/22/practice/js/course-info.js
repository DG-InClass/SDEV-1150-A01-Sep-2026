const template = document.createElement('template');

template.innerHTML = `
  <style>
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      --card-bg: var(--course-info-bg, #ffffff);
      --card-color: var(--course-info-color, #1f2933);
      --card-muted: var(--course-info-muted, #5b6675);
      --card-border: var(--course-info-border, #a7b2a2);
      --card-accent: var(--course-info-accent, #1b6b63);
      --card-accent-soft: var(--course-info-accent-soft, #dcebe7);
      --details-bg: var(--course-info-details-bg, #eef4ec);
      --summary-bg: var(--course-info-summary-bg, #d7e4d3);
      display: block;
      height: 100%;
    }

    :host([variant="featured"]) .card {
      border-color: var(--card-accent);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--card-accent), transparent 78%);
    }

    .card {
      display: grid;
      gap: 0.7rem;
      align-content: start;
      height: 100%;
      min-height: 100%;
      padding: 1rem;
      border: 1px solid var(--card-border);
      border-radius: 8px;
      background: var(--card-bg);
    s  color: var(--card-color);
    }

    .meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      color: var(--card-accent);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
    }

    .credits {
      flex: 0 0 auto;
      padding: 0.22rem 0.55rem;
      border-radius: 999px;
      background: var(--card-accent-soft);
      color: var(--card-accent);
      font-size: 0.82rem;
      font-weight: 700;
      line-height: 1;
      text-transform: none;
    }

    h3 {
      margin: 0;
      font-size: 1.05rem;
      line-height: 1.3;
    }

    p {
      margin: 0;
      line-height: 1.45;
    }

    .requisites {
      color: var(--card-muted);
      font-size: 0.88rem;
    }

    details {
      overflow: hidden;
      border: 1px solid var(--card-border);
      border-radius: 8px;
      background: var(--details-bg);
    }

    summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.55rem 0.7rem;
      background: var(--summary-bg);
      color: var(--card-color);
      cursor: pointer;
      font-size: 0.88rem;
      font-weight: 700;
      line-height: 1.2;
      list-style: none;
    }

    summary::marker {
      content: "";
    }

    summary::-webkit-details-marker {
      display: none;
    }

    summary span:last-child {
      color: var(--card-muted);
      font-size: 0.78rem;
      font-weight: 600;
      text-transform: none;
    }

    details p {
      padding: 0 0.7rem;
      font-size: 0.92rem;
    }

    details p:first-of-type {
      padding-top: 0.75rem;
    }

    details p:last-child {
      padding-bottom: 0.8rem;
    }

    ::slotted([slot="course-code"]) {
      color: var(--card-accent);
      font-weight: 700;
    }

    ::slotted([slot="course-name"]) {
      color: var(--card-color);
      font-weight: 700;
    }

    ::slotted([slot="requisites"]) {
      color: var(--card-muted);
      font-size: 0.88rem;
    }

    ::slotted([slot="description"]) {
      color: var(--card-color);
      line-height: 1.45;
    }
  </style>

  <article class="card" part="card">
    <div class="meta">
      <slot name="course-code">COURSE0000</slot>
      <h3><slot name="course-name">Unknown course</slot></h3>
    </div>
    <details part="details">
      <summary part="summary">
        <span class="credits" part="credits"><span data-credits>0</span> credits</span>
        <span>(click for details)</span>
      </summary>
      <p class="requisites"><slot name="requisites">No requisites listed.</slot></p>
      <p><slot name="description">No description provided.</slot></p>
    </details>
  </article>
`;

class CourseInfo extends HTMLElement {
  constructor() {
    super();

    const shadow = this.attachShadow({ mode: 'open' });
    const content = template.content.cloneNode(true);
    this.creditsElement = content.querySelector('[data-credits]');
    this.updateCredits(this.getAttribute('credits'));

    shadow.append(content);
  }

  static get observedAttributes() {
    return ['credits'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'credits' && oldValue !== newValue) {
      this.updateCredits(newValue);
    }
  }

  updateCredits(value) {
    if (this.creditsElement) {
      this.creditsElement.textContent = value || '0';
    }
  }
}

if (!customElements.get('course-info')) {
  customElements.define('course-info', CourseInfo);
}
