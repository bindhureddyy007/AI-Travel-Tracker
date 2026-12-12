
const tripForm = document.getElementById("tripForm");

const destinations = [
    {
        name: "Araku Valley",
        interest: "nature",
        description: "Enjoy green hills, waterfalls and beautiful landscapes.",
        cost: 7000,
        places: [
            "Borra Caves",
            "Katiki Waterfalls",
            "Araku Coffee Museum",
            "Padmapuram Gardens"
        ]
    },
    {
        name: "Ooty",
        interest: "nature",
        description: "Explore scenic hills, gardens and tea plantations.",
        cost: 9000,
        places: [
            "Botanical Garden",
            "Ooty Lake",
            "Doddabetta Peak",
            "Tea Factory"
        ]
    },
    {
        name: "Goa",
        interest: "beach",
        description: "Enjoy beaches, coastal views and local attractions.",
        cost: 10000,
        places: [
            "Baga Beach",
            "Fort Aguada",
            "Anjuna Beach",
            "Dona Paula Viewpoint"
        ]
    },
    {
        name: "Pondicherry",
        interest: "beach",
        description: "Explore peaceful beaches and French-style streets.",
        cost: 8500,
        places: [
            "Promenade Beach",
            "Paradise Beach",
            "White Town",
            "Auroville"
        ]
    },
    {
        name: "Rishikesh",
        interest: "adventure",
        description: "Discover river views, outdoor activities and nature.",
        cost: 9000,
        places: [
            "Lakshman Jhula area",
            "Triveni Ghat",
            "Ram Jhula area",
            "Neer Garh Waterfall"
        ]
    },
    {
        name: "Manali",
        interest: "adventure",
        description: "Explore mountain scenery and adventure experiences.",
        cost: 12000,
        places: [
            "Solang Valley",
            "Hadimba Temple",
            "Old Manali",
            "Vashisht Hot Springs"
        ]
    },
    {
        name: "Hampi",
        interest: "history",
        description: "Discover ancient temples and historical monuments.",
        cost: 6000,
        places: [
            "Virupaksha Temple",
            "Stone Chariot",
            "Vittala Temple",
            "Lotus Mahal"
        ]
    },
    {
        name: "Mysuru",
        interest: "history",
        description: "Visit palaces, heritage sites and cultural attractions.",
        cost: 6500,
        places: [
            "Mysore Palace",
            "Chamundi Hills",
            "Brindavan Gardens",
            "St. Philomena's Church"
        ]
    },
    {
        name: "Bengaluru",
        interest: "city",
        description: "Explore city attractions, shopping and food spots.",
        cost: 7000,
        places: [
            "Lalbagh Botanical Garden",
            "Cubbon Park",
            "Bangalore Palace",
            "Vidhana Soudha"
        ]
    },
    {
        name: "Mumbai",
        interest: "city",
        description: "Discover famous landmarks and city experiences.",
        cost: 11000,
        places: [
            "Gateway of India",
            "Marine Drive",
            "Elephanta Caves",
            "Juhu Beach"
        ]
    }
];

