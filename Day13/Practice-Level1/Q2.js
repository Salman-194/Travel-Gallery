async function fetchUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        const names = users.map(user => user.name);

        console.log(names);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

fetchUsers();