"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Linkedin, Instagram } from "lucide-react"
import Header from "../../components/Header"
import Footer from "../../components/Footer"

const useIntersectionObserver = (options: IntersectionObserverInit) => {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null)
  const [node, setNode] = useState<HTMLElement | null>(null)

  const observer = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (observer.current) observer.current.disconnect()

    observer.current = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntry(entry)
        if (node && observer.current) {
          observer.current.unobserve(node)
        }
      }
    }, options)

    const { current: currentObserver } = observer
    if (node) currentObserver.observe(node)

    return () => currentObserver.disconnect()
  }, [node, options])

  return [setNode, entry] as const
}

const AnimatedSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const [ref, entry] = useIntersectionObserver({ threshold: 0.1 })
  const isVisible = !!entry?.isIntersecting

  return (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      className={`${className} ${isVisible ? "section-visible" : "section-hidden"}`}
    >
      {children}
    </div>
  )
}

const Counter: React.FC<{ end: number; label: string; suffix?: string }> = ({ end, label, suffix = "+" }) => {
  const [count, setCount] = useState(0)
  const [ref, entry] = useIntersectionObserver({ threshold: 0.5 })
  const isVisible = !!entry?.isIntersecting

  useEffect(() => {
    if (isVisible) {
      const duration = 2000
      const frameRate = 1000 / 60
      const totalFrames = Math.round(duration / frameRate)
      let frame = 0

      const counter = setInterval(() => {
        frame++
        const progress = frame / totalFrames
        const currentCount = Math.round(end * progress)
        setCount(currentCount)

        if (frame === totalFrames) {
          clearInterval(counter)
          setCount(end)
        }
      }, frameRate)
      return () => clearInterval(counter)
    }
  }, [isVisible, end])

  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className="text-center">
      <p className="text-5xl font-bold text-primary">
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="text-muted-foreground mt-2 text-base">{label}</p>
    </div>
  )
}

