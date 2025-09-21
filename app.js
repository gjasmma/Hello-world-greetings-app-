// app.js

document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector("h1");
  const tagline = document.querySelector("p");

  // Animate title on load
  title.style.transition = "transform 1s ease, color 1s ease";
  title.style.transform = "scale(1.2)";
  title.style.color = "#3498db";

  // Add dynamic greeting based on time
  const hour = new Date().getHours();
  let greeting = "Welcome, King Gidon!";
  if (hour < 12) greeting = "Good morning, King Gidon!";
  else if (hour < 18) greeting = "Good afternoon, King Gidon!";
  else greeting = "Good evening, King Gidon!";

  const greetDiv = document.createElement("div");
  greetDiv.textContent = greeting;
  greetDiv.style.marginTop = "20px";
  greetDiv.style.fontSize = "1.5rem";
  greetDiv.style.color = "#2ecc71";
  document.body.appendChild(greetDiv);

  // Add hover effect to tagline
  tagline.addEventListener("mouseover", () => {
    tagline.style.color = "#e74c3c";
    tagline.style.fontWeight = "bold";
    tagline.textContent = "👑 Bow before the King of Code and Technology!";
  });

  tagline.addEventListener("mouseout", () => {
    tagline.style.color = "#2c3e50";
    tagline.style.fontWeight = "normal";
    tagline.textContent = "My name is Gidon, and I'm the King of Code and Technology 👑💻";
  });
});
