import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Floom AI Demo | AI Pipeline Orchestration",
  description:
    "Interactive demo showcasing Floom — the open-source AI pipeline orchestration platform. Run text, image, and speech AI pipelines with a unified API.",
  keywords: ["Floom", "AI", "pipeline", "orchestration", "LLM", "demo"],
  openGraph: {
    title: "Floom AI Demo",
    description: "Interactive AI pipeline orchestration demo powered by Floom",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
