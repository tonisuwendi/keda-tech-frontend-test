export type PricingPlan = {
  name: string;
  price: number;
  description: string;
  features: string[];
  buttonLabel: string;
  popular?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Basic",
    price: 99000,
    description: "For small businesses getting started.",
    features: ["Incoming/Outgoing Goods", "Basic Profit Tracking"],
    buttonLabel: "Select Basic",
  },
  {
    name: "Business",
    price: 199000,
    description: "For growing businesses that need more insights.",
    features: [
      "Everything in Basic",
      "Advanced Sales Analytics",
      "24/7 Priority Support",
    ],
    buttonLabel: "Select Business",
    popular: true,
  },
  {
    name: "Entrepreneur",
    price: 399000,
    description: "Advanced tools for serious business growth.",
    features: [
      "Everything in Business",
      "Excel Export Integration",
      "AI Revenue Prediction",
    ],
    buttonLabel: "Select Entrepreneur",
  },
];
