export type CoverageStatus = "not_verified" | "partial" | "verified";

export type Campus = {
  slug: string;
  name: string;
  shortName: string;
  aliases: string[];
  coverageStatus: CoverageStatus;
  mapCenter: [number, number] | null;
  dataVersion: string | null;
  updatedAt: string | null;
};

export const campuses: Campus[] = [
  { slug: "naraguta", name: "Naraguta Campus", shortName: "Naraguta", aliases: ["Main Campus"], coverageStatus: "not_verified", mapCenter: null, dataVersion: null, updatedAt: null },
  { slug: "bauchi-road", name: "Bauchi Road Campus", shortName: "Bauchi Road", aliases: [], coverageStatus: "not_verified", mapCenter: null, dataVersion: null, updatedAt: null },
  { slug: "township", name: "Township (Gangare) Campus", shortName: "Township", aliases: ["Gangare"], coverageStatus: "not_verified", mapCenter: null, dataVersion: null, updatedAt: null },
  { slug: "lamingo", name: "Lamingo Campus", shortName: "Lamingo", aliases: [], coverageStatus: "not_verified", mapCenter: null, dataVersion: null, updatedAt: null },
];

export function getCampus(slug: string) {
  return campuses.find((campus) => campus.slug === slug) ?? null;
}
