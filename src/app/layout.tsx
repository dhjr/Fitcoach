import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "FitCoach AI | Your Personalized Fitness Journey",
  description: "Log workouts, track stats, and get AI-powered motivation to crush your fitness goals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased overflow-x-hidden`}>
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.1),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(236,72,153,0.1),transparent_50%)]" />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
