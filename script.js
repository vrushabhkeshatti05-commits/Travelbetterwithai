function generatePlan() {
    let destination = document.getElementById("destination").value;
    let budget = document.getElementById("budget").value;
    let days = parseInt(document.getElementById("days").value);
    let interest = document.getElementById("interest").value.trim();

    console.log("Interest:", interest);

    if (!destination || !days) {
        alert("Please fill all fields!");
        return;
    }

    document.getElementById("result").classList.remove("hidden");
    document.getElementById("output").innerHTML = "⏳ Generating...";

    let activities;

    if (interest === "Adventure") {
        activities = [
            "Go trekking",
            "Try rafting",
            "Camping",
            "Forest exploration"
        ];
    } else if (interest === "Relaxation") {
        activities = [
            "Relax at peaceful spots",
            "Enjoy nature walk",
            "Sunset view",
            "Spa and rest"
        ];
    } else if (interest === "Cultural") {
        activities = [
            "Visit temples",
            "Heritage sites",
            "Museums",
            "Local festivals"
        ];
    } else {
        activities = [
            "Food tour",
            "Street food",
            "Restaurants",
            "Cafes"
        ];
    }

    setTimeout(() => {
        let plan = `<h3>✈️ Trip to ${destination}</h3>`;

        for (let i = 1; i <= days; i++) {
            let activity = activities[(i - 1) % activities.length];

            plan += `<p>📅 <b>Day ${i}:</b> ${activity} in ${destination}</p>`;
        }

        let budgetText = "";
        if (budget === "Low") budgetText = "₹5,000 - ₹10,000";
        else if (budget === "Medium") budgetText = "₹10,000 - ₹25,000";
        else budgetText = "₹25,000+";

        plan += `<p>💰 Budget: ${budgetText}</p>`;

        document.getElementById("output").innerHTML = plan;

    }, 1000);
}