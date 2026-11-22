
const transactionForm = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const totalIncomeElement = document.getElementById("totalIncome");
const totalExpensesElement = document.getElementById("totalExpenses");
const balanceElement = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");
const filterType = document.getElementById("filterType");

let transactions = JSON.parse(
    localStorage.getItem("expenseTrackerData")
) || [];

function saveTransactions() {
    localStorage.setItem(
        "expenseTrackerData",
        JSON.stringify(transactions)
    );
}
function updateSummary() {
    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const totalExpenses = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = totalIncome - totalExpenses;

    totalIncomeElement.textContent = `₹${totalIncome.toFixed(2)}`;
    totalExpensesElement.textContent = `₹${totalExpenses.toFixed(2)}`;
    balanceElement.textContent = `₹${balance.toFixed(2)}`;
}

transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);
    saveTransactions();

    transactionForm.reset();

    updateSummary();
    renderTransactions();
});

function renderTransactions() {
    transactionList.innerHTML = "";

    const selectedFilter = filterType.value;

    const filteredTransactions = transactions.filter(item => {
        return selectedFilter === "all" || item.type === selectedFilter;
    });

    if (filteredTransactions.length === 0) {
        transactionList.innerHTML =
            '<li class="empty-message">No transactions found.</li>';
        return;
    }

    filteredTransactions.forEach(item => {
        const li = document.createElement("li");

        li.className = `transaction-item ${item.type}`;

        li.innerHTML = `
            <span>${item.description}</span>
            <strong>${item.type === "income" ? "+" : "-"}₹${item.amount.toFixed(2)}</strong>
            <button onclick="deleteTransaction(${item.id})">Delete</button>
        `;

        transactionList.appendChild(li);
    });
}

function deleteTransaction(id) {
    transactions = transactions.filter(item => item.id !== id);
    saveTransactions();

    updateSummary();
    renderTransactions();
}

filterType.addEventListener("change", renderTransactions);

updateSummary();
renderTransactions();
