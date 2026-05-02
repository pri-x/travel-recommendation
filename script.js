// ============================================
// Travel Recommendation - JavaScript Logic
// ============================================

// Search function: reads input, fetches JSON, displays results
async function searchRecommendations() {
  const input = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();
  const container = document.getElementById("resultsContainer");

  if (!input) {
    showMessage(
      container,
      "Please enter a search term (e.g., beach, temple, country).",
    );
    return;
  }

  try {
    const response = await fetch("travel_recommendation_api.json");
    const data = await response.json();

    let results = [];

    // Match "beach" or "beaches"
    if (input.includes("beach")) {
      results = data.beaches.map((item) => ({
        name: item.name,
        imageUrl: item.imageUrl,
        description: item.description,
      }));

      // Match "temple" or "temples"
    } else if (input.includes("temple")) {
      results = data.temples.map((item) => ({
        name: item.name,
        imageUrl: item.imageUrl,
        description: item.description,
      }));

      // Match "country" or "countries"
    } else if (input.includes("country") || input.includes("countries")) {
      // Flatten: collect all cities from all countries
      data.countries.forEach((country) => {
        country.cities.forEach((city) => {
          results.push({
            name: `${city.name}, ${country.name}`,
            imageUrl: city.imageUrl,
            description: city.description,
          });
        });
      });
    } else {
      // Generic search: try to match country names or city names
      data.countries.forEach((country) => {
        if (country.name.toLowerCase().includes(input)) {
          country.cities.forEach((city) => {
            results.push({
              name: `${city.name}, ${country.name}`,
              imageUrl: city.imageUrl,
              description: city.description,
            });
          });
        } else {
          country.cities.forEach((city) => {
            if (city.name.toLowerCase().includes(input)) {
              results.push({
                name: `${city.name}, ${country.name}`,
                imageUrl: city.imageUrl,
                description: city.description,
              });
            }
          });
        }
      });
    }

    displayResults(results, container);

    // Scroll to results
    if (results.length > 0) {
      document.getElementById("results").scrollIntoView({ behavior: "smooth" });
    }
  } catch (error) {
    showMessage(
      container,
      "⚠️ Could not load travel data. Make sure travel_recommendation_api.json is in the same folder.",
    );
    console.error("Fetch error:", error);
  }
}

// Render result cards
function displayResults(results, container) {
  if (results.length === 0) {
    showMessage(
      container,
      '🔍 No results found. Try searching for "beach", "temple", or "country".',
    );
    return;
  }

  container.innerHTML = results
    .map(
      (item, i) => `
    <div class="result-card" style="animation-delay: ${i * 0.08}s">
      <img src="${item.imageUrl}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/600x400?text=Image+Not+Found'" />
      <div class="result-card-body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
    </div>
  `,
    )
    .join("");
}

// Show a message in the results area
function showMessage(container, message) {
  container.innerHTML = `<div class="no-results">${message}</div>`;
}

// Clear results and input
function clearResults() {
  document.getElementById("searchInput").value = "";
  const container = document.getElementById("resultsContainer");
  if (container) container.innerHTML = "";
}

// Allow pressing Enter to search
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("searchInput");
  if (input) {
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchRecommendations();
    });
  }
});

// Handle contact form submission
function handleFormSubmit(event) {
  event.preventDefault();
  document.getElementById("formSuccess").style.display = "block";
  event.target.reset();
  setTimeout(() => {
    document.getElementById("formSuccess").style.display = "none";
  }, 5000);
}
