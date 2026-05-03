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
import { Clock, Package, Zap } from "lucide-react";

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
        {
          name: "Início",
          id: "hero",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Depoimentos",
          id: "testimonials",
        },
        {
          name: "Contato",
          id: "contact",
        },
      ]}
      button={{
        text: "Pedir Agora",
        href: "https://wa.me/5588999999999",
      }}
      brandName="Recheio’s"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Recheio’s Lanchonete & Pizzaria"
      description="Sabor de verdade, recheio de respeito. Pizza, pastel, tapioca e lanches feitos na hora com a qualidade que você merece."
      buttons={[
        {
          text: "Peça pelo WhatsApp",
          href: "https://wa.me/5588999999999",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-indoors_23-2150900878.jpg",
          imageAlt: "Nossas pizzas premium",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-strained-delivery-woman-wearing-red-polo-shirt-cap-medical-protective-mask-asking-signature-while-standing-with-stack-pizza-boxes-isolated-orange-background_141793-20236.jpg",
          imageAlt: "Pastéis recheados",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/homemade-pizza-wooden-cutting-board-pepper-garlic-tomatoes-isolated-dark-surface_179666-42241.jpg",
          imageAlt: "Tapiocas diferenciadas",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vegetarian-pizza-with-zucchini-tomato-peppers-mushrooms_123827-22125.jpg",
          imageAlt: "Açaí de qualidade",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-delivery-man-red-polo-shirt-cap-standing-with-box-fresh-pizza-dissatisfied-closing-eyes-isolated-pink-background_141793-19544.jpg",
          imageAlt: "Lanches artesanais",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-indoors_23-2150901149.jpg",
          imageAlt: "Ambiente familiar",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Qualidade em Cada Detalhe"
      description="Transformamos ingredientes frescos em experiências inesquecíveis. Nosso foco é a rapidez no delivery e a embalagem premium para que o sabor chegue intacto até sua mesa."
      metrics={[
        {
          value: "250+",
          title: "Avaliações 4.4",
        },
        {
          value: "100%",
          title: "Sabor Artesanal",
        },
      ]}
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
        {
          icon: Clock,
          title: "Rapidez Real",
          description: "Tempo monitorado e preparo ágil para chegar quentinho.",
        },
        {
          icon: Package,
          title: "Embalagem Premium",
          description: "Design pensado para preservar a integridade e temperatura.",
        },
        {
          icon: Zap,
          title: "Pedido Ágil",
          description: "Peça direto pelo WhatsApp em um único clique.",
        },
      ]}
      title="Por que escolher a Recheio’s?"
      description="Estamos comprometidos em corrigir o atendimento, garantir embalagens premium e entregar o sabor mais recheado da cidade."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Pizza Marguerita",
          price: "R$ 45,00",
          imageSrc: "http://img.b2bpic.net/free-photo/whole-slice-olive-pizza-wooden-board_114579-1143.jpg",
        },
        {
          id: "p2",
          name: "Pastel de Carne",
          price: "R$ 12,00",
          imageSrc: "http://img.b2bpic.net/free-photo/young-delivery-woman-blue-uniform-cap-wearing-glasses-holding-pizza-boxes-looking-them-intrigued-orange-wall_141793-64009.jpg",
        },
        {
          id: "p3",
          name: "Tapioca de Frango",
          price: "R$ 15,00",
          imageSrc: "http://img.b2bpic.net/free-photo/seafood-pizza-with-shrimp-mussel-calamari-squid-cheese_141793-2273.jpg",
        },
        {
          id: "p4",
          name: "Açaí Médio",
          price: "R$ 18,00",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-male-courier-wearing-santa-hat-isolated_140725-101245.jpg",
        },
        {
          id: "p5",
          name: "Pizza Calabresa",
          price: "R$ 48,00",
          imageSrc: "http://img.b2bpic.net/free-photo/view-delicious-pizza-anime-style_23-2151061986.jpg",
        },
        {
          id: "p6",
          name: "X-Tudo Artesanal",
          price: "R$ 22,00",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-courier-mask-with-delivery-food-box-yellow-wall_179666-35007.jpg",
        },
      ]}
      title="Nosso Cardápio"
      description="Escolha entre pizzas clássicas, pastéis montáveis e muito mais."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Popular",
          price: "R$ 40,00",
          subtitle: "Ganhe Refri",
          features: [
            "Pizza média",
            "Refrigerante 600ml",
            "Entrega rápida",
          ],
        },
        {
          id: "pro",
          badge: "Familiar",
          price: "R$ 85,00",
          subtitle: "Super Promo",
          features: [
            "Pizza grande",
            "Pastel acompanhamento",
            "Refrigerante 2L",
          ],
        },
      ]}
      title="Combos Irresistíveis"
      description="Peça um combo e ganhe benefícios exclusivos."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Ana Souza",
          role: "Cliente",
          testimonial: "Pizza muito boa, uma das melhores que já comi!",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-curly-young-woman-with-dark-healthy-skin-smiles-pleasantly-sits-cafe-table-surrounded-with-delicious-dish-enjoys-recreation-time-restaurant-people-lifestyle-ethnicity-concept_273609-2096.jpg",
        },
        {
          id: "2",
          name: "Carlos Lima",
          role: "Cliente",
          testimonial: "Pastéis deliciosos e preço ótimo.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-food-lover-eating_23-2149255927.jpg",
        },
        {
          id: "3",
          name: "Mariana Silva",
          role: "Cliente",
          testimonial: "Ótimo lugar pra lanchar com a família.",
          imageSrc: "http://img.b2bpic.net/free-photo/curly-girl-with-beatiful-smile-keeping-cup-coffee-looking-camera_7502-9179.jpg",
        },
        {
          id: "4",
          name: "João Santos",
          role: "Cliente",
          testimonial: "Entrega rápida e comida muito quente.",
          imageSrc: "http://img.b2bpic.net/free-photo/dark-skinned-afro-american-man-dressed-casually-sits-kitchen-with-tablet-computer-reads-news-online-when-his-wife-makes-sandwhiches_273609-8937.jpg",
        },
        {
          id: "5",
          name: "Beatriz Rocha",
          role: "Cliente",
          testimonial: "Sempre recomendo os pastéis daqui.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-women-eating-delicious-pizza_23-2150317067.jpg",
        },
      ]}
      title="O que nossos clientes dizem"
      description="Mais de 250 avaliações com média 4.4 de aprovação."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Pedido Delivery"
      title="Peça Agora no WhatsApp"
      description="Estamos prontos para atender você. Clique abaixo e faça seu pedido."
      buttonText="Falar com Atendente"
      onSubmit={(email) => window.open('https://wa.me/5588999999999', '_blank')}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Menu",
              href: "#products",
            },
            {
              label: "Depoimentos",
              href: "#testimonials",
            },
          ],
        },
        {
          items: [
            {
              label: "WhatsApp",
              href: "https://wa.me/5588999999999",
            },
            {
              label: "Privacidade",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Recheio’s"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
