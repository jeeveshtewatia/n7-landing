import Button from "../ui/Button";
import "./CoreBankingSection.css";

export default function CoreBankingSection() {
  return (
    <section className="core-banking">
      {/* CB7 watermark */}
      <h2 className="core-banking__watermark">CB7</h2>

      <div className="core-banking__container">
        {/* Left: copy */}
        <div className="core-banking__content animate-on-scroll animate-fade-right">
          <div className="core-banking__text">
            <h2 className="core-banking__title">
              A complete cloud-based core banking.
            </h2>
            <p className="core-banking__subtitle">
              Faster time to market with our cloud-based core banking services
            </p>
          </div>
          <Button variant="primary">Request Demo</Button>
          <a href="#benefits" className="core-banking__learn-more">
            Learn More
            <img src="/Spacer-Learn.svg" alt="" />
          </a>
        </div>

        {/* Right: dashboard image */}
        <div className="core-banking__visual animate-on-scroll animate-fade-left delay-200">
          <img
            loading="lazy"
            src="/Frame-90@2x.png"
            alt="CB7 Core Banking Dashboard"
            className="core-banking__image"
          />
        </div>
      </div>
    </section>
  );
}
