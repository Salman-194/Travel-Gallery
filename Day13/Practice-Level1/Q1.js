async function fetchTodo() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos/1"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch todo");
        }

        const data = await response.json();

        console.log(data.title);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

fetchTodo();