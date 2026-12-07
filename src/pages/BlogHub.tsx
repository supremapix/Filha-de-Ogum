import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { BLOG_POSTS } from '../data/blogPosts';

const url = 'https://www.amarracaoamorosacuritiba.shop/blog';
const title = 'Blog — Amarração amorosa, orientação espiritual e atendimento em Curitiba';
const description =
  'Matérias do Espaço Pai Laércio sobre amarração amorosa, orientação espiritual e atendimento presencial em Curitiba e online para todo o Brasil. Informação para decidir com calma, sem promessa de resultado garantido.';

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function BlogHub() {
  const pageData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name: 'Blog do Espaço Pai Laércio',
    description,
    inLanguage: 'pt-BR',
    about: { '@id': 'https://www.amarracaoamorosacuritiba.shop/#organization' },
  };
  return (
    <div className="links-page">
      <EnhancedSEO title={title} description={description} canonical={url} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(pageData)}</script>
      </Helmet>
      <section className="links-intro" aria-labelledby="blog-title">
        <p className="text-sm font-bold tracking-wide text-red-800">BLOG DO ESPAÇO PAI LAÉRCIO • CURITIBA, PR</p>
        <h1 id="blog-title">Blog: amarração amorosa e orientação espiritual</h1>
        <p>
          Matérias para entender o que significa amarração amorosa, como funciona o atendimento com Pai Laércio
          e como decidir com calma. Nada aqui promete resultado garantido: a orientação espiritual é um espaço
          de escuta e reflexão sobre o seu momento.
        </p>
      </section>
      <div className="mx-auto grid max-w-[950px] gap-4 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <Link to={`/blog/${post.slug}`} aria-label={post.title}>
              <img src={post.cover} alt={post.coverAlt} width={1200} height={900} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </Link>
            <div className="p-5 sm:p-6">
              <p className="text-sm font-bold text-red-800">{formatDate(post.datePublished)}</p>
              <h2 className="mt-2 text-xl font-bold">
                <Link to={`/blog/${post.slug}`} className="text-red-800 underline">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 leading-relaxed">{post.description}</p>
              <p className="mt-4">
                <Link className="inline-flex min-h-11 items-center text-red-800 underline" to={`/blog/${post.slug}`}>
                  Ler a matéria
                </Link>
              </p>
            </div>
          </article>
        ))}
      </div>
      <section className="links-intro my-8" aria-labelledby="blog-guia">
        <h2 id="blog-guia">Comece pelo guia de amarração amorosa</h2>
        <p>
          Se você está passando por um término ou pensando em reconciliação, o guia reúne as respostas mais
          procuradas antes da primeira conversa.{' '}
          <Link className="inline-flex min-h-11 items-center text-red-800 underline" to="/amarracao-amorosa">
            Ler o guia de amarração amorosa em Curitiba
          </Link>
        </p>
      </section>
    </div>
  );
}
