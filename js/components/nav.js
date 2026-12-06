// Page switch in the header: home, and the allowed places page.
export function NavTabs() {
  return `
    <nav class="nav" aria-label="Pages">
      <a href="#home" data-nav="home" data-t="navHome"></a>
      <a href="#places" data-nav="places" data-t="navPlaces"></a>
    </nav>`;
}
