import Button from "../ui/Button";
import "./SolutionsGrid.css";

const solutions = [
  {
    icon: "/Frame-26.svg",
    title: "Core Banking CB7",
    description:
      "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
    tag: null,
  },
  {
    icon: "/Frame-261.svg",
    title: "Digital Banking N7",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients ",
    tag: null,
  },
  {
    icon: "/Frame-262.svg",
    title: "Open Banking",
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
    tag: null,
  },
  {
    icon: "/Frame-263.svg",
    title: "Loan Origination System",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
    tag: "NBFC",
  },
  {
    icon: "/Frame-264.svg",
    title: "Loan Management System",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
    tag: "NBFC",
  },
];

export default function SolutionsGrid() {
  return (
    <section id="solutions" className="solutions">
      {/* Background blur */}
      <div className="solutions__glow" />

      <div className="solutions__container">
        {/* Left: heading */}
        <div className="solutions__intro animate-on-scroll animate-fade-right">
          <h2 className="solutions__title">
            All of our solutions are tailor-made to your needs
          </h2>
          <Button variant="outline">Request Demo</Button>
        </div>

        {/* Right: cards grid */}
        <div className="solutions__grid">
          {solutions.map((item, idx) => (
            <div key={idx} className={`solution-card animate-on-scroll animate-fade-up delay-${(idx % 3) * 100 + 100}`}>
              <div className="solution-card__header">
                <img
                  loading="lazy"
                  src={item.icon}
                  alt={item.title}
                  className="solution-card__icon"
                />
                {item.tag && (
                  <span className="solution-card__tag">{item.tag}</span>
                )}
              </div>
              <h3 className="solution-card__title">{item.title}</h3>
              <p className="solution-card__desc">{item.description}</p>
              <a href="#" className="solution-card__link">
                Learn More
                <img src="/Spacer-Learn.svg" alt="" className="solution-card__arrow" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
