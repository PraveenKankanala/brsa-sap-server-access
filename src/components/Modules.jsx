import React from "react";
import { Link } from "react-router-dom";
import "./Modules.css";

function Modules() {
  return (
    <main className="modules-page">

      {/* SAP Modules Banner */}
      <section className="modules-banner">
        <img
          src="/images/sap-modules.png"
          alt="SAP Server Access - Functional, Technical and Latest Technologies"
          loading="eager"
        />
      </section>

      {/* Introduction */}
      <section className="modules-intro">
        <h1>SAP Server Access for Practice</h1>
        <p>
          Get hands-on practice with SAP Functional,
          Technical, Development and Latest SAP Technologies.
          Suitable for students, consultants, freelancers
          and training institutes.
        </p>
      </section>

      {/* Existing SAP Modules */}
      <section className="module-section">
        <h2>Explore SAP Modules</h2>

        <div className="module-links">

          <Link to="/SAPFI" className="module-card">SAP FI</Link>
          <Link to="/SAPCO" className="module-card">SAP CO</Link>
          <Link to="/SAPMM" className="module-card">SAP MM</Link>
          <Link to="/SAPSD" className="module-card">SAP SD</Link>
          <Link to="/SAPPP" className="module-card">SAP PP</Link>
          <Link to="/SAPQM" className="module-card">SAP QM</Link>
          <Link to="/SAPHCM" className="module-card">SAP HCM</Link>
          <Link to="/SAPPS" className="module-card">SAP PS</Link>
          <Link to="/SAPPM" className="module-card">SAP PM</Link>
          <Link to="/SAPEWM" className="module-card">SAP EWM</Link>
          <Link to="/SAPTM" className="module-card">SAP TM</Link>
          <Link to="/SAPGTS" className="module-card">SAP GTS</Link>
          <Link to="/SAPAriba" className="module-card">SAP Ariba</Link>
          <Link to="/SAPSuccessFactors" className="module-card">
            SAP SuccessFactors
          </Link>
          <Link to="/SAPBW4HANA" className="module-card">
            SAP BW/4HANA
          </Link>
          <Link to="/SAPBTP" className="module-card">SAP BTP</Link>
          <Link to="/SAPABAP" className="module-card">SAP ABAP</Link>
          <Link to="/SAPBasis" className="module-card">SAP BASIS</Link>
          <Link to="/SAPGRC" className="module-card">SAP GRC</Link>

        </div>
      </section>

      {/* Latest Technologies */}
      <section className="latest-technologies">
        <h2>Latest SAP Technologies</h2>

        <div className="module-links">
          <div className="module-card">SAP S/4HANA</div>
          <div className="module-card">SAP S/4HANA Cloud</div>
          <div className="module-card">SAP Fiori</div>
          <div className="module-card">SAP UI5</div>
          <div className="module-card">SAP HANA</div>
          <div className="module-card">SAP Analytics Cloud</div>
          <div className="module-card">SAP Datasphere</div>
          <div className="module-card">SAP CPI</div>
          <div className="module-card">SAP Build</div>
          <div className="module-card">SAP Concur</div>
          <div className="module-card">SAP Fieldglass</div>
        </div>

        <p className="availability-note">
          Contact us to confirm available practice systems,
          versions and access options.
        </p>
      </section>

      {/* Contact Section */}
      <section className="modules-contact">
        <h2>Start Your SAP Practice Today</h2>
        <p>Contact us for server access and availability.</p>

        <a href="tel:9494673771" className="contact-button">
          Call: 9494673771
        </a>

        <a
          href="https://wa.me/919494673771"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-button"
        >
          WhatsApp Us
        </a>
      </section>

    </main>
  );
}

export default Modules;