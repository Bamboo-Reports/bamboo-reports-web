import TrustLogos from "@/components/TrustLogos";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import researchNxtLogo from "@/assets/researchnxt-logo.svg";

const ResearchNXT = () => (
  <Section surface="subtle" bordered>
    <Container className="flex flex-col gap-12">
      <SectionHeading
        title={
          <>
            Bamboo Reports is built{" "}
            {/* "by" stays with the logo so it never wraps alone. The wordmark
                sits in the text like a word, sized in em so it holds at every
                breakpoint. In its 16-unit viewBox the R runs from 2.01 to the
                baseline at 12.76, so:
                - height 1.05em makes that R exactly DM Sans's cap height (0.705em)
                - vertical-align -0.213em (1.05 × 3.24/16) puts the logo's baseline
                  on the text baseline; the NXT box hangs below like a descender
                vertical-align, unlike a relative offset, keeps the image inside
                the line box, so the heading's line height is unchanged. */}
            <span className="whitespace-nowrap">
              by{" "}
              <img
                src={researchNxtLogo.src}
                alt="Research NXT"
                width={researchNxtLogo.width}
                height={researchNxtLogo.height}
                className="inline-block h-[1.05em] w-auto align-[-0.213em]"
              />
            </span>
          </>
        }
        lede="A market research firm that works with 50+ global tech companies."
      />
      <div className="border-y border-line py-8">
        <TrustLogos eyebrow="" surface="subtle" />
      </div>
    </Container>
  </Section>
);

export default ResearchNXT;
