
async function getJSON(url, retries = 2) {

    for (let attempt = 0; attempt <= retries; attempt++) {

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();

            console.log("Data fetched successfully!");
            return data;

        } catch (error) {

            if (attempt === retries) {
                throw new Error(
                    `Request failed after ${retries + 1} attempts: ${error.message}`
                );
            }

            console.log(`Attempt ${attempt + 1} failed. Retrying...`);
        }
    }
}

async function loadUsers() {
    try {
        const users = await getJSON(
            "https://jsonplaceholder.typicode.com/invalid"
        );

        console.log(users);

    } catch (error) {
        console.log(error.message);
    }
}

loadUsers();
