import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Chili AI",
  description: "Your friendly AI study companion."
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}