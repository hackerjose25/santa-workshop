import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import "./sleigh.css";
import "./debate.css";
export const metadata: Metadata = { title: "Santa's Workshop | Three elves. One perfect gift.", description: "Find thoughtful gifts with three debating AI elves and Santa's final verdict." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
