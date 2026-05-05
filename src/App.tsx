import { motion } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Award, 
  Gem, 
  Wrench, 
  Clock, 
  ThumbsUp, 
  HeartHandshake,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Shared Components ---

const Button = ({ children, variant = 'primary', className = '', ...props }: any) => {
  const baseStyle = "inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-medium transition-all duration-300";
  const variants = {
    primary: "bg-terracotta hover:bg-terracotta-hover text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    secondary: "bg-white text-petrol hover:bg-gray-50",
    outline: "border border-white/30 text-white hover:bg-white hover:text-petrol",
    petrol: "bg-petrol hover:bg-petrol-light text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionHeading = ({ title, subtitle, light = false, centered = false }: any) => (
  <div className={`max-w-3xl mb-16 ${centered ? 'mx-auto text-center' : ''}`}>
    {subtitle && (
      <span className={`uppercase tracking-[0.2em] text-xs font-semibold mb-4 block ${light ? 'text-white/70' : 'text-terracotta'}`}>
        {subtitle}
      </span>
    )}
    <h2 className={`font-serif text-4xl md:text-5xl leading-tight ${light ? 'text-white' : 'text-petrol'}`}>
      {title}
    </h2>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-4' : 'bg-transparent border-transparent py-6'}`}>
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <a href="#" className="flex flex-col">
          <span className={`font-serif font-semibold text-2xl tracking-wide ${scrolled ? 'text-petrol' : 'text-white'}`}>ITALIAN</span>
          <span className={`text-[10px] tracking-[0.3em] font-medium uppercase ${scrolled ? 'text-petrol/60' : 'text-white/80'}`}>Vidros</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#sobre" className={`text-sm font-medium hover:text-terracotta transition-colors ${scrolled ? 'text-ink' : 'text-white/90'}`}>Sobre o Grupo</a>
          <a href="#servicos" className={`text-sm font-medium hover:text-terracotta transition-colors ${scrolled ? 'text-ink' : 'text-white/90'}`}>Especialidades</a>
          <a href="#varandas" className={`text-sm font-medium hover:text-terracotta transition-colors ${scrolled ? 'text-ink' : 'text-white/90'}`}>Varandas</a>
          <Button variant={scrolled ? 'primary' : 'secondary'} className="!py-2.5 !px-6 text-sm">
            <MessageCircle className="w-4 h-4" />
            Fale Conosco
          </Button>
        </div>
      </div>
    </header>
  );
}

