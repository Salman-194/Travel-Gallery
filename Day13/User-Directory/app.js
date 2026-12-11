
const userContainer = document.getElementById("userContainer");
const statusMessage = document.getElementById("status");
const searchInput = document.getElementById("searchInput");

let users = [];

async function fetchUsers() {
    statusMessage.textContent = "Loading users...";
    document.getElementById("retryButton").style.display = "none";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        users = await response.json();

        displayUsers(users);

        statusMessage.textContent = `${users.length} users loaded successfully.`;

    } catch (error) {
        statusMessage.textContent = "Error: Unable to load users.";
        document.getElementById("retryButton").style.display = "block";
        console.error(error);
    }
}

function displayUsers(userList) {
    userContainer.innerHTML = "";

    if (userList.length === 0) {
        statusMessage.textContent = "No users found.";
        return;
    }

    userList.forEach(user => {
        const card = document.createElement("div");
        card.className = "user-card";

      
card.innerHTML = `
    <h3>${user.name}</h3>
    <p><strong>Email:</strong>
        <a href="mailto:${user.email}">${user.email}</a>
    </p>
    <p><strong>Phone:</strong> ${user.phone}</p>
    <p><strong>City:</strong> ${user.address.city}</p>
    <p><strong>Company:</strong> ${user.company.name}</p>
    <p><strong>Website:</strong>
        <a href="https://${user.website}" target="_blank" rel="noopener noreferrer">
            ${user.website}
        </a>
    </p>
`;


        userContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchValue)
    );

    displayUsers(filteredUsers);
});

fetchUsers();
