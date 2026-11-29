(function () {
    const views = Array.from(document.querySelectorAll(".view"));
    const links = Array.from(document.querySelectorAll("[data-view]"));

    function idFromHash() {
        const id = location.hash.replace("#", "");
        return views.some((view) => view.id === id) ? id : "home";
    }

    function show(id) {
        views.forEach((view) => {
            const active = view.id === id;
            view.classList.toggle("is-active", active);
            if (active) {
                view.removeAttribute("aria-hidden");
                view.scrollTop = 0;
            } else {
                view.setAttribute("aria-hidden", "true");
            }
        });

        links.forEach((link) => {
            const active = link.getAttribute("href") === "#" + id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
    }

    document.addEventListener("click", (event) => {
        const link = event.target.closest("[data-view]");
        if (!link) return;
        const id = (link.getAttribute("href") || "").replace("#", "");
        if (!views.some((view) => view.id === id)) return;
        event.preventDefault();
        if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
        show(id);
    });

    window.addEventListener("hashchange", () => show(idFromHash()));
    show(idFromHash());
})();
