"use client";
import { H1, Paragraph } from "@/components/ui/typography";
import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { GalleryGrid } from "./gallery-grid";
import { GalleryTabs } from "./gallery-tabs";
import type { ImageType } from "./types";

// Lightbox + its plugins/CSS only download when someone opens an image
const GalleryLightbox = dynamic(() => import("./gallery-lightbox"), {
  ssr: false,
});

export type { ImageType };

const ALL_CATEGORY = "All";

type Props = {
  images: ImageType[];
};

const Gallery = ({ images }: Props) => {
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);
  const [index, setIndex] = useState<number>(-1); // -1 = lightbox closed
  const [lightboxMounted, setLightboxMounted] = useState<boolean>(false);

  const categories = useMemo(
    () => [
      ALL_CATEGORY,
      ...new Set(images.map((img) => img.categories).filter(Boolean)),
    ],
    [images],
  );

  const filteredImages = useMemo(
    () =>
      activeCategory === ALL_CATEGORY
        ? images
        : images.filter((img) => img.categories === activeCategory),
    [images, activeCategory],
  );

  const slides = useMemo(
    () =>
      filteredImages.map((image) => ({
        src: image.url,
        title: image.title,
        description: image.categories,
      })),
    [filteredImages],
  );

  const selectCategory = useCallback((category: string) => {
    setActiveCategory(category);
    setIndex(-1);
  }, []);

  const openLightbox = useCallback((i: number) => {
    setLightboxMounted(true); // loads the lightbox chunk on first open
    setIndex(i);
  }, []);

  const closeLightbox = useCallback(() => setIndex(-1), []);

  return (
    <section className="container py-16">
      <div className="mb-10 text-center">
        <H1 className="text-3xl md:text-3xl">Our Gallery</H1>
        <Paragraph className="mt-2 text-md">
          Moments from our workshops, events, and the ACES community.
        </Paragraph>
      </div>

      <GalleryTabs
        categories={categories}
        activeCategory={activeCategory}
        onSelect={selectCategory}
      />

      <GalleryGrid images={filteredImages} onOpen={openLightbox} />

      {lightboxMounted && (
        <GalleryLightbox
          slides={slides}
          index={index}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
};

export { Gallery };