"use client"

import type React from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Hero from "../components/Hero"
import Partners from "../components/Partners"
import FeaturedProperties from "../components/FeaturedProperties"
import WhyChooseUs from "../components/WhyChooseUs"
import OurServices from "../components/OurServices"
import HowItWorks from "../components/HowItWorks"
import TransparentFees from "../components/TransparentFees"
import WhyInvest from "../components/WhyInvest"
import Testimonials from "../components/Testimonials"
import FloatingActions from "../components/FloatingActions"
import ProblemsAndSolutions from "../components/ProblemsAndSolutions"
import { useState, useEffect, useRef } from "react"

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

export default function HomePage() {
  const [showEnquiryForm, setShowEnquiryForm] = useState(false)

  return (
    <>
      <Header />
      <Hero />
      <AnimatedSection>
        <Partners />
      </AnimatedSection>
      <div className="section-divider" />
      <FloatingActions externalShowEnquiryForm={showEnquiryForm} setExternalShowEnquiryForm={setShowEnquiryForm} />
      <AnimatedSection>
        <ProblemsAndSolutions />
      </AnimatedSection>
      <AnimatedSection>
        <FeaturedProperties />
      </AnimatedSection>
      <AnimatedSection>
        <HowItWorks openEnquiryForm={() => setShowEnquiryForm(true)} />
      </AnimatedSection>
      <AnimatedSection>
        <OurServices />
      </AnimatedSection>
      <AnimatedSection>
        <TransparentFees />
      </AnimatedSection>
      <AnimatedSection>
        <WhyInvest />
      </AnimatedSection>
      <AnimatedSection>
        <WhyChooseUs />
      </AnimatedSection>
      <AnimatedSection>
        <Testimonials />
      </AnimatedSection>
      <Footer />
    </>
  )
}
