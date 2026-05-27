import Button from "../ui/Button";
import "./DigitalBankingSection.css";

function FeatureCheck({ label }: { label: string }) {
  return (
    <div className="digital-feature__check">
      <img src="/Depiction.svg" alt="" />
      <span>{label}</span>
    </div>
  );
}

export default function DigitalBankingSection() {
  return (
    <section className="digital">
      {/* Background elements */}
      <h2 className="digital__watermark-n7">N7</h2>
      <h1 className="digital__watermark-7">7</h1>

      <div className="digital__container">
        {/* Left: Intro */}
        <div className="digital__intro animate-on-scroll animate-fade-right">
          <div className="digital__intro-text">
            <h2 className="digital__title">Digital banking out-of-the-box</h2>
            <p className="digital__desc">
              N7 helps your financial institution improve the client experience,
              automate and optimize procedures
            </p>
          </div>
          <Button variant="primary">Request Demo</Button>
        </div>

        {/* Right: Features Grid */}
        <div className="digital__features">
          {/* Row 1: Phone Left, Text Right */}
          <div className="digital-row">
            <img src="/iPhone-13-Pro2@2x.png" alt="" className="digital-row__phone animate-on-scroll animate-fade-up" />
            <div className="digital-row__content animate-on-scroll animate-fade-left delay-200">
              <h3 className="digital-row__title">
                Fully compliant with regulatory requirement
              </h3>
              <p className="digital-row__desc">
                The governance of risk management with regulations is achieved by
                our risk management framework that is fully integrated to work
                with digital bank’s operational-risk protocols and procedures.
              </p>
              <div className="digital-row__checks">
                <FeatureCheck label="Pre-integrated Security System" />
                <FeatureCheck label="Fully Compliant With Regulatory Requirement" />
                <FeatureCheck label="Digitally Connected Core" />
              </div>
            </div>
          </div>

          {/* Row 2: Text Left, Phone Right */}
          <div className="digital-row digital-row--reverse">
            <div className="digital-row__content animate-on-scroll animate-fade-right delay-200">
              <h3 className="digital-row__title">No legacy IT systems</h3>
              <p className="digital-row__desc">
                Our Digital Banking solution and multilayered approach help
                financial institutions take advantage of digital transformation by
                ensuring customer trust and regulatory compliance.
              </p>
              <div className="digital-row__checks">
                <FeatureCheck label="Adaptive & Intelligent API monetization" />
                <FeatureCheck label="Ambient User Experience" />
                <FeatureCheck label="Cloud-native With lower TCO" />
              </div>
            </div>
            <img src="/iPhone-13-Pro@2x.png" alt="" className="digital-row__phone animate-on-scroll animate-fade-up" />
          </div>

          {/* Row 3: Phone Left, Text Right */}
          <div className="digital-row">
            <img src="/iPhone-13-Pro1@2x.png" alt="" className="digital-row__phone animate-on-scroll animate-fade-up" />
            <div className="digital-row__content animate-on-scroll animate-fade-left delay-200">
              <h3 className="digital-row__title">No traditional branches</h3>
              <p className="digital-row__desc">
                Our Digital Banking out-of-the-box helps you to accelerate
                innovation while reducing risks and optimising operational costs
                for a seamless branchless experience.
              </p>
              <div className="digital-row__checks">
                <FeatureCheck label="Branchless & Paperless Banking" />
                <FeatureCheck label="Digital Transformation Capability" />
                <FeatureCheck label="Optimized, Adoptable and Scalable" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
