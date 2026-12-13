export const RISK_COLOR = {
  high: "#e11d48",
  medium: "#f59e0b",
  low: "#0d9488",
};

export function riskColor(level) {
  return RISK_COLOR[level] ?? "#94a3b8";
}
