import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Corpinfo — Opportunities for NYSC Members", description: "Discover graduate trainee programmes, jobs, scholarships, skills and learning opportunities." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
