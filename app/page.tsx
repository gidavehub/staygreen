"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Setup hero text reveal sequence (triggered after loader finishes)
      const tl = gsap.timeline({ delay: 2 });
      tl.from(".hero-text", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
      });

      // Reveal text elements on scroll
      gsap.utils.toArray(".reveal-text").forEach((element: any) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      });

      // Side slide animations for split sections
      gsap.utils.toArray(".slide-left").forEach((element: any) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          x: -100,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        });
      });

      gsap.utils.toArray(".slide-right").forEach((element: any) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          x: 100,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        });
      });

      // Staggered grid items for pillars
      gsap.from(".pillar-card", {
        scrollTrigger: {
          trigger: ".pillar-grid",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      // Subtle parallax effect on background images
      gsap.utils.toArray(".parallax-bg").forEach((bg: any) => {
        gsap.to(bg, {
          scrollTrigger: {
            trigger: bg.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
          yPercent: 30,
          ease: "none",
        });
      });

      // Image scale effect
      gsap.utils.toArray(".scale-img-wrapper").forEach((wrapper: any) => {
        const img = wrapper.querySelector("img");
        if (img) {
          gsap.to(img, {
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            },
            scale: 1.15,
            ease: "none"
          })
        }
      })
    },
    { scope: container }
  );

  return (
    <main ref={container} className="min-h-screen bg-staygreen-light">
      {/* Hero Section */}
      <section className="relative h-screen min-h-screen w-full flex items-center overflow-hidden" id="hero">
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col justify-center h-full">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight max-w-5xl hero-text drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] mt-20">
            Cultivating the Future
            <br />
            of West Africa
          </h1>
          <p className="text-lg md:text-2xl text-white/90 max-w-2xl font-light mb-10 hero-text">
            Transforming The Gambia into a global agricultural export powerhouse through climate-adaptive technology and massive infrastructure.
          </p>
          <div className="hero-text">
            <a
              href="#vision"
              className="inline-block bg-staygreen-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-green-600 transition-colors shadow-lg"
            >
              Discover Our Mission
            </a>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-32 overflow-hidden bg-white" id="vision">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="slide-left">
              <span className="text-staygreen-accent font-semibold tracking-widest uppercase text-xs md:text-sm mb-4 block">
                The Vision
              </span>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-staygreen-dark font-bold mb-6 md:mb-8 leading-tight">
                An Agricultural Empire
              </h2>
              <p className="text-lg md:text-xl text-staygreen-dark/70 font-light mb-6">
                Securing the regional food supply while aggressively competing in the global export market.
              </p>
              <p className="text-lg text-staygreen-dark/60 leading-relaxed font-light">
                We are shifting the region from subsistence, rain-fed farming into a highly efficient, tech-enabled, and climate-resilient hub. Our comprehensive approach balances advanced agronomy with bold infrastructure development, creating an ecosystem that uplifts the entire agricultural landscape.
              </p>
            </div>
            <div className="relative h-[400px] md:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl slide-right scale-img-wrapper mt-8 lg:mt-0">
              <Image
                src="/export.png"
                alt="Agricultural Export"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Operations (Pillars) */}
      <section className="py-32 bg-staygreen-dark relative overflow-hidden" id="pillars">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16 md:mb-24 max-w-3xl mx-auto reveal-text">
            <span className="text-staygreen-accent font-semibold tracking-widest uppercase text-xs md:text-sm mb-4 block">
              Core Operations
            </span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-bold mb-6">
              The Four Pillars
            </h2>
            <p className="text-lg md:text-xl text-white/70 font-light">
              A structured, phased approach to revolutionizing farming.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pillar-grid">
            {/* Pillar 1 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors group pillar-card">
              <div className="relative h-64 w-full overflow-hidden scale-img-wrapper">
                <Image
                  src="/lab.png"
                  alt="Genetics Lab"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12 text-white">
                <span className="text-staygreen-accent font-bold text-4xl md:text-5xl opacity-20 block mb-4">01</span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4">Climate-Adaptive Genetics</h3>
                <p className="text-white/70 font-light leading-relaxed text-base md:text-lg">
                  Engineering drought and heat-resistant seeds tailored for West African climates. Spearheaded by our CEO, this R&D engine develops proprietary strains for custom growing environments.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors group pillar-card md:mt-16">
              <div className="relative h-64 w-full overflow-hidden scale-img-wrapper">
                <Image
                  src="/irrigation.png"
                  alt="Irrigation Infrastructure"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12 text-white">
                <span className="text-staygreen-accent font-bold text-4xl md:text-5xl opacity-20 block mb-4">02</span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4">Infrastructure Engineering</h3>
                <p className="text-white/70 font-light leading-relaxed text-base md:text-lg">
                  Moving beyond rain-fed production through 'The 20% Irrigation Initiative'. We are restoring degraded land, managing water at scale, and cultivating safe, sustainable practices.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors group pillar-card">
              <div className="relative h-64 w-full overflow-hidden scale-img-wrapper">
                <Image
                  src="/tech.png"
                  alt="B2B Tech Services"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12 text-white">
                <span className="text-staygreen-accent font-bold text-4xl md:text-5xl opacity-20 block mb-4">03</span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4">B2B Farm Services & AI</h3>
                <p className="text-white/70 font-light leading-relaxed text-base md:text-lg">
                  Deploying predictive AI for yield and weather forecasting. We provide the financial access, compliance frameworks, and export certifications to unify the regional farming ecosystem.
                </p>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors group pillar-card md:mt-16">
              <div className="relative h-64 w-full overflow-hidden scale-img-wrapper">
                <Image
                  src="/processing.png"
                  alt="Agro-Processing"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12 text-white">
                <span className="text-staygreen-accent font-bold text-4xl md:text-5xl opacity-20 block mb-4">04</span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4">Agro-Processing</h3>
                <p className="text-white/70 font-light leading-relaxed text-base md:text-lg">
                  Controlling the value chain from seed to finished product. We manufacture consumer goods locally, reducing food waste and making nutrition accessible while scaling global exports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Strategy (Full Image BG) */}
      <section className="relative py-40 overflow-hidden flex items-center justify-center" id="strategy">
        <div className="absolute inset-0 z-0">
          <Image
            src="/export.png"
            alt="Strategy Background"
            fill
            className="object-cover parallax-bg"
            unoptimized // Using unoptimized for placeholder external URL if necessary, though next/image is fine for local.
          />
          <div className="absolute inset-0 bg-staygreen-dark/80 mix-blend-multiply" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-12 md:space-y-16">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-bold leading-tight reveal-text">
              Market Strategy & Execution
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm reveal-text">
                <h4 className="text-staygreen-accent font-bold text-2xl mb-4">Phase 1</h4>
                <p className="text-white/90 text-lg">Proof of Concept, Genetics R&D & Tech Consulting Entry</p>
              </div>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm reveal-text">
                <h4 className="text-staygreen-accent font-bold text-2xl mb-4">Phase 2</h4>
                <p className="text-white/90 text-lg">Massive Land Acquisition & National Irrigation Push</p>
              </div>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm reveal-text">
                <h4 className="text-staygreen-accent font-bold text-2xl mb-4">Phase 3</h4>
                <p className="text-white/90 text-lg">Processing Facilities Construction & Global Export Scaling</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-32 bg-staygreen-light overflow-hidden" id="leadership">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div className="relative h-[400px] md:h-[600px] lg:h-[700px] w-full max-w-lg mx-auto lg:mx-0 slide-left mb-12 lg:mb-0">
              {/* Decorative Circle */}
              <div className="absolute -left-6 md:-left-12 -top-6 md:-top-12 w-48 md:w-64 h-48 md:h-64 rounded-full border border-staygreen-accent/30 -z-10" />

              <div className="relative h-full w-full rounded-full overflow-hidden border-4 md:border-8 border-white shadow-2xl scale-img-wrapper flex-shrink-0">
                <Image
                  src="/ceo.jpg"
                  alt="Thomas Paco Corredera"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="slide-right text-center lg:text-left">
              <span className="text-staygreen-accent font-semibold tracking-widest uppercase text-xs md:text-sm mb-4 block">
                Leadership
              </span>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-staygreen-dark font-bold mb-4 leading-tight">
                Thomas Paco Corredera
              </h2>
              <h3 className="text-xl md:text-2xl text-staygreen-dark/60 font-light mb-6 md:mb-8">
                CEO & Lead Climate-Adaptive Crop Genetics Researcher
              </h3>
              <p className="text-lg md:text-xl text-staygreen-dark/70 font-light leading-relaxed mb-6">
                Leading the scientific and strategic vision of Staygreen, Thomas combines deep expertise in crop genetics with aggressive business acumen.
              </p>
              <p className="text-lg text-staygreen-dark/60 font-light leading-relaxed">
                His focus is directly on engineering the future of West African agriculture—combating climate change through resilient seeds and uncompromising infrastructure development.
              </p>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
