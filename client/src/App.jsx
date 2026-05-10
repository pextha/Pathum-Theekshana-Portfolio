import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Services from './components/Services';
import Advertisement from './components/Advertisement';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';
import './components/ScrollAnimations.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Services />
      <Advertisement />
      <Clients />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
