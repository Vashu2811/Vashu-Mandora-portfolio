import type { Metadata } from "next";
import { BlogHeaderFeaturedPost01 } from "@/components/marketing/blog/BlogHeaderFeaturedPost01";

export const metadata: Metadata = {
  title: "Blog & Insights | Vashu Mandora",
  description:
    "Explore engineering insights on Next.js, AI chatbots, voice AI architectures, FastAPI, Python, and full-stack systems by Vashu Mandora.",
  openGraph: {
    title: "Blog & Insights | Vashu Mandora",
    description:
      "Articles, tutorials, and engineering insights on Next.js, AI systems, FastAPI, Python, and cloud architecture.",
    type: "website",
    url: "https://vashumandora.vercel.app/blog",
  },
};

export default function BlogPage() {
  return (
    <div className="pt-36 md:pt-38 pb-16">
      <BlogHeaderFeaturedPost01 />
    </div>
  );
}
