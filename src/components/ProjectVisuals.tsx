import { useId } from "react";
import type { VisualId } from "../data/projects";
import {
  AVAILABLE_PROJECT_IMAGES,
  renderFallbackVisual,
  resolveVisualImagePath,
  VisualImageFrame,
} from "./visuals";

export type { VisualId };

interface ProjectVisualProps {
  id: VisualId;
  imageSrc?: string;
  alt?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function ProjectVisual({
  id,
  imageSrc,
  alt,
  title,
  subtitle,
  className = "",
}: ProjectVisualProps) {
  const uid = useId().replace(/:/g, "");
  const resolvedSrc = resolveVisualImagePath(id, imageSrc);
  const preferFallback = !AVAILABLE_PROJECT_IMAGES.has(resolvedSrc);
  const fallback = renderFallbackVisual(id, uid, title, subtitle);

  return (
    <div className={`w-full h-full select-none overflow-hidden ${className}`}>
      <VisualImageFrame
        imageSrc={resolvedSrc}
        alt={alt ?? title ?? `${id} project preview`}
        fallback={fallback}
        preferFallback={preferFallback}
      />
    </div>
  );
}
