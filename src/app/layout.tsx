import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Instrument Sans, la seule police du site. Le fichier est dans le projet :
 * aucune requête vers Google. `variable` la rend disponible dans le CSS sous
 * le nom --police (voir globals.css).
 */
const instrumentSans = localFont({
  src: "./polices/instrument-sans.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--police",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.titre, template: `%s – ${site.nom}` },
  description: site.description,
};

/** Layout racine : <html>, <body>, la police et le CSS commun. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={instrumentSans.variable}>
      <body>{children}</body>
    </html>
  );
}
