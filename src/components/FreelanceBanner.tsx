import { Button } from "@/components/ui/button";
import { Briefcase, ArrowRight } from "lucide-react";

const FreelanceBanner = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 border border-primary/30 p-8 md:p-12">
          {/* Background glow effects */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Looking for a Custom Addon?
                </h3>
                <p className="text-muted-foreground max-w-lg">
                  I'm available for freelance projects! Whether you need custom mobs, 
                  gameplay mechanics, or full addon development — let's bring your ideas to life.
                </p>
              </div>
            </div>

            <Button 
              size="lg" 
              className="glow-primary px-8 gap-2 shrink-0"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Hire Me
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreelanceBanner;
