import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import About from "./sections/About";
import Industries from "./sections/Industries";
import Projects from "./sections/Projects";
import ContactCTA from "./sections/ContactCTA";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <About />
        <Industries />
        <Projects />
        <ContactCTA />
      </main>
      
      <Footer />
    </>
  );
}

export default App;