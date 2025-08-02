import React from 'react';
import './App.css';

import Header from './components/Header';
import Start from './components/Start';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import ProfessionalExperience from './components/ProfessionalExperience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <Start />
      <AboutMe />
      <Education />
      <ProfessionalExperience />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
