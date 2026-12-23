import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
// import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="App">
      <Navbar />
      {/* <CustomCursor isActive={true} /> */}
      <Hero />
      <Marquee/>
      <About />
      <Experience />
      <Portfolio />
      <Marquee/>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;