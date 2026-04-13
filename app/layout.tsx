import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "World Monitor - Real-Time Global Intelligence Dashboard",
  description: "Real-time global intelligence platform. Conflicts, markets, military, OSINT in one view.",
  keywords: "global intelligence, geopolitical dashboard, world news, market data, military bases, nuclear facilities, conflict zones, real-time monitoring",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ overflow: 'hidden', height: '100vh' }}>
        {children}
      </body>
    </html>
  );
}
