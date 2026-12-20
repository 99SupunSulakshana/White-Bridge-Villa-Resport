import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  id?: string;
};

export default function SectionHeading({ eyebrow, title, intro, align = "center", id }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <div className={`my-5 h-px w-12 bg-gold ${centered ? "mx-auto" : ""}`} aria-hidden />
      <h2 id={id} className="text-4xl leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>
      {intro && <p className="mt-6 text-base leading-relaxed text-charcoal/70 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
