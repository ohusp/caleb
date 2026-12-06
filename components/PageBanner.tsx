import type { ReactNode } from "react";
import { SmartLink } from "./SmartLink";

export function PageBanner({
  title,
  current,
  image,
  align = "center",
}: {
  title: string;
  current: string;
  image: string;
  align?: "center" | "start";
}) {
  return (
    <section
      className={align === "start" ? "page-banner align-start" : "page-banner"}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="container">
        <h1>{title}</h1>
        <p className="crumb">
          <SmartLink href="/">Home</SmartLink>
          <span aria-hidden="true">/</span>
          <span>{current}</span>
        </p>
      </div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
