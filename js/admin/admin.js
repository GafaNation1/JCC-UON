(() => {
  "use strict";

  const sections = Array.from(document.querySelectorAll(".view-panel"));
  const navLinks = Array.from(document.querySelectorAll("[data-view]"));
  const sidebar = document.getElementById("admin-sidebar");
  const toggle = document.querySelector(".sidebar-toggle");
  const breadcrumb = document.getElementById("page-breadcrumb");

  function selectView() {
    const requested = window.location.hash.replace(/^#/, "") || "dashboard";
    const active = sections.find((section) => section.id === requested) || sections[0];
    if (!active) return;

    sections.forEach((section) => {
      section.hidden = section !== active;
    });

    navLinks.forEach((link) => {
      const current = link.dataset.view === active.id;
      link.classList.toggle("is-current", current && link.classList.contains("admin-nav-link"));
      link.classList.toggle("is-current", current && link.classList.contains("rail-link"));
      if (link.matches(".admin-nav-link")) {
        if (current) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
    });

    if (breadcrumb) breadcrumb.textContent = active.dataset.title || "Overview";
    document.title = `${active.dataset.title || "Overview"} | JCC Admin Preview`;
  }

  function closeSidebar() {
    if (!sidebar || !toggle) return;
    sidebar.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && sidebar) {
    toggle.addEventListener("click", () => {
      const open = !sidebar.classList.contains("is-open");
      sidebar.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (event) => {
      if (!sidebar.classList.contains("is-open")) return;
      if (sidebar.contains(event.target) || toggle.contains(event.target)) return;
      closeSidebar();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSidebar();
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 767.98px)").matches) closeSidebar();
    });
  });

  window.addEventListener("hashchange", selectView);
  selectView();
})();
