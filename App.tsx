
import React, { useState } from 'react';
import { 
  FileText, 
  TrendingUp, 
  ShieldCheck, 
  MessageSquare, 
  Menu, 
  X, 
  ChevronRight, 
  ExternalLink, 
  Users, 
  Search, 
  BookOpen, 
  Laptop, 
  Send, 
  MapPin, 
  Clock, 
  Globe, 
  Lock,
  CheckCircle2,
  Phone
} from 'lucide-react';
import { geminiService } from './services/geminiService';
import { Service, Message } from './types';

const Logo = ({ className = "", variant = "dark" }: { className?: string, variant?: "dark" | "light" }) => {
  const primaryColor = variant === "dark" ? "text-brand-dark" : "text-white";
  const secondaryColor = variant === "dark" ? "text-slate-500" : "text-white/60";
  const separatorColor = variant === "dark" ? "bg-slate-200" : "bg-white/20";

  return (
    <div className={`flex items-center gap-6 select-none ${className}`}>
      <div className={`text-3xl font-black tracking-tighter ${primaryColor}`}>
        MM
      </div>
      <div className={`w-[1px] h-10 ${separatorColor}`}></div>
      <div className="flex flex-col justify-center">
        <span className={`text-[11px] font-bold tracking-[0.3em] font-sans leading-none uppercase mb-1.5 ${primaryColor}`}>
          Estudio Contable
        </span>
        <span className={`text-[10px] font-light tracking-[0.35em] font-sans leading-none uppercase ${secondaryColor}`}>
          Digital
        </span>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Altura del navbar fijo
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200" aria-label="Navegación principal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Logo />
          
          <div className="hidden md:flex space-x-10 items-center">
            <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="text-slate-600 hover:text-brand transition font-semibold text-sm">Inicio</a>
            <a href="#sobre-el-estudio" onClick={(e) => scrollToSection(e, 'sobre-el-estudio')} className="text-slate-600 hover:text-brand transition font-semibold text-sm">Sobre el estudio</a>
            <a href="#servicios" onClick={(e) => scrollToSection(e, 'servicios')} className="text-slate-600 hover:text-brand transition font-semibold text-sm">Servicios</a>
            <a href="#recursos" onClick={(e) => scrollToSection(e, 'recursos')} className="text-slate-600 hover:text-brand transition font-semibold text-sm">Recursos</a>
            <a href="#contacto" onClick={(e) => scrollToSection(e, 'contacto')} className="bg-brand-dark text-white px-6 py-3 rounded-xl hover:bg-brand transition font-bold shadow-lg text-sm">
              Contactanos
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-dark p-2" aria-expanded={isOpen}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-6 space-y-6 shadow-2xl animate-in slide-in-from-top duration-300">
          <a href="#inicio" className="block text-slate-800 font-bold text-lg" onClick={(e) => scrollToSection(e, 'inicio')}>Inicio</a>
          <a href="#sobre-el-estudio" className="block text-slate-800 font-bold text-lg" onClick={(e) => scrollToSection(e, 'sobre-el-estudio')}>Sobre el estudio</a>
          <a href="#servicios" className="block text-slate-800 font-bold text-lg" onClick={(e) => scrollToSection(e, 'servicios')}>Servicios</a>
          <a href="#recursos" className="block text-slate-800 font-bold text-lg" onClick={(e) => scrollToSection(e, 'recursos')}>Recursos</a>
          <a href="#contacto" className="block text-brand font-black text-xl" onClick={(e) => scrollToSection(e, 'contacto')}>Contacto</a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="pt-48 pb-32 px-4 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 skew-x-[-15deg] translate-x-1/2"></div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand-dark/5 text-brand-dark px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
            <ShieldCheck size={14} className="text-brand" />
            Respaldo Profesional Matriculado
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-brand-dark leading-[1.1] mb-8">
            Tranquilidad y respaldo profesional para tu <span className="text-brand">gestión impositiva.</span>
          </h1>
          <p className="text-xl text-slate-500 mb-12 max-w-xl leading-relaxed font-light">
            Poné tus impuestos en manos de expertos y enfocá tu tiempo en hacer crecer tu negocio. Ganá previsibilidad y orden con nuestro asesoramiento 100% digital, diseñado para una gestión impecable.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="#contacto" onClick={(e) => scrollToSection(e, 'contacto')} className="flex items-center justify-center gap-3 bg-brand-dark text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand transition-all duration-300 shadow-xl shadow-brand-dark/20">
              Solicitá una Entrevista
              <ChevronRight size={20} />
            </a>
            <a href="#servicios" onClick={(e) => scrollToSection(e, 'servicios')} className="flex items-center justify-center gap-3 border-2 border-slate-200 text-slate-700 px-10 py-5 rounded-2xl font-bold hover:bg-slate-50 transition-all duration-300">
              Nuestros Servicios
            </a>
          </div>
        </div>
        <div className="relative hidden md:block">
          <div className="relative rounded-[2.5rem] shadow-2xl border border-white/50 overflow-hidden h-[550px] w-full bg-slate-100">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline 
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-business-man-working-with-data-on-laptop-23376-large.mp4" type="video/mp4" />
              Tu navegador no soporta el elemento de video.
            </video>
            <div className="absolute inset-0 bg-brand-dark/10"></div>
          </div>
          <div className="absolute bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 z-20">
            <div className="flex items-center gap-3">
              <div className="bg-brand/10 p-2 rounded-full text-brand"><CheckCircle2 size={20} /></div>
              <span className="font-bold text-sm text-slate-800 tracking-tight">Asesoramiento 100% Digital</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="sobre-el-estudio" className="py-24 bg-brand-dark text-white overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl font-black mb-8 leading-tight">Profesionalidad, orden y cercanía digital</h2>
          <div className="h-1.5 w-20 bg-brand mb-10"></div>
          <div className="space-y-8 text-slate-300 font-light text-xl leading-relaxed">
            <p>MM | Estudio Contable Digital brinda asesoramiento contable e impositivo bajo una modalidad 100% digital, pensada para acompañar tu actividad con claridad y previsibilidad. Entendemos que cada contribuyente es único, por lo que el servicio que se ofrece es personalizado en base a las necesidades del cliente.</p>
            <p>La gestión de tus impuestos y obligaciones fiscales queda en manos profesionales, para que puedas delegar lo complejo, ganar tranquilidad y enfocarte en hacer crecer tu negocio. Comunicación ágil, sin burocracia y con seguimiento personalizado.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {[
            { icon: <ShieldCheck />, title: 'Respaldo Matriculado', desc: 'Garantía de firma profesional en cada gestión.' },
            { icon: <Laptop />, title: 'Gestión Digital', desc: 'Asesoramiento ágil mediante herramientas remotas.' },
            { icon: <TrendingUp />, title: 'Orden Preventivo', desc: 'Anticipación y cumplimiento para evitar contingencias.' },
            { icon: <Clock />, title: 'Tu Tiempo es Valor', desc: 'Delegá la técnica contable y potenciá tu actividad.' }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 p-8 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-brand mb-4">{React.cloneElement(item.icon as React.ReactElement, { size: 32 })}</div>
              <h4 className="font-bold mb-2 text-white">{item.title}</h4>
              <p className="text-xs text-slate-400 font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services: Service[] = [
    {
      id: '1',
      title: 'Asesoramiento Integral',
      description: 'Gestión 360° de tu realidad contable para una administración unificada y eficiente en todas tus obligaciones.',
      icon: <FileText />
    },
    {
      id: '2',
      title: 'Monotributo y Profesionales',
      description: 'Gestión de altas e inscripciones, recategorizaciones y controles periódicos para un cumplimiento fiscal permanente.',
      icon: <Users />
    },
    {
      id: '3',
      title: 'Responsables Inscriptos',
      description: 'Liquidación de IVA, Ganancias y Bienes Personales con enfoque estratégico y cumplimiento total.',
      icon: <TrendingUp />
    },
    {
      id: '4',
      title: 'Ingresos Brutos',
      description: 'Inscripción y gestión en CABA, Provincias y Convenio Multilateral de forma eficiente y ordenada.',
      icon: <MapPin />
    },
    {
      id: '5',
      title: 'Nuevos Emprendimientos',
      description: 'Acompañamiento desde la idea inicial para asegurar un despegue ordenado y fiscalmente eficiente.',
      icon: <Search />
    },
    {
      id: '6',
      title: 'Consultas Específicas',
      description: 'Resolución técnica de dudas impositivas y requerimientos ante organismos de recaudación.',
      icon: <MessageSquare />
    }
  ];

  return (
    <section id="servicios" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-brand-dark mb-4 tracking-tight">Nuestros Servicios</h2>
          <p className="text-slate-500 max-w-3xl mx-auto font-light text-lg">
            Soluciones diseñadas para brindar seguridad impositiva y permitirte una gestión enfocada en el valor. Brindamos un enfoque flexible donde el servicio que se ofrece es personalizado en base a las necesidades del cliente.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map(s => (
            <div key={s.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="mb-6 w-14 h-14 bg-brand-dark/5 text-brand-dark flex items-center justify-center rounded-2xl group-hover:bg-brand-dark group-hover:text-white transition-all duration-300">
                {React.cloneElement(s.icon as React.ReactElement, { size: 28 })}
              </div>
              <h3 className="text-xl font-bold mb-4 text-brand-dark">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-light">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ValueBanner = () => (
  <section className="py-20 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <div className="bg-brand-light rounded-[3rem] p-12 md:p-20 border border-brand/10 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand/5 rounded-full blur-3xl"></div>
        <div className="max-w-5xl relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-8 leading-tight italic">
            "Tu tranquilidad fiscal es nuestra prioridad. Asumimos la responsabilidad técnica para que operes con total seguridad y previsibilidad."
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="text-brand" size={24} />
                <p className="text-xl font-black text-brand-dark">Respaldo Matriculado</p>
              </div>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Seguridad en cada presentación</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="text-brand" size={24} />
                <p className="text-xl font-black text-brand-dark">Foco en tu Negocio</p>
              </div>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Tu energía donde genera crecimiento</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="text-brand" size={24} />
                <p className="text-xl font-black text-brand-dark">Confidencialidad</p>
              </div>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Protección de la información compartida</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Workflow = () => (
  <section className="py-24 bg-white px-4 border-t border-slate-100">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-black text-center text-brand-dark mb-16">Un método ordenado para tu tranquilidad</h2>
      <div className="grid md:grid-cols-4 gap-8">
        {[
          { step: '01', title: 'Primer Contacto', desc: 'Nos contactamos con herramientas digitales para una comunicación ágil y eficiente desde el primer minuto.' },
          { step: '02', title: 'Diagnóstico Experto', desc: 'Evaluamos el encuadre óptante según tu actividad profesional.' },
          { step: '03', title: 'Gestión Continua', desc: 'Asumimos la responsabilidad de tus trámites y presentaciones.' },
          { step: '04', title: 'Orden y Previsibilidad', desc: 'Operás con la paz mental de tener profesionales a tu lado.' }
        ].map((item, i) => (
          <div key={i} className="relative p-8 bg-slate-50 rounded-3xl border border-slate-100">
            <span className="text-5xl font-black text-brand-dark/5 absolute top-2 right-6">{item.step}</span>
            <h4 className="text-lg font-bold text-brand-dark mb-3 relative">{item.title}</h4>
            <p className="text-sm text-slate-500 font-light leading-relaxed relative">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Resources = () => {
  const monotributoScales = [
    { cat: 'A', ingresos: '$10.277.988,13', totalServ: '$42.386,74', totalBienes: '$42.386,74' },
    { cat: 'B', ingresos: '$15.058.447,71', totalServ: '$48.250,78', totalBienes: '$48.250,78' },
    { cat: 'C', ingresos: '$21.113.696,52', totalServ: '$56.501,85', totalBienes: '$55.227,06' },
    { cat: 'D', ingresos: '$26.212.853,42', totalServ: '$72.414,10', totalBienes: '$70.661,26' },
    { cat: 'E', ingresos: '$30.833.964,37', totalServ: '$102.537,97', totalBienes: '$92.658,35' },
    { cat: 'F', ingresos: '$38.642.048,36', totalServ: '$129.045,32', totalBienes: '$111.198,27' },
    { cat: 'G', ingresos: '$46.211.109,37', totalServ: '$197.108,23', totalBienes: '$135.918,34' },
    { cat: 'H', ingresos: '$70.113.407,33', totalServ: '$447.346,93', totalBienes: '$272.063,40' },
    { cat: 'I', ingresos: '$78.479.211,62', totalServ: '$824.802,26', totalBienes: '$406.512,05' },
    { cat: 'J', ingresos: '$89.872.640,30', totalServ: '$999.007,65', totalBienes: '$497.059,41' },
    { cat: 'K', ingresos: '$108.357.084,05', totalServ: '$1.381.687,90', totalBienes: '$600.879,51' },
  ];

  return (
    <section id="recursos" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 text-brand-dark font-bold text-xs uppercase tracking-widest mb-4">
            <BookOpen size={16} />
            Guías y Recursos para Contribuyentes
          </div>
          <h2 className="text-4xl font-black text-brand-dark mb-4 tracking-tight">Información de Referencia</h2>
          <p className="text-slate-500 font-light text-lg">
            Contenido orientativo basado en datos vigentes de ARCA. El encuadre legal definitivo debe ser analizado por un profesional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-brand-dark">La importancia de la precisión fiscal</h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed mb-6">
                Una facturación correcta y un encuadre preciso evitan inconsistencias ante ARCA. Delegar esta tarea en profesionales matriculados minimiza el riesgo de multas y recategorizaciones de oficio involuntarias.
              </p>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Fuente Oficial ARCA</p>
                <a 
                  href="https://serviciosweb.afip.gob.ar/genericos/guiasPasoPaso/VerGuia.aspx?id=163" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between group"
                >
                  <span className="font-bold text-brand-dark group-hover:underline">Guía oficial paso a paso para facturar</span>
                  <ExternalLink size={18} className="text-brand-dark" />
                </a>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-brand-dark">Monotributo e Ingresos Brutos</h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed mb-4">
                El Monotributo unifica componentes impositivos y previsionales, pero no debe descuidarse su relación con Ingresos Brutos. Omitir esta inscripción es la causa principal de retenciones bancarias innecesarias.
              </p>
              <p className="text-slate-500 text-sm font-light leading-relaxed italic">
                Nota: Un asesoramiento 100% digital te permite regularizar estas situaciones con agilidad y total respaldo profesional.
              </p>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <h3 className="text-xl font-bold mb-6 text-brand-dark">Escalas Monotributo Actualizadas</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400">
                    <th className="py-3 px-2 font-bold uppercase">Cat.</th>
                    <th className="py-3 px-2 font-bold uppercase">Ingresos Brutos Anuales</th>
                    <th className="py-3 px-2 font-bold uppercase">Total Servicios</th>
                    <th className="py-3 px-2 font-bold uppercase">Total Bienes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {monotributoScales.map((row) => (
                    <tr key={row.cat} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-2 font-black text-brand-dark text-sm">{row.cat}</td>
                      <td className="py-4 px-2 font-medium text-brand-dark">{row.ingresos}</td>
                      <td className="py-4 px-2 text-slate-500">{row.totalServ}</td>
                      <td className="py-4 px-2 text-slate-500">{row.totalBienes}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-slate-400 italic">
                      Datos correspondientes a las escalas oficiales vigentes.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="p-10 brand-gradient rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-brand-dark/20">
          <div className="max-w-2xl">
            <h4 className="text-2xl font-black mb-3 italic">Buscá la tranquilidad de un profesional matriculado</h4>
            <p className="text-white/80 font-light leading-relaxed">Poné tus impuestos en manos expertas. Delegá la complejidad técnica y ganá el tiempo necesario para potenciar tu actividad con nuestro respaldo 100% digital.</p>
          </div>
          <a href="#contacto" onClick={(e) => {
            e.preventDefault();
            document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }} className="bg-white text-brand-dark px-12 py-5 rounded-2xl font-black shadow-2xl hover:bg-brand-light transition-all whitespace-nowrap group">
            Consultar al Estudio
          </a>
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contacto" className="section-padding bg-brand-dark text-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl font-black mb-8 leading-tight tracking-tight">Delegá en expertos, <span className="text-brand-accent">operá con tranquilidad.</span></h2>
          <p className="text-xl text-slate-400 mb-10 font-light leading-relaxed">
            Completá el formulario para que podamos analizar tu realidad fiscal. Un asesoramiento profesional garantiza que tu única preocupación sea el crecimiento de tu negocio.
          </p>
          <div className="flex items-center gap-4 p-6 bg-white/5 rounded-3xl border border-white/10">
            < ShieldCheck className="text-brand-accent shrink-0" size={32} />
            <p className="text-sm text-slate-300 font-light italic">Toda consulta es tratada bajo estricto secreto profesional por contadores matriculados.</p>
          </div>
        </div>
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl">
          <h3 className="text-brand-dark text-2xl font-black mb-8 flex items-center gap-3">
            <span className="bg-brand-dark/5 p-2 rounded-xl text-brand-dark"><Send size={24} /></span>
            Iniciá tu consulta
          </h3>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Nombre</label>
                <input type="text" className="w-full bg-slate-50 border-none rounded-2xl p-4 text-brand-dark focus:ring-2 focus:ring-brand-dark" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Apellido</label>
                <input type="text" className="w-full bg-slate-50 border-none rounded-2xl p-4 text-brand-dark focus:ring-2 focus:ring-brand-dark" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email de contacto</label>
              <input type="email" className="w-full bg-slate-50 border-none rounded-2xl p-4 text-brand-dark focus:ring-2 focus:ring-brand-dark" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">WhatsApp / Teléfono</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                  <Phone size={18} />
                </div>
                <input type="tel" placeholder="Ej: +54 9 11 1234 5678" className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 text-brand-dark focus:ring-2 focus:ring-brand-dark" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Servicio de interés</label>
              <select className="w-full bg-slate-50 border-none rounded-2xl p-4 text-slate-500 focus:ring-2 focus:ring-brand-dark appearance-none">
                <option>Seleccioná una opción</option>
                <option>Monotributo / Profesionales</option>
                <option>Responsables Inscriptos</option>
                <option>Nuevos Emprendimientos</option>
                <option>Consulta Impositiva Específica</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Tu situación actual</label>
              <textarea placeholder="Contanos brevemente qué necesitás resolver..." className="w-full bg-slate-50 border-none rounded-2xl p-4 text-brand-dark focus:ring-2 focus:ring-brand-dark h-32"></textarea>
            </div>
            <button className="w-full bg-brand-dark text-white font-black py-5 rounded-2xl hover:bg-slate-800 transition-all duration-300 shadow-xl shadow-brand-dark/20 flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
              Enviar consulta profesional
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Bienvenido a MM | Estudio Contable Digital. Soy tu asistente virtual. ¿En qué podemos asesorarte hoy sobre la gestión de tus impuestos?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: Message = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await geminiService.sendMessage(input, history);
    setMessages(prev => [...prev, { role: 'model', text: response, timestamp: new Date() }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="w-[380px] h-[580px] bg-white rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] flex flex-col border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-300">
          <div className="p-6 brand-gradient text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                <Laptop size={20} />
              </div>
              <div>
                <p className="font-black text-sm tracking-tight leading-none mb-1">MM Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Digital Bot</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform duration-300"><X size={24} /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-brand-dark text-white shadow-xl rounded-tr-none' 
                    : 'bg-white text-slate-800 shadow-md border border-slate-100 rounded-tl-none font-medium'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-100 rounded-tl-none flex gap-2">
                  <div className="w-2 h-2 bg-brand-dark rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-brand-dark rounded-full animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-2 h-2 bg-brand-dark rounded-full animate-bounce [animation-delay:-.5s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white border-t border-slate-100">
            <div className="flex gap-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Consultá aquí..."
                className="flex-1 text-sm bg-slate-100 border-none rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-dark focus:bg-white transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-brand-dark text-white p-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg disabled:opacity-50"
              >
                <MessageSquare size={20} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-brand-dark text-white px-8 py-5 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-4 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-slate-700 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
          <MessageSquare size={24} className="relative z-10" />
          <span className="relative z-10 font-bold tracking-tight">Asistente Profesional</span>
        </button>
      )}
    </div>
  );
};

const Footer = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-20 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
          <div>
            <Logo className="mb-8" />
            <p className="text-slate-500 font-light max-w-sm leading-relaxed">
              Especialistas en asesoramiento contable e impositivo remoto. Brindamos el respaldo de profesionales matriculados a través de una plataforma digital ágil y transparente.
            </p>
          </div>
          <div className="flex items-center gap-2 text-brand-dark font-bold text-xs uppercase tracking-widest bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100">
            <ShieldCheck size={20} className="text-brand" />
            Profesionales Matriculados CPCECABA
          </div>
        </div>
        <div className="border-t border-slate-100 pt-10 text-center">
          <p className="text-slate-400 text-[10px] font-bold tracking-[0.2em] uppercase leading-relaxed">
            © {new Date().getFullYear()} MM ESTUDIO CONTABLE DIGITAL. MATRÍCULA PROFESIONAL VIGENTE. <br/>
            LA INFORMACIÓN BRINDADA ES DE CARÁCTER ORIENTATIVO. EL ASESORAMIENTO DEFINITIVO REQUIERE CONSULTA PROFESIONAL.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand/20 selection:text-brand">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <ValueBanner />
      <Workflow />
      <Resources />
      <Contact />
      <Footer />
      <AIAssistant />
    </div>
  );
}
