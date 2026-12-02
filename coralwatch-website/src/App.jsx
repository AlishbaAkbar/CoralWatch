import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Problem from './components/Problem.jsx';
import Solution from './components/Solution.jsx';
import Technology from './components/Technology.jsx';
import Classification from './components/Classification.jsx';
import Research from './components/Research.jsx';
import Workflow from './components/Workflow.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Problem />
        <Solution />
        <Technology />
        <Classification />
        <Research />
        <Workflow />
        <About />
      </main>
      <Footer />
    </>
  );
}
