let totalIncome = 0;
let inprent = 0; // rent/Mortgage
let inputils = 0; // Utilities
let inpgroceries = 0; // Groceries
let inptransport = 0; // Transportation
let inpentertainment = 0; // Entertainment
let inpmisc = 0; // Miscellaneous
let inpsavings = 0; // Monthly Savings Target

function addSalary() {
    let salaryInput = document.getElementById('inpsalary');
    let salary = Number(salaryInput.value);
    if (salary > 0) {
        totalIncome = salary;
        updateSummary();
        salaryInput.value = '';
    }
}

function addRent() {
    let input = document.getElementById('inprent');
    let amount = Number(input.value);
    if (amount > 0) {
        inprent = amount;
        updateSummary();
        input.value = '';
        
    }
}

function addUtilities() {
    let input = document.getElementById('inputils');
    let amount = Number(input.value);
    if (amount > 0) {
        inputils = amount;
        updateSummary();
        input.value = '';
    }
}
function addGroceries() {
    let input = document.getElementById('inpgroceries');
    let amount = Number(input.value);
    if (amount > 0) {
        inpgroceries = amount;
        updateSummary();
        input.value = '';

    }
}

function addTransport() {
    let input = document.getElementById('inptransport');
    let amount = Number(input.value);
    if (amount > 0) {
        inptransport = amount;
        updateSummary();
        input.value = '';
    }
}

function addEntertainment() {
    let input = document.getElementById('inpentertainment');
    let amount = Number(input.value);
    if (amount > 0) {
        inpentertainment = amount;
        updateSummary();
        input.value = '';
    }
}

function addMisc() {
    let input = document.getElementById('inpmisc');
    let amount = Number(input.value);
    if (amount > 0) {
        inpmisc = amount;
        updateSummary();
        input.value = '';

    }
}

function addSavings() {
    let input = document.getElementById('inpsavings');
    let amount = Number(input.value);
    if (amount > 0) {
        inpsavings = amount;
        updateSummary();
        input.value = '';
        
    }
}
function updateSummary() {
    let totalExpenses = calculateTotalExpenses();
    let balance = totalIncome - totalExpenses;
    document.getElementById('summary-income').textContent = "Total Income: $" + totalIncome;
    document.getElementById('summary-expenses').textContent = "Total Expenses: $" + totalExpenses;
    document.getElementById('summary-balance').textContent = "Balance: $" + balance;
}

function calculateHousingExpenses() {
    return inprent + inputils;
}
function calculateTotalExpenses() {
    return calculateHousingExpenses() +
        calculateLivingExpenses() +
        calculateOtherExpenses();
}