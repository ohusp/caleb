import type { Metadata } from "next";
import { Eyebrow, PageBanner } from "@/components/PageBanner";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admission Requirements",
  description:
    "Entry requirements for the B.Sc. Computer Science programme at Caleb University Distance Learning Centre (CUDLC).",
};

const directEntry = [
  "At least two GCE “A” level passes in Computer Science, Mathematics and Physics.",
  "ND with minimum of lower credit in Computer Science/Engineering, Physics or Mathematics.",
  "NCE credit in Computer Science, Mathematics, Physics.",
  "Joint Universities Preliminary Examinations Board (JUPEB).",
  "HND with minimum of lower credit pass in Computer Science.",
  "B.Sc./B.Tech. with minimum of Third-Class pass in Computer Science, Mathematics, Physics or any other related field depending on the candidate’s academic standing and as determined by Caleb University.",
];

export default function AdmissionPage() {
  return (
    <>
      <PageBanner
        title="Admission Requirements"
        current="Admission Requirements"
        image={img("DJI_0039-scaled.jpg")}
      />
      <section className="section">
        <div className="container prose">
          <Eyebrow>Admission Requirements</Eyebrow>
          <h2 className="caps">General Admission Requirement</h2>
          <p>
            Admissions into the Year one of B.Sc. Computer Science degree programme shall be open to holders of Senior
            Secondary School Certificate (SSCE), the General Certificate of Education (GCE) Ordinary level, National
            Examinations Council (NECO) Certificate. Candidates are required to have minimum of Credit grades in five
            (5) subjects including Mathematics, English Language, Physics, Chemistry, Biology, Computer Science, and
            other relevant subjects at not more than two sittings.
          </p>
          <h2>Direct Entry</h2>
          <p>The direct entry route will allow students to be admitted into 200 if they meet any of the following requirements.</p>
          <div className="plain-lines">
            {directEntry.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
