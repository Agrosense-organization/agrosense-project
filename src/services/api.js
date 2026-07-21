const API_BASE = "/api";

// ─── Core fetch helpers ───

async function fetchJson(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

async function fetchText(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }
  return response.text();
}

async function postJson(path, body) {
  return fetchJson(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

// ─── Health ───
export function getHealth() {
  return fetchText("/health");
}

// ─── Dashboard ───
export function getDashboardSummary() {
  return fetchJson("/dashboard");
}

// ─── Sensors ───
export function getSensors() {
  return fetchJson("/sensors");
}

export function getSensorById(id) {
  return fetchJson(`/sensors/${id}`);
}

// ─── Alerts ───
export function getAlerts() {
  return fetchJson("/alerts");
}

export function acknowledgeAlert(id) {
  return fetchJson(`/alerts/${id}/acknowledge`, { method: "PATCH" });
}

export function sendAlertNotification({ name, phone, email, alertType, message }) {
  return postJson("/alerts/notify", { name, phone, email, alertType, message });
}

// ─── Weather ───
export function getWeather() {
  return fetchJson("/weather");
}

export function getWeatherForecast() {
  return fetchJson("/weather/forecast");
}

// ─── Recommendations ───
export function getRecommendations() {
  return fetchJson("/recommendations");
}

// ─── Admin ───
export function getAdminMetrics() {
  return fetchJson("/admin/metrics");
}

export function getAdminUsers() {
  return fetchJson("/admin/users");
}

export function deleteAdminUser(id) {
  return fetchJson(`/admin/users/${id}`, { method: "DELETE" });
}

export function getAdminLogs() {
  return fetchJson("/admin/logs");
}
