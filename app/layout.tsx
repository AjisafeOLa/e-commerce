import type { Metadata } from "next";
import "./globals.css";
import "./a2g.css";

export const metadata: Metadata = {
  title: {
    default: "A2G Jeweler",
    template: "%s | A2G Jeweler",
  },
  description: "Shop luxury watches, gold jewelry, chains, bracelets and fine jewelry in Nigeria.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG">
      <body>{children}</body>
    </html>
  );
}
