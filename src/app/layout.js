import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import GlowCursor from "../components/GlowCursor";
import Preloader from "../components/Preloader";
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "DroneTV | India's AI-Powered Drone Intelligence Platform",
  description: "Explore the future of drone technology with AI-powered GIS mapping, intelligent data analysis, and an integrated drone marketplace.",
  keywords: ["drones India", "GIS mapping", "AI drones", "agricultural drones", "drone marketplace"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col bg-background text-foreground`}>
        <Preloader />
        <GlowCursor />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
