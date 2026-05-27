import "./Footer.css";

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="footer__glow" />
      
      <div className="footer__container">
        {/* N7 Logo column */}
        <div className="footer__logo-col">
          <h2 className="footer__logo gradient-text">N7</h2>
        </div>

        {/* Links grid */}
        <div className="footer__links-grid">
          {/* London / Solutions */}
          <div className="footer__col">
            <div className="footer__office">
              <h3>London</h3>
              <p>
                Linktia Infosystems Ltd – CB7,
                <br />
                26 Main Road Sundridge,TN14 6EP, England, United Kingdom.
              </p>
            </div>
            <div className="footer__nav">
              <h3>Solutions</h3>
              <ul>
                <li><a href="#">Core Banking CB7 <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Digital Banking N7 <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Open Banking <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Loan Origination System <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Loan Management System <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Digital Transformation <img src="/Spacer-Learn.svg" alt="" /></a></li>
              </ul>
            </div>
          </div>

          {/* Dubai / N7 Banking */}
          <div className="footer__col">
            <div className="footer__office">
              <h3>Dubai</h3>
              <p>
                Linktia Infosystems Ltd – CB7,
                <br />
                Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates
              </p>
            </div>
            <div className="footer__nav">
              <h3>N7 Banking</h3>
              <ul>
                <li><a href="#">About Us <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Solutions <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Contact <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Company <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Careers <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Insights <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Core Team <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">Brand Center <img src="/Spacer-Learn.svg" alt="" /></a></li>
              </ul>
            </div>
          </div>

          {/* India / Socials */}
          <div className="footer__col">
            <div className="footer__office">
              <h3>Pune</h3>
              <p>
                Linktia Infosystems Ltd – CB7,
                <br />
                Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India
              </p>
            </div>
            <div className="footer__nav">
              <h3>Our Socials</h3>
              <ul>
                <li><a href="#">LinkedIn <img src="/Spacer-Learn.svg" alt="" /></a></li>
                <li><a href="#">X <img src="/Spacer-Learn.svg" alt="" /></a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__copyright">
        <p>
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as
          Commercial Brand] — [Registered under the Companies Act 2006 in
          England and Wales | Number of Incorporation 13100992]
        </p>
      </div>
    </footer>
  );
}
