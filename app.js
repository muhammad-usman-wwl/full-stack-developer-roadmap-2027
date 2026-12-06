// Full Stack Developer Roadmap 2027 — data + rendering + progress.
const STAGES = [
  {
    title: "Foundations",
    meta: "Weeks 1–6 · the non-negotiables",
    skills: ["HTML & semantic markup", "CSS: flexbox, grid, responsive design",
      "JavaScript: the language, deeply", "Git & GitHub workflows",
      "How the web works: HTTP, DNS, browsers", "Command line basics"],
    project: "Project: rebuild a landing page you like — pixel-close, fully responsive."
  },
  {
    title: "Frontend Development",
    meta: "Weeks 7–14 · what users see",
    skills: ["TypeScript", "React: components, hooks, state",
      "Routing & forms", "Fetching data: REST + fetch/axios",
      "Styling systems: Tailwind or CSS modules", "Build tools: Vite"],
    project: "Project: a real app UI — a shop front with cart, wired to a public API."
  },
  {
    title: "Backend Development",
    meta: "Weeks 15–22 · where the logic lives",
    skills: ["Node.js + Express (or Python + FastAPI)", "Designing REST APIs",
      "Authentication: sessions, JWT, OAuth", "Validation & error handling",
      "File uploads & background jobs", "Testing your API"],
    project: "Project: the API for your frontend app — auth, data, and tests."
  },
  {
    title: "Databases",
    meta: "Weeks 23–28 · data that survives",
    skills: ["SQL: PostgreSQL or MySQL", "Data modelling & relations",
      "Indexes & basic performance", "An ORM: Prisma or Drizzle",
      "Migrations", "When (and when not) to use NoSQL"],
    project: "Project: move your app from in-memory data to a real database."
  },
  {
    title: "DevOps & Shipping",
    meta: "Weeks 29–34 · from laptop to the world",
    skills: ["Linux server basics", "Docker: images & compose",
      "CI/CD with GitHub Actions", "Deploying: VPS or a platform",
      "Environment variables & secrets", "Monitoring & logs"],
    project: "Project: deploy your full app with CI/CD — one push ships it."
  },
  {
    title: "The AI-Era Edge",
    meta: "Weeks 35–40 · how developers work in 2027",
    skills: ["AI coding assistants, used well", "Calling LLM APIs",
      "Prompting & structured output", "Embeddings & search basics",
      "Agents & tool calling (MCP)", "Reviewing AI code like a senior"],
    project: "Project: add one genuinely useful AI feature to your app."
  }
];
const roadmap = document.getElementById("roadmap");
const fill = document.getElementById("progressFill");
const text = document.getElementById("progressText");
const total = STAGES.reduce((n, s) => n + s.skills.length, 0);

function render() {
  roadmap.innerHTML = "";
  STAGES.forEach((stage, i) => {
    const el = document.createElement("section");
    el.className = "stage" + (i === 0 ? " open" : "");
    el.innerHTML = `
      <div class="stage-head">
        <div class="stage-num">${i + 1}</div>
        <div>
          <div class="stage-title">${stage.title}</div>
          <div class="stage-meta">${stage.meta}</div>
        </div>
        <div class="stage-count" data-count></div>
        <div class="chev">▾</div>
      </div>
      <div class="stage-body">
        ${stage.skills.map(s => `
          <div class="skill">
            <input type="checkbox" id="s${i}-${s}">
            <label for="s${i}-${s}">${s}</label>
          </div>`).join("")}
        <div class="project-tip">${stage.project}</div>
      </div>`;
    el.querySelector(".stage-head").addEventListener("click", () => {
      el.classList.toggle("open");
    });
    roadmap.appendChild(el);
  });
  document.querySelectorAll(".skill input").forEach(cb => {
    cb.addEventListener("change", updateProgress);
  });
  updateProgress();
}

function updateProgress() {
  const boxes = [...document.querySelectorAll(".skill input")];
  const done = boxes.filter(b => b.checked).length;
  const pct = Math.round(done / total * 100);
  fill.style.width = pct + "%";
  text.textContent = `${done} of ${total} skills — ${pct}%`;
  document.querySelectorAll(".stage").forEach(stage => {
    const own = [...stage.querySelectorAll(".skill input")];
    const ownDone = own.filter(b => b.checked).length;
    stage.querySelector("[data-count]").textContent = `${ownDone}/${own.length}`;
    stage.classList.toggle("done", ownDone === own.length);
  });
}

render();