tripForm.addEventListener("submit", async function (event) {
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

    const recommendationSection =
        document.getElementById("recommendationSection");

    const recommendationResults =
        document.getElementById("recommendationResults");

    const tripSection = document.getElementById("tripSection");
    const tripResults = document.getElementById("tripResults");

    if (!destination) {
        const matchingPlaces = destinations.filter(place =>
            place.interest === interest &&
            place.cost <= budget
        );

        recommendationSection.hidden = false;
        recommendationResults.innerHTML = "";
        tripSection.hidden = true;

        if (matchingPlaces.length === 0) {
            recommendationResults.innerHTML =
                "<p>No matching destinations found. Try increasing your budget.</p>";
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
                document.getElementById("destination").value = place.name;

                showItinerary(
                    place,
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

    } else {
        recommendationSection.hidden = true;
    tripSection.hidden = false;

tripResults.innerHTML =
    "<p>Finding real places near " + destination + "...</p>";

const livePlaces = await fetchDestinationPlaces(destination, interest);

if (livePlaces.length === 0) {
    tripResults.innerHTML =
        "<p>No matching places found. Try another destination or interest.</p>";
    return;
}

const customPlace = {
    name: destination,
    places: livePlaces
};

showItinerary(
    customPlace,
    origin,
    days,
    dailyBudget,
    tripSection,
    tripResults
);
    }
});

function showItinerary(
    place,
    origin,
    days,
    dailyBudget,
    tripSection,
    tripResults
) {
    tripSection.hidden = false;
    tripResults.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = origin + " to " + place.name;
    tripResults.appendChild(heading);

    const budgetInfo = document.createElement("p");
    budgetInfo.textContent =
        "Estimated daily budget: ₹" + dailyBudget;

    tripResults.appendChild(budgetInfo);

    const totalBudget = document.createElement("p");
    totalBudget.textContent =
        "Your total trip budget: ₹" + (dailyBudget * days);

    tripResults.appendChild(totalBudget);

   


const selectionHeading = document.createElement("h3");
selectionHeading.textContent = "Choose Places for Each Day";
tripResults.appendChild(selectionHeading);

const selectionList = document.createElement("div");
const placeAssignments = [];

place.places.forEach((placeInfo, index) => {
    // Demo destinations use strings; live Geoapify results use objects.
    // Normalize both formats so the itinerary displays place names correctly.
    const normalizedPlace = typeof placeInfo === "string"
        ? { name: placeInfo, address: "Address unavailable", category: "General" }
        : placeInfo;

    const card = document.createElement("div");
    card.className = "recommendation-card";

    const name = document.createElement("h4");
    name.textContent = normalizedPlace.name;

    const daySelect = document.createElement("select");

    for (let day = 1; day <= days; day++) {
        const option = document.createElement("option");
        option.value = day;
        option.textContent = "Day " + day;
        daySelect.appendChild(option);
    }

    daySelect.value = Math.min(
        Math.floor(index / 3) + 1,
        days
    );

    card.appendChild(name);
    card.appendChild(daySelect);
    selectionList.appendChild(card);

    placeAssignments.push({
        place: normalizedPlace,
        selector: daySelect
    });
});

tripResults.appendChild(selectionList);

const generateButton = document.createElement("button");
generateButton.textContent = "Generate My Itinerary";

const itineraryOutput = document.createElement("div");
tripResults.appendChild(generateButton);
tripResults.appendChild(itineraryOutput);

// GEMINI AI TRAVEL ASSISTANT
const aiSection = document.createElement("section");
aiSection.className = "ai-section";

const aiHeading = document.createElement("h3");
aiHeading.textContent = "AI Travel Assistant";

const aiDescription = document.createElement("p");
aiDescription.textContent = "Get a trip summary, practical travel tips and a suggested budget split based on your trip details.";

const aiButton = document.createElement("button");
aiButton.type = "button";
aiButton.className = "ai-button";
aiButton.textContent = "Generate AI Travel Advice";

const aiOutput = document.createElement("div");
aiOutput.className = "ai-output";
aiOutput.setAttribute("aria-live", "polite");

aiSection.appendChild(aiHeading);
aiSection.appendChild(aiDescription);
aiSection.appendChild(aiButton);
aiSection.appendChild(aiOutput);
tripResults.appendChild(aiSection);

aiButton.addEventListener("click", async function () {
    aiButton.disabled = true;
    aiButton.textContent = "Generating AI advice...";
    aiOutput.textContent = "Gemini is preparing your travel advice. Please wait...";

    // The predefined demo destinations contain place names as strings,
    // while Geoapify returns place objects. Convert both to one safe format.
    const aiPlaces = (place.places || []).slice(0, 15).map(item => {
        if (typeof item === "string") {
            return { name: item, address: "", category: "" };
        }
        return {
            name: String(item.name || ""),
            address: String(item.address || ""),
            category: String(item.category || "")
        };
    });

    try {
        const response = await fetch("https://ai-travel-tracker.onrender.com/api/ai-summary", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                destination: place.name,
                days: days,
                budget: dailyBudget * days,
                interest: document.getElementById("interest").value,
                places: aiPlaces
            })
        });

    const responseText = await response.text();

let data;

try {
    data = JSON.parse(responseText);
} catch {
    throw new Error(
        "Server returned an empty or invalid response. Please check Render logs."
    );
}

if (!response.ok) {
    throw new Error(data.error || "Unable to generate AI advice.");
}

        
const summary = data.summary || "No AI advice was returned.";

aiOutput.textContent = summary;
aiOutput.classList.add("ai-output-ready");

// Create Google Maps links for places in the AI itinerary
const matchedPlaces = aiPlaces.filter(place =>
    place.name &&
    summary.toLowerCase().includes(place.name.toLowerCase())
);

if (matchedPlaces.length > 0) {
    const mapsContainer = document.createElement("div");
    mapsContainer.className = "ai-maps-links";

    const mapsHeading = document.createElement("h3");
    mapsHeading.textContent = "Explore Places on Google Maps";
    mapsContainer.appendChild(mapsHeading);

    matchedPlaces.forEach(place => {
        const mapLink = document.createElement("a");

        mapLink.href =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(place.name + " " + (place.address || ""));

        mapLink.textContent =
            "📍 " + place.name + " - View on Google Maps";

        mapLink.target = "_blank";
        mapLink.rel = "noopener noreferrer";

        mapsContainer.appendChild(mapLink);
    });

    aiOutput.appendChild(mapsContainer);
}

    } catch (error) {
        aiOutput.textContent = error.message || "AI service unavailable. Please try again.";
        aiOutput.classList.remove("ai-output-ready");
    } finally {
        aiButton.disabled = false;
        aiButton.textContent = "Generate AI Travel Advice";
    }
});

