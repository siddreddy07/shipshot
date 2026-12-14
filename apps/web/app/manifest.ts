import type { MetadataRoute } from "next";
import { about } from "@/lib/site";

// Used when someone adds the site to their phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "shipshot",
    short_name: "shipshot",
    description: about,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0b",
    theme_color: "#0b0b0b",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
