/* =====================================================
   DRANOELON ART ARCHIVE — SEARCH, TAGS AND FILTERS
===================================================== */

(() => {
    const artworks = Array.isArray(window.DRANOELON_ARTWORKS) ? window.DRANOELON_ARTWORKS : [];
    const categoryKeys = {
        "original-characters": "originalCharacters",
        "illustrations": "illustrations",
        "fanarts": "fanarts",
        "comics": "comics",
        "designs": "designs",
        "other": "otherWorks"
    };

    const normalize = value => String(value ?? "").trim().toLocaleLowerCase();
    const normalizeCategory = value => normalize(value).replace(/[\s_]+/g, "-");
    const unique = values => [...new Set(values.filter(value => String(value ?? "").trim() !== ""))]
        .sort((a, b) => String(a).localeCompare(String(b), undefined, { sensitivity: "base" }));

    function currentLanguage() {
        return document.documentElement.lang === "es" ? "es" : "en";
    }

    function dictionary() {
        return window.translations?.[currentLanguage()] || {};
    }

    function makeOption(select, value, label) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.appendChild(option);
    }

    function valuesFor(items, getter) {
        return unique(items.flatMap(item => {
            const value = getter(item);
            return Array.isArray(value) ? value : [value];
        }).map(value => String(value ?? "").trim()).filter(Boolean));
    }

    function buildDynamicOptions(root, items) {
        const dict = dictionary();
        const definitions = [
            ["project", item => item.projects || item.project, "allProjects"],
            ["character", item => item.characters || item.character, "allCharacters"],
            ["tag", item => item.tags, "allTags"],
            ["year", item => { const date = item.originalDate || item.archivedDate; return date ? String(date).slice(0, 4) : ""; }, "allYears"]
        ];

        definitions.forEach(([key, getter, allLabelKey]) => {
            const select = root.querySelector(`[data-filter="${key}"]`);
            if (!select) return;
            const selected = select.value;
            select.innerHTML = "";
            makeOption(select, "", dict[allLabelKey] || "All");
            valuesFor(items, getter).forEach(value => makeOption(select, value, value));
            select.value = selected && [...select.options].some(option => option.value === selected) ? selected : "";
            select.disabled = select.options.length <= 1;
        });
    }

    function textForSearch(item) {
        return [item.title, item.description, item.category, item.projects, item.project, item.characters, item.character, item.tags]
            .flat(Infinity).join(" ").toLocaleLowerCase();
    }

    function matches(item, filters) {
        if (filters.category && normalizeCategory(item.category) !== normalizeCategory(filters.category)) return false;
        if (filters.project && ![...(item.projects || []), item.project].filter(Boolean).some(value => normalize(value) === normalize(filters.project))) return false;
        if (filters.character && ![...(item.characters || []), item.character].filter(Boolean).some(value => normalize(value) === normalize(filters.character))) return false;
        if (filters.tag && !(item.tags || []).some(value => normalize(value) === normalize(filters.tag))) return false;
        if (filters.year) {
            const date = item.originalDate || item.archivedDate || "";
            if (String(date).slice(0, 4) !== filters.year) return false;
        }
        if (filters.search && !textForSearch(item).includes(normalize(filters.search))) return false;
        return true;
    }

    function formatDate(date) {
        if (!date) return "";
        const parts = String(date).split("-");
        if (parts.length !== 3) return String(date);
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    function createMeta(label, value) {
        if (!value) return null;
        const p = document.createElement("p");
        p.className = "artwork-meta";
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        p.append(strong, document.createTextNode(Array.isArray(value) ? value.join(", ") : value));
        return p;
    }

    function siteRoot() {
        // Category pages live one directory below the site root.
        return /\/categories\//.test(window.location.pathname) ? "../" : "";
    }

    function getArtworkImageUrl(imagePath) {
        if (!imagePath) return "";

        if (/^https?:\/\//i.test(String(imagePath))) {
            return String(imagePath);
        }

        const cleanPath = String(imagePath)
            .replace(/\\/g, "/")
            .replace(/^\/+/, "")
            .replace(/^(\.\/)+/, "")
            .replace(/^\.{2}\//, "");

        const baseUrl = /\/categories\//.test(window.location.pathname)
            ? new URL("../", window.location.href)
            : new URL("./", window.location.href);

        return new URL(cleanPath, baseUrl).href;
    }

    function createCard(item) {
        const dict = dictionary();
        const root = siteRoot();
        const article = document.createElement("article");
        article.className = "artwork-card";
        article.dataset.artworkId = item.id || "";

        const detailUrl = `${root}artwork.html?id=${encodeURIComponent(item.id || "")}`;
        const mainLink = document.createElement("a");
        mainLink.className = "artwork-card-main-link";
        mainLink.href = detailUrl;
        mainLink.setAttribute("aria-label", `${dict.openArtwork || "Open artwork"}: ${item.title || "Untitled"}`);

        const media = document.createElement("div");
        media.className = "artwork-card-media";
        if (item.image) {
            const img = document.createElement("img");
            img.src = getArtworkImageUrl(item.image);
            img.alt = item.title || "Artwork by Dranoelon";
            img.loading = "lazy";
            img.addEventListener("error", () => {
                img.remove();
                media.classList.add("image-missing");
                media.querySelector(".artwork-hover-overlay")?.remove();
                const fallback = document.createElement("span");
                fallback.className = "artwork-image-fallback";
                fallback.textContent = "✦";
                media.prepend(fallback);
            }, { once: true });
            media.appendChild(img);
        } else {
            media.classList.add("image-missing");
            const fallback = document.createElement("span");
            fallback.className = "artwork-image-fallback";
            fallback.textContent = "✦";
            media.appendChild(fallback);
        }

        const overlay = document.createElement("span");
        overlay.className = "artwork-hover-overlay";
        const overlayTitle = document.createElement("span");
        overlayTitle.className = "artwork-hover-title";
        overlayTitle.textContent = item.title || "Untitled";
        const overlayAction = document.createElement("span");
        overlayAction.className = "artwork-hover-action";
        overlayAction.textContent = dict.viewArtwork || "View artwork";
        overlay.append(overlayTitle, overlayAction);
        media.appendChild(overlay);

        const content = document.createElement("div");
        content.className = "artwork-card-content";
        const title = document.createElement("h3");
        title.textContent = item.title || "Untitled";
        content.appendChild(title);
        mainLink.append(media, content);

        const details = document.createElement("div");
        details.className = "artwork-card-extra";
        if (item.description) {
            const description = document.createElement("p");
            description.className = "artwork-description";
            description.textContent = item.description;
            details.appendChild(description);
        }

        const meta = document.createElement("div");
        meta.className = "artwork-metadata";
        const categoryKey = categoryKeys[normalizeCategory(item.category)];
        const categoryName = categoryKey ? (dict[categoryKey] || item.category) : (dict.uncategorized || "Uncategorized");
        [
            createMeta(dict.filterCategory || "Category", categoryName),
            createMeta(dict.artworkProject || "Project", item.projects || item.project),
            createMeta(dict.artworkCharacters || "Characters", item.characters || item.character),
            createMeta(dict.originalDate || "Created", formatDate(item.originalDate))
        ].filter(Boolean).forEach(element => meta.appendChild(element));
        if (meta.childElementCount) details.appendChild(meta);

        if (Array.isArray(item.tags) && item.tags.length) {
            const tags = document.createElement("div");
            tags.className = "artwork-tags";
            item.tags.forEach(tag => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "artwork-tag";
                button.textContent = tag;
                button.addEventListener("click", () => {
                    const explorer = article.closest("[data-artwork-explorer]");
                    const tagSelect = explorer?.querySelector('[data-filter="tag"]');
                    if (tagSelect) { tagSelect.value = tag; renderExplorer(explorer); }
                });
                tags.appendChild(button);
            });
            details.appendChild(tags);
        }

        article.append(mainLink, details);
        return article;
    }

    function getFilters(root) {
        const read = key => root.querySelector(`[data-filter="${key}"]`)?.value || "";
        const fixedCategory = root.dataset.category || "all";
        return {
            search: read("search"),
            category: fixedCategory !== "all" ? fixedCategory : read("category"),
            project: read("project"), character: read("character"),
            tag: read("tag"), year: read("year"), sort: read("sort") || "newest"
        };
    }

    function renderExplorer(root) {
        if (!root) return;
        const fixedCategory = root.dataset.category || "all";
        const source = fixedCategory === "all"
            ? artworks
            : artworks.filter(item => normalizeCategory(item.category) === normalizeCategory(fixedCategory));
        buildDynamicOptions(root, source);
        const filters = getFilters(root);
        let results = source.filter(item => matches(item, filters));

        results.sort((a, b) => {
            if (filters.sort === "title") return String(a.title || "").localeCompare(String(b.title || ""), undefined, { sensitivity: "base" });
            const dateA = String(a.originalDate || a.archivedDate || "0000-00-00");
            const dateB = String(b.originalDate || b.archivedDate || "0000-00-00");
            return filters.sort === "oldest" ? dateA.localeCompare(dateB) : dateB.localeCompare(dateA);
        });

        const grid = root.querySelector("[data-artwork-grid]");
        const empty = root.querySelector("[data-artwork-empty]");
        const emptyMessage = root.querySelector("[data-empty-message]");
        const count = root.querySelector("[data-results-count]");
        if (!grid || !empty || !emptyMessage || !count) return;

        grid.replaceChildren(...results.map(createCard));
        count.textContent = String(results.length);
        empty.hidden = results.length > 0;
        if (!artworks.length) {
            emptyMessage.textContent = dictionary().noArtworksYet || "No artworks have been added yet.";
        } else {
            emptyMessage.textContent = dictionary().noFilterResults || "No artworks match these filters.";
        }
    }

    function initializeExplorer(root) {
        const fixedCategory = root.dataset.category || "all";
        const source = fixedCategory === "all"
            ? artworks
            : artworks.filter(item => normalizeCategory(item.category) === normalizeCategory(fixedCategory));
        buildDynamicOptions(root, source);
        root.querySelectorAll("[data-filter]").forEach(control => {
            control.addEventListener(control.tagName === "INPUT" ? "input" : "change", () => renderExplorer(root));
        });
        root.querySelector("[data-clear-filters]")?.addEventListener("click", () => {
            root.querySelectorAll("[data-filter]").forEach(control => {
                if (control.dataset.filter === "sort") control.value = "newest";
                else control.value = "";
            });
            renderExplorer(root);
        });
        renderExplorer(root);
    }

    function refreshAll() {
        document.querySelectorAll("[data-artwork-explorer]").forEach(renderExplorer);
    }

    function initializeCategoryImages() {
        const categoryCards = document.querySelectorAll(".category-card");

        categoryCards.forEach(card => {
            const media = card.querySelector(".category-image");
            if (!media) return;

            // Remove any manually assigned image so every cover follows the database.
            media.querySelectorAll("img[data-dynamic-category-cover]").forEach(img => img.remove());

            const categoryClass = [...media.classList].find(className =>
                className.endsWith("-image") && className !== "category-image"
            );
            if (!categoryClass) return;

            const category = categoryClass.replace(/-image$/, "");

            // The most recently created artwork becomes this category's cover.
            // archivedDate is only a fallback when originalDate is unavailable.
            const item = artworks
                .filter(artwork =>
                    normalizeCategory(artwork.category) === normalizeCategory(category)
                    && artwork.image
                )
                .sort((a, b) => {
                    const dateA = String(a.originalDate || a.archivedDate || "0000-00-00");
                    const dateB = String(b.originalDate || b.archivedDate || "0000-00-00");
                    return dateB.localeCompare(dateA);
                })[0];

            if (!item) return;

            const img = document.createElement("img");
            img.src = getArtworkImageUrl(item.image);
            img.alt = item.title || "Artwork by Dranoelon";
            img.loading = "lazy";
            img.dataset.dynamicCategoryCover = "true";
            media.prepend(img);
        });
    }

    window.refreshArtworkGallery = refreshAll;
    document.addEventListener("dranoelon:languagechange", refreshAll);
    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll("[data-artwork-explorer]").forEach(initializeExplorer);
        initializeCategoryImages();
    });
})();
