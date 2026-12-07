"use client";

import { useEffect, useRef, useState } from "react";
import type { PageFlip } from "page-flip";
import { IconArrow } from "./Icons";

const RENDER_WIDTH = 1100;

type Status = { state: "loading"; done: number; total: number } | { state: "ready" } | { state: "error" };

export function PdfFlipbook({ src, title }: { src: string; title: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const [status, setStatus] = useState<Status>({ state: "loading", done: 0, total: 0 });
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(0);
  const [spread, setSpread] = useState(false);
  const lastVisible = spread && page > 0 ? Math.min(page + 1, pageCount - 1) : page;

  useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    if (!host) return;

    async function build() {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
      const { PageFlip } = await import("page-flip");

      const pdf = await pdfjs.getDocument(src).promise;
      if (cancelled) return;
      setStatus({ state: "loading", done: 0, total: pdf.numPages });

      const images: string[] = [];
      let ratio = 1.414;
      for (let n = 1; n <= pdf.numPages; n++) {
        const pdfPage = await pdf.getPage(n);
        const base = pdfPage.getViewport({ scale: 1 });
        if (n === 1) ratio = base.height / base.width;
        const viewport = pdfPage.getViewport({ scale: RENDER_WIDTH / base.width });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        await pdfPage.render({ canvasContext: canvas.getContext("2d")!, viewport }).promise;
        images.push(canvas.toDataURL("image/jpeg", 0.85));
        if (cancelled) return;
        setStatus({ state: "loading", done: n, total: pdf.numPages });
      }

      // PageFlip removes its root element on destroy, so it gets a node React doesn't own.
      const root = document.createElement("div");
      host!.appendChild(root);
      const width = 550;
      const flip = new PageFlip(root, {
        width,
        height: Math.round(width * ratio),
        size: "stretch",
        minWidth: 280,
        maxWidth: 1000,
        minHeight: Math.round(280 * ratio),
        maxHeight: Math.round(1000 * ratio),
        showCover: true,
        maxShadowOpacity: 0.4,
        mobileScrollSupport: false,
      });
      flip.loadFromImages(images);
      flip.on("flip", (event) => setPage(event.data as number));
      flip.on("changeOrientation", (event) => setSpread(event.data === "landscape"));
      setSpread(flip.getOrientation() === "landscape");
      flipRef.current = flip;
      setPageCount(images.length);
      setStatus({ state: "ready" });
    }

    build().catch((error) => {
      console.error("Failed to load flipbook", error);
      if (!cancelled) setStatus({ state: "error" });
    });

    return () => {
      cancelled = true;
      flipRef.current?.destroy();
      flipRef.current = null;
      host.replaceChildren();
    };
  }, [src]);

  return (
    <div className="flipbook">
      {status.state === "loading" && (
        <p className="flipbook-status">
          Loading handbook{status.total ? ` (${status.done} of ${status.total} pages)` : ""}…
        </p>
      )}
      {status.state === "error" && (
        <p className="flipbook-status">
          The handbook could not be displayed here. <a href={src}>Open the PDF instead.</a>
        </p>
      )}
      <div ref={hostRef} className="flipbook-stage" aria-label={title} />
      {status.state === "ready" && (
        <div className="flipbook-controls">
          <button type="button" className="flipbook-nav is-prev" onClick={() => flipRef.current?.flipPrev()} disabled={page === 0} aria-label="Previous page">
            <IconArrow />
          </button>
          <span>
            {lastVisible > page ? `Pages ${page + 1}–${lastVisible + 1}` : `Page ${page + 1}`} of {pageCount}
          </span>
          <button type="button" className="flipbook-nav" onClick={() => flipRef.current?.flipNext()} disabled={lastVisible >= pageCount - 1} aria-label="Next page">
            <IconArrow />
          </button>
          <a href={src} download className="btn flipbook-download">
            Download PDF
          </a>
        </div>
      )}
    </div>
  );
}
