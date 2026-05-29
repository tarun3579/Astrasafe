import FeaturesSection
from "../../components/home/FeaturesSection";

import HowItWorks
from "../../components/home/HowItWorks";

import AISection
from "../../components/home/AISection";

import Footer
from "../../components/layout/Footer";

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

              AstraSafe protects users with
              real-time emergency systems,
              AI threat monitoring,
              live guardian tracking,
              emergency SMS alerts,
              and intelligent safety recommendations.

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

      {/* FEATURES */}

      <FeaturesSection />

      {/* HOW IT WORKS */}

      <HowItWorks />

      {/* AI SECTION */}

      <AISection />

      {/* EMERGENCY HIGHLIGHTS */}

      <section className="features-section">

        <h2>
          Why AstraSafe?
        </h2>

        <div className="features-grid">

          <div className="feature-card">

            <h3>
              🚨 Emergency SOS
            </h3>

            <p>

              Instantly alert guardians
              and emergency contacts.

            </p>

          </div>

          <div className="feature-card">

            <h3>
              📍 Live Tracking
            </h3>

            <p>

              Share your location
              in real time during journeys.

            </p>

          </div>

          <div className="feature-card">

            <h3>
              🤖 Gemini AI
            </h3>

            <p>

              Analyze dangerous situations
              and receive safety guidance.

            </p>

          </div>

          <div className="feature-card">

            <h3>
              📱 SMS Alerts
            </h3>

            <p>

              Notify guardians immediately
              during emergencies.

            </p>

          </div>

          <div className="feature-card">

            <h3>
              🗺️ Safe Routes
            </h3>

            <p>

              Travel through safer paths
              using risk-aware navigation.

            </p>

          </div>

          <div className="feature-card">

            <h3>
              👨‍👩‍👧 Guardian System
            </h3>

            <p>

              Keep trusted contacts informed
              during critical situations.

            </p>

          </div>

        </div>

      </section>

      {/* MISSION SECTION */}

      <section className="ai-section">

        <h2>
          Our Mission
        </h2>

        <p>

          AstraSafe aims to create safer
          communities through AI,
          real-time monitoring,
          emergency response systems,
          and intelligent protection technology.

        </p>

      </section>

      {/* FOOTER */}

      <Footer />

    </div>

  );

}

export default Home;  