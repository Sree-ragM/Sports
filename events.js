const events = [
    { event: "100M", category: "B", type: "INDIVIDUAL" },
    { event: "100M", category: "G", type: "INDIVIDUAL" },
    { event: "200M", category: "B", type: "INDIVIDUAL" },
    { event: "200M", category: "G", type: "INDIVIDUAL" },
    { event: "400M", category: "B", type: "INDIVIDUAL" },
    { event: "400M", category: "G", type: "INDIVIDUAL" },
    { event: "800M", category: "B", type: "INDIVIDUAL" },
    { event: "800M", category: "G", type: "INDIVIDUAL" },
    { event: "1500M", category: "B", type: "INDIVIDUAL" },
    { event: "1500M", category: "G", type: "INDIVIDUAL" },
    { event: "DISC", category: "B", type: "INDIVIDUAL" },
    { event: "DISC", category: "G", type: "INDIVIDUAL" },
    { event: "SHOTPUT", category: "B", type: "INDIVIDUAL" },
    { event: "SHOTPUT", category: "G", type: "INDIVIDUAL" },
    { event: "HAMMER", category: "B", type: "INDIVIDUAL" },
    { event: "HAMMER", category: "G", type: "INDIVIDUAL" },
    { event: "JAVELIN", category: "B", type: "INDIVIDUAL" },
    { event: "JAVELIN", category: "G", type: "INDIVIDUAL" },
    { event: "LONG", category: "B", type: "INDIVIDUAL" },
    { event: "LONG", category: "G", type: "INDIVIDUAL" },
    { event: "HIGH", category: "B", type: "INDIVIDUAL" },
    { event: "HIGH", category: "G", type: "INDIVIDUAL" },
    { event: "TRIPLE", category: "B", type: "INDIVIDUAL" },
    { event: "TRIPLE", category: "G", type: "INDIVIDUAL" },
    { event: "4 X 100", category: "B", type: "GROUP" },
    { event: "4 X 100", category: "G", type: "GROUP" },
    { event: "4 X 100", category: "MIXED", type: "GROUP" },
    { event: "4 X 400", category: "B", type: "GROUP" },
    { event: "4 X 400", category: "G", type: "GROUP" },
    { event: "MEDLEY", category: "B", type: "GROUP" },
    { event: "MEDLEY", category: "G", type: "GROUP" }
];

const container = document.getElementById("eventContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const typeFilter = document.getElementById("typeFilter");

function displayEvents() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const type = typeFilter.value;

    container.innerHTML = "";

    const filtered = events.filter(e =>
        e.event.toLowerCase().includes(search) &&
        (category === "" || e.category === category) &&
        (type === "" || e.type === type)
    );

    filtered.forEach(e => {
        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
    <h3>${e.event}</h3>
    <div class="badges">
        <span class="badge">${e.category}</span>
        <span class="badge">${e.type}</span>
    </div>
`;

        container.appendChild(card);
    });
}

searchInput.addEventListener("input", displayEvents);
categoryFilter.addEventListener("change", displayEvents);
typeFilter.addEventListener("change", displayEvents);

displayEvents();

document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll(".tab-container a");

  let currentPage = window.location.pathname.split("/").pop();

  // If opened as root (like localhost/), treat as index.html
  if (currentPage === "") {
    currentPage = "index.html";
  }

  links.forEach(link => {
    const href = link.getAttribute("href");

    if (href === currentPage) {
      link.classList.add("active");
    }
  });
});
