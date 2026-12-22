import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'motion/react';
import { Layout } from '../src/components/Layout';
import Home from '../src/pages/Home';
import AmarracaoHub from '../src/pages/AmarracaoHub';
import BlogHub from '../src/pages/BlogHub';
import BlogPost from '../src/pages/BlogPost';
import Links from '../src/pages/Links';
import Sitemap from '../src/pages/Sitemap';
import LocationPage from '../src/pages/LocationPage';
import HubPage from '../src/pages/HubPage';
import ServicosPage from '../src/pages/ServicosPage';
import { HUBS } from '../src/data/hubs';

export function renderPage(path: string) {
  const context: any = {};
  const body = renderToString(<HelmetProvider context={context}><MotionConfig reducedMotion="user"><MemoryRouter initialEntries={[path]}><Layout><Routes><Route path="/" element={<Home />} /><Route path="/amarracao-amorosa" element={<AmarracaoHub />} /><Route path="/blog" element={<BlogHub />} /><Route path="/blog/:slug" element={<BlogPost />} /><Route path="/links" element={<Links />} /><Route path="/sitemap" element={<Sitemap />} /><Route path="/local/:id" element={<LocationPage />} /><Route path="/servicos" element={<ServicosPage />} />{HUBS.map(hub => <Route key={hub.slug} path={`/${hub.slug}`} element={<HubPage slug={hub.slug} />} />)}</Routes></Layout></MemoryRouter></MotionConfig></HelmetProvider>);
  const helmet = context.helmet;
  return { body, head: [helmet.title, helmet.meta, helmet.link, helmet.script, helmet.style].map(part => part.toString()).join('\n') };
}
