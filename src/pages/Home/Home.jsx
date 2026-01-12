import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to SVG Foods</h1>
          <p>Premium Catering Services for Your Special Events</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>
      <section className="features">
        <div className="container">
          <h2>Why Choose SVG Foods?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Fresh Ingredients</h3>
              <p>We use only the freshest, locally sourced ingredients</p>
            </div>
            <div className="feature-card">
              <h3>Expert Chefs</h3>
              <p>Our experienced chefs create culinary masterpieces</p>
            </div>
            <div className="feature-card">
              <h3>Custom Menus</h3>
              <p>Tailored menus to suit your event and preferences</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