const ScrollProgressBar = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-muted/30 z-[9999]">
      <div
        className="h-full bg-gradient-to-r from-primary via-secondary to-primary transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  )
}

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <ScrollProgressBar />
      <div className="pt-24 bg-background">
        {/* Hero Section */}
        <section className="relative py-12 md:py-20 bg-primary text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: "url(/placeholder.svg?height=1080&width=1920&query=dubai skyline)" }}
          ></div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <AnimatedSection>
              <h1 className="text-5xl md:text-6xl font-serif font-bold animate-luxury-fade-blend">About PropSarathi</h1>
              <p className="text-lg md:text-xl max-w-3xl mx-auto mt-4 text-white/90 animate-luxury-slide-vertical">
                A specialised Real Estate Investment Portfolio Management Company, serving forward-thinking individuals
                across India and the globe.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* What PropSarathi Means */}
        <section className="py-12 bg-accent">
          <div className="container mx-auto px-6">
            <AnimatedSection>
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-serif font-bold text-foreground mb-6 animate-luxury-zoom-in">
                  What PropSarathi Means
                </h2>
                <p className="text-lg text-foreground leading-relaxed mb-4 animate-luxury-slide-horizontal">
                  The word <strong className="text-primary">Sarathi</strong> translates to a{" "}
                  <strong>"Strategic Navigator / Guide"</strong>—and that's who we are: from your first consultation to
                  your final reinvestment.
                </p>
                <p className="text-lg text-foreground leading-relaxed animate-luxury-slide-horizontal">
                  Whether you're investing for returns, securing a global foothold, or upgrading your family's
                  lifestyle—
                  <strong className="text-primary">PropSarathi is your Sarathi</strong>—your strategic navigator/guide
                  in real estate.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Our Manifesto */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <AnimatedSection>
                <img
                  src="/dubai-skyline-modern.jpg"
                  alt="Dubai Skyline"
                  className="rounded-lg shadow-2xl animate-luxury-zoom-out"
                />
              </AnimatedSection>
              <AnimatedSection>
                <h2 className="text-4xl font-serif font-bold text-foreground mb-4 animate-luxury-fade-blend">
                  Our Manifesto
                </h2>
                <p className="text-foreground mb-4 leading-relaxed animate-luxury-slide-horizontal">
                  <strong>Wealth isn't just built—it's guided.</strong> At PropSarathi, we believe real estate isn't
                  about merely acquiring property—it's about building a sustainable, future-proof financial ecosystem.
                  Our goal is to guide you through strategic investments that not only generate returns but also align
                  with your life goals.
                </p>
                <div className="space-y-2 text-foreground animate-luxury-slide-vertical">
                  <p>
                    ✓ We don't just show properties. <strong>We craft opportunities.</strong>
                  </p>
                  <p>
                    ✓ We don't push inventory. <strong>We build trust.</strong>
                  </p>
                  <p>
                    ✓ We don't aim for transactions. <strong>We deliver transformation.</strong>
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* About PropSarathi - Comprehensive Content */}
        <section className="py-12 bg-accent relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(/placeholder.svg?height=1080&width=1920&query=luxury real estate architecture pattern)",
            }}
          />
          <div className="container mx-auto px-6 relative z-10">
            <AnimatedSection>
              <div className="max-w-5xl mx-auto">
                <div className="space-y-6 text-foreground leading-relaxed animate-luxury-fade-blend">
                  <p className="text-lg">
                    PropSarathi is a specialised Real Estate Investment Portfolio Management Company, serving
                    forward-thinking individuals across India and the globe. We partner with HNIs, NRIs, entrepreneurs,
                    passive income seekers, and families looking for smart, secure, and growth-oriented real estate
                    decisions.
                  </p>
                  <p className="text-lg">
                    Operating from <strong>Bangalore, Mumbai, and Dubai</strong>, we bridge high-growth domestic and
                    global markets. Whether it's tapping into Dubai's tax-free yields or Bangalore's infrastructure-led
                    appreciation, PropSarathi offers a structured, goal-driven advisory journey from end to end.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Our Comprehensive Services */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-6">
            <AnimatedSection>
              <h2 className="text-4xl font-serif font-bold text-foreground mb-4 text-center animate-luxury-zoom-in">
                Our Comprehensive Services
              </h2>
              <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto animate-luxury-slide-vertical">
                We don't offer isolated services—we build full portfolios.
              </p>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                "Strategic Planning for Domestic & Global Investments",
                "Personalised Project Discovery with Verified Builders",
                "Project Visits, Virtual & On-Ground (Bangalore + Dubai)",
                "Detailed Legal & Compliance Management (DLD, RERA, Escrow)",
                "SPV Formation for Estate Planning & Group Investments",
                "INR-AED Currency Conversion & Payment Structuring",
                "Rental Management, Yield Optimisation, Exit Planning",
                "Golden, Green & Retirement Visa Support",
                "Home Buying, NRI Relocation & Lifestyle Upgrade Advisory",
              ].map((service, index) => (
                <AnimatedSection key={index}>
                  <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-border card-3d animate-luxury-zoom-in">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 animate-pulse-slow"></div>
                      <p className="text-foreground font-medium">{service}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection>
              <p className="text-center text-foreground mt-12 text-lg font-medium animate-luxury-fade-blend">
                Our commitment: from discovery to documentation, from leasing to legacy.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Who We Work With */}
        <section className="py-12 bg-accent">
          <div className="container mx-auto px-6">
            <AnimatedSection>
              <h2 className="text-4xl font-serif font-bold text-foreground mb-12 text-center animate-luxury-zoom-in">
                Who We Work With
              </h2>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <AnimatedSection>
                <div className="bg-card p-8 rounded-lg shadow-lg border border-border card-3d animate-luxury-slide-horizontal">
                  <h3 className="text-2xl font-bold text-primary mb-4">For Investors</h3>
                  <p className="text-foreground mb-4">
                    Whether you're an HNI, an Entrepreneur, or a family office, we:
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>✓ Protect your capital through verified inventory</li>
                    <li>✓ Offer 6–9% net rental yield strategies</li>
                    <li>✓ Balance risk with long-term upside</li>
                    <li>✓ Structure SPV-based or family-pooled assets for multi-generational wealth</li>
                  </ul>
                </div>
              </AnimatedSection>

              <AnimatedSection>
                <div className="bg-card p-8 rounded-lg shadow-lg border border-border card-3d animate-luxury-slide-horizontal">
                  <h3 className="text-2xl font-bold text-primary mb-4">For Home Buyers & Upgraders</h3>
                  <p className="text-foreground mb-4">We help:</p>
                  <ul className="space-y-2 text-foreground">
                    <li>✓ First-time buyers navigate the best-value homes</li>
                    <li>✓ Families upgrade to villas, gated communities, or global properties</li>
                    <li>✓ NRIs returning to India or shifting to Dubai for work/lifestyle</li>
                    <li>✓ End-users with location analysis, builder trust score, and legal clarity</li>
                  </ul>
                  <p className="text-foreground mt-4 font-medium">We help you buy a home—not just a house.</p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Meet Our Leadership */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-6">
            <AnimatedSection>
              <h2 className="text-center text-4xl font-serif font-bold text-foreground mb-12 animate-luxury-zoom-in">
                Meet Our Leadership
              </h2>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "Pareekshith Rawal",
                  designation: "Founder & Business Head",
                  image: "/images/leadership/pareekshith-rawal.webp",
                  linkedin:
                    "https://www.linkedin.com/in/pareekshithrawal?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
                  instagram: "https://www.instagram.com/pareekshith.propsarathi?igsh=MXdoZ3p4Nm1nc2xidA==",
                  bio: "Visionary entrepreneur with 10+ years of experience in various industries and 3+ years in real estate investment structuring, compliance-first strategist, and lead advisor to UAE-focused Indian investors.",
                },
                {
                  name: "Kushal Rawal",
                  designation: "Lead – Investor Relations & Portfolio Advisory",
                  image: "/images/leadership/kushal-rawal.webp",
                  linkedin:
                    "https://www.linkedin.com/in/kushal-rawal?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
                  instagram: "https://www.instagram.com/kushal.propsarathi?igsh=bjd0MXZ2NW91bzh0",
                  bio: "Background in financial strategy and operations. Manages multi-city portfolios, reinvestment mapping, and performance tracking for clients across India, UAE, UK, and Singapore.",
                },
                {
                  name: "Varun Katti",
                  designation: "Chief Marketing Officer (CMO)",
                  image: "/images/leadership/varun-katti.webp",
                  linkedin:
                    "https://www.linkedin.com/in/varunkatti13?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
                  instagram: "https://www.instagram.com/varunkatti13?igsh=MTFydDRrcHl6OGYydA==",
                  bio: "Strategic marketing leader with expertise in brand positioning, digital growth, and client acquisition. Drives PropSarathi's market presence across India and international markets.",
                },
              ].map((member, index) => (
                <AnimatedSection key={index}>
                  <div className="group bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 card-3d animate-luxury-zoom-out">
                    <div className="aspect-square overflow-hidden bg-muted">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-foreground mb-1">{member.name}</h3>
                      <p className="text-primary text-sm font-medium mb-3">{member.designation}</p>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{member.bio}</p>
                      <div className="flex gap-4">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
                          aria-label="Instagram"
                        >
                          <Instagram className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Meet Our Team */}
        {/* <section className="py-12 bg-accent">
          <div className="container mx-auto px-6">
            <AnimatedSection>
              <h2 className="text-center text-4xl font-serif font-bold text-foreground mb-4">Meet Our Team</h2>
              <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
                Dedicated professionals committed to your real estate success.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "Rajesh Kumar",
                  designation: "Senior Investment Advisor",
                  image: "/professional-man-headshot.png",
                  linkedin: "https://linkedin.com/in/rajeshkumar",
                  instagram: "https://instagram.com/rajeshkumar",
                },
                {
                  name: "Priya Sharma",
                  designation: "Dubai Market Specialist",
                  image: "/professional-woman-headshot.png",
                  linkedin: "https://linkedin.com/in/priyasharma",
                  instagram: "https://instagram.com/priyasharma",
                },
                {
                  name: "Amit Patel",
                  designation: "Legal & Compliance Head",
                  image: "/professional-man-headshot-business.png",
                  linkedin: "https://linkedin.com/in/amitpatel",
                  instagram: "https://instagram.com/amitpatel",
                },
                {
                  name: "Sneha Reddy",
                  designation: "Client Relations Manager",
                  image: "/professional-woman-headshot-business.png",
                  linkedin: "https://linkedin.com/in/snehareddy",
                  instagram: "https://instagram.com/snehareddy",
                },
                {
                  name: "Vikram Singh",
                  designation: "Bangalore Market Analyst",
                  image: "/professional-man-headshot-corporate.jpg",
                  linkedin: "https://linkedin.com/in/vikramsingh",
                  instagram: "https://instagram.com/vikramsingh",
                },
                {
                  name: "Ananya Iyer",
                  designation: "Portfolio Manager",
                  image: "/professional-woman-headshot-corporate.png",
                  linkedin: "https://linkedin.com/in/ananyaiyer",
                  instagram: "https://instagram.com/ananyaiyer",
                },
                {
                  name: "Karthik Menon",
                  designation: "Property Consultant",
                  image: "/executive-headshot.png",
                  linkedin: "https://linkedin.com/in/karthikmenon",
                  instagram: "https://instagram.com/karthikmenon",
                },
                {
                  name: "Divya Nair",
                  designation: "NRI Relations Specialist",
                  image: "/professional-woman-headshot-executive.jpg",
                  linkedin: "https://linkedin.com/in/divyanair",
                  instagram: "https://instagram.com/divyanair",
                },
              ].map((member, index) => (
                <AnimatedSection key={index}>
                  <div className="group bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="aspect-square overflow-hidden bg-muted">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                      <p className="text-primary text-sm font-medium mb-4">{member.designation}</p>
                      <div className="flex gap-4 justify-center">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          aria-label="Instagram"
                        >
                          <Instagram className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section> */}

        {/* Track Record & Milestones */}
        <section className="py-12 bg-accent">
          <div className="container mx-auto px-6">
            <AnimatedSection>
              <h2 className="text-center text-4xl font-serif font-bold text-foreground mb-12 animate-luxury-zoom-in">
                Our Track Record & Milestones
              </h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Counter end={200} label="Cr+ in Assets Advised" suffix="+" />
              <Counter end={200} label="Clients Served" suffix="+" />
              <Counter end={30} label="Developer Partnerships" suffix="+" />
            </div>
          </div>
        </section>

        {/* Founder's Message */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-6">
            <AnimatedSection>
              <div className="max-w-4xl mx-auto bg-card p-8 md:p-12 rounded-lg shadow-xl border-l-4 border-primary card-3d animate-luxury-fade-blend">
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">A Word from Our Founder</h2>
                <p className="text-lg text-foreground leading-relaxed italic mb-4">
                  "We built PropSarathi to be everything traditional real estate firms are not—transparent, strategic,
                  and truly client-first. We treat every client's portfolio as if it were our own. That's the level of
                  care, insight, and long-term thinking we bring to the table."
                </p>
                <p className="text-foreground font-bold">— Pareekshith Rawal, Founder</p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-12 bg-primary text-white">
          <div className="container mx-auto px-6 text-center">
            <AnimatedSection>
              <h2 className="text-4xl font-serif font-bold mb-4 animate-luxury-zoom-in">Let's Talk</h2>
              <p className="text-lg mb-8 text-white/90 animate-luxury-slide-vertical">
                Ready to start your real estate investment journey?
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-luxury-fade-blend">
                <a
                  href="tel:+917090303535"
                  className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-white/90 transition-all transform hover:scale-105 hover:shadow-xl"
                >
                  Call: +91 70903 03535
                </a>
                <a
                  href="mailto:pareekshith@propsarathi.com"
                  className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-white/90 transition-all transform hover:scale-105 hover:shadow-xl"
                >
                  Email Us
                </a>
              </div>
              <p className="mt-8 text-white/80">Offices: Bangalore | Mumbai | Dubai</p>
            </AnimatedSection>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
