import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ALL_LOCATIONS } from '../data/locations';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { Heart, Star, Shield, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { FAQAccordion } from '../components/FAQAccordion';
import { Helmet } from 'react-helmet-async';
import { HUBS } from '../data/hubs';

// Região Metropolitana de Curitiba (29 municípios, lei complementar estadual).
const RMC_IDS = new Set(['adrianopolis','agudos-do-sul','almirante-tamandare','araucaria','balsa-nova','bocaiuva-do-sul','campina-grande-do-sul','campo-do-tenente','campo-largo','campo-magro','cerro-azul','colombo','contenda','curitiba','doutor-ulysses','fazenda-rio-grande','itaperucu','lapa','mandirituba','pien','pinhais','piraquara','quatro-barras','quitandinha','rio-branco-do-sul','rio-negro','sao-jose-dos-pinhais','tijucas-do-sul','tunas-do-parana']);
const STATE_NAMES: Record<string, string> = { PR: 'Paraná', SC: 'Santa Catarina', RS: 'Rio Grande do Sul', GO: 'Goiás', DF: 'Distrito Federal', SP: 'São Paulo', BA: 'Bahia', TO: 'Tocantins', RJ: 'Rio de Janeiro' };
const siteUrl = 'https://www.amarracaoamorosacuritiba.shop';
const STATE_IN: Record<string, string> = { PR: 'no', SC: 'em', RS: 'no', GO: 'em', DF: 'no', SP: 'em', BA: 'na', TO: 'no', RJ: 'no' };
const STATE_OF: Record<string, string> = { PR: 'do', SC: 'de', RS: 'do', GO: 'de', DF: 'do', SP: 'de', BA: 'da', TO: 'do', RJ: 'do' };


const LocationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = ALL_LOCATIONS.find(loc => loc.id === id);

  // Regra da Suprema: bairro sempre com "no" (no Pinheirinho, no Água Verde); cidade sem artigo (em Curitiba).
  const prep = location?.type === 'bairro' ? 'no' : 'em';

  if (!location) {
    return <Navigate to="/" />;
  }

  const stateName = STATE_NAMES[location.state || 'PR'] || 'Paraná';
  const regionText = location.type === 'bairro'
    ? `${location.name} é um bairro de Curitiba, a mesma cidade do atendimento presencial no Jardim Social. Quem mora ${prep} ${location.name} pode marcar a consulta presencial ou fazer o atendimento online.`
    : location.id === 'curitiba'
      ? 'O atendimento presencial fica em Curitiba, no Jardim Social, com hora marcada. Moradores de todos os bairros também podem fazer a consulta online.'
      : RMC_IDS.has(location.id)
        ? `${location.name} faz parte da Região Metropolitana de Curitiba. Quem está ${prep} ${location.name} pode ir até o Jardim Social com hora marcada ou fazer a consulta online.`
        : `${location.name} fica ${STATE_IN[location.state || 'PR']} ${stateName}. Para quem está ${prep} ${location.name}, o caminho mais prático costuma ser a consulta online. O atendimento presencial é em Curitiba.`;
  const index = ALL_LOCATIONS.findIndex(loc => loc.id === location.id);
  const sameGroup = ALL_LOCATIONS.filter(loc => loc.type === location.type && loc.state === location.state && loc.id !== location.id && !loc.id.includes('('));
  const groupIndex = Math.max(0, sameGroup.findIndex(loc => ALL_LOCATIONS.indexOf(loc) > index));
  const isRmc = location.type === 'cidade' && RMC_IDS.has(location.id);
  const rmcNearby = ALL_LOCATIONS.filter(loc => loc.type === 'cidade' && loc.state === 'PR' && RMC_IDS.has(loc.id) && loc.id !== location.id && loc.id !== 'curitiba').slice(0, 10);
  const nearbyBase = Array.from(new Set([...sameGroup.slice(groupIndex, groupIndex + 4), ...sameGroup.slice(Math.max(0, groupIndex - 4), groupIndex)])).slice(0, 8);
  const nearby = isRmc ? rmcNearby : nearbyBase;
  const pageUrl = `${siteUrl}/local/${location.id}`;
  const localSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `Amarração amorosa e consulta espiritual ${prep} ${location.name}`,
        serviceType: 'Consulta espiritual, amarração amorosa e orientação para o amor',
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: { '@type': location.type === 'bairro' ? 'Place' : 'City', name: location.type === 'bairro' ? `${location.name}, Curitiba - PR` : `${location.name} - ${location.state}` },
        availableChannel: { '@type': 'ServiceChannel', name: location.type === 'bairro' || RMC_IDS.has(location.id) ? 'Presencial em Curitiba ou online' : 'Online', servicePhone: { '@type': 'ContactPoint', telephone: '+55-41-98467-9910', contactType: 'WhatsApp' } },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Onde atendemos', item: `${siteUrl}/sitemap` },
          { '@type': 'ListItem', position: 3, name: `Amarração Amorosa ${prep} ${location.name}`, item: pageUrl },
        ],
      },
    ],
  };

  const seoTexts = [
    { title: `Orientação espiritual para quem está ${prep} ${location.name}`, content: `O Espaço Pai Laércio oferece atendimento online para pessoas ${prep} ${location.name}. O atendimento presencial é realizado em Curitiba, na Rua Frei Orlando, 437, Jardim Social. Entre em contato para saber como funciona a consulta e esclarecer suas dúvidas.` },
    { title: 'Quanto custa e o que está incluído?', content: 'Antes de agendar, peça o valor da consulta, a duração e as condições de remarcação. Pergunte se um trabalho espiritual é opcional, se tem cobrança separada e se há retorno incluído. Solicite essas condições por escrito e escolha sem comprometer despesas essenciais.' },
    { title: 'Quero reconciliação, mas recebi uma recusa', content: 'Uma possível reaproximação depende da vontade de ambas as pessoas. Se houve recusa ou bloqueio, não insista usando outros números, perfis ou terceiros. Na consulta, você pode conversar sobre suas próprias escolhas e crenças, sem tentar controlar sentimentos alheios.' },
    { title: 'Como organizar uma consulta online?', content: 'Confirme o canal oficial, o horário combinado e como será feita a conversa. Escolha um ambiente onde tenha privacidade e verifique sua conexão. Pergunte o que acontece se houver queda de internet e como funciona o reagendamento antes de efetuar qualquer pagamento.' },
    { title: 'O que compartilhar no primeiro contato?', content: 'Comece pelas dúvidas sobre o serviço e a modalidade de atendimento. Não envie fotos íntimas, senhas, documentos ou conversas de outras pessoas. Pergunte por que uma informação é necessária, quem terá acesso a ela e como solicitar que deixe de ser utilizada.' },
    { title: 'Preciso ir até Curitiba?', content: `Esta página orienta pessoas de ${location.name}; ela não anuncia uma filial nessa localidade. O endereço presencial informado é Rua Frei Orlando, 437, Jardim Social, Curitiba. Confirme disponibilidade, horário e acessibilidade antes de planejar o deslocamento. Para evitar uma viagem desnecessária, pergunte se sua dúvida pode ser tratada online.` },
    { title: 'Atendimento presencial em Curitiba', content: 'O atendimento presencial acontece no Jardim Social, em Curitiba, na Rua Frei Orlando, 437, com hora marcada. Confirme disponibilidade pelo WhatsApp (41) 98467-9910 ou pelo telefone (41) 3222-8276 antes de se deslocar.' },
    { title: 'Consulta com búzios e cartas', content: 'Conforme a condução do atendimento, a consulta pode incluir búzios e cartas para organizar perguntas sobre a vida afetiva e outras dúvidas. Consultar é um momento de escuta e reflexão, sem sentença sobre o futuro e sem promessa de resultado.' },
    { title: 'Sem promessa de resultados', content: 'Práticas espirituais envolvem crenças pessoais. Não há garantia de reconciliação, de mudança de comportamento de outra pessoa ou de prazo para resultados. As escolhas e a autonomia de todas as pessoas devem ser respeitadas.' }
  ];

  return (
    <div className="pb-20">
      <EnhancedSEO 
        title={`Amarração Amorosa ${prep} ${location.name} | Amor de volta e consulta - Espaço Pai Laércio`}
        description={`Amarração amorosa ${prep} ${location.name}: consulta com Pai Laércio sobre amor de volta, reconciliação e feitiçaria do amor, sem promessa de resultado. Presencial em Curitiba ou online.`}
        canonical={`https://www.amarracaoamorosacuritiba.shop/local/${location.id}`}
        locationName={location.name}
        state={location.state}
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(localSchema)}</script></Helmet>

      {/* Hero — mesmo padrão visual da index (home-hero/impact-hero) */}
      <section className="home-hero impact-hero" aria-labelledby="local-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow">Pai Laércio · Centro Sagrado Coração de Jesus</p>
            <h1 id="local-title">Amarração Amorosa {prep} <span>{location.name}</span></h1>
            <p className="hero-description">
              Informações para quem está {prep} {location.name} e procura orientação espiritual sobre a vida afetiva.
              Conheça as condições da consulta online ou presencial em Curitiba, os cuidados com a privacidade e os limites de qualquer promessa de reconciliação.
            </p>
            <div className="hero-actions">
              <a href="https://wa.me/5541984679910" className="primary-action"><MessageCircle aria-hidden="true" /> Conversar no WhatsApp</a>
              <a href="tel:+554132228276" className="secondary-action"><Phone aria-hidden="true" /> Ligar: (41) 3222-8276</a>
            </div>
            <p className="hero-visit-note">Presencial em Curitiba · Online · Com hora marcada</p>
          </div>
          <figure className="hero-portrait">
            <img src="/images/pai-laercio-altar.jpg" width="1024" height="972" alt="Pai Laércio no altar do Centro Sagrado Coração de Jesus, em Curitiba." fetchPriority="high" />
            <figcaption><strong>Pai Laércio</strong><span>Centro Sagrado Coração de Jesus</span><span>Jardim Social · Curitiba</span></figcaption>
          </figure>
        </div>
      </section>

      {/* SEO Content Blocks */}
      <section className="py-16">
        <div className="max-w-[1120px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {seoTexts.map((text, index) => (
              <motion.article 
                key={index}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-7 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 shrink-0 bg-amber-50 rounded-full flex items-center justify-center text-red-800">
                    {index % 3 === 0 ? <Heart size={20} /> : index % 3 === 1 ? <Star size={20} /> : <Shield size={20} />}
                  </div>
                  <h2 className="text-xl font-bold text-stone-800">{text.title}</h2>
                </div>
                <p className="text-stone-600 leading-relaxed text-left">
                  {text.content}
                </p>
                <div className="mt-6 pt-6 border-t border-stone-50 flex items-center justify-between">
                  <span className="text-sm font-bold text-stone-600">Informação para decidir</span>
                  <Link to="/" className="text-red-800 text-sm font-bold underline whitespace-nowrap">Saiba mais</Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Temas e região (leva 22/12/2026) */}
      <section className="py-12 bg-white border-y border-stone-200" aria-labelledby="temas-local">
        <div className="max-w-[1120px] mx-auto px-4">
          <h2 id="temas-local" className="text-3xl font-bold text-stone-800 mb-4">Temas mais procurados {prep} {location.name}</h2>
          <p className="text-stone-600 leading-relaxed mb-6 max-w-3xl">{regionText} Veja as respostas para as buscas mais comuns sobre amor e orientação espiritual:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            <li><Link className="inline-flex min-h-11 items-center text-red-800 underline" to="/amarracao-amorosa">Amarração amorosa {prep} {location.name}</Link></li>
            {HUBS.map(hub => <li key={hub.slug}><Link className="inline-flex min-h-11 items-center text-red-800 underline" to={`/${hub.slug}`}>{hub.navLabel} {prep} {location.name}</Link></li>)}
          </ul>
          {nearby.length > 0 && <>
            <h3 className="text-xl font-bold text-stone-800 mt-10 mb-3">{location.type === 'bairro' ? 'Outros bairros de Curitiba' : isRmc ? 'Outras cidades da Região Metropolitana de Curitiba' : `Outras cidades ${STATE_OF[location.state || 'PR']} ${stateName}`}</h3>
            <ul className="flex flex-wrap gap-2">
              {nearby.map(loc => <li key={loc.id}><Link className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-red-800 underline" to={`/local/${loc.id}`}>{loc.type === 'bairro' ? `Amarração amorosa no ${loc.name}` : `Amarração amorosa em ${loc.name}`}</Link></li>)}
            </ul>
          </>}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-[#2b1017] text-[#fff8ef]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Tire suas dúvidas sobre o atendimento</h2>
          <Link className="inline-block underline text-[#f0cb8c] p-3 mb-4" to="/#como-funciona">Leia o guia: como funciona a consulta espiritual</Link>
          <p className="text-[#f1e2dc] mb-10 text-xl">
            Entre em contato com Pai Laércio para conhecer o atendimento e agendar sua consulta.
          </p>
          <div className="flex flex-col items-center gap-6">
            <a href="https://wa.me/5541984679910" className="max-w-full text-center justify-center inline-flex items-center gap-3 px-8 py-4 bg-[#176a3b] border border-[#64b985] text-white rounded-[0.7rem] font-bold text-xl hover:bg-green-800 transition-all">
              <MessageCircle size={26} />
              Falar com Pai Laércio
            </a>
            <a href="tel:+554132228276" className="text-2xl font-bold text-[#fff8ef] underline hover:text-[#f0cb8c] transition-colors">
              +55 (41) 3222-8276
            </a>
          </div>
        </div>
      </section>


      <FAQAccordion />
    </div>
  );
};

export default LocationPage;

