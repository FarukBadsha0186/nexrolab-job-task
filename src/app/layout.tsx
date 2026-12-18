import type { Metadata } from "next";
import "./styles.css";
export const metadata: Metadata = {
  title: "TravelOps — Agency workspace",
  description: "The modern workspace for travel agency operations.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
