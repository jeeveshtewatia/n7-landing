import "./BenefitsChecklist.css";

const leftColumn = [
  "Customer-On Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
];

const rightColumn = [
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan management",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
];

export default function BenefitsChecklist() {
  return (
    <section id="benefits" className="benefits">
      <div className="benefits__container">
        {/* Left: dashboard mockup */}
        <div className="benefits__visual animate-on-scroll animate-fade-right">
          <img
            src="/Container@2x.png"
            alt="Banking operations dashboard"
            className="benefits__image"
          />
        </div>

        {/* Right: checklist */}
        <div className="benefits__content">
          <h2 className="benefits__title animate-on-scroll animate-fade-up">
            Run a more efficient, flexible,and digitally connected corebanking
            system
          </h2>
          <div className="benefits__list-section">
            <span className="benefits__label animate-on-scroll animate-fade-up delay-100">What you will get:</span>
            <div className="benefits__columns">
              <div className="benefits__column">
                {leftColumn.map((item, i) => (
                  <div key={i} className={`benefits__item animate-on-scroll animate-fade-up delay-${Math.min(i * 100 + 100, 500)}`}>
                    <img src="/Depiction.svg" alt="" className="benefits__check" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="benefits__column">
                {rightColumn.map((item, i) => (
                  <div key={i} className={`benefits__item animate-on-scroll animate-fade-up delay-${Math.min(i * 100 + 300, 500)}`}>
                    <img src="/Depiction.svg" alt="" className="benefits__check" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
