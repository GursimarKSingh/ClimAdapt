import './App.css'

function App() {
  return (
    <main className="landing-page">
      <nav className="navbar">
        <div className="brand">ClimAdapt<span>.</span></div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#how-it-works">How it works</a>
        </div>
        <button className="nav-button">Get Started</button>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">SKINCARE, IN HARMONY WITH NATURE</p>

          <h1>
            Your skin.<br />
            Your climate.<br />
            <span>Your balance.</span>
          </h1>

          <p className="hero-description">
            Your environment changes every day. Your skincare should
            understand that. Discover a routine that adapts to the
            world around you.
          </p>

          <button className="primary-button">
            Discover Your Skin Profile →
          </button>

          <p className="small-note">
            Personalized skincare starts with understanding your environment.
          </p>
        </div>

        <div className="hero-visual">
          <div className="weather-card">
            <span>YOUR ENVIRONMENT</span>
            <div className="weather-icon">☀</div>
            <h2>Nature is always changing.</h2>
            <p>Let your skincare change with it.</p>
          </div>
        </div>
      </section>

      <section className="intro-section" id="about">
        <p className="eyebrow">A NEW APPROACH TO SKINCARE</p>
        <h2>Skincare that adapts to your world.</h2>
        <p>
          ClimAdapt brings together your unique skin profile and
          environmental information to help you make more informed
          skincare decisions.
        </p>
      </section>
    </main>
  )
}

export default App