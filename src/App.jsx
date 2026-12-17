import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Competitions from "./pages/Competitions";
import Events from "./pages/Events";
import Teams from "./pages/Teams";
import Results from "./pages/Results";
import News from "./pages/News";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";
import ComingSoon from "./pages/ComingSoon.jsx";
import Hyderabad from "./pages/hyderabad.jsx";
import Nationals from "./pages/Nationals";
import Bangalore from "./pages/Bangalore";
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/competitions" element={<Competitions />} />
        <Route path="/events" element={<Events />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/results" element={<Results />} />
        <Route path="/news" element={<News />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/ComingSoon" element={<ComingSoon />} />
        <Route path="/Hyderabad" element={<Hyderabad />} />
        <Route path="/nationals" element={<Nationals />} />
        <Route path="/bangalore" element={<Bangalore />} />
      </Routes>
      <Footer />
    </div>
  );
}