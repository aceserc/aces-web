"use client";
import Lightbox, { type Slide } from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import {
  Captions,
  Download,
  Fullscreen,
  Thumbnails,
  Zoom,
} from "yet-another-react-lightbox/plugins";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

type Props = {
  slides: Slide[];
  index: number;
  onClose: () => void;
};

const PLUGINS = [Captions, Download, Fullscreen, Zoom, Thumbnails];
const CAPTIONS = { showToggle: true, descriptionTextAlign: "end" } as const;

const GalleryLightbox = ({ slides, index, onClose }: Props) => (
  <Lightbox
    plugins={PLUGINS}
    captions={CAPTIONS}
    index={index}
    open={index >= 0}
    close={onClose}
    slides={slides}
  />
);

export default GalleryLightbox;