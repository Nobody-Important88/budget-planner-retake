let totalIncome = 0
let inprent = 0
let inputils = 0
let inpgroceries = 0
let inptransport = 0
let inpentertainment = 0
let inpmisc = 0
let inpsavings = 0

function addSalary() {
    let salary = Number(document.getElementById('inpsalary').value)

    if (salary >= 0) {
        totalIncome = salary
        updateSummary()
    }
}

function addRent() {
    inprent = Number(document.getElementById('inprent').value) || 0
    updateSummary()
}

function addUtilities() {
    inputils = Number(document.getElementById('inputils').value) || 0
    updateSummary()
}

function addGroceries() {
    inpgroceries = Number(document.getElementById('inpgroceries').value) || 0
    updateSummary()
}

function addTransport() {
    inptransport = Number(document.getElementById('inptransport').value) || 0
    updateSummary()
}

function addEntertainment() {
    inpentertainment = Number(document.getElementById('inpentertainment').value) || 0
    updateSummary()
}

function addMisc() {
    inpmisc = Number(document.getElementById('inpmisc').value) || 0
    updateSummary()
}

function addSavings() {
    inpsavings = Number(document.getElementById('inpsavings').value) || 0
    updateSummary()
}

function calculateHousingExpenses() {
    return inprent + inputils
}

function calculateLivingExpenses() {
    return inpgroceries + inptransport
}

function calculateOtherExpenses() {
    return inpentertainment + inpmisc
}

function calculateTotalExpenses() {
    return calculateHousingExpenses()
        + calculateLivingExpenses()
        + calculateOtherExpenses()
}

function updateSummary() {

    let housing = calculateHousingExpenses()
    let living = calculateLivingExpenses()
    let other = calculateOtherExpenses()

    let totalExpenses = calculateTotalExpenses()

    let balance = totalIncome - totalExpenses

    document.getElementById('summary-income').textContent =
        "Total Income: $" + totalIncome

    document.getElementById('summary-house').textContent =
        "Housing Expenses: $" + housing

    document.getElementById('summary-living').textContent =
        "Daily Living Expenses: $" + living

    document.getElementById('summary-other').textContent =
        "Other Expenses: $" + other

    document.getElementById('summary-expenses').textContent =
        "Total Monthly Expenses: $" + totalExpenses

    document.getElementById('summary-balance').textContent =
        "Remaining Budget: $" + balance

    document.getElementById('summary-savings-goal').textContent =
        "Monthly Savings Goal: $" + inpsavings

    document.getElementById('summary-actual-savings').textContent =
        "Actual Savings: $" + balance

    document.getElementById('yearly-income').textContent =
        "Yearly Income: $" + (totalIncome * 12)

    document.getElementById('yearly-expenses').textContent =
        "Yearly Expenses: $" + (totalExpenses * 12)

    document.getElementById('yearly-savings').textContent =
        "Potential Yearly Savings: $" + (balance * 12)
}
