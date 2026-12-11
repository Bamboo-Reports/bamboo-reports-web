import cover from "@/assets/ai-in-india-retail-consumer-gccs-2026-cover.webp";
import { cn } from "@/lib/utils";

/**
 * The cover of AI in India's Retail & Consumer GCCs, the same one its report
 * page shows. Set its width with a class; the height follows from the
 * cover's own A4 proportions.
 */
const RetailReportCover = ({ className, priority = false }: { className?: string; priority?: boolean }) => (
  <img
    src={cover.src}
    alt="Report cover: AI in India’s Retail & Consumer GCCs, December 2026 Edition, by Bamboo Reports"
    width={1100}
    height={1556}
    loading={priority ? undefined : "lazy"}
    fetchPriority={priority ? "high" : undefined}
    decoding="async"
    className={cn("block h-auto rounded-md shadow-[0_18px_40px_rgba(12,14,18,0.18)]", className)}
  />
);

export default RetailReportCover;
