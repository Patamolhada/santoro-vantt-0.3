import React from 'react';
import Navbar from './components/Navbar';
import Button from './components/Button';
import ServiceCard from './components/ServiceCard';
import PortfolioCard from './components/PortfolioCard';
import { SERVICES, PORTFOLIO_ITEMS, SOCIAL_LINKS } from './constants';
import { SocialLink } from './types';
import {
  BsInstagram,
  BsFacebook,
  BsLinkedin,
  BsEnvelope,
  BsPhone,
  BsMap,
} from 'react-icons/bs'; // Importing icons from react-icons

// Map string icon names to actual React components
const SocialIconComponent = ({ iconName, className }: { iconName: string; className?: string }) => {
  switch (iconName) {
    case 'BsInstagram': return <BsInstagram className={className} />;
    case 'BsFacebook': return <BsFacebook className={className} />;
    case 'BsLinkedin': return <BsLinkedin className={className} />;
    default: return null;
  }
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-darkerbg text-primary">
      <Navbar />

      {/* Hero Section */}
      <section
        id="hero"
        className="relative h-screen flex items-center justify-center overflow-hidden text-center p-4"
      >
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?random=7')" }}>
            <div className="absolute inset-0 bg-darkerbg opacity-80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-500 mb-6 leading-tight animate-fade-in-up">
            SANTORO VANTT
          </h1>
          <p className="text-xl md:text-2xl text-accent mb-8 animate-fade-in-up delay-200">
            Sua visão, nossa expertise. Criação de Sites e Design Gráfico que Impulsionam seu Negócio.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in-up delay-400">
            <Button size="lg" onClick={() => window.location.href = '#contact'}>
              Comece seu Projeto
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.location.href = '#portfolio'}>
              Ver Portfólio
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-darkbg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-accent mb-12">Nossos Serviços</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-darkerbg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-accent mb-12">Nosso Portfólio</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PORTFOLIO_ITEMS.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-darkbg">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-accent mb-8">Sobre a Santoro Vantt</h2>
          <p className="text-lg leading-relaxed mb-6">
            Na Santoro Vantt, acreditamos que a excelência digital e a criatividade visual são os pilares para o sucesso de qualquer negócio.
            Somos uma equipe apaixonada por transformar ideias em realidade, combinando design inovador com funcionalidade robusta.
          </p>
          <p className="text-lg leading-relaxed">
            Nosso compromisso é entregar soluções personalizadas que não apenas atendam, mas superem as expectativas de nossos clientes,
            garantindo que sua marca se destaque em um cenário digital cada vez mais competitivo.
          </p>
          <Button variant="outline" className="mt-8" onClick={() => window.location.href = '#contact'}>
            Fale Conosco
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-darkerbg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-accent mb-12">Entre em Contato</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div className="bg-darkbg p-8 rounded-lg shadow-xl border border-gray-700">
              <h3 className="text-3xl font-bold text-accent mb-6">Mande uma Mensagem</h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-primary text-sm font-semibold mb-2">Nome Completo</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-primary focus:border-transparent transition duration-300"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-primary text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-primary focus:border-transparent transition duration-300"
                    placeholder="seuemail@exemplo.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-primary text-sm font-semibold mb-2">Mensagem</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-primary focus:border-transparent transition duration-300"
                    placeholder="Sua mensagem aqui..."
                  ></textarea>
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Enviar Mensagem
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="bg-darkbg p-8 rounded-lg shadow-xl border border-gray-700">
              <h3 className="text-3xl font-bold text-accent mb-6">Informações de Contato</h3>
              <div className="space-y-6 text-lg">
                <div className="flex items-center space-x-4">
                  <BsEnvelope className="text-primary text-2xl" />
                  <a href="mailto:contato@santorovantt.com" className="text-primary hover:text-accent transition duration-300">
                    contato@santorovantt.com
                  </a>
                </div>
                <div className="flex items-center space-x-4">
                  <BsPhone className="text-primary text-2xl" />
                  <a href="tel:+5511987654321" className="text-primary hover:text-accent transition duration-300">
                    +55 (11) 98765-4321
                  </a>
                </div>
                <div className="flex items-start space-x-4">
                  <BsMap className="text-primary text-2xl mt-1" />
                  <p className="text-primary">
                    Rua Exemplo, 123 - Centro<br />
                    São Paulo, SP - Brasil<br />
                    CEP: 01234-567
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="text-2xl font-bold text-accent mb-4">Siga-nos</h4>
                <div className="flex space-x-6 justify-start">
                  {SOCIAL_LINKS.map((link: SocialLink) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-accent transform hover:scale-125 transition-transform duration-300"
                      aria-label={`Link para o ${link.name}`}
                    >
                      <SocialIconComponent iconName={link.icon} className="w-8 h-8" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-darkerbg py-8 text-center border-t border-gray-700">
        <div className="container mx-auto px-4">
          <p className="text-primary text-sm">
            &copy; {new Date().getFullYear()} Santoro Vantt. Todos os direitos reservados.
          </p>
          <p className="text-primary text-sm mt-2">
            Criado por{' '}
            <a
              href="https://github.com/Patamolhada"
              target="_blank"
              rel="noopener noreferrer"
              className="text-patamolhadaPurple hover:underline font-semibold transition-colors duration-300"
            >
              Patamolhada
            </a>
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            {SOCIAL_LINKS.map((link: SocialLink) => (
              <a
                key={`footer-${link.name}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-accent transition-colors duration-300"
                aria-label={`Link para o ${link.name}`}
              >
                <SocialIconComponent iconName={link.icon} className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;