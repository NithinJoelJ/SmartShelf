import React from 'react';
import './styles/global.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Inventory from './components/Inventory';
import Alerts from './components/Alerts';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Inventory />
        <Alerts />
      </main>
      <Footer />
    </div>
  );
}

export default App;