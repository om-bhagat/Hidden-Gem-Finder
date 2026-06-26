const spots = [
  {
    id: 1,
    name: "Whispering Pine Trail",
    city: "Albany",
    state: "New York",
    category: "nature",
    description: "A peaceful wooded trail with tall pine trees and quiet walking paths.",
    location: "Albany, NY",
    tip: "Best visited early morning for quiet time and fresh air.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b"
  },
  {
    id: 2,
    name: "Riverfront Mural Walk",
    city: "Schenectady",
    state: "New York",
    category: "art",
    description: "A colorful walking area with local murals, small shops, and photo spots.",
    location: "Schenectady, NY",
    tip: "Good place for photography and short evening walks.",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262"
  },
  {
    id: 3,
    name: "Hidden Garden Bench",
    city: "Guilderland",
    state: "New York",
    category: "quiet",
    description: "A small garden area with benches, flowers, and a calm place to read.",
    location: "Guilderland, NY",
    tip: "Great place to bring a book or journal.",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
  },
  {
    id: 4,
    name: "Sunset Cliffs Quiet Path",
    city: "San Diego",
    state: "California",
    category: "view",
    description: "A scenic coastal walking area with ocean views and peaceful sunset spots.",
    location: "San Diego, CA",
    tip: "Go before sunset to find parking and a good viewpoint.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    id: 5,
    name: "Arts District Alley Murals",
    city: "Los Angeles",
    state: "California",
    category: "art",
    description: "A collection of colorful street murals tucked into alleys and side streets.",
    location: "Los Angeles, CA",
    tip: "Best for photos in the morning when the streets are quieter.",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262"
  },
  {
    id: 6,
    name: "Golden Gate Picnic Overlook",
    city: "San Francisco",
    state: "California",
    category: "view",
    description: "A quiet overlook area with views of the bridge, bay, and surrounding hills.",
    location: "San Francisco, CA",
    tip: "Bring layers. The weather can change quickly.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
  },
  {
    id: 7,
    name: "Barton Creek Greenbelt",
    city: "Austin",
    state: "Texas",
    category: "nature",
    description: "A natural escape with trails, limestone cliffs, and creekside areas.",
    location: "Austin, TX",
    tip: "Wear good shoes and check water levels before going.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    id: 8,
    name: "Bishop Arts Corner Cafe",
    city: "Dallas",
    state: "Texas",
    category: "food",
    description: "A cozy neighborhood area with small cafes, dessert shops, and local stores.",
    location: "Dallas, TX",
    tip: "Good for a relaxed evening walk after dinner.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb"
  },
  {
    id: 9,
    name: "Buffalo Bayou Hidden Trail",
    city: "Houston",
    state: "Texas",
    category: "nature",
    description: "A peaceful trail near water with skyline views and green open spaces.",
    location: "Houston, TX",
    tip: "Go in the morning or evening to avoid heat.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
  },
  {
    id: 10,
    name: "Wynwood Side Street Murals",
    city: "Miami",
    state: "Florida",
    category: "art",
    description: "Colorful street art outside the busiest tourist blocks.",
    location: "Miami, FL",
    tip: "Explore side streets for less crowded murals.",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262"
  },
  {
    id: 11,
    name: "Quiet Mangrove Boardwalk",
    city: "Naples",
    state: "Florida",
    category: "nature",
    description: "A calm boardwalk through mangroves with birds, shade, and water views.",
    location: "Naples, FL",
    tip: "Bring bug spray and water.",
    image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c"
  },
  {
    id: 12,
    name: "Hidden Beach Morning Spot",
    city: "Sarasota",
    state: "Florida",
    category: "beach",
    description: "A calm beach area that is best before the main crowds arrive.",
    location: "Sarasota, FL",
    tip: "Arrive early for a peaceful walk.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    id: 13,
    name: "Historic Brick Alley Walk",
    city: "Boston",
    state: "Massachusetts",
    category: "history",
    description: "A quiet historic walking route with old brick buildings and narrow streets.",
    location: "Boston, MA",
    tip: "Great for people who enjoy history and architecture.",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad"
  },
  {
    id: 14,
    name: "Lakefront Sunrise Path",
    city: "Chicago",
    state: "Illinois",
    category: "view",
    description: "A scenic lakefront path with skyline views and quiet morning energy.",
    location: "Chicago, IL",
    tip: "Best around sunrise before bike traffic increases.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156"
  },
  {
    id: 15,
    name: "Capitol Hill Bookstore Corner",
    city: "Seattle",
    state: "Washington",
    category: "quiet",
    description: "A calm neighborhood area with bookstores, small cafes, and relaxed streets.",
    location: "Seattle, WA",
    tip: "Good rainy-day hidden gem.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
  },
  {
    id: 16,
    name: "Schuylkill River Quiet Walk",
    city: "Philadelphia",
    state: "Pennsylvania",
    category: "nature",
    description: "A relaxing river walk with skyline views and peaceful benches.",
    location: "Philadelphia, PA",
    tip: "Good for walking, biking, or taking a short break from the city.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
  },
  {
    id: 17,
    name: "Point State Park Fountain View",
    city: "Pittsburgh",
    state: "Pennsylvania",
    category: "view",
    description: "A scenic city viewpoint where three rivers meet.",
    location: "Pittsburgh, PA",
    tip: "Visit near sunset for city and river views.",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742"
  },
  {
    id: 18,
    name: "Old Town Quiet Courtyard",
    city: "Alexandria",
    state: "Virginia",
    category: "history",
    description: "A quiet historic area with brick sidewalks, old buildings, and small shops.",
    location: "Alexandria, VA",
    tip: "Walk slowly through side streets to find quieter corners.",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad"
  },
  {
    id: 19,
    name: "Hudson River Sunset View",
    city: "Albany",
    state: "New York",
    category: "view",
    description: "A peaceful riverside viewpoint with open sky and sunset views.",
    location: "Albany, NY",
    tip: "Best near sunset on a clear day.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
  }
];

