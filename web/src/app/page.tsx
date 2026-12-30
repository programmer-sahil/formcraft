import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LandingContent } from "@/components/landing-content";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <LandingContent />
      <Footer />
    </div>
  );
}
