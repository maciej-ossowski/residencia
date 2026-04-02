import { AboutNetworkIllustration } from "@/components/geo-illustrations";
import type { LandingContent } from "@/types/content";

type AboutSectionProps = {
  content: LandingContent["about"];
};

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section id="about" className="section-block">
      <div className="shell about-grid">
        <div className="about-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p className="about-lead">{content.lead}</p>

          <ul className="pillar-list">
            {content.pillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>

          <div className="founder-card">
            <h3>{content.founderTitle}</h3>
            <p>{content.founderDescription}</p>
          </div>
        </div>

        <div className="about-art">
          <div className="logo-frame logo-frame-small">
            <AboutNetworkIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
