import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const root = process.cwd();
const temporary = fs.mkdtempSync(path.join(root, 'node_modules', '.prerender-'));
try {
  const entry = path.join(temporary, 'entry.cjs');
  await build({ entryPoints: ['scripts/prerender-entry.tsx'], bundle: true, platform: 'node', format: 'cjs', packages: 'external', outfile: entry });
  const { renderPage } = createRequire(import.meta.url)(entry);
  const template = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
  fs.writeFileSync(path.join(root, 'dist/spa.html'), template);
  for (const route of ["/","/links","/sitemap","/amarracao-amorosa","/blog","/blog/amarracao-amorosa-o-que-e-como-funciona-o-atendimento","/blog/amarracao-amorosa-em-curitiba-atendimento-presencial-e-online","/blog/trazer-amor-de-volta-o-que-a-orientacao-espiritual-pode-fazer","/blog/reconciliacao-de-casais-como-funciona-a-consulta","/local/jardim-social","/local/batel","/local/centro","/local/pinheirinho","/local/agua-verde","/local/boqueirao","/local/santa-felicidade","/local/cajuru","/local/portao","/local/novo-mundo","/local/santa-candida","/local/xaxim","/local/capao-raso","/local/sitio-cercado","/local/reboucas","/local/merces","/local/bacacheri","/local/hauer","/local/uberaba","/local/tatuquara","/local/campo-comprido","/local/sao-braz","/local/pilarzinho","/local/santa-quiteria","/local/taruma","/local/juveve","/local/cabral","/local/alto-da-gloria","/local/vila-izabel","/local/fanny","/local/fazendinha","/local/atuba","/local/boa-vista","/local/sao-francisco","/local/sao-lourenco","/local/vista-alegre","/local/cristo-rei","/local/jardim-botanico","/local/capao-da-imbuia","/local/sao-jose-dos-pinhais","/local/colombo","/local/pinhais","/local/araucaria","/local/campo-largo","/local/fazenda-rio-grande","/local/piraquara","/local/quatro-barras","/local/campina-grande-do-sul","/local/almirante-tamandare","/local/mandirituba","/local/contenda","/local/campo-magro","/local/itaperucu","/local/rio-branco-do-sul","/local/bocaiuva-do-sul","/local/tijucas-do-sul","/local/quitandinha","/local/lapa","/local/florianopolis","/local/joinville","/local/blumenau","/local/porto-alegre","/local/caxias-do-sul","/local/canoas","/local/pelotas","/local/santa-maria","/local/goiania","/local/aparecida-de-goiania","/local/anapolis","/local/rio-verde","/local/caldas-novas","/local/luziania","/local/trindade","/local/formosa","/local/valparaiso-de-goias","/local/aguas-lindas-de-goias","/local/novo-gama","/local/planaltina","/local/brasilia","/local/londrina","/local/maringa","/local/cascavel","/local/ponta-grossa","/local/foz-do-iguacu","/local/paranagua","/local/guarapuava","/local/toledo","/local/umuarama","/local/apucarana","/local/sao-jose","/local/palhoca","/local/itajai","/local/chapeco","/local/criciuma"]) {
    const rendered = renderPage(route);
    const html = template.replace('<!-- SEO_PLACEHOLDER -->', rendered.head).replace('<div id="root"></div>', () => `<div id="root">${rendered.body}</div>`);
    const directory = route === '/' ? 'dist' : `dist${route}`;
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(`${directory}/index.html`, html);
    console.log(`Prerendered ${route}: visible content and metadata in HTML`);
  }
} finally { fs.rmSync(temporary, { recursive: true, force: true }); }
