// Reusable fold-out panel (<details>); pass open: true to start it open. Text comes from data-t keys, filled by translateStatic().
export function Fold({ id = "", cls = "", titleKey, extra = "", body, open = false }) {
  return `
    <details class="fold card ${cls}"${id ? ` id="${id}"` : ""}${open ? " open" : ""}>
      <summary><h2 data-t="${titleKey}"></h2>${extra}<span class="chev" aria-hidden="true"></span></summary>
      ${body}
    </details>`;
}