generateButton.addEventListener("click", function () {
    itineraryOutput.innerHTML = "";
    const placesPerDay = 3;
const totalMainPlaces = days * placesPerDay;

const overflowPlaces = [];

    for (let day = 1; day <= days; day++) {
        const dayCard = document.createElement("div");
        dayCard.className = "day-card";

        const heading = document.createElement("h3");
        heading.textContent = "Day " + day;
        dayCard.appendChild(heading);

      const allSelectedPlaces = placeAssignments.filter(
    item => Number(item.selector.value) === day
);

const selectedPlaces = allSelectedPlaces.slice(0, 3);

overflowPlaces.push(
    ...allSelectedPlaces.slice(3).map(item => item.place)
);

        if (selectedPlaces.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No places selected for this day.";
            dayCard.appendChild(message);
        }

        selectedPlaces.forEach(item => {
            const info = item.place;

            const name = document.createElement("h4");
            const timeSlots = ["Morning", "Afternoon", "Evening"];

const visitTime = document.createElement("p");
visitTime.textContent =
    "Suggested Time: " + timeSlots[selectedPlaces.indexOf(item) % 3];
            name.textContent = info.name;

            const address = document.createElement("p");
            address.textContent = "Address: " + info.address;

            const category = document.createElement("p");
            category.textContent =
                "Category: " + (info.category || "General");

            const mapLink = document.createElement("a");
            mapLink.href =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(info.name + " " + info.address);

            mapLink.textContent = "View on Google Maps";
            mapLink.target = "_blank";
            mapLink.rel = "noopener noreferrer";

            dayCard.appendChild(name);
            dayCard.appendChild(visitTime);
            dayCard.appendChild(address);
            dayCard.appendChild(category);
            dayCard.appendChild(mapLink);
        });

        itineraryOutput.appendChild(dayCard);
    }
    if (overflowPlaces.length > 0) {
    const otherHeading = document.createElement("h3");
    otherHeading.textContent = "Other Recommended Places";
    itineraryOutput.appendChild(otherHeading);

    overflowPlaces.forEach(placeInfo => {
        const card = document.createElement("div");
        card.className = "recommendation-card";

        const name = document.createElement("h4");
        name.textContent = placeInfo.name;

        const address = document.createElement("p");
        address.textContent = "Address: " + placeInfo.address;

        const mapLink = document.createElement("a");
        mapLink.href =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(placeInfo.name + " " + placeInfo.address);
        mapLink.textContent = "View on Google Maps";
        mapLink.target = "_blank";

        card.appendChild(name);
        card.appendChild(address);
        card.appendChild(mapLink);

        itineraryOutput.appendChild(card);
    });
}
});


    // Google Maps Integration
    const mapSection = document.getElementById("mapSection");
    const destinationMap = document.getElementById("destinationMap");
    const directionsLink = document.getElementById("directionsLink");

    const destinationName = place.name;
    const originName = origin;

    destinationMap.src =
        "https://maps.google.com/maps?q=" +
        encodeURIComponent(destinationName) +
        "&output=embed";

    directionsLink.href =
        "https://www.google.com/maps/dir/" +
        encodeURIComponent(originName) +
        "/" +
        encodeURIComponent(destinationName);

    mapSection.hidden = false;
    
    // Save Trip Feature
    const saveButton = document.createElement("button");
    saveButton.textContent = "Save My Trip";

    saveButton.addEventListener("click", function () {
        const savedTrips = JSON.parse(
            localStorage.getItem("savedTrips") || "[]"
        );

        const newTrip = {
            origin: origin,
            destination: place.name,
            days: days,
            dailyBudget: dailyBudget,
            totalBudget: dailyBudget * days
        };

        savedTrips.push(newTrip);

        localStorage.setItem(
            "savedTrips",
            JSON.stringify(savedTrips)
        );
       displaySavedTrips();
        alert("Your trip has been saved successfully!");
    });

    tripResults.appendChild(saveButton);
 
