// 🚀 JavaScript Fundamentals Assignment

// 🎯 Part 1: Variables, Data Types, Operators, and Conditionals
document.getElementById("check-age-btn").addEventListener("click", () => {
  let age = prompt("Enter your age:");
  age = Number(age);

  if (age >= 18) {
    document.getElementById("age-result").textContent = "✅ You are an adult!";
  } else {
    document.getElementById("age-result").textContent = "❌ You are underage!";
  }
});

// ❤️ Part 2: Functions (Reusable Logic)
function calculateTotal(price, quantity) {
  return price * quantity;
}

function formatString(str) {
  return str.toUpperCase() + " 🎉";
}

// Using functions on button click
document.getElementById("calc-total-btn").addEventListener("click", () => {
  let total = calculateTotal(500, 3); // example: Ksh500 * 3
  document.getElementById("total-result").textContent =
    "Total: Ksh " + total + " | " + formatString("thank you!");
});

// 🔁 Part 3: Loops
document.getElementById("countdown-btn").addEventListener("click", () => {
  const list = document.getElementById("countdown-list");
  list.innerHTML = ""; // clear previous results

  // Countdown from 5
  for (let i = 5; i > 0; i--) {
    const li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }

  // Example of while loop
  let j = 1;
  while (j <= 3) {
    const li = document.createElement("li");
    li.textContent = "Extra loop number: " + j;
    list.appendChild(li);
    j++;
  }
});

// 🌐 Part 4: DOM Manipulation
document.getElementById("toggle-btn").addEventListener("click", () => {
  const text = document.getElementById("toggle-text");
  text.classList.toggle("highlight"); // toggles the highlight effect
});

// Another DOM interaction: dynamically creating content
const newPara = document.createElement("p");
newPara.textContent = "✅ This paragraph was created using JavaScript!";
document.body.appendChild(newPara);

// Third DOM interaction: listening to events
document.body.addEventListener("dblclick", () => {
  alert("You double-clicked on the page! 🎉");
});

