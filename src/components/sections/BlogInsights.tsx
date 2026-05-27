import Button from "../ui/Button";
import "./BlogInsights.css";

function ArticleCard({
  category,
  title,
  author,
  date,
  size = "small",
}: {
  category: string;
  title: string;
  author: string;
  date: string;
  size?: "large" | "small";
}) {
  return (
    <div className={`article-card article-card--${size}`}>
      {/* Visual area using the geometric pattern from Locofy SVG */}
      <div className="article-card__visual">
        <div className="article-card__pattern">
          <img src="/Frame-264.svg" alt="" />
          <img src="/Frame-264.svg" alt="" />
          <img src="/Frame-264.svg" alt="" />
          <img src="/Frame-264.svg" alt="" />
        </div>
      </div>
      
      <div className="article-card__content">
        <div className="article-card__meta">
          <span className="article-card__category">{category}</span>
          <h3 className="article-card__title">{title}</h3>
          <div className="article-card__author-info">
            <span>{author}</span>
            <span>{date}</span>
          </div>
        </div>
        <Button variant="ghost">read more</Button>
      </div>
    </div>
  );
}

export default function BlogInsights() {
  return (
    <section id="insights" className="insights">
      <div className="insights__glow" />

      <div className="insights__container">
        {/* Left column */}
        <div className="insights__header">
          <h2 className="insights__title">
            Get yourself up-to-speed on all the things happening in fintech
          </h2>
          <Button variant="outline">Insights</Button>
        </div>

        {/* Right column */}
        <div className="insights__grid">
          {/* Main article */}
          <div className="insights__main">
            <ArticleCard
              size="large"
              category="getting started"
              title="How to transition from a traditional to a digital bank"
              author="David Grohl"
              date="17/08/24"
            />
          </div>

          {/* Sub articles */}
          <div className="insights__sub">
            <ArticleCard
              category="getting started"
              title="How to transition from a traditional to a digital bank"
              author="David Grohl"
              date="17/08/24"
            />
            <ArticleCard
              category="getting started"
              title="How to transition from a traditional to a digital bank"
              author="David Grohl"
              date="17/08/24"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
