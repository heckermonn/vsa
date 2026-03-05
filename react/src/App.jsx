// src/App.jsx
import Hero from './sections/Hero';
import About from './sections/About';
import Team from './sections/Team';
import Events from './sections/Events';
import EventPhotos from './sections/EventPhotos';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';
import Navbar from './components/Navbar';
import { AnimatePresence } from 'framer-motion';

function App() {
  return (
    <AnimatePresence>
      <div className="bg-brand-light text-brand-dark min-h-screen relative overflow-hidden">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Team />
          <Events />
          <div id="gallery">
            <EventPhotos />
          </div>
          <div id="newsletter">
            <Newsletter />
          </div>
        </main>
        <Footer />
      </div>
    </AnimatePresence>
  );
}

export default App;