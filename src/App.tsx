import { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ChevronDown, Leaf, ArrowRight, Star, Sparkles } from 'lucide-react';
import { FloatingHeader } from './components/FloatingHeader';
import { MagneticButton } from './components/MagneticButton';
import {
  services,
  trustIndicators,
  problemPoints,
  whyChooseUs,
  projects,
  testimonials,
  processSteps,
  faqs
} from './data';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const problemRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const whyUsRef = useRef<HTMLElement>(null);
  const portfolioRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Initial state to prevent FOUC while letting reduced-motion users see content
        gsap.set(".hero-text, .hero-btn, .problem-el, .service-card, .whyus-el, .portfolio-card, .process-step", { autoAlpha: 0 });

        // Hero entrance
        const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });
        tl.fromTo(".hero-text", 
            { y: 40, autoAlpha: 0 }, 
            { y: 0, autoAlpha: 1, stagger: 0.1, delay: 0.2 }
          )
          .fromTo(".hero-btn", 
            { y: 20, autoAlpha: 0 }, 
            { y: 0, autoAlpha: 1, stagger: 0.1 }, 
            "-=0.6"
          );

        // Hero Parallax Image
        gsap.to(".hero-bg", {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });

        // The Problem Stagger
        gsap.fromTo(".problem-el", 
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: problemRef.current,
              start: "top 75%",
            }
          }
        );

        // Services Stagger
        gsap.fromTo(".service-card", 
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: servicesRef.current,
              start: "top 75%",
            }
          }
        );

        // Why Us Entrance
        gsap.fromTo(".whyus-el", 
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: whyUsRef.current,
              start: "top 75%",
            }
          }
        );

        // Portfolio Stagger
        gsap.fromTo(".portfolio-card", 
          { y: 50, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: portfolioRef.current,
              start: "top 70%",
            }
          }
        );

        // Process Stagger
        gsap.fromTo(".process-step", 
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: processRef.current,
              start: "top 75%",
            }
          }
        );

        // New Parallax Section
        gsap.to(".parallax-bg", {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-[var(--color-brand-bg)] text-[var(--color-brand-text)] font-sans overflow-x-hidden">
      <FloatingHeader />

      <main>
        {/* 1. Hero Section */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden text-center">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img 
              src="/Hero.jpg" 
              alt="Beautiful premium landscape design" 
              className="hero-bg object-cover w-full h-full object-top scale-110 origin-top"
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
            <div className="flex flex-col items-center max-w-6xl">
              <h1 className="hero-text text-5xl sm:text-6xl lg:text-[6.25rem] font-medium tracking-tight leading-[1.05] mb-10 text-white drop-shadow-2xl">
                Elevate Your Property<br className="hidden sm:block" /> 
                With a Master-Crafted<br className="hidden sm:block" /> 
                <span className="font-serif italic font-medium text-[var(--color-brand-border)]">Landscape.</span>
              </h1>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
                <MagneticButton as="a" href="#contact" className="hero-btn bg-[#f5efe6] text-[#1f1b16] hover:bg-white px-8 py-3.5 rounded-full text-base font-semibold flex items-center justify-center gap-2 transition-colors shadow-xl w-full sm:w-auto">
                  Book a Consultation
                  <ArrowRight className="w-5 h-5" />
                </MagneticButton>
                <MagneticButton as="a" href="#projects" className="hero-btn text-white hover:text-[var(--color-brand-border)] font-medium flex items-center gap-3 transition-colors group py-3">
                  <span className="border-b border-white/40 group-hover:border-[var(--color-brand-border)] pb-0.5 transition-colors">Explore Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Trust Indicators */}
        <section className="py-16 border-y border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-x-8 gap-y-6">
              {trustIndicators.map((indicator, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] flex items-center justify-center flex-shrink-0 shadow-sm">
                    <indicator.icon className="w-4 h-4 text-[var(--color-brand-primary)]" />
                  </div>
                  <span className="font-semibold text-xs tracking-[0.18em] text-[var(--color-brand-text-muted)] uppercase">{indicator.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. The Problem */}
        <section ref={problemRef} className="py-24 lg:py-32 bg-[var(--color-brand-bg)] relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="order-2 lg:order-1 problem-el">
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                  <img 
                    src="/jan-canty-KcQuXaHCSPE-unsplash.jpg" 
                    alt="Overgrown and underutilized yard" 
                    className="w-full aspect-square object-cover sepia-[0.15] brightness-90 transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 border border-white/10 rounded-[2.5rem] pointer-events-none"></div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="problem-el text-3xl lg:text-5xl font-medium tracking-tight mb-6 leading-tight">
                  Is your property falling short of its true potential?
                </h2>
                <p className="problem-el text-lg text-[var(--color-brand-text-muted)] mb-10 leading-relaxed">
                  A beautiful home deserves a landscape that matches its elegance. If you are living with any of these common frustrations, you are missing out on the outdoor lifestyle you deserve.
                </p>
                <ul className="space-y-6">
                  {problemPoints.map((point, idx) => (
                    <li key={idx} className="problem-el flex items-start gap-4">
                      <div className="mt-1 flex items-center justify-center flex-shrink-0 text-[var(--color-brand-primary)]">
                        <Leaf className="w-5 h-5" />
                      </div>
                      <p className="text-base font-medium leading-relaxed">{point}</p>
                    </li>
                  ))}
                </ul>
                <div className="problem-el mt-10">
                  <MagneticButton as="a" href="#contact" className="inline-flex items-center gap-3 bg-[var(--color-brand-primary)] text-[var(--color-brand-surface)] px-8 py-4 rounded-full text-base font-semibold transition-colors hover:opacity-90 shadow-sm w-fit">
                    Reclaim your outdoor space <ArrowRight className="w-5 h-5" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Featured Services */}
        <section ref={servicesRef} id="services" className="py-24 lg:py-32 bg-[var(--color-brand-surface)] border-y border-[var(--color-brand-border)] relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20 service-card">
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-brand-primary)] mb-4 block">Expertise</span>
              <h2 className="text-3xl lg:text-5xl font-medium tracking-tight mb-6 leading-tight">Everything you need for a complete transformation.</h2>
              <p className="text-lg text-[var(--color-brand-text-muted)] leading-relaxed">From the initial architectural design to the final stone laid, we handle every aspect of your outdoor living project in-house.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service, idx) => (
                <div key={idx} className="service-card flex flex-col group">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-brand-surface)] border border-[var(--color-brand-border)] flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-6 h-6 text-[var(--color-brand-primary)]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 tracking-tight">{service.title}</h3>
                  <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-6 flex-grow">{service.description}</p>
                  <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-primary)] hover:text-[var(--color-brand-primary)]/80 transition-colors mt-auto w-fit group-hover:gap-3 duration-300">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Why Choose Us */}
        <section ref={whyUsRef} className="py-24 lg:py-32 relative bg-[var(--color-brand-bg)] z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <div className="pr-0 lg:pr-12 lg:pb-32 whyus-el">
                <div className="flex items-center gap-0 mb-6">
                  <div className="relative flex items-center">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-brand-primary)]/20 z-10"></div>
                    <ArrowRight className="w-6 h-6 text-[var(--color-brand-primary)] -ml-6 z-20" />
                  </div>
                  <span className="font-semibold text-sm text-[var(--color-brand-primary)] ml-3 tracking-wide">Why Choose Us</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-medium tracking-tight mb-8 leading-[1.1] text-[var(--color-brand-text)]">
                  A Reputation Built on Safety<br className="hidden lg:block"/> Quality, and Integrity
                </h2>
                <p className="text-lg text-[var(--color-brand-text-muted)] leading-relaxed mb-10">
                  We're not just landscaping experts, we're your neighbors. As a locally owned & operated business, we take pride in serving our community with reliable, affordable, and high-quality outdoor services.
                </p>
                <MagneticButton as="a" href="#contact" className="inline-flex items-center gap-3 bg-[var(--color-brand-primary)] text-[var(--color-brand-surface)] px-8 py-4 rounded-full text-base font-semibold transition-colors hover:opacity-90 shadow-sm w-fit">
                  Get To Know Us
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </MagneticButton>
              </div>
              <div className="relative h-[500px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl whyus-el">
                <img 
                  src="/raelle-cameron-JUNyb_cetns-unsplash.jpg"
                  alt="Expert Landscaping" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            
            {/* Overlapping Card */}
            <div className="relative lg:-mt-32 mt-12 z-10 w-full bg-[var(--color-brand-surface)] p-8 lg:p-12 rounded-[2rem] shadow-xl border border-[var(--color-brand-border)] whyus-el">
              <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--color-brand-text)] mb-4">{whyChooseUs[0].title}</h3>
                  <p className="text-[var(--color-brand-text-muted)] leading-relaxed">{whyChooseUs[0].description}</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--color-brand-text)] mb-4">{whyChooseUs[1].title}</h3>
                  <p className="text-[var(--color-brand-text-muted)] leading-relaxed">{whyChooseUs[1].description}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Featured Projects */}
        <section ref={portfolioRef} id="projects" className="py-24 lg:py-32 bg-[var(--color-brand-bg)] border-y border-[var(--color-brand-border)] relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center portfolio-card">
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-brand-primary)] mb-4 block">Portfolio</span>
              <h2 className="text-3xl lg:text-5xl font-medium tracking-tight leading-tight">Craftsmanship in action.</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {projects.map((project, idx) => (
                <div 
                  key={idx} 
                  className="portfolio-card relative rounded-[2rem] overflow-hidden aspect-[4/5] group shadow-xl border border-[var(--color-brand-border)]"
                >
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f1b16]/90 via-[#1f1b16]/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Number Badge */}
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[var(--color-brand-surface)] text-[var(--color-brand-text)] flex items-center justify-center font-bold text-sm z-10 border border-[var(--color-brand-border)] shadow-md transition-colors group-hover:bg-[var(--color-brand-primary)] group-hover:text-white group-hover:border-[var(--color-brand-primary)]">
                    0{idx + 1}
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-center text-center z-10">
                    <h3 className="text-2xl font-semibold mb-3 tracking-tight text-[#f5efe6]">{project.name}</h3>
                    <p className="text-sm text-[#f5efe6]/80 leading-relaxed font-medium">{project.shortDescription}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 flex justify-center portfolio-card">
              <MagneticButton as="a" href="#projects" className="inline-flex items-center gap-3 bg-[var(--color-brand-primary)] text-[var(--color-brand-surface)] px-8 py-4 rounded-full text-base font-semibold transition-colors hover:opacity-90 shadow-sm w-fit">
                View All Projects <ArrowRight className="w-5 h-5" />
              </MagneticButton>
            </div>
          </div>
        </section>

        {/* 7. Testimonials */}
        <section className="py-24 lg:py-32 bg-[var(--color-brand-surface)] border-y border-[var(--color-brand-border)] relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-brand-primary)] mb-4 block">Reviews</span>
              <h2 className="text-3xl lg:text-5xl font-medium tracking-tight mb-6 leading-tight">Don't just take our word for it.</h2>
              <p className="text-lg text-[var(--color-brand-text-muted)] leading-relaxed">Hear from homeowners who trusted Oakline to transform their properties.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className="glass-panel p-8 sm:p-10 rounded-[2rem] flex flex-col justify-between hover:-translate-y-2 transition-transform duration-500">
                  <div>
                    <div className="flex gap-1.5 mb-6">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-4 h-4 text-amber-500 fill-current" />
                      ))}
                    </div>
                    <p className="text-lg leading-relaxed mb-10 font-medium">"{testimonial.text}"</p>
                  </div>
                  <div className="flex items-center gap-4 border-t border-[var(--color-brand-border)] pt-6">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] flex items-center justify-center font-bold text-lg text-[var(--color-brand-primary)]">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold tracking-tight">{testimonial.name}</p>
                      <p className="text-sm text-[var(--color-brand-text-muted)]">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Process */}
        <section ref={processRef} id="process" className="py-24 lg:py-32 bg-[var(--color-brand-bg)] relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20 process-step">
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-brand-primary)] mb-4 block">How We Work</span>
              <h2 className="text-3xl lg:text-5xl font-medium tracking-tight leading-tight">A seamless process from concept to completion.</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {processSteps.map((step, idx) => (
                <div key={idx} className="relative process-step">
                  {idx < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[1px] bg-[var(--color-brand-border)]"></div>
                  )}
                  <div className="w-16 h-16 rounded-2xl border border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] flex items-center justify-center text-xl font-semibold mb-6 relative z-10 shadow-sm text-[var(--color-brand-primary)] transition-colors hover:bg-[var(--color-brand-primary)] hover:text-white cursor-default">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 tracking-tight">{step.title.split('. ')[1]}</h3>
                  <p className="text-[var(--color-brand-text-muted)] leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New Parallax Section */}
        <section ref={parallaxRef} className="relative h-[60vh] lg:h-[80vh] overflow-hidden">
          <div className="absolute inset-0 z-0 h-[120%] -top-[10%]">
            <img 
              src="/jan-canty-KcQuXaHCSPE-unsplash.jpg" 
              alt="Immersive landscape view" 
              className="parallax-bg object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
          <div className="relative z-10 h-full flex items-center justify-center">
            <h2 className="text-4xl md:text-6xl text-white font-medium tracking-tight drop-shadow-xl text-center px-4">
              Your Outdoor Oasis Awaits
            </h2>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="py-24 lg:py-32 bg-[var(--color-brand-surface)] border-y border-[var(--color-brand-border)] relative z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-brand-primary)] mb-4 block">FAQ</span>
              <h2 className="text-3xl lg:text-5xl font-medium tracking-tight leading-tight">Common Questions</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="glass-panel rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left px-6 py-6 flex justify-between items-center focus:outline-none"
                  >
                    <span className="font-semibold text-lg pr-8">{faq.question}</span>
                    <div className={`w-8 h-8 rounded-full border border-[var(--color-brand-border)] flex items-center justify-center flex-shrink-0 transition-transform duration-500 ${openFaq === idx ? 'rotate-180 bg-[var(--color-brand-bg)]' : ''}`}>
                      <ChevronDown className="w-4 h-4 text-[var(--color-brand-primary)]" />
                    </div>
                  </button>
                  <div 
                    className="grid transition-[grid-template-rows,opacity] duration-500 ease-in-out"
                    style={{ 
                      gridTemplateRows: openFaq === idx ? '1fr' : '0fr',
                      opacity: openFaq === idx ? 1 : 0
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-8 pt-0 text-[var(--color-brand-text-muted)] leading-relaxed border-t border-[var(--color-brand-border)]/50 mx-6 mt-2">
                        <p className="pt-4">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Final CTA */}
        <section id="contact" className="py-24 lg:py-32 relative overflow-hidden bg-[var(--color-brand-bg)] z-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="p-10 sm:p-16 md:p-24 rounded-[3rem] text-center bg-gradient-to-b from-[#2e3a2f] to-[#1f2820] text-white shadow-2xl relative overflow-hidden border border-[#3a4a3b]">
              <div className="absolute inset-0 bg-[url('/raelle-cameron-JUNyb_cetns-unsplash.jpg')] opacity-10 object-cover w-full h-full mix-blend-overlay bg-cover bg-center"></div>
              
              <div className="relative z-10 max-w-2xl mx-auto">
                <Leaf className="w-12 h-12 text-[#d8cebe] mx-auto mb-8 opacity-50" />
                <h2 className="text-4xl lg:text-6xl font-medium tracking-tight mb-6 text-[#f5efe6] leading-tight">Ready to elevate your outdoors?</h2>
                <p className="text-xl text-[#d8cebe] mb-12 leading-relaxed">
                  Our schedule for the upcoming season is filling up fast. Schedule your complimentary consultation today to secure your project date and see what's possible for your property.
                </p>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#d8cebe] focus:bg-white/10 transition-all" required />
                    <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#d8cebe] focus:bg-white/10 transition-all" required />
                  </div>
                  <input type="email" placeholder="Email Address" className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#d8cebe] focus:bg-white/10 transition-all" required />
                  <MagneticButton as="button" type="submit" className="w-full bg-[#f5efe6] text-[#1f1b16] hover:bg-white px-8 py-5 rounded-xl text-lg font-semibold mt-4 transition-colors duration-300 shadow-xl flex items-center justify-center gap-2 group">
                    Book My Free Consultation
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </MagneticButton>
                  <p className="text-sm text-white/50 mt-6 tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2">
                    <span>No commitment required.</span>
                    <span className="hidden sm:inline">•</span>
                    <span>100% free on-site assessment.</span>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-brand-border)] bg-[var(--color-brand-bg)] py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <Leaf className="w-8 h-8 text-[var(--color-brand-primary)]" />
              <span className="font-semibold text-2xl tracking-tight">Oakline</span>
            </div>
            <div className="flex gap-8 text-sm font-semibold tracking-wide text-[var(--color-brand-text-muted)]">
              <a href="#services" className="hover:text-[var(--color-brand-text)] transition-colors">Services</a>
              <a href="#projects" className="hover:text-[var(--color-brand-text)] transition-colors">Portfolio</a>
              <a href="#process" className="hover:text-[var(--color-brand-text)] transition-colors">Process</a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[var(--color-brand-border)] flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-[var(--color-brand-text-muted)] font-medium text-center sm:text-left">
            <p className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
              <span>&copy; {new Date().getFullYear()} Oakline Landscaping. All rights reserved.</span>
              <span className="hidden sm:inline">|</span>
              <span>
                Template by <a href="https://openbrands.studio" target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--color-brand-primary)] hover:opacity-80 transition-opacity underline decoration-[var(--color-brand-border)] underline-offset-4">Open Brands</a>
              </span>
            </p>
            <p>Premium Landscaping & Outdoor Living Design</p>
          </div>
        </div>
      </footer>

      {/* Floating Open Brands Button */}
      <a 
        href="https://openbrands.studio" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#161616] text-white px-5 py-3 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-3 shadow-2xl border border-white/10 hover:bg-[#BFF549] hover:text-[#0D0D0D] hover:border-[#BFF549] transition-all duration-300 group hover:-translate-y-1"
      >
        <Sparkles className="w-4 h-4 text-[#BFF549] group-hover:text-[#0D0D0D] transition-colors" />
        Built by Open Brands
      </a>
    </div>
  );
}
