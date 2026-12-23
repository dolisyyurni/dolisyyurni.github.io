import AboutMe from "./components/AboutMe";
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
      <div className="app-paper-grain" aria-hidden="true" />
      <LoadingScreen />

      <Header />

      <main className="main-container">
        <section id="home" className="page-section home-section">
          <Hero />
        </section>

        <section id="leadership" className="page-section page-section--alt">
          <AboutMe />
        </section>

        <section id="portfolio" className="page-section">
          <Portfolio />
        </section>

        <section id="contact" className="page-section page-section--alt">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
