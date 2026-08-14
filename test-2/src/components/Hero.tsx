import {
  ArchiveBoxIcon,
  ArrowRightIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/16/solid";

const Float = ({
  icon,
  title,
  value,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  className?: string;
}) => {
  return (
    <div className={`hero-float ${className}`}>
      <div className="hero-float__icon">{icon}</div>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
};

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero__content">
        <div className="hero__text">
          <span className="hero__eyebrow">Smart Business Management</span>
          <h1>
            Manage your business
            <span> smarter and faster.</span>
          </h1>
          <p>
            Track inventory, monitor profits, and understand your business
            performance from one simple platform.
          </p>
          <a href="#pricing" className="button button--primary button--large">
            Get Started
            <ArrowRightIcon className="button__icon" />
          </a>
        </div>
        <div className="hero__visual">
          <img
            src="/undraw-finance.svg"
            alt="Finance analytics illustration"
            className="hero__illustration"
          />
          <Float
            icon={<ArchiveBoxIcon className="hero-float__icon-svg" />}
            title="Stock Updated"
            value="Just now"
            className="hero-float--stock"
          />
          <Float
            icon={<ArrowTrendingUpIcon className="hero-float__icon-svg" />}
            title="Profit Today"
            value="+12.5%"
            className="hero-float--profit"
          />
        </div>
      </div>
    </section>
  );
}
