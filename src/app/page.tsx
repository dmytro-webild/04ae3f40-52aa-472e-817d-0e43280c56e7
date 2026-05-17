"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="circleGradient"
        cardStyle="outline"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Inicio",
          id: "hero",
        },
        {
          name: "Nosotros",
          id: "about",
        },
        {
          name: "Servicios",
          id: "features",
        },
        {
          name: "Equipo",
          id: "team",
        },
        {
          name: "Contacto",
          id: "contact",
        },
      ]}
      brandName="Elite Barber"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Tu Estilo, Nuestro Arte"
      description="Transformamos cada corte en una experiencia única. Barbería de alta gama enfocada en la precisión y la atención al detalle que mereces."
      kpis={[
        {
          value: "10k+",
          label: "Cortes Realizados",
        },
        {
          value: "5 Estrellas",
          label: "Calificación",
        },
        {
          value: "15 años",
          label: "De Trayectoria",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Reservar Cita",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/barber-shop-retro-vintage-style_1150-17931.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-barber-hair-salon_23-2148242782.jpg",
          alt: "Barber professional",
        },
        {
          src: "http://img.b2bpic.net/free-photo/barber-shop-interior_1163-2009.jpg",
          alt: "Client looking happy",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-man-barber-s-shop-getting-his-beard-trimmed_23-2149186494.jpg",
          alt: "Barber shop atmosphere",
        },
        {
          src: "http://img.b2bpic.net/free-photo/customer-standing-front-mirror-barbershop_23-2148181953.jpg",
          alt: "Detail of cut",
        },
        {
          src: "http://img.b2bpic.net/free-photo/master-hairdresser-prepares-face-shaving-smears-face-with-foam-hairdressing-salon_613910-18406.jpg",
          alt: "Modern tools",
        },
      ]}
      avatarText="Más de 5,000 clientes felices"
      marqueeItems={[
        {
          type: "text",
          text: "Tradición",
        },
        {
          type: "text",
          text: "Precisión",
        },
        {
          type: "text",
          text: "Estilo",
        },
        {
          type: "text",
          text: "Confianza",
        },
        {
          type: "text",
          text: "Excelencia",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Tradición y Vanguardia"
      description="Desde nuestra fundación, nos hemos dedicado a perfeccionar el arte del afeitado y el corte. Combinamos técnicas clásicas con tendencias modernas."
      metrics={[
        {
          value: "100%",
          title: "Clientes Satisfechos",
        },
        {
          value: "24/7",
          title: "Calidad Total",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/bearded-client-just-got-good-beardcare-from-talanted-trendy-barber_613910-21575.jpg"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={true}
      features={[
        {
          id: "s1",
          title: "Corte Clásico",
          tags: [
            "Tradicional",
            "Estilo",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/mid-section-view-barber-s-hand-with-shaving-brush_23-2147839815.jpg",
        },
        {
          id: "s2",
          title: "Diseño de Barba",
          tags: [
            "Afeitado",
            "Perfilado",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/barber-using-scissors-comb-cutting-hair-client_651396-2956.jpg",
        },
        {
          id: "s3",
          title: "Tratamiento Facial",
          tags: [
            "Spa",
            "Piel",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-barber-styling-beard-man_23-2147778888.jpg",
        },
      ]}
      title="Servicios Exclusivos"
      description="Descubre nuestra selección de servicios diseñados para el caballero moderno."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      team={[
        {
          id: "t1",
          name: "Carlos M.",
          role: "Barbero Master",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-stylish-bearded-male-with-tattoo-arm-dressed-flannel-shirt-drinks-coffee-barbershop_613910-14697.jpg",
        },
        {
          id: "t2",
          name: "Luis R.",
          role: "Especialista en Barba",
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-away-barber-shop_23-2148353460.jpg",
        },
        {
          id: "t3",
          name: "Javier P.",
          role: "Estilista Creativo",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-looking-young-beautiful-female-barber-uniform-holding-barber-tools-isolated-pink-wall_141793-105655.jpg",
        },
      ]}
      title="Nuestros Expertos"
      description="Conoce al equipo que cuida cada detalle de tu imagen."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Jorge V.",
          role: "Cliente Regular",
          company: "Cliente",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-masculinity_273609-6214.jpg",
        },
        {
          id: "2",
          name: "Marcos P.",
          role: "Cliente Regular",
          company: "Cliente",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-young-handsome-man-classic-black-costume-studio-fashion-portrait_1328-2219.jpg",
        },
        {
          id: "3",
          name: "Raul G.",
          role: "Cliente Regular",
          company: "Cliente",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/surprised-woman-covering-her-eyes-with-kiwi_23-2148255162.jpg",
        },
        {
          id: "4",
          name: "Andres M.",
          role: "Cliente Regular",
          company: "Cliente",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-groom-wedding-suit-posting-park_1150-9321.jpg",
        },
        {
          id: "5",
          name: "Diego A.",
          role: "Cliente Regular",
          company: "Cliente",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-posing-camera_23-2148242765.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "4.9",
          label: "Google Rating",
        },
        {
          value: "1500+",
          label: "Opiniones",
        },
        {
          value: "100%",
          label: "Confianza",
        },
      ]}
      title="Lo que dicen nuestros clientes"
      description="La satisfacción del cliente es nuestra máxima prioridad."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "¿Necesito reservar cita?",
          content: "Recomendamos agendar con antelación para asegurar disponibilidad.",
        },
        {
          id: "2",
          title: "¿Tienen productos de venta?",
          content: "Sí, disponemos de una línea exclusiva de aceites y pomadas.",
        },
        {
          id: "3",
          title: "¿Qué métodos de pago aceptan?",
          content: "Aceptamos efectivo, tarjetas y transferencias.",
        },
      ]}
      title="Preguntas Frecuentes"
      description="Todo lo que necesitas saber antes de tu primera visita."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-static",
      }}
      tag="Contacto"
      title="Agenda tu Cita"
      description="Estamos listos para atenderte. Déjanos tus datos y te contactaremos a la brevedad."
      imageSrc="http://img.b2bpic.net/free-photo/portrait-male-hairstylist-barber-shop_23-2147839825.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Barbería Elite",
          items: [
            {
              label: "Sobre nosotros",
              href: "#about",
            },
            {
              label: "Servicios",
              href: "#features",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacidad",
              href: "#",
            },
            {
              label: "Términos",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Barbería Elite. Todos los derechos reservados."
      bottomRightText="Hecho con orgullo."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
