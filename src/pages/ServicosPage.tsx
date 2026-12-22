import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { HUBS } from '../data/hubs';

const siteUrl = 'https://www.amarracaoamorosacuritiba.shop';
const url = `${siteUrl}/servicos`;
const title = 'Temas e serviços: amarração amorosa, amor de volta e consultas em Curitiba';
const description = 'Guia dos temas mais procurados no Espaço Pai Laércio: amarração amorosa, traga seu amor de volta, feitiçaria do amor, quero meu amor de volta, cartas e búzios. Presencial em Curitiba e online.';

const SERVICES: [string, string][] = [
  ['Consulta com búzios e cartas', 'Conversa com hora marcada para organizar perguntas sobre a vida afetiva e outras dúvidas, conforme a condução do atendimento.'],
  ['Amarração amorosa e trabalhos de amor', 'Assunto de fé, conversado em consulta antes de qualquer decisão, com valor e condições combinados antes.'],
  ['União de casais e reconciliação', 'Orientação para quem quer fortalecer ou repensar um relacionamento, respeitando a vontade das duas pessoas.'],
  ['Limpeza espiritual', 'Atendimento para quem sente necessidade de renovar a energia e organizar o momento, sem promessa de resultado.'],
];

export default function ServicosPage() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'pt-BR', about: { '@id': `${siteUrl}/#organization` } },
      { '@type': 'ItemList', '@id': `${url}#temas`, itemListElement: HUBS.map((hub, index) => ({ '@type': 'ListItem', position: index + 1, name: hub.navLabel, url: `${siteUrl}/${hub.slug}` })) },
      { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteUrl}/` }, { '@type': 'ListItem', position: 2, name: 'Temas e serviços', item: url } ] },
    ],
  };
  return (
    <div className="links-page">
      <EnhancedSEO title={title} description={description} canonical={url} />
      <Helmet><script type="application/ld+json">{JSON.stringify(data)}</script></Helmet>
      <section className="links-intro" aria-labelledby="servicos-title">
        <p className="text-sm font-bold tracking-wide text-red-800">ESPAÇO PAI LAÉRCIO • CURITIBA, PR</p>
        <h1 id="servicos-title">Temas e serviços do Espaço Pai Laércio</h1>
        <p><strong>Resposta breve:</strong> Pai Laércio atende no Centro Sagrado Coração de Jesus, na Rua Frei Orlando, 437, Jardim Social, em Curitiba, com hora marcada, e também online. As consultas podem incluir búzios e cartas. Nenhum atendimento espiritual garante reconciliação, prazo ou mudança nos sentimentos de outra pessoa.</p>
        <div className="hero-actions"><a className="primary-action" href="https://wa.me/5541984679910">Agendar pelo WhatsApp</a><a className="secondary-action" href="tel:+554132228276">Ligar: (41) 3222-8276</a></div>
      </section>
      <section className="links-intro" aria-labelledby="servicos-lista">
        <h2 id="servicos-lista">Serviços</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {SERVICES.map(([name, text]) => <article key={name} className="rounded-2xl border border-stone-200 bg-white p-5"><h3 className="mb-2">{name}</h3><p>{text}</p></article>)}
        </div>
      </section>
      <section className="links-intro" aria-labelledby="temas-lista">
        <h2 id="temas-lista">Temas mais procurados</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-stone-200 bg-white p-5"><h3 className="mb-2"><Link className="text-red-800 underline" to="/amarracao-amorosa">Amarração amorosa em Curitiba</Link></h3><p>O que saber antes de decidir: término, reconciliação e consulta presencial ou online.</p></article>
          {HUBS.map(hub => <article key={hub.slug} className="rounded-2xl border border-stone-200 bg-white p-5"><h3 className="mb-2"><Link className="text-red-800 underline" to={`/${hub.slug}`}>{hub.navLabel}</Link></h3><p>{hub.description}</p></article>)}
        </div>
      </section>
      <section className="links-intro" aria-labelledby="mais">
        <h2 id="mais">Mais informações</h2>
        <ul className="my-4 space-y-2">
          <li><Link className="inline-flex min-h-11 items-center text-red-800 underline" to="/blog">Blog com perguntas e respostas</Link></li>
          <li><Link className="inline-flex min-h-11 items-center text-red-800 underline" to="/local/curitiba">Atendimento em Curitiba</Link></li>
          <li><Link className="inline-flex min-h-11 items-center text-red-800 underline" to="/sitemap">Todas as cidades e bairros</Link></li>
          <li><Link className="inline-flex min-h-11 items-center text-red-800 underline" to="/links">Canais oficiais</Link></li>
        </ul>
      </section>
    </div>
  );
}
