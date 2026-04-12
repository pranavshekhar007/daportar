import "./globals.css";

const site =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL
    : "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Daportar Packaging | Sustainable Custom Packaging",
    template: "%s | Daportar Packaging",
  },
  description:
    "Premium sustainable packaging: cups and bowls, kraft bags, fast-food packaging, and bagasse tableware. Browse the catalog and request a quote.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Daportar Packaging",
    title: "Daportar Packaging | Sustainable Custom Packaging",
    description:
      "Factory-direct packaging catalog with cups, bowls, bags, and eco tableware.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
