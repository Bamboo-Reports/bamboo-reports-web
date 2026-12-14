import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MarketingHero } from "@/components/layout/B2BMarketingPage";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import CoverShelf, { type ShelfItem } from "@/components/resources/CoverShelf";
import abhishekPatel from "@/assets/experts/abhishek-patel.webp";
import adityaGupta from "@/assets/experts/aditya-gupta.webp";
import ashisJain from "@/assets/experts/ashis-jain.webp";
import garvitaSandhu from "@/assets/experts/garvita-sandhu.webp";
import protickBasu from "@/assets/experts/protick-basu.webp";
import geetanjaliChughKothari from "@/assets/experts/geetanjali-chugh-kothari.webp";
import shardaNenwaniGupta from "@/assets/experts/sharda-nenwani-gupta.webp";
import vineetDwivedi from "@/assets/experts/vineet-dwivedi.webp";
import vivekVeeraraghavan from "@/assets/experts/vivek-veeraraghavan.webp";

/** Interviews are hosted on researchnxt.com's Experts view, as the roundtables are. */
const RNXT_EXPERTS = "https://researchnxt.com/resources/experts-view";

/**
 * Card for one interview, titled as on researchnxt.com. The person's name,
 * role and company are already set in the thumbnail, so the card doesn't
 * repeat them.
 */
const interview = (
  project: string,
  slug: string,
  title: string,
  cover: { src: string },
): ShelfItem => ({
  href: `${RNXT_EXPERTS}/${project}/${slug}`,
  title,
  cover: cover.src,
  external: true,
});

const COMMUTE = "navigating-corporate-commute-for-gccs-in-india";
const CX = "transforming-cx-through-gccs";

/** One band per research programme, in researchnxt.com's order (by person) within a band. */
const SHELVES: { id: string; eyebrow: string; title: string; items: ShelfItem[] }[] = [
  {
    id: "corporate-commute",
    eyebrow: "Navigating Corporate Commute for GCCs in India",
    title: "Employee transport, from the leaders who run it.",
    items: [
      interview(
        COMMUTE,
        "abhishek-patel",
        "Enhancing Transport Governance Through Practical Controls and Continuous Oversight",
        abhishekPatel,
      ),
      interview(
        COMMUTE,
        "aditya-gupta",
        "Strengthening Corporate Mobility Through Governance, Technology, and Safety-First Operations",
        adityaGupta,
      ),
      interview(
        COMMUTE,
        "ashis-jain",
        "From Process Efficiency to Strategic Procurement: Transforming Vendor Ecosystems at Vesuvius India Ltd",
        ashisJain,
      ),
      interview(
        COMMUTE,
        "garvita-sandhu",
        "From Operational Support to Strategic Administration: Designing Equitable and Compliant Transport Frameworks",
        garvitaSandhu,
      ),
      interview(
        COMMUTE,
        "protick-basu",
        "From Tactical Support to Strategic Enabler: How Employee Transport Shapes GCC Scale, Trust, and Performance",
        protickBasu,
      ),
    ],
  },
  {
    id: "transforming-cx",
    eyebrow: "Transforming CX through GCCs",
    title: "Customer experience, from the leaders building GCCs.",
    items: [
      interview(
        CX,
        "geetanjali-chugh-kothari",
        "Developing a Profound Understanding of Your Customer Needs and Carving Out Strategies Reflecting the Ambitions of Specific Customer Cohorts",
        geetanjaliChughKothari,
      ),
      interview(
        CX,
        "sharda-nenwani-gupta",
        "Tailored Digital Strategies to Address the Specific Needs of Each Business Division",
        shardaNenwaniGupta,
      ),
      interview(
        CX,
        "vineet-dwivedi",
        "Going Beyond the Obvious is an Approach for the Healthcare Sector in the Post-Pandemic Era",
        vineetDwivedi,
      ),
      interview(
        CX,
        "vivek-veeraraghavan",
        "Digital Transformations in the Post-Pandemic Scenario Have Accelerated the Need to Maintain a Balance Between the Accurate Delivery of Strategic Programs and Tactical Quick Fixes",
        vivekVeeraraghavan,
      ),
    ],
  },
];

/** Interview library: a sibling of the Reports and Roundtables pages, laid out the same way. */
const ExpertsView = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Header />

    <main>
      <MarketingHero
        eyebrow="Resources"
        title="Experts view"
        description="Interviews with senior leaders on building and running Global Capability Centres in India."
      />

      {SHELVES.map((shelf, index) => (
        <Section
          key={shelf.id}
          id={shelf.id}
          // Bands alternate plain and subtle, as on the Reports page.
          surface={index % 2 === 1 ? "subtle" : "default"}
          bordered={index > 0}
          className="scroll-mt-24"
        >
          <Container className="flex flex-col gap-14">
            <SectionHeading eyebrow={shelf.eyebrow} title={shelf.title} />
            <CoverShelf items={shelf.items} cta="Read the interview" landscape />
          </Container>
        </Section>
      ))}
    </main>

    <Footer />
  </div>
);

export default ExpertsView;
