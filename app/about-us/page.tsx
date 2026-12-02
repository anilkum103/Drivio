import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Homepage from "../homepage";
import AboutPage from "./about-page";

export const metadata: Metadata = {
  title: "About Drivio | B2B Website Design Agency",
  description: "Meet the team bringing clarity, better stories, and high-performing websites to B2B brands.",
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
      <AboutPage />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footer }} />
      <Homepage />
    </div>
  );
}