import { useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Download, ExternalLink, Play } from "lucide-react";

interface Addon {
  id: number;
  title: string;
  description: string;
  video: string;
  downloadUrl: string;
}

const addons: Addon[] = [
  {
    id: 1,
    title: "Torch Mobs Alert",
    description:
      "An addon that sends an alert about enemy mobs to protect your base; you place a special torch, and it warns you when a mob approaches.",
    video: "/torch-mobs-alert.mp4",
    downloadUrl: "https://github.com/Ldiax/SpecialTorch",
  },
  {
    id: 2,
    title: "Alchemy Totem",
    description:
      "A totem that when you right click it with a potion, it will give the effect of it to nearby players.",
    video: "/alchemy-totem.mp4",
    downloadUrl: "https://github.com/Ldiax/Alchemy-Totem",
  },
  {
    id: 3,
    title: "Vein Mining",
    description:
      "When you find ores, mine them all at once, fully optimized by mining 1 block per tick.",
    video: "/vein-mining.mp4",
    downloadUrl: "https://github.com/Ldiax/VeinMining",
  },
];

const AddonsGallery = () => {
  const [selectedAddon, setSelectedAddon] = useState<Addon | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const handleOpenModal = (addon: Addon) => {
    setSelectedAddon(addon);
  };

  const handleCloseModal = (open: boolean) => {
    if (!open) {
      modalVideoRef.current?.pause();
      setSelectedAddon(null);
    }
  };

  return (
    <section id="addons" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-primary">Addons</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Explore my collection of Minecraft Bedrock addons, each crafted with
            attention to detail and gameplay balance.
          </p>
        </div>

        {/* Addons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {addons.map((addon) => (
            <Card
              key={addon.id}
              className="gaming-card bg-card border-border/50 overflow-hidden group"
            >
              {/* Addon video */}
              <div
                className="relative aspect-video overflow-hidden bg-secondary cursor-pointer"
                onClick={() => handleOpenModal(addon)}
              >
                <video
                  src={addon.video}
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0;
                  }}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60 pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="bg-black/60 rounded-full p-3">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
              </div>

              <CardHeader className="pb-2">
                <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                  {addon.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <CardDescription className="text-muted-foreground line-clamp-3">
                  {addon.description}
                </CardDescription>
              </CardContent>

              <CardFooter className="pt-0">
                <Button
                  className="w-full gap-2 group-hover:glow-primary transition-all"
                  asChild
                >
                  <a
                    href={addon.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="w-4 h-4" />
                    Download
                    <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Video modal */}
      <Dialog open={!!selectedAddon} onOpenChange={handleCloseModal}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-border/50">
          <DialogTitle className="sr-only">{selectedAddon?.title}</DialogTitle>
          {selectedAddon && (
            <video
              ref={modalVideoRef}
              src={selectedAddon.video}
              controls
              autoPlay
              className="w-full aspect-video"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default AddonsGallery;
