import React from "react";
import { Helmet } from "react-helmet";
import Header from "../../components/ui/Header";
import ProcessHero from "./components/ProcessHero";
import StickyNavigation from "./components/StickyNavigation";
import ProcessSteps from "./components/ProcessSteps";
import ProcessTimeline from "./components/ProcessTimeline";
import ProcessCTA from "./components/ProcessCTA";

const ProcessPage = () => {
  return (
    <>
      <Helmet>
        <title>Our Process - Plevate | Systematic Brand Architecture</title>
        <meta
          name="description"
          content="Discover Plevate's proven 4-step methodology that transforms ambitious brands into impossible-to-ignore market forces. Transparent timeline, clear deliverables, measurable results."
        />
        <meta
          name="keywords"
          content="brand process, brand methodology, brand strategy, brand development, brand architecture"
        />

        <link rel="canonical" href="https://plevate.in/process" />

        <meta
          property="og:title"
          content="Our Process - Plevate | Systematic Brand Architecture"
        />
        <meta
          property="og:description"
          content="Four proven steps that transform ambitious brands into impossible-to-ignore market forces."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://plevate.in/process" />
        <meta property="og:image" content="https://plevate.in/og-process.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Our Process - Plevate | Systematic Brand Architecture"
        />
        <meta
          name="twitter:description"
          content="Discover Plevate's 4-step brand-building process. No fluff—just measurable results."
        />
        <meta
          name="twitter:image"
          content="https://plevate.in/og-process.jpg"
        />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "Our 4-Step Brand Process",
            description:
              "Plevate's proven 4-step methodology for building bold, impossible-to-ignore brands.",
            image: "https://plevate.in/og-process.jpg",
            step: [
              {
                "@type": "HowToStep",
                name: "Discovery",
                text: "Understand brand goals, audience, and positioning.",
              },
              {
                "@type": "HowToStep",
                name: "Strategy",
                text: "Define brand purpose, narrative, and architecture.",
              },
              {
                "@type": "HowToStep",
                name: "Design",
                text: "Create visual identity systems that communicate powerfully.",
              },
              {
                "@type": "HowToStep",
                name: "Launch",
                text: "Activate the brand with consistency across all platforms.",
              },
            ],
            publisher: {
              "@type": "Organization",
              name: "Plevate",
              url: "https://plevate.in",
              logo: "https://plevate.in/logo.png",
            },
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <StickyNavigation />
        <ProcessHero />
        <ProcessSteps />
        <ProcessTimeline />
        <ProcessCTA />
      </div>
    </>
  );
};

export default ProcessPage;
