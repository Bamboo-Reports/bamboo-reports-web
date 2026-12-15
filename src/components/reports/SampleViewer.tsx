"use client";

import { RiLoader4Line } from "@remixicon/react";
import { useEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask } from "pdfjs-dist/legacy/build/pdf.mjs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type PdfJs = typeof import("pdfjs-dist/legacy/build/pdf.mjs");

// pdf.js is large, so it loads the first time a sample is opened. The legacy
// build runs on older Safari too. One worker serves every document.
let pdfjsPromise: Promise<PdfJs> | null = null;
const loadPdfJs = () => {
  pdfjsPromise ??= import("pdfjs-dist/legacy/build/pdf.mjs").then((pdfjs) => {
    pdfjs.GlobalWorkerOptions.workerPort = new Worker(
      new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url),
      { type: "module" },
    );
    return pdfjs;
  });
  return pdfjsPromise;
};

type Status = "loading" | "ready" | "error";

// Pages are drawn this wide whatever the screen, so a phone can pinch-zoom
// into a landscape page and still read it. The sample's page images are
// 1600px wide, so more would add nothing.
const PAGE_PIXEL_WIDTH = 1600;

const canvasToUrl = (canvas: HTMLCanvasElement) =>
  new Promise<string>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(URL.createObjectURL(blob)) : reject(new Error("Page image failed"))),
      "image/jpeg",
      0.85,
    ),
  );

/**
 * Draws every page of the PDF at `src` and adds it to `container` as an
 * image. One canvas is reused and each page kept as a JPEG, so a phone holds
 * compressed images rather than dozens of full-size canvases. Pages are
 * pictures, with no text layer, so there is nothing to select or copy.
 */
const usePdfPages = (src: string, open: boolean, container: React.RefObject<HTMLDivElement | null>) => {
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    let task: PDFDocumentLoadingTask | null = null;
    const urls: string[] = [];
    setStatus("loading");

    (async () => {
      try {
        const [pdfjs, res] = await Promise.all([loadPdfJs(), fetch(src, { cache: "no-store" })]);
        if (!res.ok) throw new Error(`Sample request failed: ${res.status}`);
        const data = new Uint8Array(await res.arrayBuffer());
        if (cancelled) return;
        task = pdfjs.getDocument({ data });
        const doc = await task.promise;

        const box = container.current;
        if (cancelled || !box) return;
        box.replaceChildren();
        const canvas = document.createElement("canvas");

        for (let number = 1; number <= doc.numPages; number += 1) {
          const page = await doc.getPage(number);
          if (cancelled) return;
          const viewport = page.getViewport({ scale: PAGE_PIXEL_WIDTH / page.getViewport({ scale: 1 }).width });
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          await page.render({ canvas, viewport }).promise;
          page.cleanup();
          const url = await canvasToUrl(canvas);
          urls.push(url);
          if (cancelled) return;

          const img = document.createElement("img");
          img.src = url;
          img.alt = `Page ${number} of ${doc.numPages}`;
          img.width = canvas.width;
          img.height = canvas.height;
          img.decoding = "async";
          img.draggable = false;
          // No pointer events: no long-press "save image" on a phone. Scrolling
          // and pinch-zoom still work, as they belong to the page around it.
          img.className = "pointer-events-none block h-auto w-full rounded-sm bg-white shadow-sm";
          box.appendChild(img);
          // Show the reader the first page as soon as it is drawn.
          if (number === 1) setStatus("ready");
        }
        canvas.width = 0;
        canvas.height = 0;
      } catch (error) {
        console.warn(error);
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      void task?.destroy();
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [src, open, container]);

  return status;
};

/** The page address ending that opens the viewer on arrival. */
const SAMPLE_HASH = "#sample";

/**
 * A "See a free sample report" button that opens the sample in a viewer on
 * the page. The sample comes from the sample-report function, stamped with
 * the viewer's IP address, the time and a view ID; the viewer offers no
 * download or print, and blocks right-click and the save and print shortcuts.
 * That stops casual copying only: the stamp is what traces a copy that gets
 * out, screenshots included.
 *
 * A link to the page with #sample opens the viewer straight away, so the
 * sample can be linked from elsewhere; closing it takes the #sample off.
 */
const SampleViewer = ({ src, title, className }: { src: string; title: string; className?: string }) => {
  const [open, setOpen] = useState(false);
  const pagesRef = useRef<HTMLDivElement>(null);
  const status = usePdfPages(src, open, pagesRef);

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === SAMPLE_HASH) setOpen(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next && window.location.hash === SAMPLE_HASH) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  useEffect(() => {
    if (!open) return;
    const blockSaveAndPrint = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && (key === "s" || key === "p")) event.preventDefault();
    };
    window.addEventListener("keydown", blockSaveAndPrint);
    return () => window.removeEventListener("keydown", blockSaveAndPrint);
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        See a free sample report
      </button>
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent
          aria-modal="true"
          className="flex h-[92dvh] w-[96vw] max-w-5xl flex-col gap-0 overflow-hidden border border-line bg-background p-0 shadow-2xl print:hidden"
          onContextMenu={(event) => event.preventDefault()}
        >
          <DialogHeader className="border-b border-primary/15 px-5 py-4 pr-12 text-left sm:px-6">
            <DialogTitle className="text-base font-bold leading-snug text-navy sm:text-lg">{title}</DialogTitle>
            <DialogDescription className="text-xs leading-relaxed sm:text-sm">
              Sample pages for viewing only. Each page is marked with your IP address, the time and a view ID.
              <span className="sm:hidden"> Pinch to zoom, or turn your phone sideways.</span>
            </DialogDescription>
          </DialogHeader>
          <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain bg-muted/60 px-2 py-3 sm:px-6 sm:py-6">
            {status === "loading" ? (
              <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <RiLoader4Line aria-hidden className="h-5 w-5 animate-spin text-primary motion-reduce:animate-none" />
                  Preparing your sample
                </span>
              </div>
            ) : null}
            {status === "error" ? (
              <p role="alert" className="mx-auto max-w-sm py-16 text-center text-sm text-muted-foreground">
                The sample could not be loaded. Please try again in a moment.
              </p>
            ) : null}
            <div
              ref={pagesRef}
              aria-busy={status === "loading"}
              className="mx-auto flex max-w-4xl select-none flex-col gap-3 sm:gap-4 [-webkit-touch-callout:none]"
              onDragStart={(event) => event.preventDefault()}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SampleViewer;
