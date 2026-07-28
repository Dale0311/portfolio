import { About } from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import HomeSection from "@/components/HomeSection";
import Projects from "@/components/Projects";
import Signals from "@/components/Signals";
import TechStack from "@/components/Techstack";
import Wrapper from "@/components/Wrapper";

export default function Page() {
  return (
    <div>
      <HomeSection />
      <Wrapper>
        <Signals />
        <About />
        <Projects />
        <TechStack />
      </Wrapper>
      <Contact />
      <Footer />
    </div>
  );
}
