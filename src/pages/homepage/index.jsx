import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/ui/Header";
import HeroSection from "./components/HeroSection";
import WorkShowcase from "./components/WorkShowcase";
import CapabilitiesGrid from "./components/CapabilitiesGrid";
import ProcessNavigation from "./components/ProcessNavigation";
import AboutSection from "./components/AboutSection";
import ClientLogos from "./components/ClientLogos";
import ContactForm from "./components/ContactForm";

const Homepage = () => {
  return (
    <>
      <Helmet>
        <title>Plevate | Strategic Brand Design Agency</title>

        <meta
          name="description"
          content="Plevate is a strategic brand design agency that builds impossible-to-ignore brands through brutalist design principles, clear strategy, and digital innovation. From brand identity to web experience — we architect brands that dominate."
        />
        <meta
          name="keywords"
          content="brand design agency, branding studio, digital brand experience, brand strategy, visual identity design, creative agency India, Plevate"
        />

        {/* Open Graph / Facebook */}
        <meta
          property="og:title"
          content="Plevate | Strategic Brand Design Agency"
        />
        <meta
          property="og:description"
          content="Transform your brand with Plevate — a strategic brand design agency specializing in identity, strategy, and digital experiences that make brands impossible to ignore."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://plevate.in/" />
        <meta property="og:image" content="https://plevate.in/og-image.jpg" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Plevate | Strategic Brand Design Agency"
        />
        <meta
          name="twitter:description"
          content="Plevate builds brands that demand attention through brutalist design and strategic clarity. Explore our work."
        />
        <meta name="twitter:image" content="https://plevate.in/og-image.jpg" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://plevate.in/" />

        {/* Structured Data (JSON-LD) */}
        <script type="application/ld+json">{`
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Plevate",
    "url": "https://plevate.in",
    "logo": "https://plevate.in/logo.png",
    "sameAs": [
      "https://www.linkedin.com/company/plevate",
      "https://www.instagram.com/plevate",
      "https://dribbble.com/plevate"
    ],
    "description": "Plevate is a strategic brand design agency that creates impossible-to-ignore brands through bold design and intelligent strategy.",
    "founder": {
      "@type": "Person",
      "name": "Plevate Team"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    }
  }
  `}</script>
      </Helmet>

      <div className="min-h-screen bg-background text-foreground font-inter">
        {/* Header */}
        <Header />

        {/* Page Sections */}
        <main className="pt-16">
          <HeroSection />
          <WorkShowcase />
          <CapabilitiesGrid />
          <ProcessNavigation />
          <AboutSection />
          <ClientLogos />
          <ContactForm />
        </main>

        {/* Footer */}
        <footer className="bg-background border-t-2 border-concrete py-12 mt-12">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 border-2 border-primary relative">
                    <div className="w-full h-full bg-accent absolute top-1 left-1"></div>
                  </div>
                  <span className="text-xl font-black">Plevate</span>
                </div>

                <p className="text-muted-foreground max-w-md">
                  Making brands impossible to ignore through brutalist design
                  principles and strategic thinking.
                </p>

                {/* Social Icons */}
                <div className="flex space-x-4 mt-4">
                  {["Behance", "Dribbble", "Instagram", "Twitter"].map(
                    (s, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-10 h-10 flex items-center justify-center border-2 border-concrete hover:border-accent hover:bg-accent brutalist-shadow transition-all duration-300"
                      >
                        <span className="sr-only">{s}</span>
                      </a>
                    )
                  )}
                </div>
              </div>

              {/* Services */}
              <div>
                <h4 className="font-bold text-primary mb-4">Services</h4>
                <ul className="space-y-2 text-sm text-muted-foreground brutalist-text">
                  <li>
                    <Link to="/services" className="hover:underline">
                      Brand Identity
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:underline">
                      Digital Experience
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:underline">
                      Brand Strategy
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:underline">
                      Motion Design
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="font-bold text-primary mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-muted-foreground brutalist-text">
                  <li>
                    <Link to="/about" className="hover:underline">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/case-study" className="hover:underline">
                      Case Studies
                    </Link>
                  </li>
                  <li>
                    <Link to="/process" className="hover:underline">
                      Process
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:underline">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t-2 border-concrete-light mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Plevate. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <Link to="#" className="text-sm hover:underline">
                  Privacy Policy
                </Link>
                <Link to="#" className="text-sm hover:underline">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Homepage;
