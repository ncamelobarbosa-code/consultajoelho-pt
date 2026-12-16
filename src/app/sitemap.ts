import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Rotas canónicas atuais (design portado + páginas antigas ainda sem equivalente).
const routes = [
  "", // homepage

  // páginas novas (design portado)
  "infiltracoes",
  "cartilagem",
  "lca",
  "menisco",
  "protese",
  "roboticajoelho",
  "artrose",
  "anti-inflamatorios",
  "quisto-baker",
  "quistos-parameniscais",
  "sindrome-banda-iliotibial",
  "luxacao-rotula",
  "quadriceps",
  "medo-cirurgia",
  "preparar-cirurgia",
  "recuperar-cirurgia",
  "sigic",
  "artroscopia",
  "avaliar",
  // páginas antigas mantidas (ainda por portar)
  "joelhodrnunocamelo",
  "liquidojoelho-artrocentese-drnunocamelo",
  "tendao-rotuliano-tendinite-drnunocamelo",
  "entorsejoelho-drnunocamelo",
  "kneesurgeryinportugalprices",
  "nuno-camelo-especialista-cirurgia-joelho",
  "actividadecientificajoelho",
  "marcar-consulta",
  "videos",
  "faq",
];

// Rotas EN traduzidas (acrescentar à medida que se traduzem).
const enRoutes = [
  "en",
  "en/infiltracoes",
  "en/cartilagem",
  "en/lca",
  "en/menisco",
  "en/protese",
  "en/roboticajoelho",
  "en/artrose",
  "en/anti-inflamatorios",
  "en/quisto-baker",
  "en/quistos-parameniscais",
  "en/sindrome-banda-iliotibial",
  "en/luxacao-rotula",
  "en/quadriceps",
  "en/medo-cirurgia",
  "en/preparar-cirurgia",
  "en/recuperar-cirurgia",
  "en/sigic",
  "en/artroscopia",
  "en/avaliar",
  "en/nuno-camelo-especialista-cirurgia-joelho",
  "en/joelhodrnunocamelo",
  "en/marcar-consulta",
  "en/tendao-rotuliano-tendinite-drnunocamelo",
  "en/liquidojoelho-artrocentese-drnunocamelo",
  "en/entorsejoelho-drnunocamelo",
  "en/actividadecientificajoelho",
  "en/videos",
];

// Rotas RU traduzidas (acrescentar à medida que se traduzem).
const ruRoutes = [
  "ru",
  "ru/infiltracoes",
  "ru/cartilagem",
  "ru/lca",
  "ru/menisco",
  "ru/protese",
  "ru/roboticajoelho",
  "ru/artrose",
  "ru/anti-inflamatorios",
  "ru/quisto-baker",
  "ru/quistos-parameniscais",
  "ru/sindrome-banda-iliotibial",
  "ru/luxacao-rotula",
  "ru/quadriceps",
  "ru/medo-cirurgia",
  "ru/preparar-cirurgia",
  "ru/recuperar-cirurgia",
  "ru/sigic",
  "ru/artroscopia",
  "ru/avaliar",
  "ru/nuno-camelo-especialista-cirurgia-joelho",
  "ru/joelhodrnunocamelo",
  "ru/marcar-consulta",
  "ru/tendao-rotuliano-tendinite-drnunocamelo",
  "ru/kneesurgeryinportugalprices",
  "ru/liquidojoelho-artrocentese-drnunocamelo",
  "ru/entorsejoelho-drnunocamelo",
  "ru/actividadecientificajoelho",
  "ru/videos",
];

// Rotas DE/FR traduzidas (22 páginas centrais + marcação).
const coreSegs = [
  "infiltracoes", "cartilagem", "lca", "menisco", "protese", "roboticajoelho",
  "artrose", "anti-inflamatorios", "quisto-baker", "quistos-parameniscais",
  "sindrome-banda-iliotibial", "luxacao-rotula", "quadriceps", "medo-cirurgia",
  "preparar-cirurgia", "recuperar-cirurgia", "sigic", "artroscopia", "avaliar",
  "nuno-camelo-especialista-cirurgia-joelho", "joelhodrnunocamelo", "marcar-consulta",
];
const portedSegs = [
  "tendao-rotuliano-tendinite-drnunocamelo",
  "liquidojoelho-artrocentese-drnunocamelo",
  "entorsejoelho-drnunocamelo",
  "actividadecientificajoelho",
  "kneesurgeryinportugalprices",
];
const deRoutes = ["de", ...coreSegs.map((s) => `de/${s}`), ...portedSegs.map((s) => `de/${s}`)];
const frRoutes = ["fr", ...coreSegs.map((s) => `fr/${s}`), ...portedSegs.map((s) => `fr/${s}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [...routes, ...enRoutes, ...ruRoutes, ...deRoutes, ...frRoutes].map((r) => ({
    url: r ? `${site.url}/${r}` : site.url,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.8,
  }));
}
