import bgImage from "./assets/bgq.jpg";
import AboutMe from "./components/AboutMe";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import LoadingScreen from "./components/LoadingScreen";
import Portfolio from "./components/Portfolio";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <div
        className="app-background-image"
        style={{ backgroundImage: `url(${bgImage})` }}
        aria-hidden="true"
      />
      <LoadingScreen />
      <div className="app-backdrop-overlay" aria-hidden="true" />

      <Header />

      <main className="main-container">
        <section id="home" className="page-section home-section">
          <Hero />
        </section>
        <section id="aboutme" className="page-section">
          <AboutMe />
        </section>
        <section id="portfolio" className="page-section">
          <Portfolio />
        </section>
        <section id="blog" className="page-section">
          <Blog />
        </section>
        <section id="contact" className="page-section">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
