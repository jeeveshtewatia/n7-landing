import Button from "../ui/Button";
import "./CaseStudies.css";

export default function CaseStudies() {
  return (
    <section id="case-studies" className="case-studies">
      <div className="case-studies__header">
        <h2 className="case-studies__title">Our Case Studies</h2>
      </div>

      <div className="case-studies__content">
        <div className="case-studies__slider">
          {/* Main Case Study Card */}
          <div className="case-card">
            <div className="case-card__visual">
              <div className="case-card__pattern">
                <img src="/Frame-264.svg" alt="" />
                <img src="/Frame-264.svg" alt="" />
                <img src="/Frame-264.svg" alt="" />
                <img src="/Frame-264.svg" alt="" />
              </div>
            </div>
            
            <div className="case-card__content">
              <div className="case-card__top">
                <span className="case-card__label">getting started</span>
                <h3 className="case-card__title">
                  How we help brand reach out to more people
                </h3>
                <div className="case-card__logo">
                  <img src="/Vector1.svg" alt="Zoomerr" />
                  <span>Zoomerr</span>
                </div>
              </div>
              <Button variant="ghost">read more</Button>
            </div>
          </div>
        </div>

        {/* Pagination controls */}
        <div className="case-studies__controls">
          <div className="case-studies__nav">
            <button className="case-studies__arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 18l-6-6 6-6" />
                <circle cx="12" cy="12" r="11" />
              </svg>
            </button>
            <div className="case-studies__dots">
              <span className="dot dot--active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <button className="case-studies__arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 18l6-6-6-6" />
                <circle cx="12" cy="12" r="11" />
              </svg>
            </button>
          </div>
          <a href="#" className="case-studies__view-all">
            VIEW ALL
            <img src="/Spacer-Learn.svg" alt="" />
          </a>
        </div>
      </div>
    </section>
  );
}
