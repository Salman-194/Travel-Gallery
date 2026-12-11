
const API_URL = "https://dummyjson.com/products?limit=30";

const productGrid = document.getElementById("productGrid");
const statusText = document.getElementById("status");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

let products = [];

async function loadProducts() {
    statusText.textContent = "Loading products...";
    productGrid.innerHTML = "";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products.");
        }

        const data = await response.json();

        products = data.products;

        loadCategories();
        displayProducts(products);

    } catch (error) {
        statusText.textContent = "Error: " + error.message;
    }
}

function loadCategories() {
    const categories = [...new Set(products.map(product => product.category))];

    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

function displayProducts(productList) {
    productGrid.innerHTML = "";

    if (productList.length === 0) {
        statusText.textContent = "No products found.";
        return;
    }

    statusText.textContent = `${productList.length} products found`;

    productList.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}" onerror="this.src='https://placehold.co/300x200?text=No+Image'">
            <h3>${product.title}</h3>
            <p>Category: ${product.category}</p>
            <p class="price">Price: $${product.price}</p>
            <p>Rating: ${product.rating}</p>
        `;

        productGrid.appendChild(card);
    });
}

function filterAndSortProducts() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const sortValue = sortSelect.value;

    let filtered = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (sortValue === "az") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortValue === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    displayProducts(filtered);
}

searchInput.addEventListener("input", filterAndSortProducts);
categoryFilter.addEventListener("change", filterAndSortProducts);
sortSelect.addEventListener("change", filterAndSortProducts);

loadProducts();
