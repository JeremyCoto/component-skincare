import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Component Skincare",
  description: "A shoppable skincare wall of twelve SVG products that turns into a full product page.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
