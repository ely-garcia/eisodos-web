const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navegacion");
const mobile = matchMedia("(max-width: 50rem)");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.hidden = mobile.matches && !open;
}

function updateMenu() {
  menuButton.hidden = !mobile.matches;
  setMenu(false);
}

updateMenu();
mobile.addEventListener("change", updateMenu);
menuButton.addEventListener("click", () => setMenu(navigation.hidden));

navigation.addEventListener("click", (event) => {
  if (!mobile.matches) return;

  const link = event.target.closest("a");
  if (!link) return;

  setMenu(false);
  const section = document.querySelector(link.hash);
  section.setAttribute("tabindex", "-1");
  section.focus({ preventScroll: true });
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobile.matches && !navigation.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

const moduleNavigation = document.querySelector(".module-nav");
const tabs = [...moduleNavigation.querySelectorAll("a")];
const panels = tabs.map((tab) => document.querySelector(tab.hash));

moduleNavigation.setAttribute("role", "tablist");
tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;

  tab.addEventListener("click", (event) => {
    event.preventDefault();
    selectModule(index);
  });

  tab.addEventListener("keydown", (event) => {
    const last = tabs.length - 1;
    const destinations = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
      " ": index,
    };
    if (!Object.hasOwn(destinations, event.key)) return;

    event.preventDefault();
    const next = destinations[event.key];
    selectModule(next);
    tabs[next].focus();
  });
});

function selectModule(selected) {
  tabs.forEach((tab, index) => {
    const active = index === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[index].hidden = !active;
  });
}

function selectFromHash() {
  const index = tabs.findIndex((tab) => tab.hash === location.hash);
  if (index >= 0) selectModule(index);
}

selectModule(0);
selectFromHash();
window.addEventListener("hashchange", selectFromHash);

const dialog = document.querySelector("#visor");
const dialogTitle = document.querySelector("#visor-titulo");
const dialogImage = document.querySelector("#visor-imagen");
let opener;

if (typeof dialog.showModal === "function") {
  document.querySelectorAll(".gallery-link").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      opener = link;
      dialogTitle.textContent = link.closest("figure").querySelector("h3").textContent;
      dialogImage.alt = link.querySelector("img").alt;
      dialogImage.src = link.href;
      dialog.showModal();
    });
  });

  dialog.addEventListener("close", () => {
    dialogImage.removeAttribute("src");
    opener.focus({ preventScroll: true });
  });
}
