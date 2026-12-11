import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Atlas — UniJos Campus Guide",
    short_name: "Atlas",
    description: "Find your way around the University of Jos.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f9",
    theme_color: "#e11d48",
    orientation: "portrait",
    icons: [],
  };
}
