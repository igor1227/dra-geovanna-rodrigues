/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  Instagram, 
  ArrowRight, 
  X, 
  ZoomIn, 
  Award, 
  Smile, 
  Clock, 
  Heart,
  ChevronRight
} from 'lucide-react';

// Official WhatsApp SVG Icon Component
const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

export default function App() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const resultsImages = [
    { url: 'https://i.imgur.com/P5BWAQx.png', title: 'Transformação do Sorriso - Lentes em Resina', highlight: true },
    { url: 'https://i.imgur.com/Chno6jL.png', title: 'Naturalidade e Harmonia Facial', highlight: false },
    { url: 'https://i.imgur.com/P71rSiJ.png', title: 'Detalhes e Acabamento Natural', highlight: false },
    { url: 'https://i.imgur.com/CKWOFtU.png', title: 'Sorriso Renovado em Sorocaba', highlight: false },
    { url: 'https://i.imgur.com/e81S7mr.png', title: 'Brilho e Textura Natural', highlight: false },
    { url: 'https://i.imgur.com/0clzXlA.png', title: 'Caso Clínico - Antes e Depois', highlight: false },
    { url: 'https://i.imgur.com/sKkAR7v.png', title: 'Sorrisos Reais e Autênticos', highlight: false },
  ];

  const whatsappUrl = "https://wa.me/5515997266516?text=Olá%20Dra.%20Geovanna!%20Gostaria%20de%20agendar%20minha%20primeira%20consulta%20gratuita%20em%20Sorocaba.";

  const differentials = [
    {
      title: "Lentes em Resina com Naturalidade",
      description: "Técnica refinada para mimetizar a textura, translucidez e brilho dos dentes naturais.",
      icon: Smile
    },
    {
      title: "Atendimento em Sorocaba/SP",
      description: "Espaço acolhedor e estruturado para proporcionar total conforto durante o seu tratamento.",
      icon: MapPin
    },
    {
      title: "Planejamento Individualizado",
      description: "Estudo detalhado do seu perfil facial e sorriso para resultados únicos e harmônicos.",
      icon: Calendar
    }
  ];

  const trustCards = [
    {
      title: "Técnica de Alta Precisão",
      description: "Resinas de última geração selecionadas para garantir durabilidade, resistência e estética impecável.",
      icon: Award
    },
    {
      title: "Valorização da Naturalidade",
      description: "Esqueça sorrisos artificiais. Meu foco é realçar a sua beleza natural com sutileza e elegância.",
      icon: Smile
    },
    {
      title: "Atendimento Humanizado",
      description: "Consulta sem pressa, escuta atenta dos seus desejos e total transparência em cada etapa.",
      icon: Heart
    },
    {
      title: "Segurança e Rigor Técnico",
      description: "Profissional inscrita no CRO-SP 163185 com protocolos rigorosos de biossegurança e excelência.",
      icon: ShieldCheck
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Contato pelo WhatsApp",
      description: "Você clica em qualquer botão de agendamento e fala diretamente com nossa equipe de atendimento em Sorocaba."
    },
    {
      step: "02",
      title: "Agendamento da Consulta",
      description: "Escolhemos juntos o melhor dia e horário para a sua avaliação inicial no consultório."
    },
    {
      step: "03",
      title: "Avaliação Gratuita",
      description: "Receba um diagnóstico completo, tire todas as dúvidas e conheça as possibilidades para o seu novo sorriso."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#171515] relative selection:bg-[#B9974F]/30 selection:text-[#171515]">
      
      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar consulta via WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 duration-300 group"
      >
        <WhatsAppIcon className="w-7 h-7 fill-white" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out text-sm font-semibold tracking-wide px-0 group-hover:px-2">
          WhatsApp
        </span>
      </a>

      {/* TOP HEADER / BAR */}
      <header className="w-full bg-white text-[#171515] py-4 px-6 md:px-12 sticky top-0 z-40 border-b border-[#B9974F]/20 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-marcellus text-lg md:text-xl tracking-wider text-[#171515]">
              Dra. Geovanna Rodrigues
            </span>
            <span className="hidden md:inline-block text-xs uppercase tracking-widest text-[#B9974F] bg-[#FAF6EE] px-3 py-1 rounded-full border border-[#B9974F]/30">
              CRO-SP 163185 • Sorocaba/SP
            </span>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs md:text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all flex items-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white" />
            <span>Consulta Gratuita</span>
          </a>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="px-4 md:px-12 max-w-7xl mx-auto">

        {/* 1. HERO SECTION: Optimized for Mobile (photo top) & Desktop (organized side-by-side or perfectly centered premium layout) */}
        <section className="pt-12 pb-16 md:pt-20 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Mobile: Photo at top. Desktop: Left side content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1">
              <h1 className="font-marcellus text-4xl md:text-5xl lg:text-6xl text-[#171515] leading-tight">
                Transformo sorrisos através de <span className="text-[#B9974F] italic">lentes em resina com naturalidade</span>.
              </h1>

              <p className="text-lg md:text-xl text-[#6B6257] font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Cada dente é esculpido com técnica de precisão em Sorocaba/SP, respeitando sua anatomia única para um resultado estético deslumbrante e totalmente autêntico.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 group text-center"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-white" />
                  <span>Agendar primeira consulta gratuita</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-[#6B6257] pt-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Resposta rápida • Sem compromisso • Atendimento humanizado</span>
              </div>
            </div>

            {/* Photo at top on mobile, Right column on desktop */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="w-full max-w-sm md:max-w-md rounded-3xl overflow-hidden shadow-2xl border-2 border-[#B9974F]/40 bg-white p-2">
                <img
                  src="https://i.imgur.com/YtaeqTD.png"
                  alt="Dra. Geovanna Rodrigues - Cirurgiã-dentista especialista em lentes em resina"
                  className="w-full h-auto object-cover aspect-[4/5] rounded-2xl"
                />
              </div>
            </div>

          </div>
        </section>

        {/* 2. LINHA DE 3 DIFERENCIAIS */}
        <section className="py-12 bg-white rounded-3xl px-6 md:px-12 my-8 shadow-xs border border-[#B9974F]/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#B9974F]/20">
            {differentials.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className={`flex items-start gap-4 ${idx > 0 ? 'pt-6 md:pt-0 md:pl-8' : ''}`}>
                  <div className="w-12 h-12 rounded-xl bg-[#171515]/5 text-[#171515] flex items-center justify-center shrink-0 border border-[#B9974F]/20">
                    <IconComp className="w-6 h-6 text-[#171515]" />
                  </div>
                  <div>
                    <h3 className="font-marcellus text-lg text-[#171515] font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-[#6B6257] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. QUEM SOU EU */}
        <section className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm md:max-w-md rounded-3xl overflow-hidden shadow-xl border border-[#B9974F]/30 bg-white p-2">
                <img
                  src="https://i.imgur.com/YtGe9IL.png"
                  alt="Dra. Geovanna Rodrigues em atendimento"
                  className="w-full h-auto object-cover aspect-[4/5] rounded-2xl"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#B9974F] font-semibold block">Sobre Mim</span>

              <h2 className="font-marcellus text-3xl md:text-4xl lg:text-5xl text-[#171515]">
                Acredito que um belo sorriso transforma a forma como você se vê e se posiciona no mundo.
              </h2>

              <p className="text-base md:text-lg text-[#6B6257] leading-relaxed">
                Sou a Dra. Geovanna Rodrigues (CRO-SP 163185), cirurgiã-dentista apaixonada por transformar vidas através da estética dental humanizada. Minha missão em Sorocaba é proporcionar lentes em resina com naturalidade incomparável, unindo arte, ciência e respeito à sua essência.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Atendimento exclusivo e focado no seu conforto",
                  "Técnicas avançadas de estratificação em resina",
                  "Compromisso absoluto com a saúde e longevidade",
                  "Ambiente acolhedor e planejado em Sorocaba/SP"
                ].map((bullet, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#171515]/10 text-[#171515] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#171515]" />
                    </div>
                    <span className="text-[#171515] font-medium text-sm">{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-all text-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Quero conversar com a Dra. Geovanna</span>
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* 4. RESULTADOS REAIS */}
        <section className="py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#B9974F] font-semibold block mb-2">Transformações</span>
            <h2 className="font-marcellus text-3xl md:text-4xl text-[#171515] mb-4">Resultados Reais</h2>
            <p className="text-[#6B6257] text-sm md:text-base">
              Veja casos reais de pacientes que resgataram a confiança e a alegria de sorrir com naturalidade. Clique nas fotos para ampliar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resultsImages.map((img, index) => (
              <div
                key={index}
                onClick={() => setLightboxImg(img.url)}
                className={`group relative rounded-2xl overflow-hidden shadow-sm bg-white cursor-pointer border border-[#B9974F]/20 transition-transform duration-300 hover:-translate-y-1 ${
                  img.highlight ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    img.highlight ? 'h-[360px] md:h-[520px]' : 'h-[280px]'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171515]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <p className="font-marcellus text-lg">{img.title}</p>
                      <p className="text-xs text-[#B9974F] mt-0.5">Clique para ampliar</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#B9974F] text-[#171515] flex items-center justify-center shadow">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#6B6257] italic mt-6">
            * Resultados podem variar de pessoa para pessoa. Cada planejamento é exclusivo para a anatomia do paciente.
          </p>
        </section>

        {/* 5. UM POUCO DO MEU DIA A DIA */}
        <section className="py-16 md:py-24 bg-white rounded-3xl border border-[#B9974F]/30 p-8 md:p-16 my-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#B9974F] font-semibold block">Bastidores & Cuidado</span>
              <h2 className="font-marcellus text-3xl md:text-4xl text-[#171515]">
                Um pouco do meu dia a dia no consultório
              </h2>
              <p className="text-base md:text-lg text-[#6B6257] leading-relaxed">
                Cada detalhe do atendimento é pensado para proporcionar uma experiência leve e confortável. Desde o planejamento digital e analógico até a finalização minuciosa de cada lente em resina, prezo pela excelência e pela sua tranquilidade.
              </p>
              <div className="flex items-center gap-6 pt-2">
                <div className="flex items-center gap-2 text-sm text-[#171515] font-semibold">
                  <Smile className="w-5 h-5 text-[#B9974F]" />
                  <span>Ambiente acolhedor</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#171515] font-semibold">
                  <Clock className="w-5 h-5 text-[#B9974F]" />
                  <span>Pontualidade</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm md:max-w-md rounded-2xl overflow-hidden shadow-md border border-[#B9974F]/30 bg-white p-2">
                <img
                  src="https://i.imgur.com/DkcaAYw.png"
                  alt="Dra. Geovanna Rodrigues no dia a dia"
                  className="w-full h-auto object-cover aspect-[4/5] rounded-xl"
                />
              </div>
            </div>

          </div>
        </section>

        {/* 6. POR QUE CONFIAR EM MIM? */}
        <section className="py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#B9974F] font-semibold block mb-2">Diferenciais</span>
            <h2 className="font-marcellus text-3xl md:text-4xl text-[#171515] mb-4">Por que confiar em mim?</h2>
            <p className="text-[#6B6257] text-sm md:text-base">
              Pilares que sustentam meu compromisso com a sua saúde bucal e autoestima.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustCards.map((card, index) => {
              const IconComp = card.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-2xl border border-[#B9974F]/30 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#171515]/5 text-[#171515] flex items-center justify-center mb-4 border border-[#B9974F]/20">
                      <IconComp className="w-6 h-6 text-[#171515]" />
                    </div>
                    <h3 className="font-marcellus text-lg text-[#171515] font-semibold mb-2">{card.title}</h3>
                    <p className="text-sm text-[#6B6257] leading-relaxed">{card.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#FDFBF7] flex items-center justify-between text-xs text-[#B9974F] font-semibold">
                    <span>Sorocaba/SP</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. CTA INTERMEDIÁRIO */}
        <section className="py-16 max-w-5xl mx-auto bg-white border border-[#B9974F]/40 text-[#171515] rounded-3xl p-8 md:p-14 text-center shadow-lg relative overflow-hidden my-8">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#B9974F]/10 rounded-full blur-2xl" aria-hidden="true" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#B9974F] font-semibold block">Dê o primeiro passo</span>
            <h2 className="font-marcellus text-3xl md:text-4xl text-[#171515]">
              Pronta para transformar seu sorriso com total naturalidade?
            </h2>
            <p className="text-[#6B6257] text-sm md:text-base">
              Aproveite a oportunidade da primeira consulta gratuita para conversar diretamente com a Dra. Geovanna em Sorocaba. Sem compromisso.
            </p>
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold text-base px-8 py-4 rounded-xl shadow-lg transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 fill-white" />
                <span>Agendar primeira consulta gratuita</span>
              </a>
            </div>
          </div>
        </section>

        {/* 8. COMO FUNCIONA A PRIMEIRA CONSULTA */}
        <section className="py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#B9974F] font-semibold block mb-2">Passo a Passo</span>
            <h2 className="font-marcellus text-3xl md:text-4xl text-[#171515] mb-4">Como funciona a primeira consulta</h2>
            <p className="text-[#6B6257] text-sm md:text-base">
              Um processo simples, acolhedor e 100% gratuito para você entender todas as possibilidades para o seu sorriso em Sorocaba/SP.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((st, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-[#B9974F]/30 shadow-xs relative">
                <span className="text-4xl font-marcellus text-[#B9974F]/30 font-bold absolute top-6 right-6">
                  {st.step}
                </span>
                <div className="w-10 h-10 rounded-lg bg-[#171515] text-[#B9974F] flex items-center justify-center font-bold mb-6">
                  {st.step}
                </div>
                <h3 className="font-marcellus text-xl text-[#171515] font-semibold mb-3">{st.title}</h3>
                <p className="text-sm text-[#6B6257] leading-relaxed">{st.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-[#6B6257]">
              📍 Atendimento especializado em <strong className="text-[#171515]">Sorocaba/SP</strong>. Consulta inicial 100% gratuita e sem compromisso.
            </p>
          </div>
        </section>

        {/* 9. CTA FINAL */}
        <section className="py-20 max-w-5xl mx-auto bg-white border border-[#B9974F]/40 text-[#171515] rounded-3xl p-8 md:p-16 text-center shadow-xl relative overflow-hidden my-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#B9974F_0%,transparent_50%)] opacity-10" aria-hidden="true" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#B9974F] font-semibold block">Transformação Garantida</span>
            <h2 className="font-marcellus text-3xl md:text-5xl text-[#171515]">
              Seu novo sorriso começa aqui.
            </h2>
            <p className="text-[#6B6257] text-base md:text-lg">
              Não espere mais para recuperar sua autoestima. Agende sua primeira consulta gratuita pelo WhatsApp com a Dra. Geovanna Rodrigues em Sorocaba/SP.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold text-base px-8 py-4 rounded-xl shadow-xl transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 fill-white" />
                <span>Agendar primeira consulta gratuita</span>
              </a>
            </div>
            <p className="text-xs text-[#B9974F]">
              Atendimento exclusivo • Vagas limitadas para avaliação
            </p>
          </div>
        </section>

      </main>

      {/* 10. RODAPÉ */}
      <footer className="bg-white text-[#171515] py-12 px-4 md:px-12 border-t border-[#B9974F]/25 mt-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          <div>
            <p className="font-marcellus text-xl text-[#171515]">Dra. Geovanna Rodrigues</p>
            <p className="text-xs text-[#B9974F] tracking-widest uppercase mt-1">Cirurgiã-Dentista • CRO-SP 163185</p>
            <p className="text-xs text-[#6B6257] mt-2">Sorocaba / SP</p>
          </div>

          <div className="flex flex-col md:items-center">
            <a
              href="https://www.instagram.com/drageovannarodrigues/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#171515] hover:text-[#B9974F] transition-colors bg-[#FAF6EE] px-4 py-2 rounded-full border border-[#B9974F]/30 w-fit"
            >
              <Instagram className="w-4 h-4 text-[#B9974F]" />
              <span>@drageovannarodrigues</span>
            </a>
          </div>

          <div className="md:text-right space-y-1">
            <p className="text-xs text-[#6B6257]">© {new Date().getFullYear()} Dra. Geovanna Rodrigues. Todos os direitos reservados.</p>
            <p className="text-xs text-[#6B6257]">Desenvolvido com excelência e foco em conversão.</p>
          </div>

        </div>
      </footer>

      {/* LIGHTBOX MODAL */}
      {lightboxImg && (
        <div 
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-md"
        >
          <div className="relative max-w-4xl w-full flex flex-col items-center">
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute -top-12 right-0 text-white hover:text-[#B9974F] p-2 transition-colors"
              aria-label="Fechar lightbox"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={lightboxImg}
              alt="Caso Clínico Ampliado"
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl border-2 border-[#B9974F]/40 bg-white"
            />
            <p className="text-xs text-[#B9974F] mt-4 tracking-wider">
              Clique em qualquer lugar fora da imagem para fechar
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
