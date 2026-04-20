"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="large"
        background="fluid"
        cardStyle="outline"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="The Nexus Group"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "gradient-bars",
      }}
      logoText="The Nexus Group"
      description="Websites That Actually Get You Customers. We build high-converting websites for local businesses."
      buttons={[
        {
          text: "Get Your Website",
          href: "#contact",
        },
        {
          text: "Call (319) 559-7979",
          href: "tel:3195597979",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/professional-business-dashboard-showing--1776660905608-35fac97f.png?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Your Growth Is Our Goal"
      description="We specialize in helping small, local businesses gain an unfair advantage online. Our websites are built for speed, simplicity, and results. Stop worrying about your outdated site and start focusing on your revenue."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/creative-web-design-agency-workspace-min-1776660917083-4024a6f3.png?_wi=1"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Missing Lead Flow",
          description: "No website means you are losing customers to your competitors every day.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-of-a-responsive-website-design--1776660927225-0334bbaf.png",
            imageAlt: "Lead Flow",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-of-a-responsive-website-design--1776660963407-33966f15.png",
            imageAlt: "Lead Flow 2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/professional-business-dashboard-showing--1776660905608-35fac97f.png?_wi=2",
          imageAlt: "Close up of a responsive website design on a tablet screen, showing local business service page, cle",
        },
        {
          title: "Outdated Presence",
          description: "First impressions are everything. We modernize your brand to win trust instantly.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-of-a-responsive-website-design--1776660973144-da232795.png",
            imageAlt: "Modern Presence",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-of-a-responsive-website-design--1776660984860-98ff8e8a.png",
            imageAlt: "Modern Presence 2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/creative-web-design-agency-workspace-min-1776660917083-4024a6f3.png?_wi=2",
          imageAlt: "Close up of a responsive website design on a tablet screen, showing local business service page, cle",
        },
        {
          title: "Slow Site Speeds",
          description: "Users leave if a site takes too long. Our sites are optimized for instant loading.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-of-a-responsive-website-design--1776660995070-f9324d9a.png",
            imageAlt: "Loading Speed",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-of-a-responsive-website-design--1776661005927-e9d622cc.png",
            imageAlt: "Loading Speed 2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776660937956-ec321557.png?_wi=1",
          imageAlt: "Close up of a responsive website design on a tablet screen, showing local business service page, cle",
        },
      ]}
      showStepNumbers={false}
      title="Problems We Solve"
      description="Don't let your digital presence hold you back from growing your business."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Pressure Washing Hub",
          price: "$1,500",
          variant: "Pro Package",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776660937956-ec321557.png?_wi=2",
        },
        {
          id: "p2",
          name: "Landscaping Pros",
          price: "$1,500",
          variant: "Pro Package",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776661015336-a5833f14.png",
        },
        {
          id: "p3",
          name: "Local Contractor Site",
          price: "$500",
          variant: "Basic Package",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776661024467-677a826d.png",
        },
        {
          id: "p4",
          name: "Service Hub Elite",
          price: "Custom",
          variant: "Premium Package",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776661032741-aa8beaa9.png",
        },
        {
          id: "p5",
          name: "Window Cleaning Experts",
          price: "$1,500",
          variant: "Pro Package",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776661041461-e7fb156d.png",
        },
        {
          id: "p6",
          name: "General Services Pro",
          price: "$500",
          variant: "Basic Package",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776661052001-0307bbba.png",
        },
      ]}
      title="Our Web Portfolio"
      description="Professional, clean, and conversion-ready designs for local service businesses."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          title: "Basic Plan",
          price: "$500",
          period: "One-time",
          features: [
            "Full Website",
            "Custom Logo",
            "Clean Design",
          ],
          button: {
            text: "Get Started",
            href: "#contact",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776661061082-261c7398.png",
        },
        {
          id: "pro",
          title: "Pro Plan",
          price: "$1,500",
          period: "One-time",
          features: [
            "Full Website",
            "Custom Logo + Slogan",
            "Design Upgrades",
            "Professional Photos",
          ],
          button: {
            text: "Get Started",
            href: "#contact",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776661070053-39c568e8.png",
        },
        {
          id: "premium",
          title: "Premium Custom",
          price: "Custom",
          period: "Quote-based",
          features: [
            "Fully Custom",
            "Advanced Features",
            "Google Setup",
            "Complete Branding",
          ],
          button: {
            text: "Get Started",
            href: "#contact",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/high-quality-mockups-of-modern-professio-1776661078485-5a4ad001.png",
        },
      ]}
      title="Simple Pricing for Real Results"
      description="Select the plan that fits your current business stage and start scaling today."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="The ROI of a Great Website"
      tag="Results Driven"
      metrics={[
        {
          id: "m1",
          value: "2x",
          description: "More qualified leads",
        },
        {
          id: "m2",
          value: "40%",
          description: "Increase in conversion",
        },
        {
          id: "m3",
          value: "100%",
          description: "Mobile responsive",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Exceptional",
          quote: "My new website doubled my inquiries in just one month.",
          name: "Sarah J.",
          role: "Owner, Pressure Wash Co",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-portrait-of-a-satisfied-local-b-1776660945858-d1f30707.png",
        },
        {
          id: "2",
          title: "Incredible",
          quote: "The process was seamless and the results are amazing.",
          name: "Mike D.",
          role: "CEO, Landscaping Pro",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-portrait-of-a-satisfied-local-b-1776661087571-de766915.png",
        },
        {
          id: "3",
          title: "Highly Recommend",
          quote: "Professional, fast, and exactly what we needed to scale.",
          name: "Tom R.",
          role: "Contractor",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-portrait-of-a-satisfied-local-b-1776661097802-f6622747.png",
        },
        {
          id: "4",
          title: "Game Changer",
          quote: "Finally getting leads from Google thanks to these guys.",
          name: "Emily B.",
          role: "Window Cleaning Expert",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-portrait-of-a-satisfied-local-b-1776661105695-5bb90b9a.png",
        },
        {
          id: "5",
          title: "Great Value",
          quote: "Well worth the investment for the branding alone.",
          name: "Carl M.",
          role: "Business Owner",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/close-up-portrait-of-a-satisfied-local-b-1776661115952-8d2bbf6e.png",
        },
      ]}
      title="Clients Who Grew With Us"
      description="Hear from local business owners who upgraded their digital presence and saw immediate improvements."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Ready to Start Your Project?"
      description="Call us at (319) 559-7979 or fill out the form below for a free consultation. Let's build your new website."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "business",
          type: "text",
          placeholder: "Business Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your goals",
        rows: 4,
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ASKfamyPDmrVf3DvpVx0LGX0ZW/minimalist-sleek-dark-themed-background--1776660954286-6e0ebc7c.png"
      buttonText="Book Your Free Call"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="The Nexus Group"
      columns={[
        {
          title: "Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "(319) 559-7979",
              href: "tel:3195597979",
            },
            {
              label: "the_nexus_group@yahoo.com",
              href: "mailto:the_nexus_group@yahoo.com",
            },
          ],
        },
      ]}
      copyrightText="© 2024 The Nexus Group. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
