import SectionTitle from "../common/SectionTitle";

function Features() {
  return (
    <section className="features">

      <SectionTitle
        title="Core Safety Features"
        subtitle="Smart protection powered by AI and realtime systems"
      />

      <div className="feature-grid">

        <div className="feature-card">
          <h3>AI Threat Detection</h3>
          <p>
            Detect dangerous situations using AI analysis.
          </p>
        </div>

        <div className="feature-card">
          <h3>Live Guardian Tracking</h3>
          <p>
            Share realtime journey tracking with guardians.
          </p>
        </div>

        <div className="feature-card">
          <h3>Emergency SOS</h3>
          <p>
            Send emergency alerts instantly during danger.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Features;