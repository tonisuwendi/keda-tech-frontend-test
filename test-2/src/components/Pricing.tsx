import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { pricingPlans } from "../data/pricing";
import { formatCompactPrice } from "../utils/formatCurrency";

export function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <div className="section-heading">
          <span>Pricing</span>
          <h2>Choose the plan that fits your business</h2>
        </div>
        <div className="pricing__grid">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`pricing-card ${
                plan.popular ? "pricing-card--popular" : ""
              }`}
            >
              {plan.popular && (
                <span className="pricing-card__badge">MOST POPULAR</span>
              )}
              <div className="pricing-card__content">
                <h3>{plan.name}</h3>
                <div className="pricing-card__price">
                  <span className="pricing-card__currency">Rp</span>
                  <strong>{formatCompactPrice(plan.price)}</strong>
                  <span>/bulan</span>
                </div>
                <ul className="pricing-card__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircleIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="pricing-card__button">
                {plan.buttonLabel}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
