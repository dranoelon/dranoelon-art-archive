/* =========================================
   DRANOELON ART ARCHIVE
   INTERFACE LANGUAGE SYSTEM
========================================= */

const translations = {
    en: {
        title: "Dranoelon Art Archive", subtitle: "ART ARCHIVE",
        home: "Home", gallery: "Gallery", archive: "Archive",
        introLabel: "INDEPENDENT ART COLLECTION", welcome: "Welcome to my art archive.",
        introduction: "An independent collection of drawings, illustrations, original characters and comics created by Dranoelon.",
        collectionLabel: "EXPLORE THE COLLECTION", galleryDescription: "Explore the different collections of artworks.",
        originalCharacters: "Original Characters", originalCharactersDescription: "Characters and original creations.",
        illustrations: "Illustrations", illustrationsDescription: "Independent drawings and illustrations.",
        fanarts: "Fanarts", fanartsDescription: "Artwork inspired by other creations.",
        comics: "Comics", comicsDescription: "Stories, comic pages and projects.",
        designs: "Designs and Concepts", designsDescription: "Character designs, ideas and concepts.",
        otherWorks: "Other Works", otherWorksDescription: "Other artistic creations and experiments.",
        archiveLabel: "ARTWORK HISTORY", archiveTitle: "Chronological Archive",
        archiveDescription: "Discover artworks organized by their original creation or publication dates.",
        archiveMessage: "The chronological archive will be updated with new entries.",
        footer: "Independent artistic archive", categoryLabel: "ART COLLECTION",
        backToGallery: "← Back to Gallery", emptyCategoryMessage: "This collection is being prepared. New artworks will appear here.",
        exploreLabel: "DISCOVER ARTWORKS", exploreArtworks: "Explore the archive",
        explorerDescription: "Search and combine filters to find artworks across all collections.",
        searchLabel: "Search", searchPlaceholder: "Search titles, characters, projects or tags...",
        filterCategory: "Category", allCategories: "All categories",
        filterProject: "Project", allProjects: "All projects",
        filterCharacter: "Character", allCharacters: "All characters",
        filterType: "Artwork type", allTypes: "All types",
        filterTag: "Tag", allTags: "All tags", filterYear: "Year", allYears: "All years",
        sortLabel: "Sort by", sortNewest: "Newest first", sortOldest: "Oldest first", sortTitle: "Title (A–Z)",
        clearFilters: "Clear filters", resultsLabel: "results",
        filterHelp: "Filter options are generated automatically from the artwork information.",
        noArtworksYet: "The archive is being prepared. Artworks will appear here soon.",
        noFilterResults: "No artworks match these filters. Try changing or clearing your filters.",
        artworkProject: "Project", artworkCharacters: "Characters", artworkType: "Type", artworkYear: "Year",
        originalDate: "Created", archivedDate: "Archived", uncategorized: "Uncategorized",
        openArtwork: "Open artwork", viewArtwork: "View artwork",
        artworkDetails: "Artwork details", artworkNotFound: "This artwork could not be found.",
        backToArchive: "← Back to the archive", detailCategory: "Category",
        detailProject: "Project", detailCharacters: "Characters", detailType: "Type",
        detailCreated: "Created", detailArchived: "Archived", detailTags: "Tags",
        previousArtwork: "← Previous artwork", nextArtwork: "Next artwork →", noDescription: "No description has been added.",
        registrationTitle: "Registration and records", registrationDescription: "External documentation for this artwork.", internetArchiveLink: "View on Internet Archive"
    },
    es: {
        title: "Archivo Artístico Dranoelon", subtitle: "ARCHIVO ARTÍSTICO",
        home: "Inicio", gallery: "Galería", archive: "Archivo",
        introLabel: "COLECCIÓN ARTÍSTICA INDEPENDIENTE", welcome: "Bienvenido a mi archivo artístico.",
        introduction: "Una colección independiente de dibujos, ilustraciones, personajes originales y cómics creados por Dranoelon.",
        collectionLabel: "EXPLORA LA COLECCIÓN", galleryDescription: "Explora las diferentes colecciones de obras.",
        originalCharacters: "Personajes originales", originalCharactersDescription: "Personajes y creaciones originales.",
        illustrations: "Ilustraciones", illustrationsDescription: "Dibujos e ilustraciones independientes.",
        fanarts: "Fanarts", fanartsDescription: "Obras inspiradas en otras creaciones.",
        comics: "Cómics", comicsDescription: "Historias, páginas de cómic y proyectos.",
        designs: "Diseños y conceptos", designsDescription: "Diseños de personajes, ideas y conceptos.",
        otherWorks: "Otros trabajos", otherWorksDescription: "Otras creaciones y experimentos artísticos.",
        archiveLabel: "HISTORIAL DE OBRAS", archiveTitle: "Archivo cronológico",
        archiveDescription: "Descubre obras organizadas por sus fechas originales de creación o publicación.",
        archiveMessage: "El archivo cronológico se actualizará con nuevas entradas.",
        footer: "Archivo artístico independiente", categoryLabel: "COLECCIÓN ARTÍSTICA",
        backToGallery: "← Volver a la galería", emptyCategoryMessage: "Esta colección está en preparación. Aquí aparecerán nuevas obras.",
        exploreLabel: "DESCUBRE LAS OBRAS", exploreArtworks: "Explora el archivo",
        explorerDescription: "Busca y combina filtros para encontrar obras en todas las colecciones.",
        searchLabel: "Buscar", searchPlaceholder: "Buscar títulos, personajes, proyectos o etiquetas...",
        filterCategory: "Categoría", allCategories: "Todas las categorías",
        filterProject: "Proyecto", allProjects: "Todos los proyectos",
        filterCharacter: "Personaje", allCharacters: "Todos los personajes",
        filterType: "Tipo de obra", allTypes: "Todos los tipos",
        filterTag: "Etiqueta", allTags: "Todas las etiquetas", filterYear: "Año", allYears: "Todos los años",
        sortLabel: "Ordenar por", sortNewest: "Más recientes", sortOldest: "Más antiguas", sortTitle: "Título (A–Z)",
        clearFilters: "Limpiar filtros", resultsLabel: "resultados",
        filterHelp: "Los filtros se generan automáticamente a partir de la información de cada obra.",
        noArtworksYet: "El archivo está en preparación. Aquí aparecerán las obras próximamente.",
        noFilterResults: "Ninguna obra coincide con estos filtros. Prueba cambiarlos o limpiarlos.",
        artworkProject: "Proyecto", artworkCharacters: "Personajes", artworkType: "Tipo", artworkYear: "Año",
        originalDate: "Creación", archivedDate: "Archivado", uncategorized: "Sin categoría",
        openArtwork: "Abrir obra", viewArtwork: "Ver obra",
        artworkDetails: "Detalles de la obra", artworkNotFound: "No se pudo encontrar esta obra.",
        backToArchive: "← Volver al archivo", detailCategory: "Categoría",
        detailProject: "Proyecto", detailCharacters: "Personajes", detailType: "Tipo",
        detailCreated: "Creación", detailArchived: "Archivado", detailTags: "Etiquetas",
        previousArtwork: "← Obra anterior", nextArtwork: "Obra siguiente →", noDescription: "Todavía no se ha añadido una descripción.",
        registrationTitle: "Registro y constancias", registrationDescription: "Documentación externa de esta obra.", internetArchiveLink: "Ver en Internet Archive"
    }
};

