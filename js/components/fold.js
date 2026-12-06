// Reusable fold-out panel (<details>). Text comes from data-t keys, filled by translateStatic().
export function Fold({ id = "", cls = "", titleKey, extra = "", body }) {
  return `
    <details class="fold card ${cls}"${id ? ` id="${id}"` : ""}>
      <summary><h2 data-t="${titleKey}"></h2>${extra}<span class="chev" aria-hidden="true"></span></summary>
      ${body}
    </details>`;
}
