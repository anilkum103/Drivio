import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import "./site-system.css";
import styles from "./content/styles.json";

export const metadata: Metadata = {
  title: "Drivio | Website Design & Development Agency",
  description: "Drivio helps brands grow with strategic website design, development, and conversion optimization.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning
      className="VEU71W_className _4L_FiG_className VEU71W_variable _4L_FiG_variable light-theme"
      style={{ "--font-mono": "'Geist Mono', ui-monospace, monospace", "--font-sans": "'GeistSans', 'GeistSans Fallback'", colorScheme: "light" } as CSSProperties}>
      <head>
        {styles.map((href) => (
          // Preserve the reference CSS cascade and its local font URLs.
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      {/* Extensions can inject body attributes before hydration (e.g. cz-shortcut-listen). */}
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
