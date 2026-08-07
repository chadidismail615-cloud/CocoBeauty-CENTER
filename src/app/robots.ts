import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://cocobeautybar.ma/sitemap.xml",
    host: "https://cocobeautybar.ma",
  };
}
