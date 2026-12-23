import { Suspense, lazy } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';

const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const DroneGame = lazy(() => import('./game/DroneGame'));

function App() {
  const navigate = useNavigate();

  const portfolioElement = (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
          <About />
          <Experience />
          <Portfolio />
          <Marquee />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );

  return (
    <>
      <Routes>
        <Route path="/" element={portfolioElement} />
        <Route
          path="/game"
          element={
            <Suspense fallback={<div className="fixed inset-0 bg-[#1f242c]" />}>
              <DroneGame onClose={() => navigate('/')} />
            </Suspense>
          }
        />
        <Route path="*" element={portfolioElement} />
      </Routes>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default App;
