// OWNER: Madiha Shahid
// Hero: props-driven banner (assignment requirement: all text comes from props,
// nothing is hard-coded inside the component).
// Props: scriptText, title, subtitle, description, buttonText, image (optional)

export function Hero({ scriptText, title, subtitle, description, buttonText, image }) {
  // With an image: dark overlay on top of the photo. Without: dark background with a soft gold glow.
  const background = image
    ? `linear-gradient(rgba(14,13,11,0.75), rgba(14,13,11,0.9)), url(${image}) center / cover`
    : "radial-gradient(ellipse at top, rgba(201,164,92,0.18), transparent 60%), #0e0d0b";

  return (
    <section
      className="min-h-[80vh] flex items-center justify-center text-center px-6 border-b border-line"
      style={{ background }}
    >
      <div className="max-w-3xl">
        {/* 1. Small script text */}
        <p className="font-script text-3xl md:text-4xl text-primary">{scriptText}</p>

        {/* 2. Big heading: restaurant name */}
        <h2 className="text-5xl md:text-7xl text-ink mt-2 leading-tight">{title}</h2>

        {/* 3. Gold line and tagline */}
        <div className="w-16 h-px bg-primary mx-auto my-6"></div>
        <p className="text-sm md:text-base uppercase tracking-[0.3em] text-primary">{subtitle}</p>

        {/* 4. Description */}
        <p className="text-muted mt-6 max-w-xl mx-auto leading-relaxed">{description}</p>

        {/* 5. Button: scrolls down to the menu section (id="menu") */}
        <a
          href="#menu"
          className="inline-block mt-10 bg-primary hover:bg-primary-hover text-page text-xs uppercase tracking-widest px-8 py-4 rounded-sm transition"
        >
          {buttonText}
        </a>
      </div>
    </section>
  );
}
