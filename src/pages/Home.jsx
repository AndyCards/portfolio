import Nav from '../components/Nav.jsx';
import Hero from '../sections/Hero.jsx';
import Clients from '../sections/Clients.jsx';
import Work from '../sections/Work.jsx';
import WhatIDo from '../sections/WhatIDo.jsx';
import People from '../sections/People.jsx';
import About from '../sections/About.jsx';
import Footer from '../sections/Footer.jsx';

export default function Home() {
  return (
    <>
      <Nav home />
      <main>
        <Hero />
        <Clients />
        <Work />
        <WhatIDo />
        <People />
        <About />
      </main>
      <Footer />
    </>
  );
}
