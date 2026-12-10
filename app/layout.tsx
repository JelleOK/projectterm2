import type { Metadata } from "next";
import "./globals.css";
import "./portal.css";

export const metadata: Metadata = { title: "Super Intelligence — Responsible AI in education", description: "A shared student–lecturer workflow for clear, assignment-specific AI guidance." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
