import { H1B_ROUNDTABLE_PATH, img } from "@/components/gcc-connect/content";
import { Eyebrow, GcButton, column, h2Class, pageX } from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

/**
 * Photos from the H-1B roundtable in Bengaluru, so the upcoming themes show a
 * real room rather than an illustration alone. Every photo is a small group,
 * and no one appears twice within a set. The folder has only enough such
 * shots for three sets (one of them a pair), so the themes take them in turn:
 * neighbouring themes never share photos, and each set shows on eight of the
 * 24 pages.
 */
const PHOTO_SETS = [
  [
    { photo: "past-three-leaders-smiling", alt: "Three leaders at the roundtable", position: "object-[center_70%]" },
    { photo: "past-four-guests-at-the-table", alt: "Four guests at the table", position: "object-[center_60%]" },
    { photo: "past-two-leaders-by-the-window", alt: "Two leaders at the table by the window", position: "object-[center_40%]" },
  ],
  [
    { photo: "past-three-guests-smiling", alt: "Three guests smiling at the table", position: "object-[center_40%]" },
    { photo: "past-two-guests-talking", alt: "Two guests talking at the table", position: "object-[center_45%]" },
  ],
  [
    { photo: "past-host-with-two-leaders", alt: "The host with two leaders at the table", position: "object-[center_65%]" },
    { photo: "past-four-guests-by-the-window", alt: "Four guests at the table by the window", position: "object-[center_50%]" },
    { photo: "past-two-leaders-speaking", alt: "Two leaders speaking at the table", position: "object-[center_60%]" },
  ],
];

/** "From our last roundtable": real photos under a theme's facts, with a link to the recap. */
const PastRoundtable = ({ themeIndex }: { themeIndex: number }) => {
  const photos = PHOTO_SETS[themeIndex % PHOTO_SETS.length];

  return (
    <section className={cn(pageX, "border-b border-line bg-surface-subtle py-16 sm:py-20")}>
      <div className={cn(column, "flex flex-col gap-10")}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>From our last roundtable</Eyebrow>
            <h2 className={h2Class}>What a GCC Connect room looks like</h2>
          </div>
          <GcButton href={H1B_ROUNDTABLE_PATH} variant="outline" arrow>
            See how it went
          </GcButton>
        </div>

        <figure className="m-0 flex flex-col gap-4">
          {/*
            Three 3:2 tiles keep each group whole. A pair is cropped wider (9:4) so it stands as tall as
            three, and the band is the same height on every theme. On phones a set of three puts the
            first full width above a pair, and a pair keeps 3:2.
          */}
          <div
            className={cn(
              "grid gap-4 max-[760px]:grid-cols-2 max-[760px]:gap-3",
              photos.length === 3 ? "grid-cols-3" : "grid-cols-2",
            )}
          >
            {photos.map((photo, index) => (
              <img
                key={photo.photo}
                src={img(photo.photo)}
                alt={photo.alt}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className={cn(
                  "block aspect-[3/2] w-full rounded-lg object-cover",
                  photos.length === 2 && "min-[761px]:aspect-[9/4]",
                  index === 0 && photos.length === 3 && "max-[760px]:col-span-2",
                  photo.position,
                )}
              />
            ))}
          </div>
          <figcaption className="text-sm text-ink-muted">
            H-1B shock or strategic reset? Hilton Bengaluru, November 2025, with 15 leaders at the table.
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default PastRoundtable;
