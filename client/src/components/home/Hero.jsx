import Button from "../common/Button";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <h1>AI Powered Public Safety Platform</h1>

        <p>
          AstraSafe helps people stay protected using
          AI-driven safety tools, live tracking,
          emergency systems, and smart alerts.
        </p>

        <div className="hero-buttons">
          <Button text="Get Started" />
          <Button text="Learn More" />
        </div>
      </div>

    </section>
  );
}

export default Hero;