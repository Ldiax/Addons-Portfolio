import HeroSection from "@/components/HeroSection";
import AddonsGallery from "@/components/AddonsGallery";
import FreelanceBanner from "@/components/FreelanceBanner";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <AddonsGallery />
      <FreelanceBanner />
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
