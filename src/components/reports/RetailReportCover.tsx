import cover from "@/assets/ai-retail-consumer-gccs-2026-cover.webp";
import { cn } from "@/lib/utils";

/**
 * The cover of AI in India's Retail & Consumer GCCs. Set its width with a
 * class; the height follows from the cover's own proportions.
 */
const RetailReportCover = ({ className, priority = false }: { className?: string; priority?: boolean }) => (
  <img
    src={cover.src}
    alt="Report cover: AI in India’s Retail & Consumer GCCs, by Bamboo Reports, with the main GCC cities marked on a map of India"
    width={900}
    height={1165}
    loading={priority ? undefined : "lazy"}
    fetchPriority={priority ? "high" : undefined}
    decoding="async"
    className={cn("block h-auto rounded-md shadow-[0_18px_40px_rgba(12,14,18,0.18)]", className)}
  />
);

export default RetailReportCover;
