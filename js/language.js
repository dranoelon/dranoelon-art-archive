
const translations = {
    en: {
        title: "Dranoelon Art Archive",
        subtitle: "ART ARCHIVE",
        gallery: "Gallery",
        archive: "Archive",
        welcome: "Welcome to my art archive.",
        introduction: "An independent collection of drawings, illustrations, original characters and comics created by Dranoelon.",
        galleryDescription: "Explore the collection of artworks.",
        comingSoon: "Coming Soon",
        artworkDescription: "Artwork collection in progress.",
        archiveTitle: "Chronological Archive",
        archiveDescription: "Browse artworks by their publication dates.",
        archiveMessage: "The archive will be updated with new entries.",
        footer: "Independent artistic archive"
    },

    es: {
        title: "Archivo Artístico Dranoelon",
        subtitle: "ARCHIVO ARTÍSTICO",
        gallery: "Galería",
        archive: "Archivo",
        welcome: "Bienvenido a mi archivo artístico.",
        introduction: "Una colección independiente de dibujos, ilustraciones, personajes originales y cómics creados por Dranoelon.",
        galleryDescription: "Explora la colección de obras.",
        comingSoon: "Próximamente",
        artworkDescription: "Colección de obras en preparación.",
        archiveTitle: "Archivo cronológico",
        archiveDescription: "Explora las obras según sus fechas de publicación.",
        archiveMessage: "El archivo se actualizará con nuevas publicaciones.",
        footer: "Archivo artístico independiente"
    }
};

const languageButtons = document.querySelectorAll("[data-language]");

function changeLanguage(language) {
    const selectedLanguage = translations[language] ? language : "en";

    document.documentElement.lang = selectedLanguage;
    document.title = translations[selectedLanguage].title;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[selectedLanguage][key]) {
            element.textContent = translations[selectedLanguage][key];
        }
    });

    languageButtons.forEach(button => {
        const active = button.dataset.language === selectedLanguage;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    try {
        localStorage.setItem("dranoelon-language", selectedLanguage);
    } catch (error) {
        console.warn("Language preference could not be saved.");
    }
}

// Detect the browser language
let browserLanguage = navigator.language || "en";
browserLanguage = browserLanguage.toLowerCase();

let initialLanguage = browserLanguage.startsWith("es") ? "es" : "en";

// Remember the visitor's manual preference
try {
    const savedLanguage = localStorage.getItem("dranoelon-language");

    if (translations[savedLanguage]) {
        initialLanguage = savedLanguage;
    }
} catch (error) {
    console.warn("Saved language could not be read.");
}

// Language selector buttons
languageButtons.forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.language);
    });
});

// Apply the initial language
changeLanguage(initialLanguage);
