import "./MarqueeBanner.css";

export default function MarqueeBanner() {
  const content = (
    <>
      <img src="/Vector3.svg" alt="" className="marquee__star" />
      <h2 className="marquee__text gradient-text">N7</h2>
      <img src="/Vector3.svg" alt="" className="marquee__star" />
      <h2 className="marquee__text">Say</h2>
      <img
        src="/https-lottiefiles-com-animations-hand-wave-animation-Y3i4NmO8TS@2x.png"
        alt="wave"
        className="marquee__wave"
      />
      <h2 className="marquee__text">to the new way of banking</h2>
      <img src="/Vector3.svg" alt="" className="marquee__star" />
      <h2 className="marquee__text gradient-text">CB7</h2>
      <img src="/Vector3.svg" alt="" className="marquee__star" />
      <h2 className="marquee__text">Say</h2>
      <img
        src="/https-lottiefiles-com-animations-hand-wave-animation-Y3i4NmO8TS@2x.png"
        alt="wave"
        className="marquee__wave"
      />
      <h2 className="marquee__text">to the new way of banking</h2>
    </>
  );

  return (
    <section className="marquee-section">
      <div className="marquee__track">
        <div className="marquee__inner">
          {content}
          {content}
        </div>
      </div>
    </section>
  );
}
