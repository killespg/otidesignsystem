import * as React from "react";

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16">
      <h2 className="mb-1.5 text-[22px] font-bold text-od-text">{title}</h2>
      {description ? (
        <p className="mb-6 text-sm text-od-text-3">{description}</p>
      ) : null}
      {children}
    </section>
  );
}
