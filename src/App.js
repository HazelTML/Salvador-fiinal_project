import React from 'react';
import './index.css';

import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="text-center py-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
        <h1 className="text-5xl font-bold">My Portfolio</h1>
        <p className="mt-2 opacity-90">Web Developer & Designer</p>
      </header>
      
      <main className="max-w-4xl mx-auto p-6">
        <AboutMe />
        <div className="grid md:grid-cols-2 gap-6">
          <Education />
          <Experience />
        </div>
        <Skills />
        <Contact />
      </main>

      <footer className="text-center py-8 text-gray-500 text-sm">
        © {new Date().getFullYear()} Your Name. Built with React & Tailwind.
      </footer>
    </div>
  );
}

export default App;
