import "./TrustedLogos.css";

const logos = [
  { svg: "/Vector.svg", name: "SHELLS" },
  { svg: "/Group-45.svg", name: "SmartFinder" },
  { svg: "/Vector1.svg", name: "Zoomerr" },
  { svg: "/Group-46.svg", name: "ArtVenue" },
  { svg: "/Group-47.svg", name: "kontrastr" },
  { svg: "/Vector2.svg", name: "SHELLS" },
];

export default function TrustedLogos() {
  return (
    <div className="trusted">
      <span className="trusted__label">trusted by:</span>
      <div className="trusted__logos">
        {logos.map((logo, i) => (
          <div key={i} className="trusted__item">
            <img src={logo.svg} alt={logo.name} className="trusted__icon" />
            <span className="trusted__name">{logo.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
