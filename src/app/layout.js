import "./globals.css";

export const metadata = {
  title: "Verdure Packaging | Sustainable Custom Packaging",
  description:
    "Premium sustainable packaging solutions for modern brands. Custom cups, takeaway boxes, and bagasse products with a refined landing page experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
