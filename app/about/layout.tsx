import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Vashu Mandora",
  description:
    "Learn more about Vashu Mandora, a passionate Full-Stack Developer with expertise in Next.js, Python, FastAPI, and AI solutions.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
