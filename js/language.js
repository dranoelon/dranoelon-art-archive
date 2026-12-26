
/* =========================================
   DRANOELON ART ARCHIVE
   INTERFACE LANGUAGE SYSTEM
========================================= */

const translations = {

    en: {
        title: "Dranoelon Art Archive",

        subtitle: "ART ARCHIVE",

        home: "Home",
        gallery: "Gallery",
        archive: "Archive",

        introLabel: "INDEPENDENT ART COLLECTION",
        welcome: "Welcome to my art archive.",
        introduction: "An independent collection of drawings, illustrations, original characters and comics created by Dranoelon.",

        collectionLabel: "EXPLORE THE COLLECTION",
        galleryDescription: "Explore the different collections of artworks.",

        originalCharacters: "Original Characters",
        originalCharactersDescription: "Characters and original creations.",

        illustrations: "Illustrations",
        illustrationsDescription: "Independent drawings and illustrations.",

        fanarts: "Fanarts",
        fanartsDescription: "Artwork inspired by other creations.",

        comics: "Comics",
        comicsDescription: "Stories, comic pages and projects.",

        designs: "Designs and Concepts",
        designsDescription: "Character designs, ideas and concepts.",

        otherWorks: "Other Works",
        otherWorksDescription: "Other artistic creations and experiments.",

        archiveLabel: "ARTWORK HISTORY",
        archiveTitle: "Chronological Archive",
        archiveDescription: "Discover artworks organized by their original creation or publication dates.",
        archiveMessage: "The chronological archive will be updated with new entries.",

        footer: "Independent artistic archive",

        categoryLabel: "ART COLLECTION",
        backToGallery: "← Back to Gallery",
        emptyCategoryMessage: "This collection is being prepared. New artworks will appear here."
    },


    es: {
        title: "Archivo Artístico Dranoelon",

        subtitle: "ARCHIVO ARTÍSTICO",

        home: "Inicio",
        gallery: "Galería",
        archive: "Archivo",

        introLabel: "COLECCIÓN ARTÍSTICA INDEPENDIENTE",
        welcome: "Bienvenido a mi archivo artístico.",
        introduction: "Una colección independiente de dibujos, ilustraciones, personajes originales y cómics creados por Dranoelon.",

        collectionLabel: "EXPLORA LA COLECCIÓN",
        galleryDescription: "Explora las diferentes colecciones de obras.",

        originalCharacters: "Personajes originales",
        originalCharactersDescription: "Personajes y creaciones originales.",

        illustrations: "Ilustraciones",
        illustrationsDescription: "Dibujos e ilustraciones independientes.",

        fanarts: "Fanarts",
        fanartsDescription: "Obras inspiradas en otras creaciones.",

        comics: "Cómics",
        comicsDescription: "Historias, páginas de cómic y proyectos.",

        designs: "Diseños y conceptos",
        designsDescription: "Diseños de personajes, ideas y conceptos.",

        otherWorks: "Otros trabajos",
        otherWorksDescription: "Otras creaciones y experimentos artísticos.",

        archiveLabel: "HISTORIAL DE OBRAS",
        archiveTitle: "Archivo cronológico",
        archiveDescription: "Descubre obras organizadas por sus fechas originales de creación o publicación.",
        archiveMessage: "El archivo cronológico se actualizará con nuevas entradas.",

        footer: "Archivo artístico independiente",

        categoryLabel: "COLECCIÓN ARTÍSTICA",
        backToGallery: "← Volver a la galería",
        emptyCategoryMessage: "Esta colección está en preparación. Aquí aparecerán nuevas obras."
    }

};


/* =========================================
   APPLY LANGUAGE
========================================= */

function setLanguage(language) {

    const selectedLanguage = translations[language]
        ? language
        : "en";

    const dictionary = translations[selectedLanguage];

    document.documentElement.lang = selectedLanguage;

    // Translate interface elements
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {

            element.textContent = dictionary[key];

        } else {

            console.warn(
                `Missing translation: "${key}" (${selectedLanguage})`
            );

        }

    });

    // Translate browser tab title
    const pageTitle = document.querySelector("[data-page-title]");

    if (pageTitle) {

        document.title =
            pageTitle.textContent + " | " + dictionary.title;

    } else {

        document.title = dictionary.title;

    }

    // Update language buttons
    document.querySelectorAll("[data-language]").forEach(button => {

        const isActive = button.dataset.language === selectedLanguage;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", String(isActive));

    });

    // Remember selected language
    localStorage.setItem("dranoelon-language", selectedLanguage);

}


/* =========================================
   CHECK TRANSLATIONS
========================================= */

function checkTranslations() {

    const englishKeys = Object.keys(translations.en);
    const spanishKeys = Object.keys(translations.es);

    englishKeys.forEach(key => {

        if (!Object.prototype.hasOwnProperty.call(translations.es, key)) {
            console.warn(`Missing Spanish translation: ${key}`);
        }

    });

    spanishKeys.forEach(key => {

        if (!Object.prototype.hasOwnProperty.call(translations.en, key)) {
            console.warn(`Missing English translation: ${key}`);
        }

    });

}


/* =========================================
   INITIALIZE LANGUAGE SYSTEM
========================================= */

function initializeLanguage() {

    checkTranslations();

    const savedLanguage = localStorage.getItem("dranoelon-language");

    const browserLanguage = navigator.language
        .toLowerCase()
        .startsWith("es")
        ? "es"
        : "en";

    const initialLanguage = savedLanguage || browserLanguage;

    document.querySelectorAll("[data-language]").forEach(button => {

        button.addEventListener("click", () => {

            setLanguage(button.dataset.language);

        });

    });

    setLanguage(initialLanguage);

}


document.addEventListener("DOMContentLoaded", initializeLanguage);
