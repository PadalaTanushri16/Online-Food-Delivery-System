
const loadBtn = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");

async function loadRestaurants() {
    try {
        restaurantList.innerHTML = "<p>Loading restaurants...</p>";

        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Unable to fetch restaurant data");
        }

        const restaurants = await response.json();

        restaurantList.innerHTML = "";

        restaurants.forEach(restaurant => {
            const card = document.createElement("div");

            card.className = "restaurant-card";

            card.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p><strong>Food Category:</strong> ${restaurant.category}</p>
                <p><strong>Location:</strong> ${restaurant.location}</p>
            `;

            restaurantList.appendChild(card);
        });

    } catch (error) {
        restaurantList.innerHTML =
            "<p>Failed to load restaurant details. Please try again.</p>";

        console.error("Error:", error);
    }
}

loadBtn.addEventListener("click", loadRestaurants);
