function FeaturesSection() {

  const features = [

    "🚨 Emergency SOS",

    "📍 Live Tracking",

    "🤖 Gemini AI Protection",

    "🗺️ Safe Route Analysis",

    "👨‍👩‍👧 Guardian Alerts",

    "📱 Emergency SMS",

  ];

  return (

    <section className="features-section">

      <h2>
        AstraSafe Features
      </h2>

      <div className="features-grid">

        {features.map(

          (feature, index) => (

            <div
              key={index}
              className="feature-card"
            >

              {feature}

            </div>

          )

        )}

      </div>

    </section>

  );
}

export default FeaturesSection;