const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/obsk.ura/" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/evan-caplan-040104251/",
  },
  { label: "Vimeo", href: "https://vimeo.com/user254547779?fl=pp&fe=sh" },
];

const socialButtonClass =
  "inline-flex items-center justify-center h-7 px-2.5 text-[0.8rem] font-medium rounded-[min(var(--radius-md),12px)] border border-border/50 bg-background text-foreground transition-all hover:border-primary/50 hover:text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export default function AboutPage() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 max-w-3xl mx-auto">
      <h1 className="font-display text-6xl sm:text-7xl md:text-8xl tracking-wider text-foreground animate-fade-up">
        About
      </h1>
      <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed animate-fade-up animate-delay-200">
        <p>
          I&apos;m Evan Caplan, a graphic designer and video editor from Los
          Angeles. I&apos;m currently a digital designer at The Kitchen
          Pickleball and a graduate of the University of Colorado Boulder.
        </p>
        <p>
          With 5 years of experience, I specialize in brand design, digital
          content, and cinematic storytelling, turning creative ideas into
          compelling visuals. Whether it&apos;s a brand identity, a social
          campaign, or a short film, I bring attention to detail and a passion
          for the craft.
        </p>
        <p>
          When I&apos;m not designing or editing, you&apos;ll find me playing
          pickleball.
        </p>
      </div>
      <div className="mt-8 h-px w-24 bg-primary/50 animate-fade-in animate-delay-400" />

      <div className="mt-10 flex flex-wrap gap-3 animate-fade-up animate-delay-500">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={socialButtonClass}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
