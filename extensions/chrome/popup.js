const apiInput = document.querySelector("#apiUrl");
const statusLabel = document.querySelector("#apiStatus");
const message = document.querySelector("#message");

chrome.storage.local.get(["superMonjedApi"], ({ superMonjedApi }) => {
  if (superMonjedApi) apiInput.value = superMonjedApi;
  refresh();
});

apiInput.addEventListener("change", () => {
  chrome.storage.local.set({ superMonjedApi: apiInput.value.replace(/\/$/, "") });
  refresh();
});

async function refresh() {
  const base = apiInput.value.replace(/\/$/, "");
  chrome.storage.local.set({ superMonjedApi: base });
  try {
    const [statusRes, tasksRes, fleetRes] = await Promise.all([
      fetch(`${base}/swarm/status`),
      fetch(`${base}/swarm/tasks`),
      fetch(`${base}/swarm/fleet`),
    ]);
    if (!statusRes.ok || !tasksRes.ok || !fleetRes.ok) throw new Error("API error");
    const [status, tasks, fleet] = await Promise.all([
      statusRes.json(),
      tasksRes.json(),
      fleetRes.json(),
    ]);
    document.querySelector("#agentCount").textContent = status.agents?.length ?? 0;
    document.querySelector("#taskCount").textContent = tasks.tasks?.length ?? 0;
    document.querySelector("#fleetCount").textContent = fleet.fleet?.length ?? 0;
    statusLabel.textContent = "online";
    statusLabel.style.color = "#2dd4bf";
  } catch {
    statusLabel.textContent = "offline";
    statusLabel.style.color = "#fb7185";
  }
}

document.querySelector("#missionForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const base = apiInput.value.replace(/\/$/, "");
  const payload = {
    title: document.querySelector("#title").value.trim(),
    objective: document.querySelector("#objective").value.trim(),
    priority: document.querySelector("#priority").value,
  };
  try {
    const response = await fetch(`${base}/swarm/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error("Mission rejected");
    message.textContent = "Swarm mission launched.";
    event.target.reset();
    refresh();
  } catch {
    message.textContent = "Unable to reach the live swarm API.";
  }
});
