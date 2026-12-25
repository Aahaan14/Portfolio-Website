import Intro from '@/components/Intro';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/ThemeToggle';
import ScrollReveal from '@/components/ScrollReveal';
export default function Page() {
  return (<><Intro /><SmoothScroll /><CustomCursor /><Navigation />
    <main><Hero /><div className="theme-void theme-flow"><About /><Education /><Projects /><Experience /><Skills /><Certifications /><Contact /></div></main><div className="theme-void"><Footer /></div><ScrollReveal /><ThemeToggle /></>);
}
