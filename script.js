// HallBite data
let meals = [
    { name: "Poha", category: "Breakfast" },
    { name: "Dal, Rice and Roti", category: "Lunch" },
    { name: "Paneer and Roti", category: "Dinner" }
];

// Read saved data from LocalStorage
let savedMeals = JSON.parse(localStorage.getItem("hallbiteMeals"));

if (savedMeals) {
    meals = savedMeals;
}

function displayMeals() {
    let container = document.getElementById("meal-container");
    container.innerHTML = "";

    meals.forEach(function(meal) {
        let savedRating = localStorage.getItem("rating-" + meal.name);

        container.innerHTML += `
            <div class="meal-card">
                <p class="meal-type">${meal.category}</p>
                <h3>${meal.name}</h3>
                <p>Rate this meal out of 5:</p>
                <div class="rating-options">
                    <button class="rating-button" data-meal="${meal.name}" data-rating="1">1</button>
                    <button class="rating-button" data-meal="${meal.name}" data-rating="2">2</button>
                    <button class="rating-button" data-meal="${meal.name}" data-rating="3">3</button>
                    <button class="rating-button" data-meal="${meal.name}" data-rating="4">4</button>
                    <button class="rating-button" data-meal="${meal.name}" data-rating="5">5</button>
                </div>
                <p class="rating-result">${savedRating ? "Your rating: " + savedRating + "/5" : "Not rated yet"}</p>
            </div>
        `;
    });

    displayAdminMeals();
    displayAdminRatings();
}

// One click listener handles all meal rating buttons
document.getElementById("meal-container").addEventListener("click", function(event) {
    if (event.target.classList.contains("rating-button")) {
        let mealName = event.target.dataset.meal;
        let rating = event.target.dataset.rating;

        localStorage.setItem("rating-" + mealName, rating);
        displayMeals();
    }
});

// Submit student feedback
document.getElementById("feedback-form").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("student-name").value.trim();
    let feedbackText = document.getElementById("feedback").value.trim();

    if (feedbackText === "") {
        document.getElementById("feedback-message").textContent = "Please enter your feedback first.";
        return;
    }

    let allFeedback = JSON.parse(localStorage.getItem("hallbiteFeedback") || "[]");

    allFeedback.push({
        name: name || "Anonymous",
        message: feedbackText
    });

    localStorage.setItem("hallbiteFeedback", JSON.stringify(allFeedback));

    document.getElementById("feedback-message").textContent = "Thank you! Your feedback has been submitted.";
    document.getElementById("feedback-form").reset();

    displayAdminFeedback();
});

// Add a meal from the admin section
document.getElementById("meal-form").addEventListener("submit", function(event) {
    event.preventDefault();

    let mealName = document.getElementById("meal-name").value.trim();
    let category = document.getElementById("meal-category").value;

    if (mealName === "") {
        return;
    }

    meals.push({ name: mealName, category: category });
    localStorage.setItem("hallbiteMeals", JSON.stringify(meals));

    document.getElementById("meal-form").reset();
    displayMeals();
});

// Display the meals in the admin area, with a delete option
function displayAdminMeals() {
    let list = document.getElementById("admin-meal-list");
    list.innerHTML = "";

    meals.forEach(function(meal, index) {
        list.innerHTML += `
            <div class="admin-item">
                ${meal.name} (${meal.category})
                <br>
                <button class="delete-button" data-index="${index}">Delete</button>
            </div>
        `;
    });
}

document.getElementById("admin-meal-list").addEventListener("click", function(event) {
    if (event.target.dataset.index !== undefined) {
        let index = Number(event.target.dataset.index);
        let removedMeal = meals[index];

        localStorage.removeItem("rating-" + removedMeal.name);
        meals.splice(index, 1);
        localStorage.setItem("hallbiteMeals", JSON.stringify(meals));
        displayMeals();
    }
});

// Show feedback in the admin dashboard
function displayAdminFeedback() {
    let list = document.getElementById("admin-feedback-list");
    let allFeedback = JSON.parse(localStorage.getItem("hallbiteFeedback") || "[]");

    list.innerHTML = "";

    if (allFeedback.length === 0) {
        list.textContent = "No feedback submitted yet.";
        return;
    }

    allFeedback.forEach(function(item) {
        list.innerHTML += `
            <div class="admin-item">
                <strong>${item.name}</strong>
                <p>${item.message}</p>
            </div>
        `;
    });
}

// Show saved meal ratings in the admin dashboard
function displayAdminRatings() {
    let list = document.getElementById("admin-rating-list");
    list.innerHTML = "";

    let foundRating = false;

    meals.forEach(function(meal) {
        let rating = localStorage.getItem("rating-" + meal.name);

        if (rating) {
            foundRating = true;
            list.innerHTML += `
                <div class="admin-item">
                    ${meal.name}: ${rating}/5
                </div>
            `;
        }
    });

    if (foundRating === false) {
        list.textContent = "No ratings submitted yet.";
    }
}

// Simple food poll
let pollOptions = ["Paneer", "South Indian", "Chole Bhature"];

function displayPollResults() {
    let votes = JSON.parse(localStorage.getItem("hallbiteVotes") || "{}");
    let result = document.getElementById("poll-results");
    result.innerHTML = "<strong>Current votes</strong>";

    pollOptions.forEach(function(option) {
        let count = votes[option] || 0;
        result.innerHTML += `<p>${option}: ${count} vote(s)</p>`;
    });
}

document.getElementById("poll-form").addEventListener("submit", function(event) {
    event.preventDefault();

    let selectedOption = document.querySelector('input[name="poll-choice"]:checked');

    if (selectedOption === null) {
        document.getElementById("poll-message").textContent = "Please select an option.";
        return;
    }

    let votes = JSON.parse(localStorage.getItem("hallbiteVotes") || "{}");

    if (!votes[selectedOption.value]) {
        votes[selectedOption.value] = 0;
    }

    votes[selectedOption.value]++;

    localStorage.setItem("hallbiteVotes", JSON.stringify(votes));
    document.getElementById("poll-message").textContent = "Your vote has been recorded.";
    document.getElementById("poll-form").reset();

    displayPollResults();
});

// Load saved information when the page opens
displayMeals();
displayAdminFeedback();
displayPollResults();
