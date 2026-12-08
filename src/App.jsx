import React, { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AboutMe from "./components/AboutMe";
import Portfolio from "./components/Portfolio";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import bgImage from "./assets/bgq.jpg";
import "./App.css";

function App() {
  useEffect(() => {
    const circle = document.createElement("div");
    circle.className = "cursor-circle";
    document.body.appendChild(circle);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame;
    const updateCirclePosition = () => {
      currentX += (targetX - currentX) * 0.03;
      currentY += (targetY - currentY) * 0.03;
      circle.style.left = `${currentX}px`;
      circle.style.top = `${currentY}px`;
      frame = requestAnimationFrame(updateCirclePosition);
    };
    const handleMouseMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);
    updateCirclePosition();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frame);
      circle.remove();
    };
  }, []);

  const appStyle = {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    backgroundPosition: "center",
  };

  return (
    <div style={appStyle}>
      <Header />
      <main className="main-container">
        <section id="home" className="page-section home-section"><Hero /></section>
        <section id="aboutme" className="page-section"><AboutMe /></section>
        <section id="portfolio" className="page-section"><Portfolio /></section>
        <section id="blog" className="page-section"><Blog /></section>
        <section id="contact" className="page-section"><Contact /></section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
