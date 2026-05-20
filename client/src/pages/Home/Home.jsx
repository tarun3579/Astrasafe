function Home() {
  return (
    <div>

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-overlay">

          <div className="hero-content">

            <h1>
              AI Powered Public Safety Platform
            </h1>

            <p>
              AstraSafe helps protect users with
              real-time emergency systems,
              AI threat monitoring,
              live guardian tracking,
              and instant alerts.
            </p>

            <div className="hero-buttons">

              <button className="primary-btn">
                Get Started
              </button>

              <button className="secondary-btn">
                Emergency Help
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}

      <section className="features-section">

        <h2>Core Protection Systems</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>AI Threat Detection</h3>

            <p>
              Detect suspicious activities
              and dangerous situations
              using AI systems.
            </p>
          </div>

          <div className="feature-card">
            <h3>Emergency SOS</h3>

            <p>
              Send emergency alerts instantly
              to guardians and responders.
            </p>
          </div>

          <div className="feature-card">
            <h3>Live Tracking</h3>

            <p>
              Share real-time journey tracking
              for maximum safety.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;