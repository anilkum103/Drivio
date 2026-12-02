import { readFile } from "node:fs/promises";
import path from "node:path";
import Homepage from "./homepage";
import HomeSections, { ConnectedApproach, SelectedProjects, ResultsSection, TenWeekProgram } from "./home-sections";
import HomeBanner from "./home-banner";
import ClientMarquee from "./client-marquee";
import "./home-sections.css";
import "./home-results.css";

export default async function Home() {
  const [header, footer] = await Promise.all([
    readFile(path.join(process.cwd(), "app/content/site-header.html"), "utf8"),
    readFile(path.join(process.cwd(), "app/content/site-footer.html"), "utf8"),
  ]);
  return (
    <div id="homepage-content" className="home-page" style={{ display: "contents" }} suppressHydrationWarning>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: header }} />
      <main id="geist-skip-nav">
        <HomeBanner />
        <ClientMarquee />
        <ConnectedApproach />
        <SelectedProjects />
        <ResultsSection />
        <TenWeekProgram />
        <HomeSections />
      </main>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footer }} />
      <Homepage />
    </div>
  );
}
