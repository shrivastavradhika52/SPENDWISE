const transactionForm = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const clearAllButton = document.getElementById("clearAll");

let transactions = JSON.parse(localStorage.getItem("spendwiseTransactions")) || [];

function saveTransactions() {
    localStorage.setItem(
        "spendwiseTransactions",
        JSON.stringify(transactions)
    );
}

function updateSummary() {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    const balance = income - expense;

    balanceElement.textContent = `₹${balance.toLocaleString("en-IN")}`;
    incomeElement.textContent = `₹${income.toLocaleString("en-IN")}`;
    expenseElement.textContent = `₹${expense.toLocaleString("en-IN")}`;
}

function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty">No transactions yet.</p>';
        updateSummary();
        return;
    }

    transactions.forEach(transaction => {
        const div = document.createElement("div");
        div.className = "transaction";

        const sign = transaction.type === "income" ? "+" : "-";
        const amountClass =
            transaction.type === "income"
                ? "income-amount"
                : "expense-amount";

        div.innerHTML = `
            <div class="transaction-info">
                <h4>${transaction.description}</h4>
                <p>${transaction.category} • ${transaction.date}</p>
            </div>

            <div>
                <span class="transaction-amount ${amountClass}">
                    ${sign} ₹${transaction.amount.toLocaleString("en-IN")}
                </span>

                <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">
                    Delete
                </button>
            </div>
        `;

        transactionList.appendChild(div);
    });

    updateSummary();
}

transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const type = document.getElementById("type").value;
    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (!description || amount <= 0 || !date) {
        alert("Please fill all the details correctly.");
        return;
    }

    const transaction = {
        id: Date.now(),
        type: type,
        description: description,
        amount: amount,
        category: category,
        date: date
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();

    transactionForm.reset();
});

function deleteTransaction(id) {
    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    displayTransactions();
}

clearAllButton.addEventListener("click", function() {
    if (transactions.length === 0) {
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete all transactions?"
    );

    if (confirmDelete) {
        transactions = [];
        saveTransactions();
        displayTransactions();
    }
});

displayTransactions();