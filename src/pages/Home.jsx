import Navbar from "../components/Navbar";
import Herosection from "../components/Herosection";
import Tools from "../components/Tools";
import Projects from "../components/Project";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Herosection />
      <Tools />
      <Projects />
      <Contact />
    </div>
  );
};
export default Home;
