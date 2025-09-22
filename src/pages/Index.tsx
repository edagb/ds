import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { useEffect, useState } from "react";

import img1 from "@/assets/art/main/086A6174.jpg";
import img1Webp from "@/assets/art/main/086A6174.webp";
import img1Webp1280 from "@/assets/art/main/086A6174-1280.webp";
import img2 from "@/assets/art/main/086A6768.jpg";
import img2Webp from "@/assets/art/main/086A6768.webp";
import img2Webp1280 from "@/assets/art/main/086A6768-1280.webp";
import img3 from "@/assets/art/main/1746651772677.jpg";
import img3Webp from "@/assets/art/main/1746651772677.webp";
import img3Webp1280 from "@/assets/art/main/1746651772677-1280.webp";
import img4 from "@/assets/art/main/IMG-20250104-WA0000.jpg";
import img4Webp from "@/assets/art/main/IMG-20250104-WA0000.webp";
import img4Webp1280 from "@/assets/art/main/IMG-20250104-WA0000-1280.webp";
import img5 from "@/assets/art/main/1746642876395.jpg";
import img5Webp from "@/assets/art/main/1746642876395.webp";
import img5Webp1280 from "@/assets/art/main/1746642876395-1280.webp";

const Index = () => {
  const slides = [
    { jpg: img1, webp: img1Webp, srcset: `${img1Webp1280} 1280w, ${img1Webp} 1920w` },
    { jpg: img2, webp: img2Webp, srcset: `${img2Webp1280} 1280w, ${img2Webp} 1920w` },
    { jpg: img3, webp: img3Webp, srcset: `${img3Webp1280} 1280w, ${img3Webp} 1920w` },
    { jpg: img4, webp: img4Webp, srcset: `${img4Webp1280} 1280w, ${img4Webp} 1920w` },
    { jpg: img5, webp: img5Webp, srcset: `${img5Webp1280} 1280w, ${img5Webp} 1920w` },
  ];

  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);

  // Автопрокрутка каждые 4 сек
  useEffect(() => {
    if (!api) return;
    const timer = setInterval(() => {
      api.scrollNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [api]);

  // Обновление индикаторов при переключении
  useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };
    api.on("select", onSelect);
    onSelect();
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <Layout>
      {/* Hero Section with Slider */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Slider */}
        <div className="absolute inset-0">
          <Carousel className="w-full h-screen" opts={{ loop: true }} setApi={setApi}>
            <CarouselContent className="h-screen">
              {slides.map((s, idx) => (
                <CarouselItem key={idx} className="h-screen p-0">
                  <picture>
                    <source srcSet={s.srcset} sizes="100vw" type="image/webp" />
                    <img
                      src={s.jpg}
                      alt="Artwork"
                      className="w-full h-screen object-cover"
                      loading={idx === 0 ? "eager" : "lazy"}
                      fetchPriority={idx === 0 ? ("high" as const) : undefined}
                      decoding={idx === 0 ? "sync" : "async"}
                    />
                  </picture>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute inset-x-0 bottom-6 flex items-center justify-between px-6 pointer-events-none">
              <div className="pointer-events-auto">
                <CarouselPrevious className="bg-white/30 hover:bg-white/40 border-white/40 text-white" />
              </div>
              <div className="pointer-events-auto">
                <CarouselNext className="bg-white/30 hover:bg-white/40 border-white/40 text-white" />
              </div>
            </div>
            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => api?.scrollTo(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${current === i ? "bg-white" : "bg-white/50"
                    }`}
                />
              ))}
            </div>
          </Carousel>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
            Davit & Syuzanna
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Together in Life & Art -  preserving the legacy of classical realism
          </p>
          <Link to="/artwork">
            <Button variant="outlineWhite" size="lg" className="text-lg px-8 py-6">
              View Work
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
