import { html, svg, type SVGTemplateResult, type TemplateResult } from 'lit';

const icon = (body: SVGTemplateResult): TemplateResult =>
  html`<svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    ${body}
  </svg>`;

export const icons = {
  clock: icon(svg`<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>`),
  close: icon(svg`<path d="M6 6l12 12"/><path d="M18 6 6 18"/>`),
  down: icon(svg`<path d="m6 9 6 6 6-6"/>`),
  plus: icon(svg`<path d="M12 5v14"/><path d="M5 12h14"/>`),
  up: icon(svg`<path d="m6 15 6-6 6 6"/>`),
};
