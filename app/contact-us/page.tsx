import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import ContactPage from "./contact-page";

export const metadata: Metadata = {
  title: "Contact Us | Drivio",
  description: "Book a free 30-minute strategy session with Drivio.",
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
      <ContactPage />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footer }} />
    </div>
  );
}
