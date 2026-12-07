import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageBanner } from "@/components/PageBanner";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of the Caleb University Distance Learning Centre (CUDLC) campus, tutorial rooms, and distance learning.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner title="Gallery" current="Gallery" image={img("caleb-1.png")} align="start" />
      <section className="section">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
