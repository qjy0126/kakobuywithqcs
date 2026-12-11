import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";

export const metadata: Metadata = {
  title: "Latest Guides",
  description: "Kakobuy haul guides, QC tips, and shipping insights for 2026.",
};

export default function BlogPage() {
  return <BlogList title="Latest Kakobuy Guides & 2026 Market Insights" />;
}
