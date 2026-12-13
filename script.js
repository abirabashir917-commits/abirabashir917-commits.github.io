const projects = [
  {
    title: "Personal Portfolio Website",
    description: "Responsive portfolio showcasing my web development, creative leadership, and multilingual journey.",
    status: "Live • HTML, CSS, JS"
  },
  {
    title: "Cosmo Hacks 2026 Project",
    description: "Building a web solution for student & community life in the High School division.",
    status: "In Progress • Launching Dec 19"
  },
  {
    title: "Baccalaureate Study & Tech Hub",
    description: "Interactive CS flashcards and English–Arabic–Somali glossary for high school students.",
    status: "Coming Soon • HTML, CSS, JS"
  }
];

const grid = document.getElementById("project-grid");

projects.forEach(project => {
  const card = document.createElement("div");
  card.className = "project-item";
  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <span class="status">${project.status}</span>
  `;
  grid.appendChild(card);
});