// These are official U.S. FIPS state codes used by the us-atlas map data.
// The numbers are not sequential because some FIPS codes are reserved or unused.
const stateIdToName = {
  "01": "Alabama",
  "02": "Alaska",
  "04": "Arizona",
  "05": "Arkansas",
  "06": "California",
  "08": "Colorado",
  "09": "Connecticut",
  "10": "Delaware",
  "11": "District of Columbia",
  "12": "Florida",
  "13": "Georgia",
  "15": "Hawaii",
  "16": "Idaho",
  "17": "Illinois",
  "18": "Indiana",
  "19": "Iowa",
  "20": "Kansas",
  "21": "Kentucky",
  "22": "Louisiana",
  "23": "Maine",
  "24": "Maryland",
  "25": "Massachusetts",
  "26": "Michigan",
  "27": "Minnesota",
  "28": "Mississippi",
  "29": "Missouri",
  "30": "Montana",
  "31": "Nebraska",
  "32": "Nevada",
  "33": "New Hampshire",
  "34": "New Jersey",
  "35": "New Mexico",
  "36": "New York",
  "37": "North Carolina",
  "38": "North Dakota",
  "39": "Ohio",
  "40": "Oklahoma",
  "41": "Oregon",
  "42": "Pennsylvania",
  "44": "Rhode Island",
  "45": "South Carolina",
  "46": "South Dakota",
  "47": "Tennessee",
  "48": "Texas",
  "49": "Utah",
  "50": "Vermont",
  "51": "Virginia",
  "53": "Washington",
  "54": "West Virginia",
  "55": "Wisconsin",
  "56": "Wyoming"
};

    const stateCenters = {
  "Alabama": { lat: 32.806671, lon: -86.791130 },
  "Alaska": { lat: 61.370716, lon: -152.404419 },
  "Arizona": { lat: 33.729759, lon: -111.431221 },
  "Arkansas": { lat: 34.969704, lon: -92.373123 },
  "California": { lat: 36.116203, lon: -119.681564 },
  "Colorado": { lat: 39.059811, lon: -105.311104 },
  "Connecticut": { lat: 41.597782, lon: -72.755371 },
  "Delaware": { lat: 39.318523, lon: -75.507141 },
  "District of Columbia": { lat: 38.9072, lon: -77.0369 },
  "Florida": { lat: 27.766279, lon: -81.686783 },
  "Georgia": { lat: 33.040619, lon: -83.643074 },
  "Hawaii": { lat: 21.094318, lon: -157.498337 },
  "Idaho": { lat: 44.240459, lon: -114.478828 },
  "Illinois": { lat: 40.349457, lon: -88.986137 },
  "Indiana": { lat: 39.849426, lon: -86.258278 },
  "Iowa": { lat: 42.011539, lon: -93.210526 },
  "Kansas": { lat: 38.526600, lon: -96.726486 },
  "Kentucky": { lat: 37.668140, lon: -84.670067 },
  "Louisiana": { lat: 31.169546, lon: -91.867805 },
  "Maine": { lat: 44.693947, lon: -69.381927 },
  "Maryland": { lat: 39.063946, lon: -76.802101 },
  "Massachusetts": { lat: 42.230171, lon: -71.530106 },
  "Michigan": { lat: 43.326618, lon: -84.536095 },
  "Minnesota": { lat: 45.694454, lon: -93.900192 },
  "Mississippi": { lat: 32.741646, lon: -89.678696 },
  "Missouri": { lat: 38.456085, lon: -92.288368 },
  "Montana": { lat: 46.921925, lon: -110.454353 },
  "Nebraska": { lat: 41.125370, lon: -98.268082 },
  "Nevada": { lat: 38.313515, lon: -117.055374 },
  "New Hampshire": { lat: 43.452492, lon: -71.563896 },
  "New Jersey": { lat: 40.298904, lon: -74.521011 },
  "New Mexico": { lat: 34.840515, lon: -106.248482 },
  "New York": { lat: 42.165726, lon: -74.948051 },
  "North Carolina": { lat: 35.630066, lon: -79.806419 },
  "North Dakota": { lat: 47.528912, lon: -99.784012 },
  "Ohio": { lat: 40.388783, lon: -82.764915 },
  "Oklahoma": { lat: 35.565342, lon: -96.928917 },
  "Oregon": { lat: 44.572021, lon: -122.070938 },
  "Pennsylvania": { lat: 40.590752, lon: -77.209755 },
  "Rhode Island": { lat: 41.680893, lon: -71.511780 },
  "South Carolina": { lat: 33.856892, lon: -80.945007 },
  "South Dakota": { lat: 44.299782, lon: -99.438828 },
  "Tennessee": { lat: 35.747845, lon: -86.692345 },
  "Texas": { lat: 31.054487, lon: -97.563461 },
  "Utah": { lat: 40.150032, lon: -111.862434 },
  "Vermont": { lat: 44.045876, lon: -72.710686 },
  "Virginia": { lat: 37.769337, lon: -78.169968 },
  "Washington": { lat: 47.400902, lon: -121.490494 },
  "West Virginia": { lat: 38.491226, lon: -80.954453 },
  "Wisconsin": { lat: 44.268543, lon: -89.616508 },
  "Wyoming": { lat: 42.755966, lon: -107.302490 }
};

