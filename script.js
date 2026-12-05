const tripForm = document.getElementById("tripForm");

tripForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const origin = document.getElementById("origin").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const days = Number(document.getElementById("days").value);
    const budget = Number(document.getElementById("budget").value);

    if (!origin || !destination || days < 1 || days > 30 || budget <= 0) {
        alert("Please enter valid travel details.");
        return;
    }

    const results = document.getElementById("results");
    const summary = document.getElementById("tripSummary");
    const itinerary = document.getElementById("itinerary");

    const dailyBudget = Math.floor(budget / days);

    summary.innerHTML = `
        <div class="summary">
            <p><strong>From:</strong> ${origin}</p>
            <p><strong>Destination:</strong> ${destination}</p>
            <p><strong>Duration:</strong> ${days} Days</p>
            <p><strong>Total Budget:</strong> ₹${budget.toLocaleString("en-IN")}</p>
            <p><strong>Daily Budget:</strong> ₹${dailyBudget.toLocaleString("en-IN")}</p>
        </div>
    `;

    itinerary.innerHTML = "";

    const activities = [
        "Explore popular attractions and local surroundings.",
        "Visit famous landmarks and enjoy local food.",
        "Discover nearby places and enjoy sightseeing."
    ];

    for (let i = 1; i <= days; i++) {
        const activity = activities[(i - 1) % activities.length];

        itinerary.innerHTML += `
            <div class="day-card">
                <h3>Day ${i}</h3>
                <p>${activity}</p>
                <p><strong>Suggested daily budget:</strong> ₹${dailyBudget.toLocaleString("en-IN")}</p>
            </div>
        `;
    }

    results.hidden = false;
    results.scrollIntoView({ behavior: "smooth" });
});