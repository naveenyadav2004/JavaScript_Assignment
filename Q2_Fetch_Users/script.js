
const fetchButton = document.getElementById("fetchButton");
const statusMessage = document.getElementById("status");
const usersContainer = document.getElementById("usersContainer");

async function getUsers() {
    statusMessage.textContent = "Loading users...";
    usersContainer.innerHTML = "";
    fetchButton.disabled = true;

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch users. Please try again.");
        }

        const users = await response.json();

        users.forEach(function(user) {
            const userCard = document.createElement("article");
            userCard.className = "user-card";

            const name = document.createElement("h2");
            name.textContent = user.name;

            const email = document.createElement("p");
            email.textContent = "Email: " + user.email;

            const phone = document.createElement("p");
            phone.textContent = "Phone: " + user.phone;

            userCard.appendChild(name);
            userCard.appendChild(email);
            userCard.appendChild(phone);

            usersContainer.appendChild(userCard);
        });

        statusMessage.textContent =
            users.length + " users loaded successfully.";

    } catch (error) {
        statusMessage.textContent = "Error: " + error.message;

    } finally {
        fetchButton.disabled = false;
    }
}

fetchButton.addEventListener("click", getUsers);