const geoapifyCategories = {
  all: "tourism.sights,leisure.park,catering.cafe,catering.restaurant,entertainment.museum",
  nature: "leisure.park,natural.forest,natural.water",
  food: "catering.cafe,catering.restaurant",
  art: "entertainment.museum,tourism.attraction",
  quiet: "leisure.park,tourism.sights",
  view: "tourism.sights,natural.mountain,natural.water",
  history: "heritage,tourism.sights,entertainment.museum",
  beach: "beach"
};

const spotsContainer = document.getElementById("spotsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const searchBtn = document.getElementById("searchBtn");
const showFavoritesBtn = document.getElementById("showFavoritesBtn");
const resultCount = document.getElementById("resultCount");
const resultsTitle = document.getElementById("resultsTitle");

const selectedStateText = document.getElementById("selectedStateText");
const clearStateBtn = document.getElementById("clearStateBtn");

const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalLocation = document.getElementById("modalLocation");
const modalTip = document.getElementById("modalTip");
const modalLearnMore = document.getElementById("modalLearnMore");
let selectedState = "all";
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let showingFavorites = false;
let currentDisplayedSpots = [];

function displaySpots(spotsToDisplay) {
  currentDisplayedSpots = spotsToDisplay;
  spotsContainer.innerHTML = "";

  resultCount.textContent = `${spotsToDisplay.length} spot(s) found`;

  if (spotsToDisplay.length === 0) {
    spotsContainer.innerHTML = `
      <p class="no-results">
        No hidden gems found. Try another state, city, keyword, or category.
      </p>
    `;
    return;
  }

  spotsToDisplay.forEach((spot) => {
    const isFavorite = favorites.includes(String(spot.id));
    const learnMoreUrl = buildLearnMoreUrl(spot);

    const card = document.createElement("article");
    card.className = "spot-card";

    card.innerHTML = `
      <div class="spot-image" style="background-image: url('${spot.image}')"></div>

      <div class="spot-content">
        <span class="category">${formatCategory(spot.category)}</span>

        <h3>${spot.name}</h3>

        <p>${spot.description}</p>

        <p><strong>City:</strong> ${spot.city}</p>
        <p><strong>State:</strong> ${spot.state}</p>
        <p><strong>Location:</strong> ${spot.location}</p>

        <div class="spot-actions">
          <button class="details-btn" data-id="${spot.id}">
            Details
          </button>

          <button class="favorite-btn" data-id="${spot.id}">
            ${isFavorite ? "Saved" : "Save"}
          </button>
        </div>

        <a class="learn-more-btn" href="${learnMoreUrl}" target="_blank">
          Learn More
        </a>
      </div>
    `;

    const detailsBtn = card.querySelector(".details-btn");
    const favoriteBtn = card.querySelector(".favorite-btn");

    detailsBtn.addEventListener("click", function () {
      showDetails(this.dataset.id);
    });

    favoriteBtn.addEventListener("click", function () {
      toggleFavorite(this.dataset.id);
    });

    spotsContainer.appendChild(card);
  });
}

async function fetchPlacesFromGeoapify(stateName) {
  const center = stateCenters[stateName];

  if (!center) {
    resultCount.textContent = "0 spot(s) found";
    spotsContainer.innerHTML = `
      <p class="no-results">
        Could not find coordinates for ${stateName}.
      </p>
    `;
    return;
  }

  showingFavorites = false;

  const selectedCategory = categoryFilter.value;
  const categories =
    geoapifyCategories[selectedCategory] || geoapifyCategories.all;

  resultsTitle.textContent = `Hidden Gems in ${stateName}`;
  resultCount.textContent = "Loading real places...";
  spotsContainer.innerHTML = "";

  const radiusInMeters = 50000;
  const limit = 20;

  const url =
    `https://api.geoapify.com/v2/places` +
    `?categories=${encodeURIComponent(categories)}` +
    `&filter=circle:${center.lon},${center.lat},${radiusInMeters}` +
    `&bias=proximity:${center.lon},${center.lat}` +
    `&limit=${limit}` +
    `&apiKey=${GEOAPIFY_API_KEY}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Geoapify request failed with status ${response.status}`);
    }

    const data = await response.json();

    const apiSpots = data.features.map((feature, index) => {
      const props = feature.properties;
      const coordinates = feature.geometry.coordinates;

      return {
        id: `api-${stateName}-${index}`,
        name: props.name || "Unnamed Local Spot",
        city: props.city || props.county || "Unknown city",
        state: stateName,
        category: selectedCategory === "all" ? "view" : selectedCategory,
        description: buildPlaceDescription(props),
        location: buildPlaceLocation(props, stateName),
        tip: "Check hours, parking, and reviews before visiting.",
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
        lat: coordinates[1],
        lon: coordinates[0]
      };
    });

    displaySpots(apiSpots);
  } catch (error) {
    console.error("Geoapify API error:", error);

    resultCount.textContent = "0 spot(s) found";
    spotsContainer.innerHTML = `
      <p class="noresults">
        Could not load real places from Geoapify. Check your API key,
        internet connection, and browser console.
      </p>
    `;
  }
}

