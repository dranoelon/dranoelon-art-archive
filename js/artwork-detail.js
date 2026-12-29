
/* =====================================================
   DRANOELON ART ARCHIVE — ARTWORK DETAIL PAGE
   GitHub Pages project-path compatible
===================================================== */

(() => {
    "use strict";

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

    const normalizeCategory = value => String(value ?? "")
        .trim()
        .toLocaleLowerCase()
        .replace(/[\s_]+/g, "-");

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

    function showMissing(message) {
        const empty = document.querySelector("[data-detail-empty]");
        const content = document.querySelector("[data-detail-content]");
        const messageElement = document.querySelector("[data-detail-empty-message]");

        if (empty) empty.hidden = false;
        if (content) content.hidden = true;

        if (messageElement && message) {
            messageElement.textContent = message;
        }
    }

    function getArtworkImageUrl(imagePath) {
        if (!imagePath) return "";

        // Preserve absolute external image URLs.
        if (/^https?:\/\//i.test(imagePath)) {
            return imagePath;
        }

        // Resolve paths from the repository's GitHub Pages base.
        const cleanPath = String(imagePath)
            .replace(/^\/+/, "")
            .replace(/^(\.\/)+/, "");

        const script = document.querySelector(
            'script[src*="artwork-detail.js"]'
        );

        const baseUrl = script
            ? new URL("../", script.src)
            : new URL("./", window.location.href);

        return new URL(cleanPath, baseUrl).href;
    }

    function renderDetail() {
        const artworks = window.DRANOELON_ARTWORKS;

        if (!Array.isArray(artworks)) {
            showMissing("The artwork database could not be loaded.");
            return;
        }

        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");

        const index = artworks.findIndex(item =>
            String(item.id || "") === String(id || "")
        );

        if (index < 0) {
            showMissing();
            document.title =
                `${dictionary().artworkDetails || "Artwork details"} | Dranoelon Art Archive`;
            return;
        }

        const item = artworks[index];
        const dict = dictionary();

        const empty = document.querySelector("[data-detail-empty]");
        const content = document.querySelector("[data-detail-content]");

        if (empty) empty.hidden = true;
        if (content) content.hidden = false;

        const title = item.title || "Untitled";

        // Artwork image
        const image = document.querySelector("[data-detail-image]");

        if (image) {
            image.alt = title;
            image.hidden = !item.image;

            if (item.image) {
                image.onerror = () => {
                    image.hidden = true;
                    console.error("Could not load artwork image:", image.src);
                };

                image.src = getArtworkImageUrl(item.image);
            } else {
                image.removeAttribute("src");
            }
        }

        // Category
        const categoryKey = categoryKeys[normalizeCategory(item.category)];

        const categoryName = categoryKey
            ? (dict[categoryKey] || item.category)
            : (dict.uncategorized || "Uncategorized");

        const categoryElement = document.querySelector("[data-detail-category]");
        const titleElement = document.querySelector("[data-detail-title]");
        const descriptionElement = document.querySelector("[data-detail-description]");

        if (categoryElement) categoryElement.textContent = categoryName;
        if (titleElement) titleElement.textContent = title;

        if (descriptionElement) {
            descriptionElement.textContent =
                item.description || dict.noDescription || "";
        }

        // Metadata
        const metadata = document.querySelector("[data-detail-metadata]");

        if (metadata) {
            metadata.replaceChildren();

            addMeta(metadata, dict.detailCategory || "Category", categoryName);
            addMeta(metadata, dict.detailProject || "Project", item.projects || item.project);
            addMeta(metadata, dict.detailCharacters || "Characters", item.characters || item.character);
            addMeta(metadata, dict.detailCreated || "Created", formatDate(item.originalDate));
            addMeta(metadata, dict.detailArchived || "Archived", formatDate(item.archivedDate));
        }

        // Tags
        const tags = document.querySelector("[data-detail-tags]");

        if (tags) {
            tags.replaceChildren();

            normalizeList(item.tags).forEach(tag => {
                const span = document.createElement("span");
                span.className = "artwork-detail-tag";
                span.textContent = tag;
                tags.appendChild(span);
            });

            tags.hidden = tags.childElementCount === 0;
        }

        // Registration and records
        const registration = document.querySelector("[data-detail-registration]");
        const archiveLink = document.querySelector("[data-detail-archive-link]");

        const hasArchiveUrl =
            typeof item.archiveUrl === "string" &&
            /^https?:\/\//i.test(item.archiveUrl);

        if (registration && archiveLink) {
            registration.hidden = !hasArchiveUrl;

            if (hasArchiveUrl) {
                archiveLink.href = item.archiveUrl;
            } else {
                archiveLink.removeAttribute("href");
            }
        }

        // Previous and next artwork navigation
        const previous = document.querySelector("[data-detail-previous]");
        const next = document.querySelector("[data-detail-next]");

        if (previous) {
            previous.hidden = index === 0;

            if (index > 0) {
                previous.href =
                    `artwork.html?id=${encodeURIComponent(artworks[index - 1].id || "")}`;

                previous.textContent =
                    dict.previousArtwork || "← Previous artwork";
            }
        }

        if (next) {
            next.hidden = index === artworks.length - 1;

            if (index < artworks.length - 1) {
                next.href =
                    `artwork.html?id=${encodeURIComponent(artworks[index + 1].id || "")}`;

                next.textContent =
                    dict.nextArtwork || "Next artwork →";
            }
        }

        document.title = `${title} | Dranoelon Art Archive`;
    }

    document.addEventListener("DOMContentLoaded", renderDetail);
    document.addEventListener("dranoelon:languagechange", renderDetail);

})();
