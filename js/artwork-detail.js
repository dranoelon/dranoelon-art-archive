/* =====================================================
   DRANOELON ART ARCHIVE — ARTWORK DETAIL PAGE
===================================================== */

(() => {
    const categoryKeys = {
        "original-characters": "originalCharacters",
        "illustrations": "illustrations",
        "fanarts": "fanarts",
        "comics": "comics",
        "designs": "designs",
        "other": "otherWorks"
    };

    const normalizeList = value => {
        if (Array.isArray(value)) return value.filter(Boolean);
        return value ? [value] : [];
    };

    function currentLanguage() {
        return document.documentElement.lang === "es" ? "es" : "en";
    }

    function dictionary() {
        return window.translations?.[currentLanguage()] || {};
    }

    function formatDate(value) {
        if (!value) return "";
        const parts = String(value).split("-");
        if (parts.length !== 3) return String(value);
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    function addMeta(container, label, value) {
        const values = normalizeList(value);
        if (!values.length) return;

        const row = document.createElement("div");
        row.className = "artwork-detail-meta";
        const heading = document.createElement("strong");
        heading.textContent = label;
        const content = document.createElement("span");
        content.textContent = values.join(", ");
        row.append(heading, content);
        container.appendChild(row);
    }

    function showMissing() {
        const empty = document.querySelector("[data-detail-empty]");
        const content = document.querySelector("[data-detail-content]");
        if (empty) empty.hidden = false;
        if (content) content.hidden = true;
    }

    function renderDetail() {
        const artworks = Array.isArray(window.DRANOELON_ARTWORKS) ? window.DRANOELON_ARTWORKS : [];
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");
        const index = artworks.findIndex(item => String(item.id || "") === String(id || ""));
        if (index < 0) {
            showMissing();
            document.title = `${dictionary().artworkDetails || "Artwork details"} | Dranoelon Art Archive`;
            return;
        }

        const item = artworks[index];
        const dict = dictionary();
        const empty = document.querySelector("[data-detail-empty]");
        const content = document.querySelector("[data-detail-content]");
        if (empty) empty.hidden = true;
        if (content) content.hidden = false;

        const title = item.title || "Untitled";
        const image = document.querySelector("[data-detail-image]");
        image.src = item.image ? `${/\/categories\//.test(window.location.pathname) ? "../" : ""}${String(item.image).replace(/^\.\//, "")}` : "";
        image.alt = title;
        image.hidden = !item.image;
        image.onerror = () => { image.hidden = true; };

        const categoryKey = categoryKeys[item.category];
        const categoryName = categoryKey ? (dict[categoryKey] || item.category) : (dict.uncategorized || "Uncategorized");
        document.querySelector("[data-detail-category]").textContent = categoryName;
        document.querySelector("[data-detail-title]").textContent = title;
        document.querySelector("[data-detail-description]").textContent =
            item.description || dict.noDescription || "";

        const metadata = document.querySelector("[data-detail-metadata]");
        metadata.replaceChildren();
        addMeta(metadata, dict.detailCategory || "Category", categoryName);
        addMeta(metadata, dict.detailProject || "Project", item.projects || item.project);
        addMeta(metadata, dict.detailCharacters || "Characters", item.characters || item.character);
        addMeta(metadata, dict.detailCreated || "Created", formatDate(item.originalDate));
        addMeta(metadata, dict.detailArchived || "Archived", formatDate(item.archivedDate));

        const tags = document.querySelector("[data-detail-tags]");
        tags.replaceChildren();
        normalizeList(item.tags).forEach(tag => {
            const span = document.createElement("span");
            span.className = "artwork-detail-tag";
            span.textContent = tag;
            tags.appendChild(span);
        });
        tags.hidden = tags.childElementCount === 0;

        const registration = document.querySelector("[data-detail-registration]");
        const archiveLink = document.querySelector("[data-detail-archive-link]");
        const hasArchiveUrl = typeof item.archiveUrl === "string" && /^https?:\/\//i.test(item.archiveUrl);
        if (registration && archiveLink) {
            registration.hidden = !hasArchiveUrl;
            if (hasArchiveUrl) archiveLink.href = item.archiveUrl;
            else archiveLink.removeAttribute("href");
        }

        const previous = document.querySelector("[data-detail-previous]");
        const next = document.querySelector("[data-detail-next]");
        previous.hidden = index === 0;
        next.hidden = index === artworks.length - 1;
        if (index > 0) {
            previous.href = `artwork.html?id=${encodeURIComponent(artworks[index - 1].id || "")}`;
            previous.textContent = dict.previousArtwork || "← Previous artwork";
        }
        if (index < artworks.length - 1) {
            next.href = `artwork.html?id=${encodeURIComponent(artworks[index + 1].id || "")}`;
            next.textContent = dict.nextArtwork || "Next artwork →";
        }

        document.title = `${title} | Dranoelon Art Archive`;
    }

    document.addEventListener("DOMContentLoaded", renderDetail);
    document.addEventListener("dranoelon:languagechange", renderDetail);
})();
