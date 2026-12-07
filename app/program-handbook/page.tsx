import type { Metadata } from "next";
import { Eyebrow, PageBanner } from "@/components/PageBanner";
import { PdfFlipbook } from "@/components/PdfFlipbook";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Program Handbook",
  description: "Read the Caleb University Distance Learning Centre (CUDLC) Student Handbook online or download the PDF.",
};

export default function ProgramHandbookPage() {
  return (
    <>
      <PageBanner title="Program Handbook" current="Program Handbook" image={img("DJI_0039-scaled.jpg")} />
      <section className="section">
        <div className="container">
          <div className="flipbook-intro">
            <Eyebrow>Student Handbook</Eyebrow>
            <h2>CUDLC Program Handbook</h2>
            <p>
              Policies, programme structure, and student guidelines for the Caleb University Distance Learning Centre.
              Click or drag the page corners to turn pages, or use the arrows below.
            </p>
          </div>
          <PdfFlipbook src="/docs/CUDLC_Student_Handbook.pdf" title="CUDLC Student Handbook" />
        </div>
      </section>
    </>
  );
}