const GEOAPIFY_API_KEY = "b3f964de5788449fa993258e806ac71c";

function buildPlaceDescription(props) {
  if (props.categories && props.categories.length > 0) {
    return `A local place listed under ${props.categories.slice(0, 2).join(", ")}.`;
  }

  return "A local hidden gem worth exploring.";
}

function buildLearnMoreUrl(spot) {
    const searchQuery = `${spot.name} ${spot.city} ${spot.state}`;
    return `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
}

function buildPlaceLocation(props, stateName) {
  if (props.formatted) {
    return props.formatted;
  }

  if (props.address_line2) {
    return props.address_line2;
  }

  if (props.city) {
    return `${props.city}, ${stateName}`;
  }

  return stateName;
}

function searchSpots() {
  showingFavorites = false;
  resultsTitle.textContent = "Hidden Gems Across the United States";

  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filteredSpots = spots.filter((spot) => {
    const matchesSearch =
      spot.name.toLowerCase().includes(searchText) ||
      spot.city.toLowerCase().includes(searchText) ||
      spot.state.toLowerCase().includes(searchText) ||
      spot.description.toLowerCase().includes(searchText) ||
      spot.location.toLowerCase().includes(searchText);

    const matchesState =
      selectedState === "all" || spot.state === selectedState;

    const matchesCategory =
      selectedCategory === "all" || spot.category === selectedCategory;

    return matchesSearch && matchesState && matchesCategory;
  });

  displaySpots(filteredSpots);
}

function toggleFavorite(spotId) {
  const id = String(spotId);

  if (favorites.includes(id)) {
    favorites = favorites.filter((favoriteId) => favoriteId !== id);
  } else {
    favorites.push(id);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));

  if (showingFavorites) {
    showFavorites();
  } else if (selectedState !== "all") {
    fetchPlacesFromGeoapify(selectedState);
  } else {
    searchSpots();
  }
}

function showFavorites() {
  showingFavorites = true;
  resultsTitle.textContent = "Your Favorite Hidden Gems";

  const allKnownSpots = [...spots, ...currentDisplayedSpots];

  const uniqueSpots = allKnownSpots.filter((spot, index, array) => {
    return array.findIndex((item) => String(item.id) === String(spot.id)) === index;
  });

  const favoriteSpots = uniqueSpots.filter((spot) =>
    favorites.includes(String(spot.id))
  );

  displaySpots(favoriteSpots);
}

function showDetails(spotId) {
  const spot = currentDisplayedSpots.find(
    (item) => String(item.id) === String(spotId)
  );

  if (!spot) {
    return;
  }

  modalTitle.textContent = spot.name;
  modalCategory.textContent = `Category: ${formatCategory(spot.category)}`;
  modalDescription.textContent = spot.description;
  modalLocation.textContent = `Location: ${spot.location}`;
  modalTip.textContent = `Local Tip: ${spot.tip}`;
  modalLearnMore.href = buildLearnMoreUrl(spot);

  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

function formatCategory(category) {
  const categoryNames = {
    nature: "Nature",
    food: "Food",
    art: "Art",
    quiet: "Quiet Spot",
    view: "Viewpoint",
    history: "History",
    beach: "Beach"
  };

  return categoryNames[category] || category;
}

function drawUnitedStatesMap() {
  const width = 975;
  const height = 610;

  const usMap = document.getElementById("usMap");
  usMap.innerHTML = "";

  const tooltip = d3
    .select("body")
    .append("div")
    .attr("class", "map-tooltip");

  const svg = d3
    .select("#usMap")
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("width", "100%")
    .attr("height", "610")
    .attr("role", "img")
    .attr("aria-label", "Interactive map of the United States");

  const projection = d3
    .geoAlbersUsa()
    .scale(1300)
    .translate([width / 2, height / 2]);

  const path = d3.geoPath().projection(projection);

  d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json")
    .then((us) => {
      const states = topojson.feature(us, us.objects.states).features;

      svg
        .append("g")
        .selectAll("path")
        .data(states)
        .enter()
        .append("path")
        .attr("class", "state")
        .attr("d", path)
        .attr("data-state", (d) => {
          const id = d.id.toString().padStart(2, "0");
          return stateIdToName[id] || "Unknown";
        })
        .on("mouseover", function (event, d) {
          const id = d.id.toString().padStart(2, "0");
          const stateName = stateIdToName[id] || "Unknown";

          d3.select(this)
            .raise()
            .classed("hovered", true)
            .transition()
            .duration(150)
            .attr("transform", getStateScaleTransform(d, path, 1.08));

          tooltip
            .style("opacity", 1)
            .text(stateName);
        })
        .on("mousemove", function (event) {
          tooltip
            .style("left", `${event.pageX + 12}px`)
            .style("top", `${event.pageY - 28}px`);
        })
        .on("mouseout", function () {
          const stateName = d3.select(this).attr("data-state");

          d3.select(this).classed("hovered", false);

          if (stateName !== selectedState) {
            d3.select(this)
              .transition()
              .duration(150)
              .attr("transform", null);
          }

          tooltip.style("opacity", 0);
        })
        .on("click", function (event, d) {
          const id = d.id.toString().padStart(2, "0");
          const stateName = stateIdToName[id] || "Unknown";

          selectedState = stateName;
          selectedStateText.textContent = stateName;

          d3.selectAll(".state")
            .classed("selected", false)
            .attr("transform", null);

          d3.select(this)
            .classed("selected", true)
            .raise()
            .attr("transform", getStateScaleTransform(d, path, 1.08));

          fetchPlacesFromGeoapify(stateName);
        });
    })
    .catch((error) => {
      console.error("Map could not be loaded:", error);

      usMap.innerHTML = `
        <p class="no-results">
          Map could not be loaded. Make sure you are using Live Server
          and that your internet connection allows CDN links.
        </p>
      `;
    });
}

function getStateScaleTransform(stateFeature, path, scaleAmount) {
  const bounds = path.bounds(stateFeature);

  if (!bounds || !bounds[0] || !bounds[1]) {
    return null;
  }

  const centerX = (bounds[0][0] + bounds[1][0]) / 2;
  const centerY = (bounds[0][1] + bounds[1][1]) / 2;

  return `
    translate(${centerX}, ${centerY})
    scale(${scaleAmount})
    translate(${-centerX}, ${-centerY})
  `;
}

searchBtn.addEventListener("click", searchSpots);
showFavoritesBtn.addEventListener("click", showFavorites);
closeModalBtn.addEventListener("click", closeModal);

if (clearStateBtn) {
  clearStateBtn.addEventListener("click", function () {
    selectedState = "all";
    selectedStateText.textContent = "All States";

    d3.selectAll(".state")
      .classed("selected", false)
      .attr("transform", null);

    searchSpots();
  });
}

searchInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    searchSpots();
  }
});

categoryFilter.addEventListener("change", function () {
    if (selectedState!== "all") {
        fetchPlacesFromGeoapify(selectedState);
    } else {
        searchSpots();
    }
});

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    closeModal();
  }
});


drawUnitedStatesMap();
displaySpots(spots);