import Hero from '../components/Hero';
import Features from '../components/Features';
import Menu from '../components/Menu';
import Chefs from '../components/Chefs';
import Testimonials from '../components/Testimonials';
import Blog from '../components/Blog';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Menu preview />
      <Chefs preview />
      <Testimonials />
      <Blog preview />
    </>
  );
}
