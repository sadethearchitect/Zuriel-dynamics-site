import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Credibility from './components/Credibility';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Projects from './components/Projects';
import Services from './components/Services';
import FAQ from './components/FAQ';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand-primary selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <Credibility />
        <About />
        <HowItWorks />
        <Projects />
        <Services />
        <FAQ />
        <CallToAction />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;