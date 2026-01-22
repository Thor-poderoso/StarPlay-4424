import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { StarsBackground } from "../ui/StarsBackground";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#0A0A1B] relative overflow-x-hidden">
      <StarsBackground />
      <Navbar />
      <main className="pt-16 md:pt-20 relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