// Expose the dictionaries so the gallery system can refresh translated interface text.
window.translations = translations;

function setLanguage(language) {
    const selectedLanguage = translations[language] ? language : "en";
    const dictionary = translations[selectedLanguage];
    document.documentElement.lang = selectedLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.placeholder = dictionary[key];
    });

    const pageTitle = document.querySelector("[data-page-title]");
    document.title = pageTitle ? pageTitle.textContent + " | " + dictionary.title : dictionary.title;

    document.querySelectorAll("[data-language]").forEach(button => {
        const isActive = button.dataset.language === selectedLanguage;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    try { localStorage.setItem("dranoelon-language", selectedLanguage); } catch (error) {}
    document.dispatchEvent(new CustomEvent("dranoelon:languagechange", { detail: { language: selectedLanguage } }));
}

function checkTranslations() {
    const englishKeys = Object.keys(translations.en);
    const spanishKeys = Object.keys(translations.es);
    englishKeys.forEach(key => { if (!Object.prototype.hasOwnProperty.call(translations.es, key)) console.warn(`Missing Spanish translation: ${key}`); });
    spanishKeys.forEach(key => { if (!Object.prototype.hasOwnProperty.call(translations.en, key)) console.warn(`Missing English translation: ${key}`); });
}

function initializeLanguage() {
    checkTranslations();
    let savedLanguage = null;
    try { savedLanguage = localStorage.getItem("dranoelon-language"); } catch (error) {}
    const browserLanguage = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
    const initialLanguage = savedLanguage || browserLanguage;
    document.querySelectorAll("[data-language]").forEach(button => {
        button.addEventListener("click", () => setLanguage(button.dataset.language));
    });
    setLanguage(initialLanguage);
}

document.addEventListener("DOMContentLoaded", initializeLanguage);
