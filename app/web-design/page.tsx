import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Homepage from "../homepage";
import WebDesignPage from "./web-design-page";

export const metadata: Metadata = {
  title: "Web Design | Drivio",
  description: "Beautiful, high-performing SaaS websites. Explore our design, development, and optimization services, client transformations, and process.",
};

export default async function Page() {
  const contentPath = path.join(process.cwd(), "app/content");
  const [header, footer] = await Promise.all([
    readFile(path.join(contentPath, "site-header.html"), "utf8"),
    readFile(path.join(contentPath, "site-footer.html"), "utf8"),
  ]);
  return (
    <div id="homepage-content" style={{ display: "contents" }} suppressHydrationWarning>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: header }} />
      <WebDesignPage />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footer }} />
      <Homepage />
    </div>
  );
}
