// Get elements
const button = document.getElementById('clickBtn');
const resetButton = document.getElementById('resetBtn');
const counter = document.getElementById('counter');

// Load saved count from local storage or start at 0
let count = localStorage.getItem('count') ? Number(localStorage.getItem('count')) : 0;
counter.textContent = count;

// Click Me! button
button.addEventListener('click', () => {
    count++;
    counter.textContent = count;
});

// Reset button
resetButton.addEventListener('click', () => {
    count = 0;
    counter.textContent = count;
});
