import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.igrejabatistabethel.com.br";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/telao", "/login"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
