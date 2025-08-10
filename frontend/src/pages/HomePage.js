import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Program from "../components/Program";
import Telescopes from "../components/Telescopes";
import Quiz from "../components/Quiz";
import Participation from "../components/Participation";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-950 to-slate-900">
      <Header />
      <Hero />
      <About />
      <Program />
      <Telescopes />
      <Quiz />
      <Participation />
      <Footer />
    </div>
  );
};

export default HomePage;