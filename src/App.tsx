import { useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";
import TrustedLogos from "./components/sections/TrustedLogos";
import SolutionsGrid from "./components/sections/SolutionsGrid";
import CoreBankingSection from "./components/sections/CoreBankingSection";
import BenefitsChecklist from "./components/sections/BenefitsChecklist";
import CtaBanner from "./components/sections/CtaBanner";
import MarqueeBanner from "./components/sections/MarqueeBanner";
import DigitalBankingSection from "./components/sections/DigitalBankingSection";
import BlogInsights from "./components/sections/BlogInsights";
import CaseStudies from "./components/sections/CaseStudies";
import Footer from "./components/layout/Footer";

function App() {
  useEffect(() => {
    document.title = "N7 | The new foundation of modern banking";
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (this: HTMLAnchorElement, e: Event) {
        e.preventDefault();
        const href = this.getAttribute("href");
        if (href) {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: "smooth",
            });
          }
        }
      });
    });

    // Scroll animations observer
    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // Only animate once
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15, // Trigger when 15% visible
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Slight delay to allow DOM to render before observing
    setTimeout(() => {
      document.querySelectorAll(".animate-on-scroll").forEach((element) => {
        observer.observe(element);
      });
    }, 100);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustedLogos />
        <SolutionsGrid />
        <CoreBankingSection />
        <BenefitsChecklist />
        <div className="bg-[#000] pb-[100px]">
          <CtaBanner watermark="N7" />
        </div>
        <MarqueeBanner />
        <DigitalBankingSection />
        <div className="bg-[#e9f4f9] pb-[100px]">
          <CtaBanner watermark="N7" />
        </div>
        <BlogInsights />
        <CaseStudies />
      </main>
      <Footer />
    </>
  );
}

export default App;
