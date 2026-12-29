import React, { useEffect } from "react";
import "./SAPBTP.css";

const SAPBTP = () => {
  useEffect(() => {
    document.title =
      "SAP BTP Server Access | Business Technology Platform Practice System";

    const metaDescription =
      "SAP BTP server access for hands-on practice and training. Learn SAP Business Technology Platform, Cloud Foundry, SAP HANA Cloud, Integration Suite, CAP, Fiori, BAS, extensions, APIs and application development.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", metaDescription);

    let robots = document.querySelector('meta[name="robots"]');

    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }

    robots.setAttribute("content", "index, follow");

    const canonicalUrl =
      "https://www.sapserveraccess.site/SAPBTP";

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.sapserveraccess.site/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "SAP BTP",
          item: canonicalUrl,
        },
      ],
    };

    const webpageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "SAP BTP Server Access",
      description: metaDescription,
      url: canonicalUrl,
    };

    const addSchema = (id, data) => {
      let script = document.getElementById(id);

      if (!script) {
        script = document.createElement("script");
        script.id = id;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }

      script.textContent = JSON.stringify(data);
    };

    addSchema("sapbtp-breadcrumb-schema", breadcrumbSchema);
    addSchema("sapbtp-webpage-schema", webpageSchema);

    return () => {
      document.getElementById("sapbtp-breadcrumb-schema")?.remove();
      document.getElementById("sapbtp-webpage-schema")?.remove();
    };
  }, []);

  const whatsappLink =
    "https://wa.me/919494673771?text=Hi%20I%20need%20SAP%20Ariba%20Server%20Access";

  return (
    <div className="btp-page">

      {/* Breadcrumb */}
      <div className="btp-breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <span>SAP BTP</span>
      </div>

      {/* Hero */}
      <section className="btp-hero">

        <div className="btp-badge">
          SAP BTP | CLOUD PLATFORM | DEVELOPMENT | SERVER ACCESS
        </div>

        <h1>
          SAP BTP Server Access, Development, Training & Practice System
        </h1>

        <p>
          Get SAP BTP server access for hands-on practice and
          professional training. Learn SAP Business Technology
          Platform, Cloud Foundry, SAP HANA Cloud, Integration
          Suite, CAP development, SAP Fiori, Business Application
          Studio, APIs and enterprise application extensions.
        </p>

        <div className="btp-buttons">

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btp-primary-btn"
          >
            Get SAP BTP Server Access
          </a>

          <a
            href="#server-access"
            className="btp-secondary-btn"
          >
            View Practice Details
          </a>

        </div>

      </section>

      {/* Quick Navigation */}
      <section className="btp-quick-nav">

        <h2>Explore SAP BTP</h2>

        <div className="btp-nav-grid">
          <a href="#what-is-btp">What is SAP BTP?</a>
          <a href="#architecture">BTP Architecture</a>
          <a href="#cloud-foundry">Cloud Foundry</a>
          <a href="#hana-cloud">SAP HANA Cloud</a>
          <a href="#integration">Integration Suite</a>
          <a href="#cap">CAP Development</a>
          <a href="#fiori">SAP Fiori</a>
          <a href="#bas">Business Application Studio</a>
          <a href="#security">Security</a>
          <a href="#extensions">Application Extensions</a>
          <a href="#server-access">Server Access</a>
          <a href="#learning-path">Learning Path</a>
        </div>

      </section>

      {/* What is SAP BTP */}
      <section id="what-is-btp" className="btp-section">

        <h2>What is SAP BTP?</h2>

        <p>
          SAP Business Technology Platform (SAP BTP) is an
          integrated technology platform from SAP that supports
          application development, automation, integration,
          data management and analytics.
        </p>

        <p>
          Organizations use SAP BTP to extend existing SAP
          applications, build cloud-based solutions, connect
          enterprise systems and develop modern business
          applications.
        </p>

        <p>
          Learning SAP BTP helps students, developers and
          consultants understand cloud technologies and
          enterprise application development in SAP environments.
        </p>

      </section>

      {/* Why Practice */}
      <section className="btp-section">

        <h2>Why Practice SAP BTP?</h2>

        <div className="btp-card-grid">

          <div className="btp-card">
            <h3>Cloud Application Development</h3>
            <p>
              Learn to develop and deploy cloud-based
              enterprise applications using SAP BTP services.
            </p>
          </div>

          <div className="btp-card">
            <h3>Enterprise Integration</h3>
            <p>
              Understand how SAP and non-SAP applications
              communicate through integration services.
            </p>
          </div>

          <div className="btp-card">
            <h3>Database Development</h3>
            <p>
              Understand SAP HANA Cloud and database-driven
              application development.
            </p>
          </div>

          <div className="btp-card">
            <h3>Modern SAP Development</h3>
            <p>
              Learn CAP, Fiori, APIs and cloud application
              extension concepts.
            </p>
          </div>

        </div>

      </section>

      {/* Architecture */}
      <section id="architecture" className="btp-section">

        <h2>SAP BTP Architecture</h2>

        <p>
          SAP BTP provides platform services and capabilities
          that support enterprise application development,
          integration, data management and automation.
        </p>

        <ul>
          <li>SAP BTP Global Account</li>
          <li>Directories and Subaccounts</li>
          <li>Cloud Foundry Environment</li>
          <li>Kyma Environment</li>
          <li>ABAP Environment</li>
          <li>SAP HANA Cloud</li>
          <li>Application Development Services</li>
          <li>Integration Services</li>
          <li>Identity and Security Services</li>
          <li>Monitoring and Administration</li>
        </ul>

      </section>

      {/* Global Account */}
      <section className="btp-section">

        <h2>SAP BTP Global Account & Subaccount Management</h2>

        <p>
          SAP BTP account administration involves managing
          global accounts, directories, subaccounts, users,
          entitlements and service subscriptions.
        </p>

        <ul>
          <li>Global account administration</li>
          <li>Subaccount creation</li>
          <li>Directory management</li>
          <li>Entitlement configuration</li>
          <li>Service assignment</li>
          <li>Quota management</li>
          <li>Cloud Foundry enablement</li>
          <li>Subaccount region selection</li>
          <li>User and role management</li>
        </ul>

      </section>

      {/* Cloud Foundry */}
      <section id="cloud-foundry" className="btp-section">

        <h2>SAP BTP Cloud Foundry Environment</h2>

        <p>
          Cloud Foundry is an application runtime environment
          available on SAP BTP. Developers can deploy and
          manage cloud applications using supported buildpacks,
          runtimes and services.
        </p>

        <ul>
          <li>Cloud Foundry overview</li>
          <li>Organization management</li>
          <li>Space management</li>
          <li>Cloud Foundry CLI</li>
          <li>Application deployment</li>
          <li>Service instances</li>
          <li>Application environment variables</li>
          <li>Application scaling</li>
          <li>Application logs</li>
          <li>Deployment troubleshooting</li>
        </ul>

      </section>

      {/* Kyma */}
      <section className="btp-section">

        <h2>SAP BTP Kyma Runtime</h2>

        <p>
          Kyma is a Kubernetes-based runtime environment
          available on SAP BTP. It supports cloud-native
          applications, microservices and event-driven
          application development.
        </p>

        <ul>
          <li>Kubernetes fundamentals</li>
          <li>Kyma architecture</li>
          <li>Namespaces</li>
          <li>Workloads and deployments</li>
          <li>Services and networking</li>
          <li>Event-driven architecture</li>
          <li>Serverless functions</li>
          <li>Application connectivity</li>
          <li>Monitoring and troubleshooting</li>
        </ul>

      </section>

      {/* HANA Cloud */}
      <section id="hana-cloud" className="btp-section">

        <h2>SAP HANA Cloud</h2>

        <p>
          SAP HANA Cloud is a cloud-based database service
          that provides data management capabilities for
          enterprise applications and analytical workloads.
        </p>

        <ul>
          <li>SAP HANA Cloud architecture</li>
          <li>Database instance management</li>
          <li>Database Explorer</li>
          <li>SQL development</li>
          <li>Database users and privileges</li>
          <li>Tables and views</li>
          <li>Calculation views</li>
          <li>Data modeling</li>
          <li>Database connectivity</li>
          <li>Database monitoring</li>
        </ul>

      </section>

      {/* Integration */}
      <section id="integration" className="btp-section">

        <h2>SAP Integration Suite</h2>

        <p>
          SAP Integration Suite provides integration capabilities
          to connect SAP and non-SAP applications, cloud services
          and enterprise systems.
        </p>

        <ul>
          <li>Integration Suite overview</li>
          <li>Cloud Integration</li>
          <li>Integration flows (iFlows)</li>
          <li>Message mapping</li>
          <li>Value mapping</li>
          <li>API Management</li>
          <li>Connectivity services</li>
          <li>Integration adapters</li>
          <li>Monitoring message processing</li>
          <li>Integration troubleshooting</li>
        </ul>

      </section>

      {/* CAP */}
      <section id="cap" className="btp-section">

        <h2>SAP Cloud Application Programming Model (CAP)</h2>

        <p>
          SAP CAP is a framework for building enterprise-grade
          applications and services. It supports development
          using Node.js and Java.
        </p>

        <ul>
          <li>CAP framework introduction</li>
          <li>Node.js development</li>
          <li>Java development concepts</li>
          <li>Core Data Services (CDS)</li>
          <li>Data modeling</li>
          <li>Service definitions</li>
          <li>Service implementations</li>
          <li>OData services</li>
          <li>REST API concepts</li>
          <li>Application deployment</li>
          <li>Database integration</li>
          <li>Authentication and authorization</li>
        </ul>

      </section>

      {/* Fiori */}
      <section id="fiori" className="btp-section">

        <h2>SAP Fiori Development on SAP BTP</h2>

        <p>
          SAP Fiori provides a modern user experience for
          enterprise applications. SAP BTP supports development
          and deployment of applications using supported
          SAP Fiori technologies.
        </p>

        <ul>
          <li>SAP Fiori overview</li>
          <li>Fiori design principles</li>
          <li>SAPUI5 fundamentals</li>
          <li>XML views</li>
          <li>JavaScript controllers</li>
          <li>OData integration</li>
          <li>Fiori Elements</li>
          <li>Application routing</li>
          <li>Fiori application deployment</li>
          <li>Application troubleshooting</li>
        </ul>

      </section>

      {/* BAS */}
      <section id="bas" className="btp-section">

        <h2>SAP Business Application Studio (BAS)</h2>

        <p>
          SAP Business Application Studio is a cloud-based
          development environment for building and extending
          SAP applications.
        </p>

        <ul>
          <li>Business Application Studio overview</li>
          <li>Dev Space creation</li>
          <li>Development tools</li>
          <li>Project creation</li>
          <li>CAP application development</li>
          <li>Fiori application development</li>
          <li>Application debugging</li>
          <li>Terminal and command-line tools</li>
          <li>Git integration</li>
          <li>Application deployment</li>
        </ul>

      </section>

      {/* ABAP Environment */}
      <section className="btp-section">

        <h2>SAP BTP ABAP Environment</h2>

        <p>
          SAP BTP ABAP Environment provides an ABAP-based
          development environment for building cloud-ready
          applications and extensions.
        </p>

        <ul>
          <li>ABAP Environment overview</li>
          <li>ABAP Development Tools</li>
          <li>ABAP Cloud concepts</li>
          <li>Core Data Services</li>
          <li>RAP development</li>
          <li>Business object modeling</li>
          <li>OData service development</li>
          <li>Service binding</li>
          <li>Cloud application extensions</li>
        </ul>

      </section>

      {/* API */}
      <section className="btp-section">

        <h2>SAP BTP API Management</h2>

        <p>
          API Management helps organizations publish, secure,
          manage and monitor APIs used by applications
          and enterprise systems.
        </p>

        <ul>
          <li>API Management overview</li>
          <li>API proxy creation</li>
          <li>API policies</li>
          <li>API security</li>
          <li>OAuth authentication concepts</li>
          <li>API products</li>
          <li>API monitoring</li>
          <li>API documentation</li>
          <li>Application connectivity</li>
        </ul>

      </section>

      {/* Security */}
      <section id="security" className="btp-section">

        <h2>SAP BTP Security & Identity Management</h2>

        <p>
          SAP BTP security capabilities help organizations
          manage application access, identities, authentication
          and authorization across cloud environments.
        </p>

        <ul>
          <li>Identity Authentication concepts</li>
          <li>Identity Provisioning concepts</li>
          <li>Role collections</li>
          <li>Role templates</li>
          <li>Trust configuration</li>
          <li>OAuth authentication</li>
          <li>Security configuration</li>
          <li>Application authorization</li>
          <li>Single Sign-On concepts</li>
          <li>Security monitoring</li>
        </ul>

      </section>

      {/* Extensions */}
      <section id="extensions" className="btp-section">

        <h2>SAP BTP Application Extensions</h2>

        <p>
          SAP BTP supports extending SAP applications by
          developing additional cloud-based functionality
          without unnecessarily modifying the core ERP system.
        </p>

        <ul>
          <li>Side-by-side extensions</li>
          <li>In-app extension concepts</li>
          <li>Custom application development</li>
          <li>SAP S/4HANA integration</li>
          <li>API-based extensions</li>
          <li>Event-driven extensions</li>
          <li>Workflow automation</li>
          <li>Enterprise application connectivity</li>
        </ul>

      </section>

      {/* Workflow */}
      <section className="btp-section">

        <h2>SAP Build Process Automation</h2>

        <p>
          SAP Build Process Automation supports business
          process automation through workflows, task
          management and supported automation capabilities.
        </p>

        <ul>
          <li>Workflow fundamentals</li>
          <li>Business process automation</li>
          <li>Task management</li>
          <li>Approval workflows</li>
          <li>Automation concepts</li>
          <li>Process monitoring</li>
          <li>Application integration</li>
        </ul>

      </section>

      {/* Analytics */}
      <section className="btp-section">

        <h2>SAP Analytics Cloud & Data Capabilities</h2>

        <p>
          SAP BTP supports data and analytics scenarios
          through its ecosystem of data management and
          analytics services, including SAP Analytics Cloud.
        </p>

        <ul>
          <li>SAP Analytics Cloud overview</li>
          <li>Data modeling concepts</li>
          <li>Business intelligence</li>
          <li>Dashboard development</li>
          <li>Reporting</li>
          <li>Data integration concepts</li>
          <li>Analytical applications</li>
          <li>Enterprise data management</li>
        </ul>

      </section>

      {/* Real-time scenarios */}
      <section className="btp-section">

        <h2>SAP BTP Real-Time Development Scenarios</h2>

        <div className="btp-card-grid">

          <div className="btp-card">
            <h3>Cloud Application Deployment</h3>
            <p>
              Understand how to develop, deploy and
              manage applications in Cloud Foundry.
            </p>
          </div>

          <div className="btp-card">
            <h3>Enterprise Integration</h3>
            <p>
              Learn how to connect SAP S/4HANA with
              other applications using integration services.
            </p>
          </div>

          <div className="btp-card">
            <h3>API Development</h3>
            <p>
              Understand API creation, security,
              connectivity and management.
            </p>
          </div>

          <div className="btp-card">
            <h3>Application Extensions</h3>
            <p>
              Learn to build additional functionality
              for enterprise SAP applications.
            </p>
          </div>

        </div>

      </section>

      {/* Server Access */}
      <section
        id="server-access"
        className="btp-section btp-highlight"
      >

        <h2>SAP BTP Server Access for Hands-On Practice</h2>

        <p>
          Looking for SAP BTP server access for practical
          learning? Get information about available SAP
          Business Technology Platform environments for
          cloud development, application integration and
          enterprise application extensions.
        </p>

        <ul>
          <li>SAP BTP account and subaccount concepts</li>
          <li>Cloud Foundry environment</li>
          <li>SAP HANA Cloud practice</li>
          <li>SAP Integration Suite concepts</li>
          <li>CAP application development</li>
          <li>SAP Fiori development</li>
          <li>Business Application Studio</li>
          <li>API Management concepts</li>
          <li>Application deployment</li>
          <li>Security and identity management</li>
        </ul>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btp-primary-btn"
        >
          Contact for SAP BTP Access
        </a>

        <p className="btp-note">
          Available services and functionality depend on
          the SAP BTP subscription, entitlements, region,
          service availability and environment configuration.
        </p>

      </section>

      {/* Connection */}
      <section className="btp-section">

        <h2>How to Connect to SAP BTP Practice Environment</h2>

        <p>
          SAP BTP is a cloud-based platform. Access depends
          on the assigned account, subscriptions, permissions
          and available services.
        </p>

        <ol>
          <li>Request SAP BTP practice access.</li>
          <li>Receive the available environment details.</li>
          <li>Get the assigned account and login information.</li>
          <li>Sign in to the SAP BTP cockpit.</li>
          <li>Open the assigned subaccount.</li>
          <li>Access the available BTP services.</li>
          <li>Start practicing development and integration activities.</li>
        </ol>

      </section>

      {/* Learning Path */}
      <section id="learning-path" className="btp-section">

        <h2>SAP BTP Learning Path</h2>

        <div className="btp-learning-path">

          <div>
            <span>1</span>
            <h3>SAP BTP Fundamentals</h3>
            <p>
              Understand SAP BTP architecture,
              accounts, subaccounts and services.
            </p>
          </div>

          <div>
            <span>2</span>
            <h3>Cloud Foundry</h3>
            <p>
              Learn cloud application deployment,
              runtime management and services.
            </p>
          </div>

          <div>
            <span>3</span>
            <h3>SAP HANA Cloud</h3>
            <p>
              Understand database development,
              SQL and data management.
            </p>
          </div>

          <div>
            <span>4</span>
            <h3>CAP Development</h3>
            <p>
              Learn CDS, Node.js, services
              and enterprise application development.
            </p>
          </div>

          <div>
            <span>5</span>
            <h3>Integration Suite</h3>
            <p>
              Study integration flows, APIs,
              connectivity and message mapping.
            </p>
          </div>

          <div>
            <span>6</span>
            <h3>Real-Time Projects</h3>
            <p>
              Apply your knowledge through
              cloud application and integration exercises.
            </p>
          </div>

        </div>

      </section>

      {/* Who Can Learn */}
      <section className="btp-section">

        <h2>Who Can Learn SAP BTP?</h2>

        <ul>
          <li>SAP BTP beginners</li>
          <li>Computer science students</li>
          <li>Software developers</li>
          <li>SAP ABAP developers</li>
          <li>SAP Fiori developers</li>
          <li>SAP technical consultants</li>
          <li>Cloud application developers</li>
          <li>Integration consultants</li>
          <li>SAP S/4HANA consultants</li>
          <li>IT professionals</li>
        </ul>

      </section>

      {/* Career */}
      <section className="btp-section">

        <h2>SAP BTP Career Opportunities</h2>

        <p>
          SAP BTP knowledge can support career opportunities
          in cloud application development, enterprise
          integration, SAP technical consulting and
          application extension projects.
        </p>

        <div className="btp-card-grid">

          <div className="btp-card">
            <h3>SAP BTP Consultant</h3>
            <p>
              Work with SAP BTP services,
              platform configuration and enterprise solutions.
            </p>
          </div>

          <div className="btp-card">
            <h3>SAP CAP Developer</h3>
            <p>
              Develop cloud applications using
              SAP Cloud Application Programming Model.
            </p>
          </div>

          <div className="btp-card">
            <h3>SAP Integration Consultant</h3>
            <p>
              Work with enterprise integrations,
              APIs and integration flows.
            </p>
          </div>

          <div className="btp-card">
            <h3>SAP Fiori Developer</h3>
            <p>
              Develop modern enterprise user
              interfaces using SAP Fiori technologies.
            </p>
          </div>

        </div>

      </section>

      {/* Skills */}
      <section className="btp-section">

        <h2>Important SAP BTP Skills to Learn</h2>

        <div className="btp-skills">

          <div>SAP BTP Architecture</div>
          <div>Cloud Foundry</div>
          <div>Kyma Runtime</div>
          <div>SAP HANA Cloud</div>
          <div>SAP Integration Suite</div>
          <div>Cloud Application Programming Model</div>
          <div>Node.js</div>
          <div>Java</div>
          <div>SAP Fiori</div>
          <div>SAPUI5</div>
          <div>Business Application Studio</div>
          <div>API Management</div>
          <div>OData Services</div>
          <div>ABAP Cloud</div>
          <div>Application Security</div>
          <div>Application Deployment</div>

        </div>

      </section>

      {/* Other SAP Modules */}
      <section className="btp-section">

        <h2>Practice Other SAP Modules</h2>

        <div className="btp-module-links">

          <a href="/SAPABAP">SAP ABAP</a>
          <a href="/SAPBASIS">SAP BASIS</a>
          <a href="/SAPAriba">SAP Ariba</a>
          <a href="/SAPBW4HANA">SAP BW/4HANA</a>
          <a href="/SAPCO">SAP CO</a>
          <a href="/SAPEWM">SAP EWM</a>
          <a href="/SAPFI">SAP FI</a>
          <a href="/SAPGRC">SAP GRC</a>
          <a href="/SAPGTS">SAP GTS</a>
          <a href="/SAPHCM">SAP HCM</a>
          <a href="/SAPMM">SAP MM</a>
          <a href="/SAPPM">SAP PM</a>
          <a href="/SAPPP">SAP PP</a>
          <a href="/SAPSD">SAP SD</a>
          <a href="/SAPSUCCESSFACTORS">
            SAP SuccessFactors
          </a>

        </div>

      </section>

      {/* FAQ */}
      <section className="btp-section">

        <h2>Frequently Asked Questions About SAP BTP</h2>

        <div className="btp-faq">

          <details>
            <summary>What is SAP BTP?</summary>
            <p>
              SAP Business Technology Platform is an integrated
              platform that supports application development,
              integration, automation, data management and analytics.
            </p>
          </details>

          <details>
            <summary>What can I learn with SAP BTP server access?</summary>
            <p>
              Depending on the available environment, you can
              learn Cloud Foundry, HANA Cloud, Integration Suite,
              CAP development, Fiori and other BTP services.
            </p>
          </details>

          <details>
            <summary>Is SAP BTP suitable for beginners?</summary>
            <p>
              Yes. Beginners can start with SAP BTP fundamentals,
              cloud concepts, account management and basic
              application development.
            </p>
          </details>

          <details>
            <summary>What is SAP Cloud Foundry?</summary>
            <p>
              Cloud Foundry is an application runtime environment
              that supports deploying and managing cloud applications.
            </p>
          </details>

          <details>
            <summary>What is SAP HANA Cloud?</summary>
            <p>
              SAP HANA Cloud is a cloud database service
              supporting enterprise application development
              and data management.
            </p>
          </details>

          <details>
            <summary>What is SAP Integration Suite?</summary>
            <p>
              SAP Integration Suite provides capabilities
              to connect SAP and non-SAP applications,
              services and enterprise systems.
            </p>
          </details>

          <details>
            <summary>What is SAP CAP?</summary>
            <p>
              SAP Cloud Application Programming Model is
              a development framework for building enterprise
              applications and services using Java or Node.js.
            </p>
          </details>

          <details>
            <summary>What is SAP Business Application Studio?</summary>
            <p>
              SAP Business Application Studio is a cloud-based
              development environment for building SAP applications.
            </p>
          </details>

          <details>
            <summary>Can SAP BTP integrate with SAP S/4HANA?</summary>
            <p>
              Yes. SAP BTP supports integration and extension
              scenarios with SAP S/4HANA using available
              services, APIs and connectivity options.
            </p>
          </details>

          <details>
            <summary>How can I request SAP BTP server access?</summary>
            <p>
              Contact us through WhatsApp to enquire about
              available SAP BTP practice environments
              and access options.
            </p>
          </details>

        </div>

      </section>

      {/* Contact */}
      <section
        className="btp-contact"
        id="btp-contact"
      >

        <div className="btp-container">

          <span className="btp-badge">
            SAP BTP PRACTICE ACCESS
          </span>

          <h2>
            Need SAP BTP Server Access?
          </h2>

          <p>
            Contact us for SAP BTP practice access,
            cloud application development environments,
            SAP integration services and information
            about available access options.
          </p>

          <div className="btp-contact-buttons">

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp US : 9494673771
            </a>

            <a href="mailto:erpserveraccess@gmail.com">
              Mail Us: erpserveraccess@gmail.com
            </a>

          </div>

        </div>

      </section>

    </div>
  );
};

export default SAPBTP;