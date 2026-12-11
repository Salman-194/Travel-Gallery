async function load() {
    try {
        const res = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!res.ok) {
            throw new Error("Failed to fetch posts");
        }

        const data = await res.json();

        data.forEach(p => {
            console.log(p.title);
        });

    } catch (error) {
        console.log("Error:", error.message);
    }
}

load();

async function save() {
    try {
        await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "Hello",
                userId: 1
            })
        });

        console.log("Post submitted successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    }
}

save();