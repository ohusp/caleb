import type { Metadata } from "next";
import { Eyebrow, PageBanner } from "@/components/PageBanner";
import { IconAward, IconCheck, IconPhone, IconTarget, IconTrophy, IconUsers } from "@/components/Icons";
import { SmartLink } from "@/components/SmartLink";
import { contact, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Caleb University Distance Learning Centre (CUDLC) brings degree programmes to students who cannot attend campus full-time.",
};

const points = [
  {
    title: "Flexible Learning",
    text: "Study through ICT-enabled blended learning, using the media that best suit your schedule and learning needs.",
  },
  {
    title: "Merit-Based Admission",
    text: "Admission depends on academic merit alone, without regard to ethnicity, political affiliation or sex.",
  },
  {
    title: "Qualified Academic Staff",
    text: "Our Computer Science department has nine full-time academic staff, all holding PhD or MSc degrees, supported by adjunct lecturers.",
  },
  {
    title: "Career-Ready Curriculum",
    text: "Courses in innovation, entrepreneurship, venture creation and project management prepare graduates for the workplace.",
  },
];

const stats = [
  { value: "18", label: "Years of academic activity", icon: IconUsers },
  { value: "20", label: "Full-time academic staff", icon: IconCheck },
  { value: "10", label: "Adjunct lecturers", icon: IconAward },
  { value: "9", label: "Technical staff", icon: IconUsers },
];

const leaders = [
  {
    name: "Prof. Sunday Olumuyiwa Adewale",
    role: "Deputy Vice-Chancellor (Academic)",
    image: "Caleb-DVC-Academics.jpg",
  },
  {
    name: "Prof. Olalekan Ashikia",
    role: "Vice-Chancellor",
    image: "Caleb-VC.jpeg",
  },
  {
    name: "Mr. Mayokun Olumeru",
    role: "Registrar",
    image: "caleb_university_registrar-1.jpg",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" current="About Us" image={img("DJI_0039-scaled.jpg")} />
      <section className="section">
        <div className="container split">
          <div>
            <Eyebrow>About CUDLC</Eyebrow>
            <h2>Quality University Education Without Boundaries</h2>
            <p>
              The Caleb University Distance Learning Centre (CUDLC) brings the university’s degree programmes to
              students who cannot attend campus full-time. Caleb University, Imota, Lagos received a provisional
              licence as a private university on 17 May 2007 and began academic activities on 21 January 2008. CUDLC
              currently offers the B.Sc. Computer Science programme in open and distance learning (ODL) mode.
            </p>
            <div className="point-grid">
              {points.map((point) => (
                <article key={point.title}>
                  <h3>
                    <IconCheck />
                    {point.title}
                  </h3>
                  <p>{point.text}</p>
                </article>
              ))}
            </div>
            <blockquote className="quote">
              <strong>Prof. Olalekan Ashikia</strong>
              <span>Vice-Chancellor, Caleb University</span>
            </blockquote>
          </div>
          <div className="portrait" style={{ backgroundImage: `url(${img("caleb-1-1.png")})` }}>
            <div className="helpdesk">
              <span>
                <IconPhone />
              </span>
              <div>
                <strong>Helpdesk</strong>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="vision-grid">
            <article>
              <IconTarget />
              <h3>Our Vision</h3>
              <p>
                To become a first-grade institution providing university education to all persons, without
                discrimination, with flexible delivery through all media, including Information and Communication
                Technology.
              </p>
            </article>
            <article className="is-accent">
              <IconTrophy />
              <h3>Our Mission</h3>
              <p>
                To provide university education for all classes of persons, without discrimination on the basis of
                age, race, tribe, gender or religion, and to make delivery as flexible as possible through all media,
                including ICT.
              </p>
            </article>
          </div>
          <div className="stats">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <article key={stat.label} className="stat">
                  <Icon />
                  <strong>
                    {stat.value} <em>+</em>
                  </strong>
                  <span>{stat.label}</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="center-head">
            <Eyebrow>Our Team</Eyebrow>
            <h2>Meet Our Leadership Team</h2>
            <p>The leaders guiding Caleb University and its Distance Learning Centre.</p>
          </div>
          <div className="team">
            {leaders.map((leader) => (
              <article key={leader.name} className="person">
                <img src={img(leader.image)} alt={leader.name} />
                <h3>{leader.name}</h3>
                <p>{leader.role}</p>
              </article>
            ))}
          </div>
          <p className="center-action">
            <SmartLink href="http://localhost/caleb/general-info/" className="btn btn-outline">
              Learn More
            </SmartLink>
          </p>
        </div>
      </section>
    </>
  );
}
