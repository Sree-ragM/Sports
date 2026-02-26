const events = [ 
    { event: "100M RACE", category: "B", type: "INDIVIDUAL" },
    { event: "100M RACE", category: "G", type: "INDIVIDUAL" },
    { event: "200M RACE", category: "B", type: "INDIVIDUAL" },
    { event: "200M RACE", category: "G", type: "INDIVIDUAL" },
    { event: "400M RACE", category: "B", type: "INDIVIDUAL" },
    { event: "400M RACE", category: "G", type: "INDIVIDUAL" },
    { event: "800M RACE", category: "B", type: "INDIVIDUAL" },
    { event: "800M RACE", category: "G", type: "INDIVIDUAL" },
    { event: "1500M RACE", category: "B", type: "INDIVIDUAL" },
    { event: "1500M RACE", category: "G", type: "INDIVIDUAL" },
    { event: "DISC THROW", category: "B", type: "INDIVIDUAL" },
    { event: "DISC THROW", category: "G", type: "INDIVIDUAL" },
    { event: "SHOTPUT", category: "B", type: "INDIVIDUAL" },
    { event: "SHOTPUT", category: "G", type: "INDIVIDUAL" },
    { event: "HAMMER THROW", category: "B", type: "INDIVIDUAL" },
    { event: "HAMMER THROW", category: "G", type: "INDIVIDUAL" },
    { event: "JAVELIN THROW", category: "B", type: "INDIVIDUAL" },
    { event: "JAVELIN THROW", category: "G", type: "INDIVIDUAL" },
    { event: "LONG JUMP", category: "B", type: "INDIVIDUAL" },
    { event: "LONG JUMP", category: "G", type: "INDIVIDUAL" },
    { event: "HIGH JUMP", category: "B", type: "INDIVIDUAL" },
    { event: "HIGH JUMP", category: "G", type: "INDIVIDUAL" },
    { event: "TRIPLE JUMP", category: "B", type: "INDIVIDUAL" },
    { event: "TRIPLE JUMP", category: "G", type: "INDIVIDUAL" },
    { event: "4 X 100 RELAY", category: "B", type: "GROUP" },
    { event: "4 X 100 RELAY", category: "G", type: "GROUP" },
    { event: "4 X 100 RELAY", category: "MIXED", type: "GROUP" },
    { event: "MEDLEY RELAY", category: "B", type: "GROUP" },
    { event: "MEDLEY RELAY", category: "G", type: "GROUP" }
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
