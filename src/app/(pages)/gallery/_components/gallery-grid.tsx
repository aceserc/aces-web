import { Paragraph } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { memo, useMemo } from "react";
import type { ImageType } from "./types";

const BLOCK_SIZE = 10; // one full mosaic pattern
const IMAGE_QUALITY = 90;

const BIG_SIZES = "(max-width: 1600px) 50vw, 800px";
const SMALL_SIZES = "(max-width: 1600px) 25vw, 400px";

const TILES = [
  { className: "col-span-2 row-span-2", sizes: BIG_SIZES },
  { className: "", sizes: SMALL_SIZES },
  { className: "", sizes: SMALL_SIZES },
  { className: "", sizes: SMALL_SIZES },
  { className: "", sizes: SMALL_SIZES },
  { className: "col-start-1 row-start-3", sizes: SMALL_SIZES },
  { className: "col-start-2 row-start-3", sizes: SMALL_SIZES },
  { className: "col-start-1 row-start-4", sizes: SMALL_SIZES },
  { className: "col-start-2 row-start-4", sizes: SMALL_SIZES },
  {
    className: "col-start-3 row-start-3 col-span-2 row-span-2",
    sizes: BIG_SIZES,
  },
] as const;

const toBlocks = <T,>(items: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
    items.slice(i * size, (i + 1) * size),
  );

type TileProps = {
  image: ImageType;
  index: number;
  className: string;
  sizes: string;
  priority: boolean;
  onOpen: (index: number) => void;
};

const Tile = memo(
  ({ image, index, className, sizes, priority, onOpen }: TileProps) => (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-md bg-muted",
        className,
      )}
    >
      <Image
        src={image.url}
        alt={image.title}
        fill
        sizes={sizes}
        quality={IMAGE_QUALITY}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 bottom-2 z-10 mx-auto w-fit max-w-full translate-y-2 truncate rounded-md bg-foreground px-3 py-1.5 text-center text-xs font-medium text-background opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {image.title}
      </span>
    </button>
  ),
);
Tile.displayName = "Tile";

type Props = {
  images: ImageType[];
  onOpen: (index: number) => void;
};

const GalleryGrid = ({ images, onOpen }: Props) => {
  const blocks = useMemo(() => toBlocks(images, BLOCK_SIZE), [images]);

  if (blocks.length === 0) {
    return (
      <Paragraph className="py-16 text-center">
        No photos in this category yet.
      </Paragraph>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
      {blocks.map((block, blockIndex) => (
        <div
          key={block[0].url}
          className="grid aspect-[457/360] grid-cols-4 grid-rows-4 gap-2"
        >
          {block.map((image, i) => (
            <Tile
              key={image.url}
              image={image}
              index={blockIndex * BLOCK_SIZE + i}
              className={TILES[i].className}
              sizes={TILES[i].sizes}
              priority={blockIndex < 2 && i === 0}
              onOpen={onOpen}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export { GalleryGrid };
