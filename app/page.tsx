import type { Metadata } from "next";
import { Eyebrow } from "@/components/PageBanner";
import { Hero } from "@/components/Hero";
import { IconArrow, IconAward, IconChart, IconCheck, IconTick, IconUsers } from "@/components/Icons";
import { SmartLink } from "@/components/SmartLink";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Caleb University Distance Learning Centre (CUDLC)",
  description:
    "World-class online education that integrates academic rigour, advanced learning technologies, and industry-relevant instruction.",
};

const highlights = [
  {
    title: "Professional Advancement",
    text: "Equipping students with practical competencies, leadership capabilities, and an entrepreneurial orientation that sustain lifelong professional achievement.",
    icon: IconCheck,
    accent: false,
  },
  {
    title: "Global Opportunities",
    text: "Linking learners to international scholarship, cross-border collaborations, and career pathways that extend beyond national boundaries.",
    icon: IconUsers,
    accent: true,
  },
  {
    title: "Academic Distinction",
    text: "Providing industry-relevant instruction that prepares students to achieve distinction in academic, professional, and international contexts.",
    icon: IconAward,
    accent: false,
  },
];

const aboutPoints = ["Flexible Learning", "NUC-Compliant", "Industry-Relevant Curriculum", "Robust Learner Support"];

const modes = [
  { file: "online-learning.png", alt: "Online Learning" },
  { file: "print_digital_materials.png", alt: "Print & Digital Materials" },
  { file: "face-to-face.png", alt: "Face-to-Face Sessions" },
  { file: "Interactive_media.png", alt: "Interactive Media" },
];

const support = [
  "Academic Support",
  "Administrative Assistance",
  "Guidance & Counselling",
  "ICT Helpdesk",
  "Library Access",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="highlights">
        <div className="container highlight-grid">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className={item.accent ? "highlight is-accent" : "highlight"}>
                <span className="highlight-icon">
                  <Icon />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="about-collage">
            <span className="about-blob" aria-hidden="true" />
            <img className="about-main" src={img("Caleb-studying.jpg")} alt="Students studying at Caleb University Distance Learning Centre" />
            <img className="about-float" src={img("caleb-1-1.png")} alt="" />
          </div>
          <div>
            <Eyebrow>About CUDLC</Eyebrow>
            <h2>Flexible Learning for Global Impact</h2>
            <p>
              Welcome to the Caleb University Distance Learning Centre (CUDLC), where education transcends
              boundaries. We are committed to providing accessible, high-quality, and flexible university education to
              learners across Nigeria and beyond, leveraging technology and innovative pedagogy to empower
              professionals, lifelong learners, and underserved communities.
            </p>
            <ul className="checks">
              {aboutPoints.map((point) => (
                <li key={point}>
                  <IconCheck />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <SmartLink href="/about" className="btn">
              More About Us
            </SmartLink>
          </div>
        </div>
      </section>

      <section className="modes">
        <div className="container modes-row">
          <p className="modes-label">NUC-approved blended learning approach</p>
          <div className="mode-grid">
            {modes.map((mode) => (
              <img key={mode.file} src={img(mode.file)} alt={mode.alt} />
            ))}
          </div>
        </div>
      </section>

      <section className="support">
        <div className="support-copy">
          <div className="support-inner">
            <h2>Learner Support Services</h2>
            <p>We ensure no learner walks alone. Our support includes:</p>
            <div className="support-row">
              <ul className="checks checks-light">
                {support.map((item) => (
                  <li key={item}>
                    <IconTick />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="support-card">
                <IconChart />
                <p>
                  Learn without
                  <br />
                  limits, grow beyond
                  <br />
                  boundaries, and
                  <br />
                  shape the future
                  <br />
                  you envision.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="support-photo" style={{ backgroundImage: `url(${img("caleb-2-1.png")})` }} />
      </section>

      <section className="section">
        <div className="container bento">
          <article className="bento-intro">
            <h2>Education Without Boundries</h2>
            <p>
              Accessible, high-quality university education for learners across Nigeria and beyond, delivered online
              and on your schedule.
            </p>
            <SmartLink href="/about">
              Learn More <IconArrow />
            </SmartLink>
          </article>
          <article className="bento-card">
            <img src={img("caleb-5.png")} alt="" />
            <div>
              <h3>Flexible Learning</h3>
              <p>Study at your own pace, from anywhere, with a blend of online work and occasional on-campus tutorials.</p>
              <SmartLink href="/about">Read More <IconArrow /></SmartLink>
            </div>
          </article>
          <article className="bento-card bento-tall">
            <img src={img("DSC_0006-scaled.jpg")} alt="" />
            <div>
              <h3>Learner Support</h3>
              <p>Get feedback from e-tutors, guidance and counselling, and ICT helpdesk support whenever you need it.</p>
              <SmartLink href="/contact">Read More <IconArrow /></SmartLink>
            </div>
          </article>
          <article className="bento-card">
            <img src={img("DJI_0085-1-scaled.jpg")} alt="" />
            <div>
              <h3>Admissions & Registration</h3>
              <p>Get help with admission, course registration, fees, records and certification, from your first enquiry onwards.</p>
              <SmartLink href="/admission-requirements">Read More <IconArrow /></SmartLink>
            </div>
          </article>
          <article className="bento-card">
            <img src={img("caleb-3-1.png")} alt="" />
            <div>
              <h3>Online Learning</h3>
              <p>Learn through our Learning Management System, virtual classrooms, video, audio and discussion forums.</p>
              <SmartLink href="/about">Read More <IconArrow /></SmartLink>
            </div>
          </article>
        </div>
      </section>

      <section className="section excellence">
        <div className="container split">
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <h2>Academic Excellence</h2>
            <p>
              Distance learning education promotes the development of course modules to align with global best
              practices. The compelling need for world-class course modules will reflect positively on the content and
              delivery of regular (campus) courses. This will enhance academic excellence, improve international
              standards and instill greater competitiveness of the University.
            </p>
          </div>
          <div className="bars">
            {[
              ["Global Learning Community", "99%"],
              ["Accredited Programmes", "100%"],
              ["Flexible Learning Options", "100%"],
              ["Career Development", "99%"],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="bar-top">
                  <span>{label}</span>
                  <span>{value}</span>
                </div>
                <div className="bar">
                  <span style={{ width: value }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-card">
          <div>
            <h2>Your Future Starts Here – Apply Today and Turn Your Ambitions into Achievement!</h2>
            <p>
              Get a world-class education on your terms with flexible online learning designed to fit your lifestyle,
              wherever you are. Take the next step towards your dreams, unlock new opportunities, and earn a
              qualification that moves your future forward.
            </p>
          </div>
          <div className="cta-actions">
            <SmartLink href="https://portal.calebdlc.university/apply" className="btn">
              Apply Now
            </SmartLink>
            <SmartLink href="/about" className="cta-link">
              More Information →
            </SmartLink>
          </div>
        </div>
      </section>
    </>
  );
}
