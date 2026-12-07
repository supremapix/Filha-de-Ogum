import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { BLOG_POSTS, getBlogPost } from '../data/blogPosts';

const siteUrl = 'https://www.amarracaoamorosacuritiba.shop';

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  if (!post) {
    return (
      <div className="links-page">
        <EnhancedSEO
          title="Matéria não encontrada"
          description="A matéria que você procurou não foi encontrada. Veja as matérias do blog do Espaço Pai Laércio."
          canonical={`${siteUrl}/blog`}
          noIndex
        />
        <section className="links-intro" aria-labelledby="nao-encontrada">
          <h1 id="nao-encontrada">Matéria não encontrada</h1>
          <p>
            A matéria que você procurou não existe ou foi movida.{' '}
            <Link className="inline-flex min-h-11 items-center text-red-800 underline" to="/blog">
              Ver todas as matérias do blog
            </Link>
          </p>
        </section>
      </div>
    );
  }

  const url = `${siteUrl}/blog/${post.slug}`;
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    image: `${siteUrl}${post.cover}`,
    datePublished: post.datePublished,
    inLanguage: 'pt-BR',
    author: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Centro Sagrado Coração de Jesus',
      alternateName: 'Espaço Pai Laércio',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Centro Sagrado Coração de Jesus',
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug);

  return (
    <div className="links-page">
      <EnhancedSEO title={post.title} description={post.description} canonical={url} type="article" image={`${siteUrl}${post.cover}`} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleData)}</script>
        <script type="application/ld+json">{JSON.stringify(faqData)}</script>
      </Helmet>
      <article>
        <section className="links-intro" aria-labelledby="artigo-title">
          <p className="text-sm font-bold tracking-wide text-red-800">
            BLOG DO ESPAÇO PAI LAÉRCIO • {formatDate(post.datePublished).toUpperCase()}
          </p>
          <h1 id="artigo-title">{post.title}</h1>
          <p>
            <strong>Resumo:</strong> {post.description}
          </p>
          <figure className="my-6">
            <img src={post.cover} alt={post.coverAlt} width={1200} height={900} className="w-full rounded-2xl border border-stone-200" />
            <figcaption className="mt-2 text-sm text-stone-600">Imagem ilustrativa — Espaço Pai Laércio, Curitiba.</figcaption>
          </figure>
          <div className="hero-actions">
            <a className="primary-action" href="https://wa.me/5541984679910">
              Tirar dúvidas no WhatsApp
            </a>
            <Link className="secondary-action" to="/blog">
              Ver todas as matérias
            </Link>
          </div>
        </section>
        <nav aria-label="Nesta matéria" className="mx-auto mb-8 max-w-[950px] rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
          <h2 className="mb-2 text-xl font-bold">Nesta matéria</h2>
          <ul className="flex flex-wrap gap-2">
            {post.sections.map((section) => (
              <li key={section.id}>
                <a className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-red-800 underline" href={`#${section.id}`}>
                  {section.heading}
                </a>
              </li>
            ))}
            <li>
              <a className="inline-flex min-h-11 items-center px-3 py-2 text-red-800 underline" href="#perguntas-artigo">
                Perguntas frequentes
              </a>
            </li>
          </ul>
        </nav>
        {post.sections.map((section) => (
          <section key={section.id} id={section.id} className="links-intro my-8 scroll-mt-28" aria-labelledby={`${section.id}-titulo`}>
            <h2 id={`${section.id}-titulo`} className="scroll-mt-28">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {section.list ? (
              <ul className="my-4 list-disc space-y-2 pl-5">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <section id="perguntas-artigo" className="mx-auto mb-8 max-w-[950px] scroll-mt-28" aria-labelledby="faq-artigo">
          <h2 id="faq-artigo" className="mb-4 text-2xl font-bold">
            Perguntas frequentes
          </h2>
          <div className="grid gap-3">
            {post.faqs.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-stone-200 bg-white px-4">
                <summary className="min-h-11 cursor-pointer py-3 font-bold">{question}</summary>
                <p className="pb-4 leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
        </section>
        {related.length > 0 ? (
          <section className="links-intro my-8" aria-labelledby="leia-tambem">
            <h2 id="leia-tambem">Leia também</h2>
            <ul className="my-4 space-y-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link className="inline-flex min-h-11 items-center text-red-800 underline" to={`/blog/${item.slug}`}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </div>
  );
}
