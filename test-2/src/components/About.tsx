import {
  ArchiveBoxIcon,
  CurrencyDollarIcon,
  PresentationChartBarIcon,
} from "@heroicons/react/16/solid";

interface IFeature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: IFeature[] = [
  {
    title: "Inventory Tracking",
    description: "Keep an accurate count of all incoming and outgoing goods in real-time without the hassle.",
    icon: <ArchiveBoxIcon className="feature-card__icon-svg" />,
  },
  {
    title: "Profit Monitoring",
    description: "Automatically calculate your net profit by tracking revenues against your operational costs.",
    icon: <CurrencyDollarIcon className="feature-card__icon-svg" />,
  },
  {
    title: "Business Analytics",
    description: "Generate simple, visual reports to understand sales trends and make data-driven decisions.",
    icon: <PresentationChartBarIcon className="feature-card__icon-svg" />,
  },
];

export function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-heading">
          <span>About</span>
          <h2>Everything you need to manage your business</h2>
        </div>
        <div className="about__grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-card__icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