// Display Saved Trips
function displaySavedTrips() {
    const savedTripsList = document.getElementById("savedTripsList");

    const savedTrips = JSON.parse(
        localStorage.getItem("savedTrips") || "[]"
    );

    savedTripsList.innerHTML = "";

    if (savedTrips.length === 0) {
        savedTripsList.textContent = "No saved trips yet.";
        return;
    }

    savedTrips.forEach((trip, index) => {
        const card = document.createElement("div");
        card.className = "recommendation-card";

        const heading = document.createElement("h3");
        heading.textContent = trip.origin + " to " + trip.destination;

        const details = document.createElement("p");
        details.textContent =
            "Days: " + trip.days +
            " | Total Budget: ₹" + trip.totalBudget;
        
        const editButton = document.createElement("button");
        editButton.textContent = "Edit Trip";

        editButton.addEventListener("click", function () {
            const newOrigin = prompt(
                "Enter starting location:",
                trip.origin
            );

            if (newOrigin === null || !newOrigin.trim()) return;

            const newDestination = prompt(
                "Enter destination:",
                trip.destination
            );

            if (newDestination === null || !newDestination.trim()) return;

            const newDays = Number(prompt(
                "Enter number of days:",
                trip.days
            ));

            if (!Number.isInteger(newDays) || newDays < 1 || newDays > 30) {
                alert("Please enter valid days (1–30).");
                return;
            }

            const newBudget = Number(prompt(
                "Enter total budget:",
                trip.totalBudget
            ));

            if (!Number.isFinite(newBudget) || newBudget <= 0) {
                alert("Please enter a valid budget.");
                return;
            }

            const updatedTrips = JSON.parse(
                localStorage.getItem("savedTrips") || "[]"
            );

            updatedTrips[index] = {
                origin: newOrigin.trim(),
                destination: newDestination.trim(),
                days: newDays,
                dailyBudget: Math.floor(newBudget / newDays),
                totalBudget: newBudget
            };

            localStorage.setItem(
                "savedTrips",
                JSON.stringify(updatedTrips)
            );

            displaySavedTrips();
            alert("Trip updated successfully!");
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Trip";

        deleteButton.addEventListener("click", function () {
            const updatedTrips = JSON.parse(
                localStorage.getItem("savedTrips") || "[]"
            );

            updatedTrips.splice(index, 1);

            localStorage.setItem(
                "savedTrips",
                JSON.stringify(updatedTrips)
            );

            displaySavedTrips();
        });

        card.appendChild(heading);
        card.appendChild(editButton);
        card.appendChild(details);
        card.appendChild(deleteButton);

        savedTripsList.appendChild(card);
    });
}

// Show saved trips when website opens
displaySavedTrips();

}

// TRAVEL EXPENSE TRACKER

const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalExpense = document.getElementById("totalExpense");

function displayExpenses() {
    const expenses = JSON.parse(
        localStorage.getItem("travelExpenses") || "[]"
    );

    expenseList.innerHTML = "";

    let total = 0;

    if (expenses.length === 0) {
        expenseList.textContent = "No expenses added yet.";
    }

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const card = document.createElement("div");
        card.className = "expense-card";

        const name = document.createElement("h3");
        name.textContent = expense.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + expense.category;

        const amount = document.createElement("p");
        amount.textContent = "Amount: ₹" + expense.amount;
        
        const editButton = document.createElement("button");
editButton.textContent = "Edit Expense";

editButton.addEventListener("click", function () {
    const newName = prompt("Enter Expense Name:", expense.name);
    if (newName === null || newName.trim() === "") return;

    const newCategory = prompt(
        "Enter Category (Food, Hotel, Transport, Shopping, Other):",
        expense.category
    );
    if (newCategory === null || newCategory.trim() === "") return;

    const newAmount = prompt("Enter Amount:", expense.amount);
    if (newAmount === null || newAmount.trim() === "" ||
        isNaN(newAmount) || Number(newAmount) <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    const updatedExpenses = JSON.parse(
        localStorage.getItem("travelExpenses") || "[]"
    );

    updatedExpenses[index] = {
        name: newName.trim(),
        category: newCategory.trim(),
        amount: Number(newAmount)
    };

    localStorage.setItem(
        "travelExpenses",
        JSON.stringify(updatedExpenses)
    );

    displayExpenses();
});

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Expense";

        deleteButton.addEventListener("click", function () {
            const updatedExpenses = JSON.parse(
                localStorage.getItem("travelExpenses") || "[]"
            );

            updatedExpenses.splice(index, 1);

            localStorage.setItem(
                "travelExpenses",
                JSON.stringify(updatedExpenses)
            );

            displayExpenses();
        });

        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(amount);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        expenseList.appendChild(card);
    });

    totalExpense.textContent = "Total Expenses: ₹" + total;
    
    // Calculate Remaining Budget
    const remainingBudgetElement =
        document.getElementById("remainingBudget");

    const savedTrips = JSON.parse(
        localStorage.getItem("savedTrips") || "[]"
    );

    const tripBudget = savedTrips.length > 0
    ? Number(savedTrips[savedTrips.length - 1].totalBudget) || 0
    : 0;

    const remaining = tripBudget - total;

    remainingBudgetElement.textContent =
        "Remaining Budget: ₹" + remaining;

}

expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("expenseName").value.trim();
    const category = document.getElementById("expenseCategory").value;
    const amount = Number(
        document.getElementById("expenseAmount").value
    );

    if (!name || !category || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    const expenses = JSON.parse(
        localStorage.getItem("travelExpenses") || "[]"
    );

    expenses.push({
        name: name,
        category: category,
        amount: amount
    });

    localStorage.setItem(
        "travelExpenses",
        JSON.stringify(expenses)
    );

    expenseForm.reset();
    displayExpenses();

    alert("Expense added successfully!");
});

// Display saved expenses when website opens
displayExpenses();

async function fetchDestinationPlaces(destination, interest) {
    try {
        const response = await fetch(
            `https://ai-travel-tracker.onrender.com/api/places?destination=${encodeURIComponent(destination)}&interest=${encodeURIComponent(interest)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to fetch places");
        }

        return (data.places || []).map(place => ({
    name: place.name,
    address: place.address || "Address unavailable",
    category: (place.category || []).join(", ")
}));
    } catch (error) {
        console.error("Geoapify Error:", error);
        return [];
    }
}
