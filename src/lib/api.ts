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

export function apiConfigured() {
  return Boolean(API_URL);
}

export async function searchPlaces(query: string, campus: string, signal?: AbortSignal) {
  if (!API_URL) throw new Error("Atlas API is not configured");
  const params = new URLSearchParams({ q: query, campus, limit: "20" });
  const response = await fetch(`${API_URL}/v1/places?${params}`, {
    signal,
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Search failed (${response.status})`);
  return (await response.json()) as { places: AtlasPlace[]; total: number };
}

export async function fetchCampusSnapshot(campus: string, signal?: AbortSignal) {
  if (!API_URL) throw new Error("Atlas API is not configured");
  const response = await fetch(`${API_URL}/v1/campuses/${campus}/snapshot`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`Snapshot request failed (${response.status})`);
  return (await response.json()) as CampusSnapshot;
}

export async function sendFeedback(payload: {
  type: "general" | "bug" | "feature" | "usability";
  message: string;
  campusSlug: string;
}) {
  if (!API_URL) throw new Error("Atlas API is not configured");
  const response = await fetch(`${API_URL}/v1/feedback`, {
    method: "POST",
    headers: { "content-type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message ?? "Could not send feedback");
  return data as { id: string; status: string };
}

export async function sendReport(payload: {
  targetType: "place" | "path" | "campus" | "other";
  campusSlug: string;
  issueType: "wrong_name" | "wrong_location" | "missing_place" | "wrong_entrance" | "blocked_path" | "restricted_path" | "duplicate" | "other";
  note?: string;
}) {
  if (!API_URL) throw new Error("Atlas API is not configured");
  const response = await fetch(`${API_URL}/v1/reports`, {
    method: "POST",
    headers: { "content-type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message ?? "Could not submit report");
  return data as { id: string; status: string };
}
