import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MessageCircle, Phone } from 'lucide-react';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { getHub, HUBS } from '../data/hubs';
import { BLOG_POSTS } from '../data/blogPosts';

const siteUrl = 'https://www.amarracaoamorosacuritiba.shop';

// Bairros de Curitiba e cidades da região metropolitana com página publicada.
const LOCAL_LINKS: [string, string][] = [
  ['curitiba', 'Curitiba'], ['jardim-social', 'Jardim Social'], ['batel', 'Batel'], ['centro', 'Centro'], ['agua-verde', 'Água Verde'],
  ['bacacheri', 'Bacacheri'], ['cabral', 'Cabral'], ['boqueirao', 'Boqueirão'], ['portao', 'Portão'], ['sitio-cercado', 'Sítio Cercado'],
  ['cajuru', 'Cajuru'], ['santa-felicidade', 'Santa Felicidade'], ['sao-jose-dos-pinhais', 'São José dos Pinhais'], ['colombo', 'Colombo'],
  ['pinhais', 'Pinhais'], ['araucaria', 'Araucária'], ['campo-largo', 'Campo Largo'], ['fazenda-rio-grande', 'Fazenda Rio Grande'],
];

export default function HubPage({ slug }: { slug: string }) {
  const hub = getHub(slug);
  if (!hub) return null;
  const url = `${siteUrl}/${hub.slug}`;
  const relatedHubs = hub.related.map(getHub).filter(Boolean) as typeof HUBS;
  const relatedPosts = hub.blog.map(s => BLOG_POSTS.find(p => p.slug === s)).filter(Boolean) as typeof BLOG_POSTS;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: hub.title,
        description: hub.description,
        inLanguage: 'pt-BR',
        about: { '@id': `${siteUrl}/#organization` },
        keywords: hub.variations.join(', '),
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#resposta-breve'] },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `${hub.navLabel} — consulta espiritual com Pai Laércio`,
        serviceType: hub.keyword,
        description: hub.summary,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: [
          { '@type': 'City', name: 'Curitiba' },
          { '@type': 'State', name: 'Paraná' },
          { '@type': 'Country', name: 'Brasil' },
        ],
        availableChannel: [
          { '@type': 'ServiceChannel', name: 'Presencial com hora marcada', serviceLocation: { '@type': 'Place', name: 'Centro Sagrado Coração de Jesus', address: { '@type': 'PostalAddress', streetAddress: 'Rua Frei Orlando, 437 - Jardim Social', addressLocality: 'Curitiba', addressRegion: 'PR', addressCountry: 'BR' } } },
          { '@type': 'ServiceChannel', name: 'Online', servicePhone: { '@type': 'ContactPoint', telephone: '+55-41-98467-9910', contactType: 'WhatsApp' } },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Temas e serviços', item: `${siteUrl}/servicos` },
          { '@type': 'ListItem', position: 3, name: hub.navLabel, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: hub.faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
      },
    ],
  };

  return (
    <div className="pb-10">
      <EnhancedSEO title={hub.title} description={hub.description} canonical={url} />
      <Helmet><script type="application/ld+json">{JSON.stringify(graph)}</script></Helmet>

      <section className="home-hero impact-hero" aria-labelledby="hub-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <nav aria-label="Você está em" className="hero-eyebrow"><Link to="/" className="underline">Início</Link> › <Link to="/servicos" className="underline">Temas e serviços</Link> › {hub.navLabel}</nav>
            <h1 id="hub-title">{hub.h1} <span>{hub.h1Accent}</span></h1>
            <p className="hero-description">Pai Laércio · Centro Sagrado Coração de Jesus · Jardim Social, Curitiba. Consulta presencial com hora marcada ou online.</p>
            <div className="hero-actions">
              <a href="https://wa.me/5541984679910" className="primary-action"><MessageCircle aria-hidden="true" /> Conversar no WhatsApp</a>
              <a href="tel:+554132228276" className="secondary-action"><Phone aria-hidden="true" /> Ligar: (41) 3222-8276</a>
            </div>
            <p className="hero-visit-note">Sem promessa de resultado ou prazo · Valores combinados antes</p>
          </div>
          <figure className="hero-portrait">
            <img src="/images/pai-laercio-altar.jpg" width="1024" height="972" alt="Pai Laércio no altar do Centro Sagrado Coração de Jesus, em Curitiba." fetchPriority="high" />
            <figcaption><strong>Pai Laércio</strong><span>Centro Sagrado Coração de Jesus</span><span>Jardim Social · Curitiba</span></figcaption>
          </figure>
        </div>
      </section>

      <div className="links-page">
        <section className="links-intro" aria-labelledby="resposta-breve-titulo">
          <h2 id="resposta-breve-titulo">Resposta breve</h2>
          <p id="resposta-breve">{hub.summary}</p>
          <p className="text-sm text-stone-600">Também buscado como: {hub.variations.join(' · ')}.</p>
        </section>

        <nav aria-label="Nesta página" className="mx-auto mb-8 max-w-[950px] rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
          <h2 className="mb-2 text-xl font-bold">Nesta página</h2>
          <ul className="flex flex-wrap gap-2">
            {hub.sections.map(section => (
              <li key={section.id}><a className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-red-800 underline" href={`#${section.id}`}>{section.heading}</a></li>
            ))}
            <li><a className="inline-flex min-h-11 items-center px-3 py-2 text-red-800 underline" href="#perguntas-hub">Perguntas frequentes</a></li>
          </ul>
        </nav>

        {hub.sections.map(section => (
          <section key={section.id} id={section.id} className="links-intro my-8 scroll-mt-28" aria-labelledby={`${section.id}-titulo`}>
            <h2 id={`${section.id}-titulo`}>{section.heading}</h2>
            {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {section.list ? <ul className="my-4 list-disc space-y-2 pl-5">{section.list.map(item => <li key={item}>{item}</li>)}</ul> : null}
          </section>
        ))}

        <section id="perguntas-hub" className="mx-auto mb-8 max-w-[950px] scroll-mt-28" aria-labelledby="faq-hub">
          <h2 id="faq-hub" className="mb-4 text-2xl font-bold">Perguntas frequentes sobre {hub.keyword}</h2>
          <div className="grid gap-3">
            {hub.faqs.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-stone-200 bg-white px-4">
                <summary className="min-h-11 cursor-pointer py-3 font-bold">{question}</summary>
                <p className="pb-4 leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="links-intro my-8" aria-labelledby="temas-relacionados">
          <h2 id="temas-relacionados">Temas relacionados</h2>
          <ul className="my-4 space-y-2">
            {relatedHubs.map(item => <li key={item.slug}><Link className="inline-flex min-h-11 items-center text-red-800 underline" to={`/${item.slug}`}>{item.title}</Link></li>)}
            <li><Link className="inline-flex min-h-11 items-center text-red-800 underline" to="/amarracao-amorosa">Amarração amorosa em Curitiba: o que saber antes de decidir</Link></li>
          </ul>
          {relatedPosts.length ? <>
            <h3>Para ler com calma</h3>
            <ul className="my-4 space-y-2">
              {relatedPosts.map(post => <li key={post.slug}><Link className="inline-flex min-h-11 items-center text-red-800 underline" to={`/blog/${post.slug}`}>{post.title}</Link></li>)}
            </ul>
          </> : null}
        </section>

        <section className="links-intro my-8" aria-labelledby="onde-atende">
          <h2 id="onde-atende">{hub.navLabel} em Curitiba e região</h2>
          <p>O atendimento presencial é no Jardim Social, em Curitiba. Para quem está em outros bairros ou cidades da região metropolitana, a consulta pode ser presencial com hora marcada ou online.</p>
          <ul className="flex flex-wrap gap-2">
            {LOCAL_LINKS.map(([id, name]) => <li key={id}><Link className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-red-800 underline" to={`/local/${id}`}>{name}</Link></li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
