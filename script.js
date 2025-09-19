const expenseForm = document.getElementById('expense-form');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseCategorySelect = document.getElementById('expense-category');
const expenseList = document.getElementById('expense-list');
const totalAmountEl = document.getElementById('total-amount');
const filterCategory = document.getElementById('filter-category');
const clearAllBtn = document.getElementById('clear-all');

let expenses = [];

window.onload = function() {
  const savedExpenses = localStorage.getItem('expenses');
  if (savedExpenses) {
    expenses = JSON.parse(savedExpenses);
    renderExpenses();
  }
};

expenseForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = expenseNameInput.value.trim();
  const amount = parseFloat(expenseAmountInput.value);
  const category = expenseCategorySelect.value;

  if (name === '' || isNaN(amount) || amount <= 0 || category === '') {
    alert('Please enter valid expense details.');
    return;
  }

  const expense = {
    id: Date.now(),
    name,
    amount,
    category,
  };

  expenses.push(expense);
  saveExpenses();
  renderExpenses();

  expenseForm.reset();
  expenseCategorySelect.selectedIndex = 0;
});

filterCategory.addEventListener('change', renderExpenses);

clearAllBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all expenses?')) {
    expenses = [];
    saveExpenses();
    renderExpenses();
  }
});

function renderExpenses() {
  expenseList.innerHTML = '';

  const filter = filterCategory.value;
  let filteredExpenses = expenses;

  if (filter !== 'All') {
    filteredExpenses = expenses.filter(exp => exp.category === filter);
  }

  let total = 0;

  filteredExpenses.forEach(exp => {
    total += exp.amount;

    const li = document.createElement('li');
    li.innerHTML = `
      <span>${exp.name} - ₹${exp.amount.toFixed(2)}
        <span class="category">[${exp.category}]</span>
      </span>
      <button onclick="deleteExpense(${exp.id})">X</button>
    `;

    expenseList.appendChild(li);
  });

  totalAmountEl.textContent = `₹${total.toFixed(2)}`;
}

function deleteExpense(id) {
  expenses = expenses.filter(exp => exp.id !== id);
  saveExpenses();
  renderExpenses();
}

function saveExpenses() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}
