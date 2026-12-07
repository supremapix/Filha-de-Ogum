import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import LocationPage from './pages/LocationPage';
import Sitemap from './pages/Sitemap';
import Links from './pages/Links';
import AmarracaoHub from './pages/AmarracaoHub';
import BlogHub from './pages/BlogHub';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Home />} />
          <Route path="/servicos" element={<Home />} />
          <Route path="/amarracao-amorosa" element={<AmarracaoHub />} />
          <Route path="/blog" element={<BlogHub />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contato" element={<Home />} />
          <Route path="/depoimentos" element={<Home />} />
          <Route path="/agendar" element={<Home />} />
          <Route path="/local/:id" element={<LocationPage />} />
          <Route path="/links" element={<Links />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}
