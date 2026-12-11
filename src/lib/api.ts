const API_URL = process.env.NEXT_PUBLIC_ATLAS_API_URL?.replace(/\/$/, "");

export type AtlasPlace = {
  id?: string;
  slug: string;
  campusSlug: string;
  name: string;
  aliases?: string[];
  category: string;
  department?: string;
  description?: string;
  entranceNodeId?: string;
  location: { type: "Point"; coordinates: [number, number] };
  verificationStatus: "verified";
  sources?: { name: string; licence: string; attribution: string }[];
};
export type CampusSnapshot = {
  schemaVersion: number;
  campusSlug: string;
  version: number;
  generatedAt: string;
  counts: { places: number; nodes: number; edges: number };
  places: AtlasPlace[];
  nodes: unknown[];
  edges: unknown[];
};
export type WalkingRoute = {
  campusSlug: string;
  distanceMeters: number;
  estimatedWalkingMinutes: number;
  nodeIds: string[];
  edgeIds: string[];
  geometry: { type: "LineString"; coordinates: [number, number][] };
  confidence: string;
};
export type ShareSession = {
  id: string;
  createdAt: string;
  expiresAt: string;
  acceptedAt: string | null;
  revokedAt: string | null;
  lastUpdatedAt: string | null;
};

function apiUrl(path: string) {
  if (!API_URL) throw new Error("Atlas API is not configured");
  return `${API_URL}${path}`;
}
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(apiUrl(path), {
    ...init,
    credentials: "include",
    headers: { Accept: "application/json", ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers },
  });
  const data = await response.json().catch(() => ({})) as { message?: string; error?: string };
  if (!response.ok) throw new Error(data.message ?? data.error ?? `Request failed (${response.status})`);
  return data as T;
}
export function apiConfigured() { return Boolean(API_URL); }
export async function searchPlaces(query: string, campus: string, signal?: AbortSignal) {
  const params = new URLSearchParams({ q: query, campus, limit: "20" });
  return request<{ places: AtlasPlace[]; total: number }>(`/v1/places?${params}`, { signal, cache: "no-store" });
}
export async function fetchCampusSnapshot(campus: string, signal?: AbortSignal) {
  return request<CampusSnapshot>(`/v1/campuses/${campus}/snapshot`, { signal });
}
export async function sendFeedback(payload: { type: "general" | "bug" | "feature" | "usability"; message: string; campusSlug: string }) {
  return request<{ id: string; status: string }>("/v1/feedback", { method: "POST", body: JSON.stringify(payload) });
}
export async function sendReport(payload: { targetType: "place" | "path" | "campus" | "other"; campusSlug: string; issueType: "wrong_name" | "wrong_location" | "missing_place" | "wrong_entrance" | "blocked_path" | "restricted_path" | "duplicate" | "other"; note?: string; targetId?: string }) {
  return request<{ id: string; status: string }>("/v1/reports", { method: "POST", body: JSON.stringify(payload) });
}
export async function getWalkingRoute(campus: string, fromPlace: string, toPlace: string) {
  const params = new URLSearchParams({ campus, fromPlace, toPlace });
  return request<WalkingRoute>(`/v1/routes/walk?${params}`);
}
export async function requestSignInCode(email: string) {
  return request<{ ok: boolean; expiresInSeconds: number }>("/v1/auth/request-code", { method: "POST", body: JSON.stringify({ email }) });
}
export async function verifySignInCode(email: string, code: string) {
  return request<{ user: { id: string; email: string; createdAt: string } }>("/v1/auth/verify-code", { method: "POST", body: JSON.stringify({ email, code }) });
}
export async function fetchCurrentUser() {
  return request<{ user: { id: string; email: string; createdAt: string } }>("/v1/me");
}
export async function signOut() { return request<{ ok: boolean }>("/v1/auth/logout", { method: "POST" }); }
export async function fetchSavedPlaces() { return request<{ places: { campusSlug: string; slug: string }[] }>("/v1/me/saved-places"); }
export async function savePlaces(places: { campusSlug: string; slug: string }[]) {
  return request<{ places: { campusSlug: string; slug: string }[] }>("/v1/me/saved-places", { method: "PUT", body: JSON.stringify({ places }) });
}
export async function createLocationShare(expiresInHours: 1 | 8 | 24) {
  return request<{ id: string; token: string; expiresAt: string; recipientConsentRequired: boolean }>("/v1/shares", { method: "POST", body: JSON.stringify({ expiresInHours }) });
}
export async function fetchMyShares() { return request<{ shares: ShareSession[] }>("/v1/me/shares"); }
export async function updateSharedLocation(id: string, latitude: number, longitude: number, accuracyMeters?: number) {
  return request<{ updatedAt: string }>(`/v1/shares/${id}/location`, { method: "POST", body: JSON.stringify({ latitude, longitude, accuracyMeters }) });
}
export async function revokeLocationShare(id: string) {
  return request<{ revoked: boolean }>(`/v1/shares/${id}/revoke`, { method: "POST" });
}
export async function acceptLocationShare(token: string) {
  return request<{ accepted: boolean }>(`/v1/shares/${encodeURIComponent(token)}/accept`, { method: "POST" });
}
export async function fetchSharedLocation(token: string) {
  return request<{ accepted: boolean; location: { latitude: number; longitude: number; accuracyMeters: number | null } | null; lastUpdatedAt: string | null; expiresAt: string }>(`/v1/shares/${encodeURIComponent(token)}`);
}
export async function sendAssistantMessage(input: {
  campusSlug: string;
  messages: { role: "user" | "assistant"; content: string }[];
  location?: { latitude: number; longitude: number };
  shareLocation?: boolean;
}) {
  return request<{ answer: string; model: string; toolsUsed: string[] }>("/v1/ai/chat", { method: "POST", body: JSON.stringify(input) });
}
export async function fetchAssistantStatus() { return request<{ enabled: boolean; provider: string; model: string; tools: string[] }>("/v1/ai/status"); }
export async function adminRequest<T>(path: string, token: string, init: RequestInit = {}) {
  return request<T>(path, { ...init, headers: { "x-admin-token": token, ...init.headers } });
}
