"use strict";

const userContainer = document.getElementById("userContainer");
const getAllBtn = document.getElementById("getAllUsers");
const filterBtn = document.getElementById("filterUsers");
const resetBtn = document.getElementById("reset");

const dummyUrl = "https://raw.githubusercontent.com/dan-collins-dev/dummy-data-fetching-repo/main/data/users.json";

// Fetch data
async function fetchData() {
    try {
        const response = await fetch(dummyUrl);
        if (!response.ok) {
            throw new Error("Could not fetch data");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
}

// Creates User Card
function createUserCard(user) {
    const card = document.createElement("div");
    card.classList.add("user-card");

    card.innerHTML = `
        <h3>${user.firstName} ${user.lastName}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Company:</strong> ${user.companyName}</p>
        <p><strong>Years Employed:</strong> ${user.yearsEmployed}</p>
    `;

    userContainer.appendChild(card);
}

// Clears User Cards
function clearCards() {
    userContainer.innerHTML = "";
}

// Button Actions
getAllBtn.addEventListener("click", async () => {
    clearCards();
    const data = await fetchData();
    data.forEach(createUserCard);
});

filterBtn.addEventListener("click", async () => {
    clearCards();
    const data = await fetchData();
    const filtered = data.filter(user => user.yearsEmployed < 10);
    filtered.forEach(createUserCard);
});

resetBtn.addEventListener("click", clearCards);
