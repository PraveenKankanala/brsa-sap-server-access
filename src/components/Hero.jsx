import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* HERO LEFT */}
        <div className="hero-left">

          <span className="hero-badge">
            🚀 India's Trusted SAP Practice Platform
          </span>

          <h1>
            Practice SAP on
            <br />
            Live Enterprise Servers
          </h1>

          <p>
            SAP Server Access provides affordable access to
            SAP S/4HANA, SAP ECC, SAP BTP, SuccessFactors,
            Fiori and more. Learn with real enterprise systems,
            not simulations.
          </p>

          <div className="hero-buttons">
            <a href="#pricing" className="btn-primary">
              Subscribe Now
            </a>

            <a href="#contact" className="btn-secondary">
              Talk to Us
            </a>
          </div>

          {/* HERO STATS */}
          <div className="hero-stats">

            <div>
              <h2>40+</h2>
              <span>SAP Modules</span>
            </div>

            <div>
              <h2>24×7</h2>
              <span>Server Access</span>
            </div>

            <div>
              <h2>99.9%</h2>
              <span>Server Uptime</span>
            </div>

          </div>

        </div>

        {/* HERO RIGHT - SINGLE IMAGE */}
        <div className="hero-right">

          <img
            src="/images/sap-hero.png"
            alt="SAP Server Access - Live SAP S/4HANA, ECC, BTP and enterprise practice systems"
            className="hero-image"
            loading="eager"
            fetchPriority="high"
            width="600"
            height="500"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;