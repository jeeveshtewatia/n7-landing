import Button from "../ui/Button";
import "./HeroSection.css";

/* Transaction row in the activity card */
function TransactionRow({
  icon,
  name,
  label,
  date,
  amount,
  positive = false,
}: {
  icon: string;
  name: string;
  label: string;
  date: string;
  amount: string;
  positive?: boolean;
}) {
  return (
    <div className="hero-activity__row">
      <div className="hero-activity__row-left">
        <img src={icon} alt="" className="hero-activity__avatar" />
        <div>
          <div className="hero-activity__name">
            {name}
            <span className="hero-activity__dot">·</span>
            <span className="hero-activity__label">{label}</span>
          </div>
          <div className="hero-activity__date">{date}</div>
        </div>
      </div>
      <span className={`hero-activity__amount ${positive ? "hero-activity__amount--positive" : ""}`}>
        {amount}
      </span>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero">
      {/* Background glow */}
      <div className="hero__glow" />

      <div className="hero__container">
        {/* Left: copy */}
        <div className="hero__content">
          <h1 className="hero__title animate-on-scroll animate-fade-up">
            The new foundation of modern banking
          </h1>
          <p className="hero__subtitle animate-on-scroll animate-fade-up delay-100">
            We drive innovation and growth, provide seamless customer experience
            and operational excellence
          </p>
          <div className="hero__actions animate-on-scroll animate-fade-up delay-200">
            <Button variant="primary">Request Demo</Button>
            <Button variant="outline">Contact Us</Button>
          </div>
        </div>

        {/* Right: image + floating cards */}
        <div className="hero__visual animate-on-scroll animate-fade-left delay-300">
          <img
            src="/Pexels-Photo-by-Andrea-Piacquadio@2x.png"
            alt="Banking professional using modern digital platform"
            className="hero__image"
          />

          {/* Toni Kross balance card (top-right overlap) */}
          <div className="hero-balance glass-card">
            <div className="hero-balance__header">
              <img src="/Representation@2x.png" alt="" className="hero-balance__avatar" />
              <div>
                <strong className="hero-balance__name">Toni Kross</strong>
                <div className="hero-balance__greeting">Good Morning</div>
              </div>
            </div>
            <div className="hero-balance__label">Total balance</div>
            <div className="hero-balance__amount">$42,295.00 USD</div>
            <div className="hero-balance__divider" />
            <div className="hero-balance__actions">
              <div className="hero-balance__action">
                <div className="hero-balance__action-icon">
                  <img src="/transfer-money-1.svg" alt="" />
                </div>
                <span>Fund Transfer</span>
              </div>
              <div className="hero-balance__action">
                <div className="hero-balance__action-icon">
                  <img src="/dollar-1.svg" alt="" />
                </div>
                <span>Add Money</span>
              </div>
              <div className="hero-balance__action">
                <div className="hero-balance__action-icon">
                  <img src="/Group-7.svg" alt="" />
                </div>
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Recent activity card (bottom overlap) */}
          <div className="hero-activity glass-card">
            <div className="hero-activity__title">Recent activity</div>
            <div className="hero-activity__tabs">
              <span className="hero-activity__tab">This Day</span>
              <span className="hero-activity__tab hero-activity__tab--active">This Week</span>
              <span className="hero-activity__tab">This Month</span>
              <span className="hero-activity__tab">6 Month</span>
            </div>
            <div className="hero-activity__list">
              <TransactionRow
                icon="/Group-16.svg"
                name="To Jin"
                label="Work"
                date="12 jun 2022"
                amount="-$59"
              />
              <TransactionRow
                icon="/Group-173.svg"
                name="From Google"
                label="Salary"
                date="10 jun 2022"
                amount="+$859"
                positive
              />
              <TransactionRow
                icon="/Group-16.svg"
                name="To David"
                label="Work"
                date="7 jun 2022"
                amount="-$479"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
