import Symbols from "@/components/portfolio/Symbols";
import Header from "@/components/portfolio/Header";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Experience from "@/components/portfolio/Experience";
import Projects from "@/components/portfolio/Projects";
import Speaking from "@/components/portfolio/Speaking";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

import { CONTACT } from "@/data/contact";

// structured Person data: public title and verified links only
const PERSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Victor Amarante",
  jobTitle: "Senior Software Engineer, AI",
  url: CONTACT.site,
  sameAs: [CONTACT.linkedin, CONTACT.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Recife",
    addressCountry: "BR",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Software Architecture",
    "Backend Engineering",
    "Distributed Systems",
    "Agentic AI",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD) }}
      />
      <Symbols />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Speaking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
