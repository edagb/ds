import { useMemo, useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";

// Источники из public (доступны как абсолютные пути)
const davitList = [
  { title: "Spring of Armenia", year: "2021", medium: "oil on linen", size: "150 x 260 cm", slug: "spring of armenia" },
  { title: "Golden rooster", year: "2023", medium: "oil on linen", size: "40 x 50 cm", slug: "Golden rooster" },
  { title: "Pansies", year: "2024", medium: "oil on linen", size: "40 x 50 cm", slug: "Pansies" },
  { title: "Life", year: "2019", medium: "oil on linen", size: "40 x 50 cm", slug: "Life" },
  { title: "Tulips", year: "2024", medium: "oil on canvas", size: "40 x 50 cm", slug: "Tulips" },
  { title: "After hunting", year: "2024", medium: "oil on linen", size: "60 x 100 cm", slug: "After hunting" },
  { title: "The old hunter", year: "2023", medium: "oil on linen", size: "100 x 140 cm", slug: "The old hunter" },
];

const syuzannaList = [
  { title: "Ani", year: "2020", medium: "oil on linen", size: "145 x 170 cm", slug: "Ani" },
  { title: "Armenian still life", year: "2019", medium: "oil on linen", size: "110 x 170 cm", slug: "Armenian still life" },
  { title: "Summer night", year: "2021", medium: "oil on linen", size: "140 x 220 cm", slug: "Summer night" },
  { title: "Marta", year: "2024", medium: "oil on linen", size: "40 x 50 cm", slug: "Marta" },
  { title: "Marta (frame)", year: "2024", medium: "oil on wood", size: "30 x 40 cm", slug: "Marta (frame)" },
  { title: "Armenian pomegranates", year: "2024", medium: "oil", size: "30 x 40 cm", slug: "Armenian pomegranates" },
];

const Artwork = () => {
  const [activeArtist, setActiveArtist] = useState<"davit" | "syuzanna">("davit");
  const [open, setOpen] = useState(false);
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const [activeTitle, setActiveTitle] = useState<string | null>(null);

  const list = useMemo(() => (activeArtist === "davit" ? davitList : syuzannaList), [activeArtist]);
  const base = useMemo(() => `/art/${activeArtist}`, [activeArtist]);

  const onOpen = (slug: string, title: string) => {
    setActiveSrc(`${base}/full/${slug}.webp`);
    setActiveTitle(title);
    setOpen(true);
  };

  return (
    <Layout>
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Artwork
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Two voices, one vision: explore still life and figurative masterpieces.
            </p>
          </div>

          {/* Artist Selection Buttons */}
          <div className="flex justify-center mb-12">
            <div className="bg-card rounded-lg p-2 shadow-soft">
              <Button
                variant={activeArtist === "davit" ? "default" : "ghost"}
                onClick={() => setActiveArtist("davit")}
                className="mr-2 hover:text-primary hover:bg-transparent"
              >
                Davit Davtyan
              </Button>
              <Button
                variant={activeArtist === "syuzanna" ? "default" : "ghost"}
                onClick={() => setActiveArtist("syuzanna")}
                className="hover:text-primary hover:bg-transparent"
              >
                Syuzanna Tarverdyan
              </Button>
            </div>
          </div>

          {/* Artwork Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {list.map((art) => (
              <div key={art.slug} className="bg-card rounded-lg overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300">
                <button
                  type="button"
                  className="w-full aspect-[4/3] bg-muted"
                  onClick={() => onOpen(art.slug, art.title)}
                  aria-label={`Open ${art.title}`}
                >
                  <img
                    src={`${base}/preview/${art.slug}.webp`}
                    alt={art.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {art.title}
                  </h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>{art.year}</p>
                    <p>{art.medium}</p>
                    <p>{art.size}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-5xl p-0 bg-transparent border-0 shadow-none">
          {activeSrc && (
            <img src={activeSrc} alt={activeTitle ?? "Artwork"} className="w-full h-auto" />
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Artwork;