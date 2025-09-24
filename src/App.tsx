import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Menu } from './sections/Menu';
import { Merchandise } from './sections/Merchandise';
import { Blog } from './sections/Blog';
import { Contact } from './sections/Contact';
import './styles/globals.css';

function App() {
  return (
    <div className="min-h-screen bg-charcoal text-off-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Merchandise />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;