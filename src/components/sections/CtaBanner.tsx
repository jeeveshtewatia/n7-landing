import Button from "../ui/Button";
import "./CtaBanner.css";

interface CtaBannerProps {
  watermark?: string;
}

export default function CtaBanner({ watermark = "N7" }: CtaBannerProps) {
  return (
    <section className="cta-banner">
      <h2 className="cta-banner__watermark">{watermark}</h2>

      <div className="cta-banner__container">
        <div className="cta-banner__content">
          <h2 className="cta-banner__title animate-on-scroll animate-fade-up">
            Take the full advantage of going paper-less now.
          </h2>
          <p className="cta-banner__subtitle animate-on-scroll animate-fade-up delay-100">
            N7 helps your financial institution improve the client experience,
            automate and optimize procedures, simplify banking operations
          </p>
        </div>

        <div className="cta-banner__actions animate-on-scroll animate-fade-left delay-200">
          <Button variant="outline">Contact Us</Button>
          <Button variant="primary">Request Demo</Button>
        </div>
      </div>
    </section>
  );
}
