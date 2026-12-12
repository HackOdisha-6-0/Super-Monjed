const vscode = require("vscode");

async function apiRequest(path, options = {}) {
  const apiUrl = vscode.workspace
    .getConfiguration("superMonjed")
    .get("apiUrl", "http://127.0.0.1:8000")
    .replace(/\/$/, "");
  const response = await fetch(`${apiUrl}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });
  if (!response.ok) throw new Error(`Super MONJED API returned ${response.status}`);
  return response.json();
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("superMonjed.openSwarm", async () => {
      const dashboardUrl = vscode.workspace
        .getConfiguration("superMonjed")
        .get("dashboardUrl");
      await vscode.env.openExternal(vscode.Uri.parse(dashboardUrl));
    }),

    vscode.commands.registerCommand("superMonjed.createMission", async () => {
      const title = await vscode.window.showInputBox({
        prompt: "Mission title",
        validateInput: (value) => value.trim().length >= 3 ? null : "Enter at least 3 characters",
      });
      if (!title) return;

      const objective = await vscode.window.showInputBox({
        prompt: "Objective for the swarm",
        validateInput: (value) => value.trim().length >= 3 ? null : "Enter at least 3 characters",
      });
      if (!objective) return;

      const priority = await vscode.window.showQuickPick(
        ["normal", "high", "critical"],
        { placeHolder: "Mission priority" }
      );
      if (!priority) return;

      try {
        const task = await apiRequest("/swarm/tasks", {
          method: "POST",
          body: JSON.stringify({ title, objective, priority }),
        });
        vscode.window.showInformationMessage(`Swarm mission launched: ${task.title}`);
      } catch (error) {
        vscode.window.showErrorMessage(error.message);
      }
    }),

    vscode.commands.registerCommand("superMonjed.showStatus", async () => {
      try {
        const status = await apiRequest("/swarm/status");
        const active = status.agents.filter((agent) => agent.status === "active").length;
        vscode.window.showInformationMessage(
          `Super MONJED Swarm: ${active}/${status.agents.length} agents active, ${status.active_tasks} missions active`
        );
      } catch (error) {
        vscode.window.showErrorMessage(error.message);
      }
    })
  );
}

function deactivate() {}
module.exports = { activate, deactivate };
