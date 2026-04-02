import type { BusinessSection, ServiceItem } from "@/types/content";

type ServicesGridProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections?: BusinessSection[];
  items?: ServiceItem[];
  id: string;
};

export function ServicesGrid({
  eyebrow,
  title,
  description,
  sections,
  items,
  id
}: ServicesGridProps) {
  return (
    <section id={id} className="section-block">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        {sections ? (
          <div className="stacked-sections">
            {sections.map((section) => (
              <article key={section.title} className="service-panel">
                <div className="service-panel-copy">
                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                </div>

                <div className="service-grid">
                  {section.items.map((item) => (
                    <div key={item.title} className="service-card">
                      <h4>{item.title}</h4>
                      {item.description ? <p>{item.description}</p> : null}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {items ? (
          <div className="service-grid">
            {items.map((item) => (
              <div key={item.title} className="service-card">
                <h3>{item.title}</h3>
                {item.description ? <p>{item.description}</p> : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

