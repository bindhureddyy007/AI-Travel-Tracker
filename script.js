
const tripForm = document.getElementById("tripForm");

tripForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const origin = document.getElementById("origin").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const days = Number(document.getElementById("days").value);
    const budget = Number(document.getElementById("budget").value);
    const interest = document.getElementById("interest").value;

    if (!origin || !days || !budget || !interest) {
        alert("Please fill all required details.");
        return;
    }

    if (days < 1 || days > 30 || budget <= 0) {
        alert("Please enter valid days and budget.");
        return;
    }

    const dailyBudget = Math.floor(budget / days);

    const destinations = [
        {
            name: "Araku Valley",
            interest: "nature",
            description: "Enjoy green hills, waterfalls and beautiful landscapes.",
            cost: 7000
        },
        {
            name: "Ooty",
            interest: "nature",
            description: "Explore scenic hills, gardens and tea plantations.",
            cost: 9000
        },
        {
            name: "Goa",
            interest: "beach",
            description: "Enjoy beaches, coastal views and local attractions.",
            cost: 10000
        },
        {
            name: "Pondicherry",
            interest: "beach",
            description: "Explore peaceful beaches and French-style streets.",
            cost: 8500
        },
        {
            name: "Rishikesh",
            interest: "adventure",
            description: "Discover river views, outdoor activities and nature.",
            cost: 9000
        },
        {
            name: "Manali",
            interest: "adventure",
            description: "Explore mountain scenery and adventure experiences.",
            cost: 12000
        },
        {
            name: "Hampi",
            interest: "history",
            description: "Discover ancient temples and historical monuments.",
            cost: 6000
        },
        {
            name: "Mysuru",
            interest: "history",
            description: "Visit palaces, heritage sites and cultural attractions.",
            cost: 6500
        },
        {
            name: "Bengaluru",
            interest: "city",
            description: "Explore city attractions, shopping and food spots.",
            cost: 7000
        },
        {
            name: "Mumbai",
            interest: "city",
            description: "Discover famous landmarks and city experiences.",
            cost: 11000
        }
    ];

    const recommendationSection =
        document.getElementById("recommendationSection");

    const recommendationResults =
        document.getElementById("recommendationResults");

    const tripSection = document.getElementById("tripSection");
    const tripResults = document.getElementById("tripResults");

    let selectedDestination = destination;

    if (!destination) {
        const matchingPlaces = destinations.filter(place =>
            place.interest === interest &&
            place.cost <= budget
        );

        recommendationSection.hidden = false;
        recommendationResults.innerHTML = "";

        if (matchingPlaces.length === 0) {
            recommendationResults.innerHTML =
                "<p>No matching destinations found for this budget. Try increasing your budget.</p>";
            tripSection.hidden = true;
            return;
        }

        matchingPlaces.forEach(place => {
            const card = document.createElement("div");
            card.className = "recommendation-card";

            const heading = document.createElement("h3");
            heading.textContent = place.name;

            const description = document.createElement("p");
            description.textContent = place.description;

            const cost = document.createElement("p");
            cost.textContent = "Estimated budget: ₹" + place.cost;

            const chooseButton = document.createElement("button");
            chooseButton.textContent = "Choose Destination";

            chooseButton.addEventListener("click", function () {
                selectedDestination = place.name;
                document.getElementById("destination").value = place.name;

                showItinerary(
                    selectedDestination,
                    origin,
                    days,
                    dailyBudget,
                    tripSection,
                    tripResults
                );

                tripSection.scrollIntoView({ behavior: "smooth" });
            });

            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(cost);
            card.appendChild(chooseButton);

            recommendationResults.appendChild(card);
        });

        tripSection.hidden = true;
    } else {
        recommendationSection.hidden = true;

        showItinerary(
            selectedDestination,
            origin,
            days,
            dailyBudget,
            tripSection,
            tripResults
        );
    }
});

function showItinerary(
    destination,
    origin,
    days,
    dailyBudget,
    tripSection,
    tripResults
) {
    tripSection.hidden = false;
    tripResults.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = origin + " to " + destination;
    tripResults.appendChild(heading);

    const budgetInfo = document.createElement("p");
    budgetInfo.textContent =
        "Your estimated daily budget: ₹" + dailyBudget;
    tripResults.appendChild(budgetInfo);

    for (let day = 1; day <= days; day++) {
        const dayCard = document.createElement("div");
        dayCard.className = "day-card";

        const dayHeading = document.createElement("h3");
        dayHeading.textContent = "Day " + day;

        const activity = document.createElement("p");
        activity.textContent =
            day === 1
                ? "Arrival and explore nearby attractions."
                : day === days
                ? "Explore local markets and return journey."
                : "Visit popular attractions and enjoy local experiences.";

        dayCard.appendChild(dayHeading);
        dayCard.appendChild(activity);
        tripResults.appendChild(dayCard);
    }
}
