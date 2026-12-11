import type { Metadata } from "next";
import "./globals.css";
import "./portal.css";
import "./sprint02.css";

export const metadata: Metadata = { title: "Super Intelligence — Living AI Policy", description: "A shared student–lecturer workflow for clear, assignment-specific AI guidance and communication." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