const Hero = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-20">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" 
          alt="Fachada moderna em vidro" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-petrol/90 via-petrol/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase tracking-[0.2em] text-white/80 text-sm font-semibold mb-6 block drop-shadow-md">
              Especialistas em Alto Padrão
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-white mb-8 leading-[1.1] drop-shadow-lg">
              Soluções em Vidro com Elegância e Segurança
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-10 max-w-xl font-light">
              Há mais de 20 anos oferecendo projetos em vidro com qualidade excepcional, acabamento refinado e excelente pós-venda para clientes exigentes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button>
                <MessageCircle className="w-5 h-5" />
                Orçamento WhatsApp
              </Button>
              <Button variant="outline">
                Conhecer Serviços
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2070&auto=format&fit=crop" 
                alt="Projetos estruturais em vidro" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-petrol p-8 rounded-2xl shadow-xl max-w-xs hidden md:block">
              <div className="font-serif text-5xl text-white mb-2">20+</div>
              <div className="text-white/80 text-sm uppercase tracking-wider font-semibold">Anos de Excelência no Mercado</div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading 
              subtitle="Nossa História"
              title="Tradição, Confiança e Foco na Satisfação Integral"
            />
            <div className="space-y-6 text-ink/70 text-lg font-light leading-relaxed">
              <p>
                A <strong className="text-petrol font-medium">Italian Vidros</strong> é uma empresa consolidada no ramo de vidraçaria, nascida do desejo de elevar o padrão de qualidade e acabamento em projetos residenciais e corporativos.
              </p>
              <p>
                Atendendo um público exigente de classe A e B, nosso foco está no <strong className="text-petrol font-medium">atendimento consultivo</strong>: não apenas instalamos vidros, mas desenhamos soluções que harmonizam estética, funcionalidade e máxima segurança.
              </p>
              <p>
                Do primeiro contato ao excelente pós-venda, assumimos o compromisso com a perfeição em cada milímetro e a total tranquilidade dos nossos clientes.
              </p>
            </div>
            <div className="mt-10">
              <div className="flex items-center gap-4 text-petrol font-medium">
                <div className="w-12 h-[1px] bg-terracotta"></div>
                Padrão Premium de Execução
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const Services = () => {
  const services = [
    { title: "Envidraçamento de Varandas", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop" },
    { title: "Guarda-Corpo de Vidro", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop" },
    { title: "Box para Banheiro", img: "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=1000&auto=format&fit=crop" },
    { title: "Espelhos Decorativos", img: "https://images.unsplash.com/photo-1618220048045-10a6cfdf83e0?q=80&w=1000&auto=format&fit=crop" },
    { title: "Portas e Janelas de Vidro", img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop" },
    { title: "Fachadas Completas", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop" },
  ];

  return (
    <section id="servicos" className="py-24 bg-sand">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeading 
            subtitle="Nosso Portfólio"
            title="Especialidades em Vidro"
          />
          <Button variant="outline" className="!text-petrol border-petrol/20 hover:!bg-petrol hover:!text-white mb-16 md:mb-0">
            Ver Todos os Projetos
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={svc.img} 
                  alt={svc.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl text-petrol group-hover:text-terracotta transition-colors">{svc.title}</h3>
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white transition-all">
                  <ArrowRight className="w-5 h-5 opacity-50 group-hover:opacity-100" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const Differentials = () => {
  const items = [
    { icon: <Award />, title: "20+ Anos de Experiência" },
    { icon: <Gem />, title: "Acabamento Alto Padrão" },
    { icon: <CheckCircle2 />, title: "Materiais de Qualidade" },
    { icon: <MessageCircle />, title: "Atendimento Consultivo" },
    { icon: <ShieldCheck />, title: "Segurança na Instalação" },
    { icon: <Wrench />, title: "Projetos Sob Medida" },
    { icon: <ThumbsUp />, title: "Foco Classe A e B" },
    { icon: <HeartHandshake />, title: "Excelente Pós-venda" },
  ];

  return (
    <section className="py-24 bg-petrol text-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <span className="uppercase tracking-[0.2em] text-terracotta text-sm font-semibold mb-4 block">
            Por que escolher a Italian?
          </span>
          <h2 className="font-serif text-4xl md:text-5xl">O Padrão Italian de Qualidade</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-terracotta mb-6 border border-white/10">
                {item.icon}
              </div>
              <h4 className="font-medium text-lg text-white/90">{item.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const BalconyGlazing = () => {
  return (
    <section id="varandas" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading 
              subtitle="Projeto Assinatura"
              title="O Único Envidraçamento que Sua Varanda Merece"
            />
            <p className="text-lg text-ink/70 mb-10 font-light leading-relaxed">
              Transforme sua sacada em um ambiente sofisticado, protegido e que pode ser utilizado em qualquer época do ano. Nosso sistema de envidraçamento possui roldanas premium, vedação perfeita e estética minimalista.
            </p>

            <div className="space-y-6 mb-12">
              {[
                "Mais conforto térmico e proteção UV",
                "Redução drástica de vento, chuva e ruído externo",
                "Valorização imediata do seu imóvel",
                "Melhor aproveitamento de espaço integrado",
                "Acabamento elegante e trilhos discretos"
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-ink/80 font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <Button>Solicitar Orçamento de Varanda</Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Background decorative shape */}
            <div className="absolute top-10 -bottom-10 -left-10 -right-10 bg-sand rounded-[40px] -z-10"></div>
            
            <div className="aspect-[3/4] rounded-[32px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://plus.unsplash.com/premium_photo-1682377521753-58d1fd9fa41e?q=80&w=2070&auto=format&fit=crop" 
                alt="Envidraçamento de Sacadas" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute top-12 -left-8 bg-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4 hidden sm:flex">
              <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-ink/60 font-medium">Certificação ART</div>
                <div className="font-bold text-petrol">100% Seguro</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop", // Fachada
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop", // Escada com vidro
    "https://images.unsplash.com/photo-1600566753086-00f18efc2297?q=80&w=1000&auto=format&fit=crop", // Banheiro
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop", // Residência
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop", // Interior com vidro
    "https://plus.unsplash.com/premium_photo-1682377521753-58d1fd9fa41e?q=80&w=1000&auto=format&fit=crop", // Varanda extra
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <SectionHeading 
            subtitle="Inspirações"
            title="Galeria de Projetos"
            centered={true}
          />
        </div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer"
            >
              <img 
                src={img} 
                alt={`Projeto Italian Vidros ${i + 1}`} 
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-petrol/0 group-hover:bg-petrol/20 transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button variant="outline" className="!text-petrol border-petrol/20 hover:!bg-petrol hover:!text-white">
            Acompanhe nosso Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}

const PostSale = () => {
  return (
    <section className="py-24 bg-sand relative border-y border-gray-200">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-8 text-terracotta">
            <HeartHandshake className="w-10 h-10" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-petrol mb-8">
            Atendimento que continua<br className="hidden md:block"/> depois da instalação
          </h2>
          <p className="text-lg md:text-xl text-ink/70 font-light leading-relaxed mb-12">
            Na <strong className="text-petrol">Italian Vidros</strong>, o compromisso não termina na entrega do seu projeto. Valorizamos o relacionamento a longo prazo, oferecendo suporte contínuo, orientações de manutenção e um pós-venda verdadeiramente cuidadoso para garantir sua total satisfação e tranquilidade por anos a fio.
          </p>
          <div className="flex items-center justify-center gap-2 text-terracotta font-medium tracking-wide uppercase text-sm">
            <ChevronRight className="w-4 h-4" />
            Tranquilidade Garantida
            <ChevronRight className="w-4 h-4" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const CallToAction = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-petrol">
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
          alt="Textura de vidro" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <h2 className="font-serif text-5xl md:text-6xl text-white mb-8 leading-tight">
          Transforme seu ambiente com soluções em vidro de alto padrão
        </h2>
        <p className="text-white/80 text-xl font-light mb-12 max-w-2xl mx-auto">
          Projetos exclusivos para dar o acabamento que sua casa ou empresa merecem. Entre em contato e agende uma visita técnica.
        </p>
        <Button className="!px-10 !py-5 text-lg shadow-2xl">
          <MessageCircle className="w-6 h-6" />
          Falar com um Especialista no WhatsApp
        </Button>
      </div>
    </section>
  );
}

const Footer = () => {
  return (
    <footer className="bg-[#0f2c2b] text-white/70 py-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-8">
          <div className="col-span-2">
            <div className="flex flex-col mb-6">
              <span className="font-serif font-semibold text-3xl tracking-wide text-white">ITALIAN</span>
              <span className="text-xs tracking-[0.3em] font-medium uppercase text-white/50">Vidros</span>
            </div>
            <p className="max-w-md font-light leading-relaxed">
              Mais de 20 anos transformando ambientes com soluções premium em envidraçamento e espelhos. Excelência do projeto à manutenção.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Navegação</h4>
            <ul className="space-y-4 font-light text-sm">
              <li><a href="#sobre" className="hover:text-terracotta transition-colors">Sobre a Empresa</a></li>
              <li><a href="#servicos" className="hover:text-terracotta transition-colors">Especialidades</a></li>
              <li><a href="#varandas" className="hover:text-terracotta transition-colors">Envidraçamento</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Contato</h4>
            <ul className="space-y-4 font-light text-sm">
              <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-terracotta" /> (11) 99999-9999</li>
              <li className="flex items-center gap-3"><MessageCircle className="w-4 h-4 text-terracotta" /> WhatsApp</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between text-sm font-light">
          <p>&copy; {new Date().getFullYear()} Italian Vidros. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0 opacity-50">Design por Google AI Studio</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans text-ink selection:bg-terracotta selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Differentials />
        <BalconyGlazing />
        <Gallery />
        <PostSale />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
