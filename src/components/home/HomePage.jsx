import About from "../about/About";
import Portfolio from "../portfolio/Portfolio";
import Contact from "../Contact/Contact";

function HomePage() {
  return (
    <div className="mb-5">
      <About />
      <Portfolio />
      <Contact />
    </div>
  );
}

export default HomePage;
