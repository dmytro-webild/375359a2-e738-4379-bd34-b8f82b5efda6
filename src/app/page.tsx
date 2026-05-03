"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Clock, Package, Zap, MapPin, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="medium"
        background="none"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        { name: "Início", id: "hero" },
        { name: "Menu", id: "products" },
        { name: "Localização", id: "about" },
        { name: "Contato", id: "contact" },
      ]}
      button={{
        text: "Pedir Agora",        href: "https://wa.me/5588996249838"}}
      brandName="Recheio’s"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Recheio’s Lanchonete & Pizzaria"
      description="Sabor de verdade, recheio de respeito. Pizza, pastel, tapioca e lanches rápidos. Pedidos ágeis direto pelo WhatsApp."
      buttons={[
        { text: "Pedir pelo WhatsApp", href: "https://wa.me/5588996249838" },
      ]}
      slides={[
        { imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-indoors_23-2150900878.jpg", imageAlt: "Nossas pizzas premium" },
        { imageSrc: "http://img.b2bpic.net/free-photo/young-strained-delivery-woman-wearing-red-polo-shirt-cap-medical-protective-mask-asking-signature-while-standing-with-stack-pizza-boxes-isolated-orange-background_141793-20236.jpg", imageAlt: "Pastéis recheados" },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Onde Estamos"
      description="Venha nos visitar ou peça para entregar na agilidade que você precisa. Nossa lanchonete está estrategicamente localizada para otimizar nossa logística de delivery."
      metrics={[
        { value: "Rua Neném Marinheiro, 92", title: "Endereço" },
        { value: "Centro, Várzea Alegre", title: "Local" },
      ]}
      tag="Localização"
      tagIcon={MapPin}
      imageSrc="http://img.b2bpic.net/free-photo/female-chef-sprinkles-fresh-rosemary-plated-dish-stove-top_482257-121108.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        { icon: Clock, title: "Rapidez em Primeiro Lugar", description: "Otimizamos nossa cozinha para reduzir drasticamente o tempo de espera." },
        { icon: Package, title: "Embalagem Premium", description: "Seu lanche chega quentinho e impecável como se tivesse saído do forno." },
        { icon: Zap, title: "WhatsApp Ágil", description: "Atendimento priorizado via WhatsApp para agilizar sua solicitação." },
      ]}
      title="Nosso Comprometimento"
      description="Entendemos suas críticas e mudamos nossa estratégia. Foco total em agilidade no preparo e entrega."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="blur-reveal"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        { id: "p1", name: "Pizza Marguerita", price: "R$ 45,00", imageSrc: "http://img.b2bpic.net/free-photo/whole-slice-olive-pizza-wooden-board_114579-1143.jpg" },
        { id: "p2", name: "Pastel de Carne", price: "R$ 12,00", imageSrc: "http://img.b2bpic.net/free-photo/young-delivery-woman-blue-uniform-cap-wearing-glasses-holding-pizza-boxes-looking-them-intrigued-orange-wall_141793-64009.jpg" },
      ]}
      title="Cardápio Rápido"
      description="Sabores de qualidade com o preparo ágil que você busca."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        { id: "basic", badge: "Rápido", price: "R$ 40,00", subtitle: "Combos Especiais", features: ["Pizza média", "Refrigerante", "Entrega expressa"] },
      ]}
      title="Combos Ágeis"
      description="Opções perfeitas para quem tem fome e pressa."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="blur-reveal"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        { id: "1", name: "Ana Souza", role: "Cliente", testimonial: "Agora sim, meu pedido chegou super rápido!", imageSrc: "http://img.b2bpic.net/free-photo/positive-curly-young-woman-with-dark-healthy-skin-smiles-pleasantly-sits-cafe-table-surrounded-with-delicious-dish-enjoys-recreation-time-restaurant-people-lifestyle-ethnicity-concept_273609-2096.jpg" },
      ]}
      title="O que nossos clientes dizem"
      description="Melhoramos para entregar a melhor experiência na sua casa."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{ variant: "sparkles-gradient" }}
      tag="Delivery Ágil"
      title="Fale Conosco pelo WhatsApp"
      description="Peça agora: (88) 99624-9838. Atendimento rápido e direto."
      buttonText="Pedir via WhatsApp"
      onSubmit={(email) => window.open('https://wa.me/5588996249838', '_blank')}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        { items: [{ label: "Cardápio", href: "#products" }, { label: "Contato", href: "https://wa.me/5588996249838" }] },
        { items: [{ label: "Endereço: Rua Neném Marinheiro, 92" }] },
      ]}
      logoText="Recheio’s"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}