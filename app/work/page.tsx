import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Homepage from "../homepage";
import WorkPage from "./work-page";

export const metadata: Metadata = {
  title: "Our Work | Drivio",
  description: "Explore selected website projects across e-commerce, finance, food, advisory, and industry.",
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
      <WorkPage />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footer }} />
      <Homepage />
    </div>
  );
}