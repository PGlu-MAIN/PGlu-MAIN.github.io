// Progressive enhancement: the menu is open by default (no JavaScript needed);
// on narrow screens it is collapsed behind the "Menu" button.
const wide = window.matchMedia("(min-width: 60rem)");
const menu = document.querySelector("details.menu");

if (menu) {
  document.documentElement.classList.add("js-menu");
  const sync = () => { menu.open = wide.matches; };
  sync();
  wide.addEventListener("change", sync);
}
