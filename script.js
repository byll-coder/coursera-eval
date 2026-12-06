// Récupération des éléments HTML
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resetButton = document.getElementById("resetButton");
const resultsContainer = document.getElementById("results");

// Stockage des données
let travelData = {};

// Récupération du fichier JSON
fetch("travel_recommendation_api.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Erreur lors du chargement du JSON");
    }

    return response.json();
  })
  .then((data) => {
    travelData = data;

    // Vérification des données
    console.log("Données récupérées :", travelData);
  })
  .catch((error) => {
    console.error("Erreur :", error);
  });

// Normalisation des mots-clés
function normalizeKeyword(keyword) {
  return keyword
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// Identification de la catégorie
function getCategory(keyword) {
  const word = normalizeKeyword(keyword);

  const keywords = {
    beaches: ["plage", "plages", "beach", "beaches"],
    temples: ["temple", "temples"],
    countries: ["pays", "country", "countries"],
  };

  for (const category in keywords) {
    if (keywords[category].includes(word)) {
      return category;
    }
  }

  return null;
}

// Affichage des recommandations
function displayRecommendations(category) {
  resultsContainer.innerHTML = "";

  const recommendations = travelData[category];

  if (!recommendations || recommendations.length === 0) {
    resultsContainer.innerHTML = "<p>Aucune recommandation disponible.</p>";
    return;
  }

  recommendations.forEach((place) => {
    const card = document.createElement("div");
    card.classList.add("result-card");

    const image = document.createElement("img");
    image.src = place.imageUrl;
    image.alt = place.name;

    const title = document.createElement("h3");
    title.textContent = place.name;

    const description = document.createElement("p");
    description.textContent = place.description;

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);

    resultsContainer.appendChild(card);
  });
}

// Recherche uniquement après le clic
searchButton.addEventListener("click", () => {
  const keyword = searchInput.value;

  if (keyword.trim() === "") {
    alert("Veuillez saisir un mot-clé.");
    return;
  }

  if (Object.keys(travelData).length === 0) {
    alert("Les données sont encore en cours de chargement.");
    return;
  }

  const category = getCategory(keyword);

  if (category) {
    displayRecommendations(category);
  } else {
    resultsContainer.innerHTML =
      "<p>Aucun résultat. Essayez plage, temple ou pays.</p>";
  }

  document
    .getElementById("recommendations")
    .scrollIntoView({ behavior: "smooth" });
});

// Tâche 9 : Effacer les résultats
resetButton.addEventListener("click", () => {
  searchInput.value = "";
  resultsContainer.innerHTML = "";
});

// Tâche 5 : Gestion du formulaire de contact
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("contactResult").textContent =
      "Merci ! Votre message a bien été pris en compte.";

    contactForm.reset();
  });
}
const date = new Date();

const heureJapon = date.toLocaleTimeString("fr-FR", {
  timeZone: "Asia/Tokyo",
  hour: "2-digit",
  minute: "2-digit",
});

console.log("Heure au Japon :", heureJapon);
